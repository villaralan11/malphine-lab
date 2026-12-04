/* Malphine Lab — interacciones (rediseño v3) */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ---- Preloader ---- */
const preloader = document.querySelector('#preloader');
const hidePreloader = () => document.body.classList.add('is-loaded');
if (preloader) {
  window.addEventListener('load', () => setTimeout(hidePreloader, 350));
  setTimeout(hidePreloader, 2200); // por si load tarda demasiado
}

/* ---- Menú móvil ---- */
const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
const closeMenu = () => {
  menuToggle?.setAttribute('aria-expanded', 'false');
  mobileMenu?.classList.remove('is-open');
  document.body.classList.remove('no-scroll');
};
menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  mobileMenu?.classList.toggle('is-open', !isOpen);
  document.body.classList.toggle('no-scroll', !isOpen);
});
document.querySelectorAll('.mobile-menu a').forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

/* ---- Header fijo ---- */
const header = document.querySelector('.site-header');
const onScrollHeader = () => header?.classList.toggle('is-stuck', window.scrollY > 60);
window.addEventListener('scroll', onScrollHeader, { passive: true });
onScrollHeader();

/* ---- Link activo en la navegación ---- */
const navLinks = [...document.querySelectorAll('.desktop-nav a')];
const sections = navLinks.map((a) => document.querySelector(a.hash)).filter(Boolean);
if ('IntersectionObserver' in window && sections.length) {
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((a) => a.classList.toggle('is-active', a.hash === `#${entry.target.id}`));
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach((s) => navObserver.observe(s));
}

/* ---- Barra de progreso de scroll ---- */
const progressBar = document.querySelector('#scroll-progress-bar');
const updateScrollProgress = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  if (progressBar) progressBar.style.width = `${progress}%`;
};
window.addEventListener('scroll', updateScrollProgress, { passive: true });
updateScrollProgress();

/* ---- Parallax del hero + spotlight ---- */
const heroSection = document.querySelector('.hero');
const heroSpot = document.querySelector('#hero-spot');
if (heroSection && !reduceMotion) {
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      if (y < window.innerHeight * 1.2) heroSection.style.setProperty('--hero-shift', `${y * 0.18}px`);
      ticking = false;
    });
  }, { passive: true });
}
if (heroSection && heroSpot && finePointer && !reduceMotion) {
  heroSection.addEventListener('mousemove', (e) => {
    const rect = heroSection.getBoundingClientRect();
    heroSpot.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    heroSpot.style.setProperty('--my', `${e.clientY - rect.top}px`);
  });
}

/* ---- Plan preseleccionado ---- */
document.querySelectorAll('[data-plan]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const sel = document.querySelector('select[name=project]');
    if (sel) sel.value = btn.dataset.plan;
  });
});

/* ---- Video ambiental: reproducir solo cuando es visible ---- */
const ambientVideo = document.querySelector('.ambient-video');
if (ambientVideo && 'IntersectionObserver' in window) {
  const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) ambientVideo.play().catch(() => {});
      else ambientVideo.pause();
    });
  }, { threshold: 0.25 });
  videoObserver.observe(ambientVideo);
}

/* ---- Formulario (mailto) ---- */
const form = document.querySelector('#quote-form');
const status = document.querySelector('#form-status');
form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const name = String(data.get('name') || '').trim();
  const email = String(data.get('email') || '').trim();
  const business = String(data.get('business') || '').trim();
  const project = String(data.get('project') || 'proyecto web').trim();
  const message = String(data.get('message') || '').trim();
  const subject = encodeURIComponent(`Solicitud de cotización — ${business || name}`);
  const body = encodeURIComponent(`Hola Malphine Lab,\n\nSoy ${name} (${email})${business ? ` de ${business}` : ''}.\n\nTipo de proyecto: ${project}\n\n${message || 'Me gustaría conocer más sobre sus servicios.'}\n\nGracias.`);
  if (status) status.textContent = 'Abriendo tu correo… si no se abre, escríbenos a hola@malphinelab.mx';
  window.location.href = `mailto:hola@malphinelab.mx?subject=${subject}&body=${body}`;
  setTimeout(() => { if (status) status.textContent = 'Tu solicitud está lista para enviar en tu app de correo.'; }, 600);
});

/* ---- Reveal on scroll con stagger ---- */
const revealTargets = document.querySelectorAll('.service-card, .process-item, .project-card, details, .package, .hero-chips li');
if ('IntersectionObserver' in window && !reduceMotion) {
  const groups = new Map();
  revealTargets.forEach((el) => {
    const parent = el.parentElement;
    if (!groups.has(parent)) groups.set(parent, 0);
    const index = groups.get(parent);
    groups.set(parent, index + 1);
    el.style.transitionDelay = `${Math.min(index * 70, 350)}ms`;
  });
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.08 });
  revealTargets.forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(22px)';
    el.style.transition = 'opacity .7s ease, transform .7s var(--ease)';
    revealObserver.observe(el);
  });
  const revealStyle = document.createElement('style');
  revealStyle.textContent = '.is-visible{opacity:1!important;transform:translateY(0)!important}';
  document.head.appendChild(revealStyle);
}

/* ---- Tilt sutil en tarjetas ---- */
if (finePointer && !reduceMotion) {
  document.querySelectorAll('.project-card, .package').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -3.2;
      const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 3.2;
      card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
}

/* ---- Año dinámico ---- */
const yearEl = document.querySelector('#year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
