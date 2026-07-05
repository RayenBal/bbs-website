/**
 * BBS — main.js
 * Navigation, scroll effects, animations, contact form
 */

/* ── Navigation ─────────────────────────────────────── */
function initNav() {
  const nav    = document.getElementById('site-nav');
  const toggle = document.getElementById('nav-toggle');
  const menu   = document.getElementById('nav-menu');
  if (!nav) return;

  const SCROLL_THRESHOLD = 60;
  const isLightPage = nav.dataset.navLight === 'true';

  function updateNav() {
    const scrolled = window.scrollY > SCROLL_THRESHOLD;
    nav.classList.toggle('is-scrolled', scrolled && !isLightPage);
    nav.classList.toggle('is-light', isLightPage || (scrolled && isLightPage));
  }

  updateNav();
  window.addEventListener('scroll', updateNav, { passive: true });

  // Mobile hamburger
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('is-open');
      toggle.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });

    // Close menu on nav link click
    menu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menu.classList.remove('is-open');
        toggle.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  // Mark active link
  const path = window.location.pathname.split('/').pop() || 'index.html';
  nav.querySelectorAll('[data-nav-href]').forEach(link => {
    if (link.getAttribute('data-nav-href') === path) link.classList.add('is-active');
  });
}

/* ── Scroll reveal ───────────────────────────────────── */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  if (!window.IntersectionObserver) {
    els.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => observer.observe(el));
}

/* ── Animated counter (stats strip) ─────────────────── */
function animateCounter(el) {
  const target = parseInt(el.dataset.count, 10);
  const duration = 1400;
  const start = performance.now();

  function step(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = el.dataset.prefix + Math.floor(eased * target) + (el.dataset.suffix || '');
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function initStats() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  if (!window.IntersectionObserver) {
    counters.forEach(el => {
      el.textContent = (el.dataset.prefix || '') + el.dataset.count + (el.dataset.suffix || '');
    });
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

/* ── Smooth anchor links ─────────────────────────────── */
function initSmoothLinks() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const navHeight = document.getElementById('site-nav')?.offsetHeight || 0;
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ── Contact form ────────────────────────────────────── */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const submitBtn = form.querySelector('[type="submit"]');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const data = Object.fromEntries(new FormData(form));

    // Basic validation
    const required = form.querySelectorAll('[required]');
    let valid = true;
    required.forEach(field => {
      field.classList.toggle('is-invalid', !field.value.trim());
      if (!field.value.trim()) valid = false;
    });
    if (!valid) return;

    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = i18n ? i18n.t('contact.sending') : 'Sending…';

    // Replace with your form backend (Formspree, Netlify Forms, etc.)
    // For demo: simulate a short delay then show success
    await new Promise(r => setTimeout(r, 1200));

    form.innerHTML = `
      <div style="text-align:center; padding: 3rem 2rem;">
        <div style="width:56px;height:56px;border-radius:50%;background:rgba(27,58,92,0.08);display:flex;align-items:center;justify-content:center;margin:0 auto 1.25rem;">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1B3A5C" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
        <h3 style="font-family:'Barlow',sans-serif;font-size:1.5rem;font-weight:700;color:#1B3A5C;margin-bottom:0.75rem;">Message Received</h3>
        <p style="color:#6B7A8D;line-height:1.65;">Thank you for reaching out. We will be in touch within one business day.</p>
      </div>`;
  });

  // Live validation on blur
  form.querySelectorAll('[required]').forEach(field => {
    field.addEventListener('blur', () => {
      field.classList.toggle('is-invalid', !field.value.trim());
    });
    field.addEventListener('input', () => {
      if (field.value.trim()) field.classList.remove('is-invalid');
    });
  });
}

/* ── Init ────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  if (typeof i18n !== 'undefined') i18n.init();
  initNav();
  initReveal();
  initStats();
  initSmoothLinks();
  initContactForm();
});
