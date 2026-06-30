/**
 * Portfolio Adya Handika — script.js
 * Picto-inspired template
 * Features: navbar, mobile menu, scroll reveal, skill bars, active nav, contact form
 */

// ============================================================
//  NAVBAR — scroll effect & active link tracking
// ============================================================
const navbar   = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function onScroll() {
  // Scrolled class for shadow
  navbar.classList.toggle('scrolled', window.scrollY > 20);

  // Active nav link
  let current = '';
  const offset = window.innerHeight * 0.35;

  sections.forEach(sec => {
    if (window.scrollY + offset >= sec.offsetTop) {
      current = sec.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll(); // run once on load

// ============================================================
//  MOBILE MENU
// ============================================================
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const mobLinks   = document.querySelectorAll('.mob-link');

hamburger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

mobLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// Close menu on outside click
document.addEventListener('click', e => {
  if (!navbar.contains(e.target)) {
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('open');
    document.body.style.overflow = '';
  }
});

// ============================================================
//  SMOOTH SCROLL
// ============================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const top = target.offsetTop - (parseInt(getComputedStyle(document.documentElement)
                .getPropertyValue('--nav-h')) || 72);
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// ============================================================
//  SCROLL REVEAL — IntersectionObserver
// ============================================================
function initReveal() {
  // Mark elements to reveal
  const toReveal = [
    { selector: '.hero-text',       cls: 'reveal' },
    { selector: '.hero-visual',     cls: 'reveal' },
    { selector: '.about-left',      cls: 'reveal-left' },
    { selector: '.about-right',     cls: 'reveal-right' },
    { selector: '.stats-row',       cls: 'reveal' },
    { selector: '.service-card',    cls: 'reveal' },
    { selector: '.skills-section',  cls: 'reveal' },
    { selector: '.work-card',       cls: 'reveal' },
    { selector: '.testi-card',      cls: 'reveal' },
    { selector: '.contact-left',    cls: 'reveal-left' },
    { selector: '.contact-right',   cls: 'reveal-right' },
    { selector: '.section-label',   cls: 'reveal' },
  ];

  toReveal.forEach(({ selector, cls }) => {
    document.querySelectorAll(selector).forEach(el => {
      el.classList.add(cls);
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
    observer.observe(el);
  });
}

// ============================================================
//  SKILL BARS — animate width on scroll into view
// ============================================================
function initSkillBars() {
  const fills = document.querySelectorAll('.skill-fill');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const width  = target.getAttribute('data-width') || '0';
        // Small delay to let the reveal animation happen first
        setTimeout(() => {
          target.style.width = width + '%';
        }, 200);
        observer.unobserve(target);
      }
    });
  }, { threshold: 0.5 });

  fills.forEach(fill => observer.observe(fill));
}

// ============================================================
//  CONTACT FORM — basic validation & submit feedback
// ============================================================
function initContactForm() {
  const form   = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    const name    = document.getElementById('f-name').value.trim();
    const email   = document.getElementById('f-email').value.trim();
    const message = document.getElementById('f-msg').value.trim();

    // Simple validation
    if (!name || !email || !message) {
      status.textContent = '⚠ Mohon isi semua field yang wajib diisi.';
      status.className   = 'form-status error';
      return;
    }

    // Email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      status.textContent = '⚠ Format email tidak valid.';
      status.className   = 'form-status error';
      return;
    }

    // Simulate sending (no backend)
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent  = 'Sending...';
    btn.disabled     = true;

    setTimeout(() => {
      status.textContent = '✓ Pesan berhasil dikirim! Saya akan segera menghubungi kamu.';
      status.className   = 'form-status success';
      form.reset();
      btn.textContent = 'Send Message →';
      btn.disabled    = false;

      setTimeout(() => { status.textContent = ''; status.className = 'form-status'; }, 5000);
    }, 1200);
  });
}

// ============================================================
//  TICKER — duplicate for seamless loop
// ============================================================
function initTicker() {
  const ticker = document.querySelector('.ticker');
  if (!ticker) return;
  // Already duplicated in HTML; ensure animation is smooth
  ticker.style.animationDuration = '22s';
}

// ============================================================
//  NUMBER COUNTER ANIMATION for stats
// ============================================================
function animateCounter(el, target, suffix) {
  let start = 0;
  const duration = 1400;
  const step = 16;
  const increment = target / (duration / step);

  const timer = setInterval(() => {
    start += increment;
    if (start >= target) {
      el.textContent = target + suffix;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start) + suffix;
    }
  }, step);
}

function initCounters() {
  const statsRow = document.querySelector('.stats-row');
  if (!statsRow) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.stat-num').forEach(el => {
          const full = el.textContent.trim();           // e.g. "6+"
          const num  = parseInt(full);
          const suf  = full.replace(/\d/g, '');         // "+" or "%"
          el.textContent = '0' + suf;
          animateCounter(el, num, suf);
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  observer.observe(statsRow);
}

// ============================================================
//  BACK TO TOP visibility
// ============================================================
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.style.opacity = window.scrollY > 400 ? '1' : '0.3';
  }, { passive: true });
}

// ============================================================
//  DARK MODE TOGGLE
// ============================================================
function initThemeToggle() {
  const btn  = document.getElementById('theme-toggle');
  const html = document.documentElement;
  if (!btn) return;

  // Apply saved preference or system preference on load
  const saved  = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initial = saved || (prefersDark ? 'dark' : 'light');
  html.setAttribute('data-theme', initial);

  btn.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next    = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });

  // Sync with system preference changes (if no manual override)
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    if (!localStorage.getItem('theme')) {
      html.setAttribute('data-theme', e.matches ? 'dark' : 'light');
    }
  });
}

// ============================================================
//  INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initReveal();
  initSkillBars();
  initContactForm();
  initTicker();
  initCounters();
  initBackToTop();
});
