# Portfolio Website — Build Brief for Claude Code

## Overview
Build a **single-page portfolio website** for an Android Developer with Python/Django/Docker backend skills.
The site should be visually stunning, production-ready, and deployable on an AWS EC2 instance with a custom domain.

---

## Tech Stack to Use (Frontend)
- **HTML5 + CSS3 + Vanilla JavaScript** (single `index.html` file — no framework needed)
- **No build tools** — must run as static files directly (can be served via Nginx on AWS)
- **Google Fonts** — choose a bold display font + clean body font (NOT Inter or Roboto)
- **AOS.js** or **GSAP** for scroll animations
- **Typed.js** for typewriter effect in hero section

---

## Design Requirements

### Theme
- **Dark mode by default**, with a toggle to switch to light mode
- Dark: `#0d0d0f` background, `#00e5a0` (green) accent for Android, `#6c63ff` (purple) for Python/Django
- Light: `#f5f5f0` background, same accents
- Save theme preference in `localStorage`

### Fonts
- Display/heading: Something bold and techy (e.g. Syne, Clash Display, or Space Grotesk — pick whichest feels best)
- Body: Space Mono or DM Mono for code-feel sections, clean sans for paragraphs

### Animations & Effects
- **Hero**: Typewriter effect cycling through roles: `"Android Developer"`, `"Python Backend Dev"`, `"Django + Docker Engineer"`
- **Scroll reveal**: sections fade/slide in as user scrolls (use AOS.js)
- **Skill bars**: animated progress bars that fill on scroll
- **Project cards**: hover lift + glow effect + color accent line on top
- **Cursor**: custom cursor dot (optional but cool)
- **Particles or subtle grid background** in hero section
- **Smooth scroll** between sections

---

## Sections to Build

### 1. Navbar
- Logo: `<YourName />`  ← code-tag style
- Links: About · Skills · Projects · Certificates · Contact
- Dark/Light mode toggle button (sun/moon icon)
- **"Download Resume" button** — links to `/resume.pdf` (file hosted on same server)
- Sticky on scroll, hides on scroll down, shows on scroll up

### 2. Hero Section
- Big heading: `"Hi, I'm [Name]"`
- Typewriter subtitle cycling through roles (see above)
- Short tagline: one line about what you build
- Two CTA buttons:
  - `View My Work` → scrolls to Projects
  - `Contact Me` → scrolls to Contact
- Social icons row: GitHub, LinkedIn (open in new tab)

### 3. About Section
- Profile photo (round, with glowing border animation)
- 3–4 lines about yourself
- Quick stat cards: e.g. `X+ Projects`, `X+ Apps on Play Store`, `X+ Years Experience`

### 4. Skills Section
- Grouped into 3 categories:
  - **Android Development**: Kotlin, Java, Jetpack Compose, MVVM, Room DB, Retrofit, Android SDK
  - **Python Backend**: Python, Django, Django REST Framework, PostgreSQL, Celery, Redis
  - **DevOps & Tools**: Docker, Docker Compose, Nginx, Git, GitHub, Linux, Postman
- Each skill has an **animated progress bar with percentage** (e.g. Kotlin 90%, Python 85%, Docker 75%)
- Bars animate to their value when section scrolls into view

### 5. Projects Section
- Grid of **project cards** (2 or 3 per row on desktop, 1 on mobile)
- Each card contains:
  - Project name
  - Short description (2 lines)
  - Tech tags (colored chips)
  - Buttons: `GitHub` (links to repo) · `Live / Play Store` (if applicable)
  - Accent color on top border: green for Android, purple for Django, blue for Docker
- Hover effect: card lifts up + subtle glow

### 6. Certificates Section
- Grid of certificate cards
- Each card:
  - Certificate name
  - Issuing organization
  - Date
  - "View Certificate" button → opens certificate link in new tab
  - Optional: certificate image thumbnail

### 7. Contact Section
- Heading: `"Let's Build Something"`
- Contact form: Name, Email, Message, Send button
  - Form submits to **Formspree** (free, no backend needed) — replace with your Formspree endpoint
- Contact info row: email address, LinkedIn link, GitHub link
- All links open in new tab

### 8. Footer
- `© 2026 [Your Name] · Built with ❤️ · Indore, India`
- Social icons

---

## Resume & Assets

### Files to place in the project root:
```
/index.html
/resume.pdf          ← your actual resume file
/profile.jpg         ← your profile photo (square or portrait, min 400x400)
/certificates/
    cert1.jpg        ← certificate images (optional)
    cert2.jpg
```

### Resume Download
- Navbar button and hero CTA both link to `/resume.pdf` with `download` attribute:
  ```html
  <a href="/resume.pdf" download>Download Resume</a>
  ```

---

## Data to Fill In (placeholders — replace these)

```
NAME:           [Your Full Name]
TAGLINE:        "Building Android apps & scalable backends"
ABOUT:          [2–3 sentences about yourself]
EMAIL:          [your email]
GITHUB:         https://github.com/[yourusername]
LINKEDIN:       https://linkedin.com/in/[yourusername]
PLAY_STORE:     [link to your app if published]

PROJECTS:
  1. Name: [Project 1]
     Desc: [What it does]
     Tech: [Kotlin, Jetpack Compose, Room]
     GitHub: [link]
     Live: [link or null]

  2. Name: [Project 2]
     Desc: [What it does]
     Tech: [Django, DRF, PostgreSQL]
     GitHub: [link]
     Live: [link or null]

  (add more...)

SKILLS WITH PERCENTAGES:
  Kotlin: 90%
  Java: 80%
  Jetpack Compose: 85%
  Python: 85%
  Django: 80%
  Docker: 75%
  (adjust as you see fit)

CERTIFICATES:
  1. Name: [Certificate Name]
     Org:  [Google / Udemy / Coursera etc.]
     Date: [Month Year]
     Link: [URL]
  (add more...)

STATS:
  Projects: 10+
  Experience: 2+ Years
  Apps: 2+ (or however many)
```

---

## AWS Deployment Instructions (for Claude Code to also generate)

Generate a `deploy.sh` bash script and `nginx.conf` that:

1. **Nginx config** at `/etc/nginx/sites-available/portfolio`:
   - Serves `index.html` and static files from `/var/www/portfolio/`
   - Handles `/resume.pdf` directly
   - `gzip` compression enabled
   - Cache headers for assets (images, css, js)

2. **deploy.sh** script that:
   ```bash
   # Steps to automate:
   # 1. SSH into EC2 (user provides their EC2 IP and .pem key path)
   # 2. scp all files to /var/www/portfolio/ on the server
   # 3. Set correct permissions (www-data)
   # 4. Reload nginx
   ```

3. **SSL / HTTPS** setup notes:
   - Use **Certbot (Let's Encrypt)** for free SSL
   - Commands to run on the server after pointing domain DNS to EC2 IP:
     ```bash
     sudo apt install certbot python3-certbot-nginx
     sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
     ```

4. **Domain setup notes**:
   - Point your domain's **A record** to the EC2 public IP
   - Point **www CNAME** to the root domain
   - Wait 10–30 min for DNS propagation
   - Then run Certbot for HTTPS

---

## File Structure Claude Code Should Create

```
portfolio/
├── index.html          ← entire site (HTML + CSS + JS inline or linked)
├── style.css           ← main stylesheet (or inline in index.html)
├── script.js           ← animations, theme toggle, typed.js init
├── resume.pdf          ← (you upload this)
├── profile.jpg         ← (you upload this)
├── nginx.conf          ← nginx server block config
├── deploy.sh           ← deployment script for AWS EC2
└── README.md           ← how to deploy step by step
```

---

## Additional Notes for Claude Code

- **Mobile responsive** — must look great on phones (Android dev portfolio should work on Android!)
- Use **CSS Grid + Flexbox**, no CSS frameworks like Bootstrap
- All external links must have `target="_blank" rel="noopener noreferrer"`
- Images should be **lazy loaded** (`loading="lazy"`)
- Add **meta tags** for SEO: title, description, og:image
- The contact form uses **Formspree** — placeholder action URL: `https://formspree.io/f/REPLACE_WITH_YOUR_ID`
- Code should be **clean and commented** so it's easy to update content later

---

## How to Use This File

1. Share this file with **Claude Code** in your terminal
2. Also upload: `resume.pdf`, `profile.jpg`, any certificate images
3. Tell Claude Code: *"Build the portfolio website described in PORTFOLIO_BRIEF.md"*
4. Claude Code will generate all files
5. Follow the `README.md` it generates to deploy on your AWS EC2

---
*Brief created for: Android Developer | Python · Django · Docker | Indore, India*
