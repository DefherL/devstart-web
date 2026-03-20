/* DevStart — main.js | Vanilla JS | Clean Code */

// ── Constantes ──
const COOKIE_KEY = 'devstart_cookie_pref';
const WA_NUMBER  = '5585999999999';
const WA_MSG     = encodeURIComponent('Olá! Vim pelo site da DevStart e gostaria de conversar sobre um projeto.');

// ── Ano dinâmico ──
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ── Navbar scroll ──
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });
}

// ── Menu hamburguer ──
function initHamburger() {
  const ham     = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  if (!ham || !navMenu) return;

  ham.addEventListener('click', () => {
    const isOpen = ham.getAttribute('aria-expanded') === 'true';
    ham.setAttribute('aria-expanded', String(!isOpen));
    navMenu.classList.toggle('open', !isOpen);
  });

  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      ham.setAttribute('aria-expanded', 'false');
      navMenu.classList.remove('open');
    });
  });
}

// ── Fade-up ao scroll ──
function initFadeUp() {
  const els = document.querySelectorAll('.fade-up');
  if (!els.length) return;

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
  }, { threshold: 0.12 });

  els.forEach(el => obs.observe(el));
}

// ── Contadores animados ──
function initCounters() {
  const counters = document.querySelectorAll('[data-target]');
  if (!counters.length) return;

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      animateCounter(e.target);
      obs.unobserve(e.target);
    });
  }, { threshold: 0.5 });

  counters.forEach(el => obs.observe(el));
}

function animateCounter(el) {
  const target = +el.dataset.target;
  const suffix = el.dataset.suffix || '';
  const duration = 1600;
  let start = null;

  const step = ts => {
    if (!start) start = ts;
    const pct  = Math.min((ts - start) / duration, 1);
    const ease = 1 - Math.pow(1 - pct, 3);
    el.textContent = Math.floor(ease * target) + suffix;
    if (pct < 1) requestAnimationFrame(step);
    else el.textContent = target + suffix;
  };

  requestAnimationFrame(step);
}

// ── Formulário de contato ──
function initForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn    = form.querySelector('button[type="submit"]');
    const status = document.getElementById('form-status');

    btn.disabled    = true;
    btn.textContent = 'Enviando...';

    // Substituir pelo FormSubmit ou EmailJS real
    await new Promise(r => setTimeout(r, 1400));

    status.className   = 'form__status form__status--ok';
    status.textContent = '✓ Mensagem enviada! Retorno em até 24h.';
    form.reset();

    btn.disabled    = false;
    btn.textContent = 'Enviar Mensagem →';
    setTimeout(() => { status.className = 'form__status'; }, 6000);
  });
}

// ── Cookies LGPD ──
function initCookies() {
  if (!localStorage.getItem(COOKIE_KEY)) {
    const bar = document.getElementById('cookie-bar');
    if (bar) bar.style.display = 'block';
  }
}

function acceptCookies() {
  localStorage.setItem(COOKIE_KEY, 'accepted');
  hideCookieBar();
}

function rejectCookies() {
  localStorage.setItem(COOKIE_KEY, 'rejected');
  hideCookieBar();
}

function hideCookieBar() {
  const bar = document.getElementById('cookie-bar');
  if (bar) bar.style.display = 'none';
}

// Expor para onclick no HTML
window.acceptCookies = acceptCookies;
window.rejectCookies = rejectCookies;

// ── WhatsApp links dinâmicos ──
function initWhatsApp() {
  const url = `https://wa.me/${WA_NUMBER}?text=${WA_MSG}`;
  document.querySelectorAll('.link-whatsapp').forEach(el => {
    el.setAttribute('href', url);
  });
}

// ── Inicializar tudo ──
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initHamburger();
  initFadeUp();
  initCounters();
  initForm();
  initCookies();
  initWhatsApp();
});