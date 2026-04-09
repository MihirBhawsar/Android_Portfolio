#!/usr/bin/env bash
# ============================================================
# deploy.sh — Deploy portfolio to AWS EC2
# Usage: ./deploy.sh
# Edit the variables below before running.
# ============================================================

set -euo pipefail

# ── Configuration — edit these ──
EC2_IP="YOUR_EC2_PUBLIC_IP"         # e.g. 13.233.xx.xx
EC2_USER="ubuntu"                   # default AWS Ubuntu user
PEM_KEY="~/.ssh/your-key.pem"       # path to your .pem file
REMOTE_DIR="/var/www/portfolio"
LOCAL_DIR="$(dirname "$0")"         # run from project root

# ── Files to deploy ──
FILES=(
  "index.html"
  "style.css"
  "script.js"
  "Mihir_Android_Resume.pdf"
  "Mihir photo.jpg"
  "nginx.conf"
)

# ── Colour output ──
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo -e "${YELLOW}▶ Deploying portfolio to ${EC2_IP}${NC}"

# 1. Ensure remote directory exists
echo -e "${GREEN}[1/4] Creating remote directory...${NC}"
ssh -i "$PEM_KEY" "${EC2_USER}@${EC2_IP}" "sudo mkdir -p ${REMOTE_DIR}"

# 2. Copy files
echo -e "${GREEN}[2/4] Uploading files...${NC}"
for FILE in "${FILES[@]}"; do
  if [ -f "${LOCAL_DIR}/${FILE}" ]; then
    scp -i "$PEM_KEY" "${LOCAL_DIR}/${FILE}" "${EC2_USER}@${EC2_IP}:/tmp/"
    ssh -i "$PEM_KEY" "${EC2_USER}@${EC2_IP}" "sudo mv \"/tmp/${FILE}\" \"${REMOTE_DIR}/${FILE}\""
    echo "  ✓ ${FILE}"
  else
    echo "  ⚠ Skipped (not found): ${FILE}"
  fi
done

# If certificates folder exists, copy it too
if [ -d "${LOCAL_DIR}/certificates" ]; then
  scp -i "$PEM_KEY" -r "${LOCAL_DIR}/certificates" "${EC2_USER}@${EC2_IP}:/tmp/"
  ssh -i "$PEM_KEY" "${EC2_USER}@${EC2_IP}" "sudo mv /tmp/certificates ${REMOTE_DIR}/"
  echo "  ✓ certificates/"
fi

# 3. Set permissions
echo -e "${GREEN}[3/4] Setting permissions...${NC}"
ssh -i "$PEM_KEY" "${EC2_USER}@${EC2_IP}" \
  "sudo chown -R www-data:www-data ${REMOTE_DIR} && sudo chmod -R 755 ${REMOTE_DIR}"

# 4. Install nginx config and reload
echo -e "${GREEN}[4/4] Configuring and reloading Nginx...${NC}"
ssh -i "$PEM_KEY" "${EC2_USER}@${EC2_IP}" << 'ENDSSH'
  sudo cp /var/www/portfolio/nginx.conf /etc/nginx/sites-available/portfolio
  sudo ln -sf /etc/nginx/sites-available/portfolio /etc/nginx/sites-enabled/portfolio
  sudo nginx -t && sudo systemctl reload nginx
ENDSSH

echo -e "${GREEN}✓ Deployment complete!${NC}"
echo -e "${YELLOW}  Visit: http://${EC2_IP}${NC}"
echo ""
echo "Next steps for HTTPS:"
echo "  1. Point your domain A record → ${EC2_IP}"
echo "  2. Wait ~10 min for DNS propagation"
echo "  3. SSH in and run:"
echo "     sudo apt install -y certbot python3-certbot-nginx"
echo "     sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com"
