/* ============================================================
   script.js — Mihir Bhawsar Portfolio
   ============================================================ */

/* ── Theme Toggle ── */
(function initTheme() {
  const saved = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
})();

const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next    = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  // Keep aria-label accurate so screen readers know what clicking will do
  themeToggle.setAttribute('aria-label',
    next === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
  );
});

/* ── Custom Cursor ── */
const cursor         = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');

let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.1;
  followerY += (mouseY - followerY) * 0.1;
  cursorFollower.style.left = followerX + 'px';
  cursorFollower.style.top  = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

/* ── Navbar: hide on scroll down, show on scroll up ── */
const navbar     = document.getElementById('navbar');
let lastScrollY  = 0;

window.addEventListener('scroll', () => {
  const currentY = window.scrollY;
  if (currentY > lastScrollY && currentY > 80) {
    navbar.classList.add('hidden');
  } else {
    navbar.classList.remove('hidden');
  }
  lastScrollY = currentY;
}, { passive: true });

/* ── Hamburger Mobile Menu ── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  hamburger.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
});

// Close menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

/* ── Hero Particle Canvas ── */
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let particles = [];
  const COUNT = 70;
  const MAX_DIST = 130;

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  function rand(min, max) { return Math.random() * (max - min) + min; }

  function createParticle() {
    return {
      x:  rand(0, canvas.width),
      y:  rand(0, canvas.height),
      vx: rand(-0.3, 0.3),
      vy: rand(-0.3, 0.3),
      r:  rand(1, 2.5),
      // alternate between green and purple dots
      hue: Math.random() > 0.6 ? 'green' : 'purple',
      opacity: rand(0.2, 0.55),
    };
  }

  for (let i = 0; i < COUNT; i++) particles.push(createParticle());

  function isDark() {
    return document.documentElement.getAttribute('data-theme') !== 'light';
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Update & draw dots
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width)  p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

      const color = isDark()
        ? (p.hue === 'green' ? `rgba(0, 229, 160, ${p.opacity})` : `rgba(108, 99, 255, ${p.opacity})`)
        : (p.hue === 'green' ? `rgba(0, 158, 114, ${p.opacity * 0.7})` : `rgba(76, 63, 207, ${p.opacity * 0.7})`);

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    });

    // Draw connecting lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx   = particles[i].x - particles[j].x;
        const dy   = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < MAX_DIST) {
          const alpha = (1 - dist / MAX_DIST) * 0.15;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = isDark()
            ? `rgba(0, 229, 160, ${alpha})`
            : `rgba(76, 63, 207, ${alpha * 0.6})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  }
  draw();
})();

/* ── Typed.js Typewriter ── */
(function initTyped() {
  const el = document.getElementById('typed-text');
  if (!el || typeof Typed === 'undefined') return;

  new Typed('#typed-text', {
    strings: [
      'Android Developer.',
      'Python Backend Dev.',
      'Django + Docker Engineer.',
      'SDE-2 @ Systango.',
    ],
    typeSpeed:   50,
    backSpeed:   30,
    backDelay:   1600,
    startDelay:  800,
    loop:        true,
    showCursor:  false,
  });
})();

/* ── AOS Scroll Animations ── */
document.addEventListener('DOMContentLoaded', () => {
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration:   700,
      easing:     'ease-out-cubic',
      once:       true,
      offset:     60,
    });
  }
});

/* ── Skill Bars — animate on scroll into view ── */
(function initSkillBars() {
  const fills = document.querySelectorAll('.skill-fill');
  if (!fills.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill  = entry.target;
        const width = fill.dataset.width;
        // Small delay so it feels intentional
        setTimeout(() => {
          fill.style.width = width + '%';
        }, 200);
        observer.unobserve(fill);
      }
    });
  }, { threshold: 0.3 });

  fills.forEach(fill => observer.observe(fill));
})();

/* ── Smooth Scroll for internal anchors ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = parseInt(getComputedStyle(document.documentElement)
      .getPropertyValue('--navbar-height')) || 68;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ── Contact form feedback (visual only — Formspree handles submission) ── */
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const btn = form.querySelector('button[type="submit"]');
    const original = btn.innerHTML;
    btn.innerHTML = 'Sending...';
    btn.disabled  = true;

    try {
      const data = new FormData(form);
      const res  = await fetch(form.action, {
        method:  'POST',
        body:    data,
        headers: { Accept: 'application/json' },
      });

      if (res.ok) {
        btn.innerHTML = 'Message Sent ✓';
        btn.style.background = '#00e5a0';
        form.reset();
        window._announce?.('Message sent successfully. I will get back to you soon.');
        setTimeout(() => {
          btn.innerHTML = original;
          btn.style.background = '';
          btn.disabled = false;
        }, 3500);
      } else {
        throw new Error('Server error');
      }
    } catch {
      btn.innerHTML = 'Failed — try email directly';
      btn.style.background = '#ff6b6b';
      window._announce?.('Message failed to send. Please email Mihirbhawsardev@gmail.com directly.');
      setTimeout(() => {
        btn.innerHTML = original;
        btn.style.background = '';
        btn.disabled = false;
      }, 3500);
    }
  });
}

/* ── Active nav highlight on scroll ── */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-links a[href^="#"]');
  if (!sections.length || !links.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(link => {
          link.style.color = '';
          if (link.getAttribute('href') === '#' + entry.target.id) {
            const isLight = document.documentElement.getAttribute('data-theme') === 'light';
            link.style.color = isLight ? 'var(--purple)' : 'var(--green)';
          }
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => observer.observe(s));
})();

/* ── Experience Tabs ── */
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    const pane = document.getElementById(btn.dataset.tab);
    if (pane) {
      pane.classList.add('active');
      pane.focus({ preventScroll: true }); // move focus to panel for keyboard users
    }
  });
});

/* ── School History Toggle ── */
const schoolToggle  = document.getElementById('schoolToggle');
const schoolEntries = document.getElementById('schoolEntries');
if (schoolToggle && schoolEntries) {
  schoolToggle.addEventListener('click', () => {
    const isOpen = schoolEntries.classList.toggle('open');
    schoolToggle.querySelector('span').textContent =
      isOpen ? '− Hide school history' : '+ Show school history';
    schoolToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
}

/* ── Mark all decorative SVGs as hidden from screen readers ── */
document.querySelectorAll('svg').forEach(svg => {
  // Only mark as decorative if no explicit accessible label is set
  if (!svg.getAttribute('aria-label') && !svg.getAttribute('role')) {
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false'); // IE/Edge fix
  }
});

/* ── Announce page region to screen readers on load ── */
(function announcePageLoad() {
  const liveRegion = document.createElement('div');
  liveRegion.setAttribute('aria-live', 'polite');
  liveRegion.setAttribute('aria-atomic', 'true');
  liveRegion.className = 'sr-only';
  document.body.appendChild(liveRegion);
  // Used by contact form to announce submit results
  window._announce = (msg) => {
    liveRegion.textContent = '';
    requestAnimationFrame(() => { liveRegion.textContent = msg; });
  };
})();
