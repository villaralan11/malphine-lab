const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');

function closeMenu() {
  if (!menu || !nav) return;
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Abrir menú');
  menu.textContent = '☰';
}

menu?.addEventListener('click', () => {
  const open = !nav.classList.contains('open');
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  menu.textContent = open ? '×' : '☰';
});

nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

document.addEventListener('click', (event) => {
  if (nav?.classList.contains('open') && !event.target.closest('.header')) closeMenu();
});

const revealElements = document.querySelectorAll('.reveal');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if ('IntersectionObserver' in window && !reduceMotion) {
  document.documentElement.classList.add('reveal-ready');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add('visible'));
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const heroVideo = document.querySelector('#hero-video');
const videoToggle = document.querySelector('#video-toggle');

function syncVideoToggle() {
  if (!heroVideo || !videoToggle) return;
  const paused = heroVideo.paused;
  videoToggle.setAttribute('aria-label', paused ? 'Reproducir video' : 'Pausar video');
  videoToggle.querySelector('.video-toggle-icon').textContent = paused ? '▶' : 'Ⅱ';
  videoToggle.querySelector('.video-toggle-text').textContent = paused ? 'Reproducir' : 'Pausar';
}

if (heroVideo) {
  if (reduceMotion) {
    heroVideo.removeAttribute('autoplay');
    heroVideo.pause();
  } else {
    heroVideo.play().catch(() => {});
  }
  heroVideo.addEventListener('play', syncVideoToggle);
  heroVideo.addEventListener('pause', syncVideoToggle);
  syncVideoToggle();
}

videoToggle?.addEventListener('click', async () => {
  if (!heroVideo) return;
  if (heroVideo.paused) {
    try {
      await heroVideo.play();
    } catch {
      syncVideoToggle();
    }
  } else {
    heroVideo.pause();
  }
});

const form = document.querySelector('#quote-form');
const projectType = document.querySelector('#project-type');
const websiteField = document.querySelector('#website-field');
const formNote = document.querySelector('#form-note');
const copyButton = document.querySelector('#copy-request');
const whatsappButton = document.querySelector('#whatsapp-request');
const requestPreview = document.querySelector('#request-preview');
const contactEmail = 'villaralan11@gmail.com';
const whatsappNumber = '525660490358';

function syncWebsiteField() {
  if (!websiteField || !projectType) return;
  websiteField.hidden = projectType.value !== 'Rediseño de sitio existente';
}

projectType?.addEventListener('change', syncWebsiteField);
syncWebsiteField();

document.querySelectorAll('[data-service]').forEach((link) => {
  link.addEventListener('click', () => {
    if (!projectType) return;
    projectType.value = link.dataset.service;
    projectType.dispatchEvent(new Event('change', { bubbles: true }));
  });
});

function setFormNote(message, state = '') {
  if (!formNote) return;
  formNote.textContent = message;
  formNote.dataset.state = state;
}

function getRequest() {
  const data = new FormData(form);
  const value = (name, fallback = 'No especificado') => {
    const current = String(data.get(name) || '').trim();
    return current || fallback;
  };
  const business = value('business', 'Proyecto nuevo');
  const website = projectType?.value === 'Rediseño de sitio existente'
    ? value('website', 'No proporcionado')
    : 'No aplica';

  return {
    subject: `Solicitud de cotización — ${business}`,
    body: [
      'Solicitud de cotización — Malphine Project',
      '',
      `Nombre: ${value('name')}`,
      `Correo: ${value('email')}`,
      `Teléfono: ${value('phone', 'No proporcionado')}`,
      `Negocio: ${business}`,
      `Tipo de proyecto: ${value('type')}`,
      `Sitio web actual: ${website}`,
      `Presupuesto: ${value('budget')}`,
      `Fecha estimada: ${value('timeline')}`,
      '',
      'Detalles:',
      value('details'),
      '',
      'Permiso de contacto: Sí'
    ].join('\n')
  };
}

function validateRequest() {
  if (form.reportValidity()) return true;
  setFormNote('Completa los campos obligatorios y acepta el aviso de privacidad para continuar.', 'error');
  return false;
}

function showManualCopy(text) {
  if (!requestPreview) return;
  requestPreview.value = text;
  requestPreview.hidden = false;
  requestPreview.focus();
  requestPreview.select();
  setFormNote('Tu navegador no permitió copiar automáticamente. El texto quedó seleccionado; cópialo con Ctrl+C o desde el menú de tu dispositivo.', 'error');
}

form?.addEventListener('input', () => {
  if (!requestPreview?.hidden) {
    requestPreview.hidden = true;
    requestPreview.value = '';
  }
});

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!validateRequest()) return;

  const request = getRequest();
  const gmailUrl = 'https://mail.google.com/mail/?view=cm&fs=1'
    + `&to=${encodeURIComponent(contactEmail)}`
    + `&su=${encodeURIComponent(request.subject)}`
    + `&body=${encodeURIComponent(request.body)}`;

  setFormNote('Abriendo Gmail con tu solicitud lista. Revisa el mensaje y presiona “Enviar”.', 'success');
  window.open(gmailUrl, '_blank', 'noopener');
});

whatsappButton?.addEventListener('click', () => {
  if (!validateRequest()) return;

  const request = getRequest();
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(request.body)}`;

  setFormNote('Abriendo WhatsApp con tu solicitud personalizada. Revisa el mensaje y presiona “Enviar”.', 'success');
  window.open(whatsappUrl, '_blank', 'noopener');
});

copyButton?.addEventListener('click', async () => {
  if (!validateRequest()) return;
  const request = getRequest();

  try {
    if (!navigator.clipboard || !window.isSecureContext) {
      throw new Error('Clipboard API no disponible');
    }
    await navigator.clipboard.writeText(request.body);
    setFormNote('Solicitud copiada. Ya puedes pegarla en un correo, WhatsApp o tu canal preferido.', 'success');
  } catch {
    showManualCopy(request.body);
  }
});
