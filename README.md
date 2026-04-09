# Mihir Bhawsar — Portfolio Website

Single-page portfolio for **Mihir Bhawsar**, SDE-2 Android Developer & Python/Django Backend Engineer.

---

## File Structure

```
Android_Portfolio/
├── index.html                          ← Complete portfolio (all sections)
├── style.css                           ← Styles: dark/light theme, animations, responsive
├── script.js                           ← JS: particles, typewriter, skill bars, theme toggle
├── Mihir_Android_Resume.pdf            ← Resume (linked for download)
├── Mihir photo.jpg                     ← Profile photo
├── nginx.conf                          ← Nginx server block config
├── deploy.sh                           ← Automated EC2 deploy script
├── CertificateOfCompletion_*.pdf       ← Certificate files
├── Python_certificate.pdf
├── Claude_certificate.pdf
└── claude_certificate_02.pdf
```

---

## Run Locally

Open `index.html` in any browser. No build step needed — it's plain HTML/CSS/JS.

For a local dev server (optional):
```bash
npx serve .
# or
python3 -m http.server 8080
```

---

## Before Deploying — Checklist

1. **Formspree contact form** — replace the placeholder in `index.html`:
   ```html
   <!-- Find this line in the <form> tag: -->
   action="https://formspree.io/f/REPLACE_WITH_YOUR_ID"
   <!-- Go to formspree.io, create a free form, paste your endpoint ID -->
   ```

2. **LinkedIn URL** — confirm your exact LinkedIn handle:
   - Currently set to: `https://www.linkedin.com/in/me-mihir-bhawsar-/`

3. **LeetCode & GFG URLs** — verify they are correct:
   - LeetCode: `https://leetcode.com/MihirBhawsar`
   - GFG: `https://www.geeksforgeeks.org/profile/memihirbe4ss`

4. **Profile photo** — already present as `Mihir photo.jpg` ✓

5. **Resume PDF** — already present as `Mihir_Android_Resume.pdf` ✓

---

## Deploy to AWS EC2

### Prerequisites on the EC2 Instance
```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y nginx
sudo systemctl enable nginx
sudo systemctl start nginx
```

### Step 1 — Edit deploy.sh
Open `deploy.sh` and set:
```bash
EC2_IP="YOUR_EC2_PUBLIC_IP"
EC2_USER="ubuntu"
PEM_KEY="~/.ssh/your-key.pem"
```

### Step 2 — Run the deploy script
```bash
chmod +x deploy.sh
./deploy.sh
```

This will:
- Upload all files to `/var/www/portfolio/` on the server
- Install the nginx config
- Reload nginx

### Step 3 — Test HTTP access
Visit `http://YOUR_EC2_IP` — the portfolio should load.

---

## HTTPS with Let's Encrypt (Certbot)

### Step 1 — Point your domain DNS
In your domain registrar (GoDaddy, Namecheap, etc.):
- **A record**: `@` → `YOUR_EC2_PUBLIC_IP`
- **A record** or **CNAME**: `www` → root domain

Wait 10–30 minutes for DNS propagation. Test with:
```bash
nslookup yourdomain.com
```

### Step 2 — Update nginx.conf server_name
Before running Certbot, edit `nginx.conf` (already on the server):
```bash
sudo nano /etc/nginx/sites-available/portfolio
# Replace yourdomain.com with your actual domain
```

### Step 3 — Install and run Certbot
```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

Certbot will:
- Obtain a free SSL certificate from Let's Encrypt
- Automatically modify your nginx config for HTTPS
- Set up auto-renewal

### Step 4 — Verify auto-renewal
```bash
sudo certbot renew --dry-run
```

---

## Update Content (after first deploy)

To update just the HTML/CSS/JS without re-running the full script:
```bash
scp -i ~/.ssh/your-key.pem index.html ubuntu@YOUR_EC2_IP:/var/www/portfolio/
scp -i ~/.ssh/your-key.pem style.css   ubuntu@YOUR_EC2_IP:/var/www/portfolio/
scp -i ~/.ssh/your-key.pem script.js   ubuntu@YOUR_EC2_IP:/var/www/portfolio/
# No nginx reload needed for static file changes
```

---

## Tech Used

| Feature         | Library/Approach                          |
|-----------------|-------------------------------------------|
| Scroll Animations | AOS.js v2.3.1 (CDN)                    |
| Typewriter Effect | Typed.js v2.1.0 (CDN)                  |
| Fonts           | Google Fonts — Space Grotesk + Space Mono |
| Particles       | Custom canvas (no library, ~60 lines JS)  |
| Contact Form    | Formspree (free, no backend needed)       |
| Theme Toggle    | CSS variables + localStorage              |
| Animations      | CSS transitions + IntersectionObserver    |
| Deployment      | Nginx on AWS EC2 + Let's Encrypt SSL      |

---

*Built with Claude Code · © 2026 Mihir Bhawsar*
