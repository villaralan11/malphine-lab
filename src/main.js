const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  mobileMenu?.classList.toggle('is-open', !isOpen);
  document.body.style.overflow = isOpen ? '' : 'hidden';
});

document.querySelectorAll('.mobile-menu a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle?.setAttribute('aria-expanded', 'false');
    mobileMenu?.classList.remove('is-open');
    document.body.style.overflow = '';
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menuToggle?.getAttribute('aria-expanded') === 'true') menuToggle.click();
});

const header = document.querySelector('.site-header');
const onScrollHeader = () => header?.classList.toggle('is-stuck', window.scrollY > 80);
window.addEventListener('scroll', onScrollHeader, { passive: true });
onScrollHeader();

document.querySelectorAll('[data-plan]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const sel = document.querySelector('select[name=project]');
    if (sel) sel.value = btn.dataset.plan;
  });
});

const progressBar = document.querySelector('#scroll-progress-bar');
const updateScrollProgress = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  if (progressBar) progressBar.style.width = `${progress}%`;
};
window.addEventListener('scroll', updateScrollProgress, { passive: true });
updateScrollProgress();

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
  if (status) status.textContent = 'Abriendo tu correo… si no se abre, escríbenos a alan.antonio.contacto@gmail.com';
  window.location.href = `mailto:alan.antonio.contacto@gmail.com?subject=${subject}&body=${body}`;
  setTimeout(() => { if (status) status.textContent = 'Tu solicitud está lista para enviar en tu app de correo.'; }, 600);
});

const revealTargets = document.querySelectorAll('.service-card, .process-item, .project-card, details');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if ('IntersectionObserver' in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  revealTargets.forEach((element) => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(18px)';
    element.style.transition = 'opacity .7s ease, transform .7s ease';
    revealObserver.observe(element);
  });
}

const style = document.createElement('style');
style.textContent = '.is-visible{opacity:1!important;transform:translateY(0)!important}';
document.head.appendChild(style);
