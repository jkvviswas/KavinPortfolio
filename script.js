/* ============================================================
   KAVIN PRANAV JK — PORTFOLIO SCRIPT
   ============================================================ */

"use strict";

/* ── CUSTOM CURSOR ─────────────────────────────────────────── */
const cursorDot  = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');

let mouseX = 0, mouseY = 0;
let ringX = 0, ringY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.left  = mouseX + 'px';
  cursorDot.style.top   = mouseY + 'px';
});

(function animateCursor() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  cursorRing.style.left = ringX + 'px';
  cursorRing.style.top  = ringY + 'px';
  requestAnimationFrame(animateCursor);
})();

document.querySelectorAll('a, button, .glass-card, .service-card, .project-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursorRing.style.width  = '54px';
    cursorRing.style.height = '54px';
    cursorRing.style.opacity = '0.7';
  });
  el.addEventListener('mouseleave', () => {
    cursorRing.style.width  = '36px';
    cursorRing.style.height = '36px';
    cursorRing.style.opacity = '0.5';
  });
});

/* ── NAVBAR ────────────────────────────────────────────────── */
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  // Scrolled style
  if (window.scrollY > 30) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Active link
  let current = '';
  sections.forEach(section => {
    const sTop = section.offsetTop - 100;
    if (window.scrollY >= sTop) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });

  // Back to top
  const btn = document.getElementById('backToTop');
  if (window.scrollY > 400) {
    btn.classList.add('visible');
  } else {
    btn.classList.remove('visible');
  }
});

/* ── HAMBURGER MENU ────────────────────────────────────────── */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  if (mobileMenu.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

/* ── SMOOTH SCROLL ─────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'));
      const top = target.offsetTop - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ── TYPING ANIMATION ──────────────────────────────────────── */
const typingEl = document.getElementById('typingText');
const roles = ['Video Editor', 'Content Strategist', 'Growth Creator'];
let rIdx = 0, charIdx = 0, deleting = false;

function type() {
  const current = roles[rIdx];
  if (!deleting) {
    typingEl.textContent = current.slice(0, charIdx + 1);
    charIdx++;
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(type, 1800);
      return;
    }
  } else {
    typingEl.textContent = current.slice(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) {
      deleting = false;
      rIdx = (rIdx + 1) % roles.length;
    }
  }
  setTimeout(type, deleting ? 60 : 90);
}
type();

/* ── SCROLL REVEAL ─────────────────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const delay = el.dataset.delay || 0;
      setTimeout(() => { el.classList.add('visible'); }, parseInt(delay));
      revealObserver.unobserve(el);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));

/* ── SKILL BAR ANIMATION ───────────────────────────────────── */
const skillBars = document.querySelectorAll('.skill-bar');
let skillsAnimated = false;

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !skillsAnimated) {
      skillsAnimated = true;
      skillBars.forEach((bar, i) => {
        const width = bar.dataset.width;
        setTimeout(() => {
          bar.style.width = width + '%';
        }, i * 120);
      });
      skillObserver.disconnect();
    }
  });
}, { threshold: 0.3 });

const skillsSection = document.getElementById('skills');
if (skillsSection) skillObserver.observe(skillsSection);

/* ── THEME TOGGLE ──────────────────────────────────────────── */
const themeToggle = document.getElementById('themeToggle');
const themeIcon   = document.getElementById('themeIcon');
const html        = document.documentElement;

function applyTheme(theme) {
  html.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  if (theme === 'light') {
    themeIcon.className = 'fas fa-moon';
  } else {
    themeIcon.className = 'fas fa-sun';
  }
}

const savedTheme = localStorage.getItem('theme') || 'dark';
applyTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
});

/* ── CONTACT FORM ──────────────────────────────────────────── */
function submitForm() {
  const name    = document.getElementById('formName').value.trim();
  const email   = document.getElementById('formEmail').value.trim();
  const message = document.getElementById('formMessage').value.trim();

  if (!name || !email || !message) {
    shakeForm();
    return;
  }
  if (!isValidEmail(email)) {
    shakeForm();
    return;
  }

  const btn = document.querySelector('.contact-form .btn-primary');
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
  btn.style.pointerEvents = 'none';

  setTimeout(() => {
    document.getElementById('contactForm').style.display = 'none';
    const success = document.getElementById('formSuccess');
    success.classList.add('show');
  }, 1200);
}

function shakeForm() {
  const form = document.querySelector('.contact-form');
  form.style.animation = 'shake 0.4s ease';
  setTimeout(() => { form.style.animation = ''; }, 500);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* ── DOWNLOAD PORTFOLIO ────────────────────────────────────── */
function downloadPortfolio(e) {
  e.preventDefault();

  // Generate a simple PDF-like text file as portfolio
  const content = `KAVIN PRANAV JK — PORTFOLIO
================================

Role: Video Editor & Content Strategist
Email: jk.kavinpranav@gmail.com
Phone: +91 8056844455
Location: Vellore, Tamil Nadu, India
Education: B.Tech Computer Science — VIT, Vellore (2025–2029)

TAGLINE
-------
I craft high-impact videos, build engaging content,
and turn attention into growth.

SKILLS
------
• DaVinci Resolve — 90%
• Colour Grading — 85%
• Sound Design — 80%
• Video Composition — 85%
• Short-form Content — 90%
• Audience Retention — 85%
• Storytelling — 88%
• Content Strategy — 85%
• Social Media Growth — 80%

SERVICES
--------
1. Short-form Video Editing (Reels, Shorts)
2. Long-form Video Editing (YouTube)
3. Colour Grading
4. Sound Design
5. Content Strategy
6. Social Media Growth

PROJECTS
--------
• Fitness Brand Growth Edits — 100K+ Views, 5K+ Followers Gained
• Viral Reels Strategy — 3 Viral Reels, 50K+ Avg Reach
• Long-form YouTube Production — 10+ Videos, 2h+ Content
• Personal Brand Buildout — 0 → 10K Followers, 15% Engagement

GROWTH JOURNEY
--------------
2023 → Started Video Editing
2024 → Worked on Real Client Content
2025 → Focus on Content Strategy & Growth
2025 → Scaling Personal Brand + Client Work

CONNECT
-------
Email: jk.kavinpranav@gmail.com
Phone: +91 8056844455
Instagram: instagram.com
YouTube: youtube.com
LinkedIn: linkedin.com
Portfolio: drive.google.com

© 2025 Kavin Pranav JK — All Rights Reserved`;

  const blob = new Blob([content], { type: 'text/plain' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = 'Kavin_Pranav_JK_Portfolio.txt';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  // Button feedback
  const btn = document.getElementById('downloadPortfolio');
  const originalHTML = btn.innerHTML;
  btn.innerHTML = '<i class="fas fa-check"></i> <span>Downloaded!</span>';
  btn.style.borderColor = 'var(--green)';
  btn.style.color = 'var(--green)';
  setTimeout(() => {
    btn.innerHTML = originalHTML;
    btn.style.borderColor = '';
    btn.style.color = '';
  }, 2500);
}

/* ── SHAKE KEYFRAME (injected) ─────────────────────────────── */
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20% { transform: translateX(-8px); }
    40% { transform: translateX(8px); }
    60% { transform: translateX(-6px); }
    80% { transform: translateX(6px); }
  }
`;
document.head.appendChild(shakeStyle);

/* ── HERO PARALLAX (subtle) ────────────────────────────────── */
const orbs = document.querySelectorAll('.glow-orb');
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  orbs.forEach((orb, i) => {
    const speed = 0.05 + i * 0.03;
    orb.style.transform = `translateY(${scrolled * speed}px)`;
  });
});

/* ── HOVER GLOW ON CARDS ───────────────────────────────────── */
document.querySelectorAll('.glass-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty('--mouse-x', x + '%');
    card.style.setProperty('--mouse-y', y + '%');
  });
});

/* ── INIT ──────────────────────────────────────────────────── */
console.log('%c< JK /> Portfolio Loaded', 'color: #ff2a5f; font-size: 16px; font-weight: bold;');
console.log('%cKavin Pranav JK — Video Editor & Content Strategist', 'color: #888;');
document.querySelectorAll('.phone-frame').forEach(frame => {
  const video = frame.querySelector('video');
  if (!video) return;

  video.pause();
  video.currentTime = 0;

  frame.addEventListener('mouseenter', () => {
    video.play();
  });

  frame.addEventListener('mouseleave', () => {
    video.pause();
    video.currentTime = 0;
  });
});