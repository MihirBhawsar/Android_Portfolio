#!/usr/bin/env bash
# ============================================================
# deploy.sh — Deploy portfolio to AWS EC2
# Usage: ./deploy.sh
# Edit EC2_IP, PEM_KEY, DOMAIN below before running.
# ============================================================

set -euo pipefail

# ── Configuration — EDIT THESE THREE LINES ──
EC2_IP=13.60.192.73         # e.g. 13.233.45.67
PEM_KEY="/home/ulap323/Downloads/Mihir_ubuntu_laptop_new.pem"       # path to your downloaded .pem key
DOMAIN=$EC2_IP             # your domain, or leave as EC2 IP if no domain

EC2_USER="ec2-user"                   # default for AWS Ubuntu — don't change
REMOTE_DIR="/var/www/mihir-portfolio"
LOCAL_DIR="$(dirname "$0")"

# ── Colour output ──
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

echo -e "${YELLOW}▶ Deploying portfolio to ${EC2_IP}${NC}"

# Validate config
if [[ "$EC2_IP" == "YOUR_EC2_PUBLIC_IP" ]]; then
  echo -e "${RED}✗ ERROR: Please set EC2_IP in deploy.sh before running.${NC}"
  exit 1
fi
if [[ ! -f "${PEM_KEY/#\~/$HOME}" ]]; then
  echo -e "${RED}✗ ERROR: .pem key not found at ${PEM_KEY}. Check the path.${NC}"
  exit 1
fi

# 1. Ensure remote directory exists
echo -e "${GREEN}[1/5] Creating remote directory...${NC}"
ssh -i "$PEM_KEY" -o IdentitiesOnly=yes "${EC2_USER}@${EC2_IP}" "sudo mkdir -p ${REMOTE_DIR}"

# 2. Copy standard files (no spaces in name)
echo -e "${GREEN}[2/5] Uploading files...${NC}"

FILES=(
  "index.html"
  "style.css"
  "script.js"
  "Mihir_Android_Resume.pdf"
  "nginx.conf"
)

for FILE in "${FILES[@]}"; do
  if [ -f "${LOCAL_DIR}/${FILE}" ]; then
    scp -i "$PEM_KEY" -o IdentitiesOnly=yes "${LOCAL_DIR}/${FILE}" "${EC2_USER}@${EC2_IP}:/tmp/"
    ssh -i "$PEM_KEY" -o IdentitiesOnly=yes "${EC2_USER}@${EC2_IP}" "sudo mv \"/tmp/${FILE}\" \"${REMOTE_DIR}/${FILE}\""
    echo "  ✓ ${FILE}"
  else
    echo "  ⚠ Skipped (not found): ${FILE}"
  fi
done

# 3. Copy profile photo — rename to web-safe filename (no spaces)
echo -e "${GREEN}[3/5] Uploading profile photo...${NC}"
PHOTO_SRC="${LOCAL_DIR}/Mihir photo.jpg"
if [ -f "$PHOTO_SRC" ]; then
  scp -i "$PEM_KEY" -o IdentitiesOnly=yes "$PHOTO_SRC" "${EC2_USER}@${EC2_IP}:/tmp/mihir-photo.jpg"
  ssh -i "$PEM_KEY" -o IdentitiesOnly=yes "${EC2_USER}@${EC2_IP}" "sudo mv /tmp/mihir-photo.jpg ${REMOTE_DIR}/mihir-photo.jpg"
  echo "  ✓ Mihir photo.jpg → mihir-photo.jpg"
else
  echo "  ⚠ Profile photo not found — add 'Mihir photo.jpg' to project folder"
fi

# Copy certificates folder if it exists
if [ -d "${LOCAL_DIR}/certificates" ]; then
  scp -i "$PEM_KEY" -o IdentitiesOnly=yes -r "${LOCAL_DIR}/certificates" "${EC2_USER}@${EC2_IP}:/tmp/"
  ssh -i "$PEM_KEY" -o IdentitiesOnly=yes "${EC2_USER}@${EC2_IP}" "sudo mv /tmp/certificates ${REMOTE_DIR}/"
  echo "  ✓ certificates/"
fi

# 4. Set permissions
echo -e "${GREEN}[4/5] Setting permissions...${NC}"
ssh -i "$PEM_KEY" -o IdentitiesOnly=yes "${EC2_USER}@${EC2_IP}" \
  "sudo chown -R nginx:nginx ${REMOTE_DIR} && sudo chmod -R 755 ${REMOTE_DIR}"

# 5. Install nginx config and reload
echo -e "${GREEN}[5/5] Configuring Nginx...${NC}"
ssh -i "$PEM_KEY" -o IdentitiesOnly=yes "${EC2_USER}@${EC2_IP}" << 'ENDSSH'
  sudo cp /var/www/portfolio/nginx.conf /etc/nginx/sites-available/portfolio
  sudo ln -sf /etc/nginx/sites-available/portfolio /etc/nginx/sites-enabled/portfolio
  # Remove default nginx page
  sudo rm -f /etc/nginx/sites-enabled/default
  sudo nginx -t && sudo systemctl reload nginx
ENDSSH

echo ""
echo -e "${GREEN}✅ Deployment complete!${NC}"
echo -e "${YELLOW}   Visit: http://${EC2_IP}${NC}"
echo ""
echo "══════════════════════════════════════"
echo " NEXT: Set up your domain + HTTPS"
echo "══════════════════════════════════════"
echo "  1. Point your domain A record → ${EC2_IP}"
echo "  2. Wait 10–30 min for DNS to propagate"
echo "  3. SSH into server:"
echo "     ssh -i ${PEM_KEY} ${EC2_USER}@${EC2_IP}"
echo "  4. Run Certbot:"
echo "     sudo apt install -y certbot python3-certbot-nginx"
echo "     sudo certbot --nginx -d ${DOMAIN} -d www.${DOMAIN}"
echo ""
