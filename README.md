# Mihir Bhawsar — Portfolio Deployment Guide
### Complete Step-by-Step for First-Time Deployers

---

## What You Will Have at the End
- Your portfolio live on the internet at `http://YOUR_IP` (free)
- Or at `https://yourname.com` (if you buy a domain — ~₹800/year)
- Free SSL certificate (HTTPS padlock)

**Time needed:** ~1–2 hours (most of it is waiting)

---

## What You Need Before Starting

| Thing | Where to Get | Cost |
|-------|-------------|------|
| AWS Account | aws.amazon.com | Free |
| A domain name | Namecheap / GoDaddy / Hostinger | ~₹800/year (optional) |
| This project folder | Already on your laptop | — |

---

---

# PART 1 — Fill in Your Details (on your laptop)

**Do this before anything else.**

---

## Step 1 — Open these 3 files in any text editor (Notepad, VS Code)

### File 1: `index.html`
Find and replace the following (use Ctrl+H):

| Find this | Replace with |
|-----------|-------------|
| `https://yourdomain.com/` (line 36) | `https://YOURSITE.com/` or just delete the line |
| `https://yourdomain.com/mihir-photo.jpg` (line 16) | `https://YOURSITE.com/mihir-photo.jpg` |
| `https://yourdomain.com` (inside JSON-LD, line 57) | `https://YOURSITE.com` |

> **If you don't have a domain yet:** Just delete these 3 lines. The site will still work perfectly. Add them later when you have a domain.

### File 2: `nginx.conf`
Find line 13:
```
server_name yourdomain.com www.yourdomain.com;
```
Replace with your domain:
```
server_name mihirbhawsar.com www.mihirbhawsar.com;
```
> **If you don't have a domain:** Replace with `_` (underscore) — this makes Nginx accept any request:
> ```
> server_name _;
> ```

### File 3: `deploy.sh`
Find lines 11–12:
```bash
EC2_IP="YOUR_EC2_PUBLIC_IP"
PEM_KEY="~/.ssh/your-key.pem"
```
You will fill these in **later** (after Step 4 below). Come back to this file.

---

---

# PART 2 — Create Your Server on AWS

---

## Step 2 — Create a Free AWS Account

1. Go to **aws.amazon.com**
2. Click **"Create an AWS Account"**
3. Enter your email, password, account name
4. Enter credit card (won't be charged — free tier)
5. Verify your phone number
6. Choose **"Basic Support — Free"**
7. Sign in to the **AWS Console**

---

## Step 3 — Launch an EC2 Server (Your "Computer in the Cloud")

1. In AWS Console, search for **"EC2"** in the top search bar → click it
2. Click **"Launch Instance"** (orange button)
3. Fill in the settings:

**Name:** `portfolio-server`

**Application and OS Image (AMI):**
- Select **Ubuntu**
- Choose **Ubuntu Server 22.04 LTS**
- Make sure it says **"Free tier eligible"**

**Instance type:**
- Select **t2.micro** (says "Free tier eligible")

**Key pair (login):**
- Click **"Create new key pair"**
- Name: `portfolio-key`
- Key pair type: **RSA**
- Private key format: **.pem**
- Click **"Create key pair"**
- A file called `portfolio-key.pem` will **download automatically** — **SAVE THIS FILE**, you cannot download it again!

**Network settings:**
- Check ✅ **Allow SSH traffic from** → Anywhere
- Check ✅ **Allow HTTP traffic from the internet**
- Check ✅ **Allow HTTPS traffic from the internet**

**Storage:**
- Keep default (8 GB is fine)

4. Click **"Launch instance"** (orange button)
5. Wait ~1 minute for it to start
6. Click **"View all instances"**
7. You will see your server. Copy the **"Public IPv4 address"** (looks like `13.233.45.67`)

---

## Step 4 — Fill in deploy.sh

Now go back to `deploy.sh` and fill in:

```bash
EC2_IP="13.233.45.67"              # ← paste your EC2 IP here
PEM_KEY="~/.ssh/portfolio-key.pem" # ← path to your .pem file
DOMAIN="mihirbhawsar.com"          # ← your domain (or keep yourdomain.com)
```

**Where is portfolio-key.pem?**

Move it to your `.ssh` folder:

**On Linux/Mac:**
```bash
mv ~/Downloads/portfolio-key.pem ~/.ssh/portfolio-key.pem
chmod 400 ~/.ssh/portfolio-key.pem
```

**On Windows (PowerShell):**
```powershell
# Move the file to C:\Users\YourName\.ssh\
# Then right-click the file → Properties → Security → make sure only your user has access
```

---

## Step 5 — Install Nginx on the Server

First, connect to your server via SSH.

**On Linux/Mac (open Terminal):**
```bash
ssh -i ~/.ssh/portfolio-key.pem ubuntu@13.233.45.67
# Replace 13.233.45.67 with your actual EC2 IP
```

**On Windows:**
- Download and install **PuTTY** (putty.org) OR use **Windows Terminal** / **PowerShell**
- In PowerShell:
```powershell
ssh -i C:\Users\YourName\.ssh\portfolio-key.pem ubuntu@13.233.45.67
```

**When it asks "Are you sure you want to continue connecting?"** → type `yes` and press Enter.

You are now inside your server! Run these commands **one by one**:

```bash
# Update the server
sudo apt update && sudo apt upgrade -y

# Install Nginx web server
sudo apt install -y nginx

# Start Nginx and set it to auto-start
sudo systemctl enable nginx
sudo systemctl start nginx
```

**Test:** Open your browser and go to `http://13.233.45.67` — you should see the default Nginx welcome page. ✅

Type `exit` to disconnect from the server.

---

---

# PART 3 — Deploy Your Portfolio

---

## Step 6 — Run the Deploy Script

Open **Terminal** (Linux/Mac) or **PowerShell** (Windows) on your laptop.

Navigate to your project folder:
```bash
cd /home/ulap323/Project/Portfolio/Android_Portfolio
```

Run the deploy script:
```bash
./deploy.sh
```

**On Windows PowerShell:**
```powershell
bash deploy.sh
# If bash not available, use Git Bash or WSL
```

You will see output like:
```
▶ Deploying portfolio to 13.233.45.67
[1/5] Creating remote directory...
[2/5] Uploading files...
  ✓ index.html
  ✓ style.css
  ✓ script.js
  ✓ Mihir_Android_Resume.pdf
  ✓ nginx.conf
[3/5] Uploading profile photo...
  ✓ Mihir photo.jpg → mihir-photo.jpg
[4/5] Setting permissions...
[5/5] Configuring Nginx...
✅ Deployment complete!
   Visit: http://13.233.45.67
```

**Open your browser:** Go to `http://13.233.45.67` — your portfolio should be live! 🎉

---

---

# PART 4 — Get a Custom Domain (Optional but Recommended)

---

## Step 7 — Buy a Domain

Good options (cheapest for Indian users):
- **Hostinger.in** — ₹699–999/year for `.com`
- **Namecheap.com** — ~$9/year for `.com`
- **GoDaddy.com** — often has ₹99 first-year deals

**Suggested names:**
- `mihirbhawsar.com`
- `mihirdev.in`
- `mihirbhawsar.dev`

---

## Step 8 — Point Domain to Your EC2 Server

After buying your domain:

1. Log in to your domain registrar (Hostinger / Namecheap / GoDaddy)
2. Find **DNS Settings** or **DNS Management**
3. Add these DNS records:

| Type | Name | Value | TTL |
|------|------|-------|-----|
| A | `@` | `13.233.45.67` (your EC2 IP) | 300 |
| A | `www` | `13.233.45.67` (your EC2 IP) | 300 |

4. Save and wait **10–30 minutes** for DNS to propagate
5. Test: `ping mihirbhawsar.com` — should show your EC2 IP

---

## Step 9 — Update nginx.conf with Your Domain

Edit `nginx.conf` on your laptop:
```
server_name mihirbhawsar.com www.mihirbhawsar.com;
```

Re-run `./deploy.sh` to upload the updated config.

---

## Step 10 — Get Free HTTPS (SSL Certificate)

SSH into your server:
```bash
ssh -i ~/.ssh/portfolio-key.pem ubuntu@13.233.45.67
```

Run these commands:
```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Get free SSL certificate (replace with your domain)
sudo certbot --nginx -d mihirbhawsar.com -d www.mihirbhawsar.com
```

Certbot will ask:
- **Email address** → enter your email (for renewal reminders)
- **Agree to terms?** → `A` then Enter
- **Share email with EFF?** → `N` then Enter

That's it! Certbot automatically:
- Gets a free certificate from Let's Encrypt
- Updates your Nginx config for HTTPS
- Sets up auto-renewal every 90 days

**Test:** Open `https://mihirbhawsar.com` — you should see the 🔒 padlock! ✅

---

---

# PART 5 — After Deployment

---

## How to Update Your Portfolio Later

Every time you change a file on your laptop, just re-run:
```bash
./deploy.sh
```

That's it. Changes go live in ~30 seconds.

---

## Test Your Contact Form

1. Go to your live site
2. Fill in the contact form and submit
3. Check your email — you should receive the message
4. If not: log in to **formspree.io** → your form → check "Submissions"

---

## Check Everything is Working

Open your site and verify:
- [ ] Portfolio loads at your domain or IP
- [ ] Dark/Light theme toggle works
- [ ] Resume download works (click "Download Resume")
- [ ] All project links open correctly
- [ ] Contact form submits and you get an email
- [ ] Site looks good on your phone (open on mobile)
- [ ] HTTPS padlock shows (after Step 10)

---

## Troubleshooting

**Site not loading after deploy?**
```bash
ssh -i ~/.ssh/portfolio-key.pem ubuntu@YOUR_IP
sudo nginx -t           # check for config errors
sudo systemctl status nginx  # check if nginx is running
```

**Permission denied when running deploy.sh?**
```bash
chmod +x deploy.sh
```

**SSH says "Permission denied"?**
```bash
chmod 400 ~/.ssh/portfolio-key.pem
```

**Resume not downloading?**
- Make sure `Mihir_Android_Resume.pdf` is in your project folder
- Re-run `./deploy.sh`

---

## Cost Summary

| Service | Cost |
|---------|------|
| AWS EC2 t2.micro | **Free** for 12 months (750 hrs/month) |
| SSL Certificate (Let's Encrypt) | **Free** forever |
| Domain name | ~₹800–1000/year (optional) |
| Formspree contact form | **Free** (up to 50 submissions/month) |

**After 12 months:** EC2 t2.micro costs ~$8–10/month. You can migrate to a cheaper VPS like **Hostinger VPS** (~₹200/month) or **DigitalOcean Droplet** ($4/month).

---

## Quick Reference — All Commands

```bash
# Run on your LAPTOP — deploy the portfolio
cd /path/to/Android_Portfolio
./deploy.sh

# SSH into your server
ssh -i ~/.ssh/portfolio-key.pem ubuntu@YOUR_EC2_IP

# Commands to run ON THE SERVER
sudo nginx -t                    # test nginx config
sudo systemctl reload nginx      # reload after config change
sudo systemctl status nginx      # check if nginx is running
sudo certbot renew --dry-run     # test SSL auto-renewal

# View nginx error logs (if something breaks)
sudo tail -f /var/log/nginx/error.log
```

---

*Built with Claude Code · © 2026 Mihir Bhawsar · Indore, India*
