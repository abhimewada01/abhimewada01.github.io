const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Mobile navigation
const headerEl = document.querySelector('.site-header');
const navToggle = document.getElementById('navToggle');
const mobileNav = document.getElementById('mobileNav');

function setMobileNav(open){
  if (!headerEl || !navToggle || !mobileNav) return;
  headerEl.classList.toggle('is-open', open);
  navToggle.setAttribute('aria-expanded', String(open));
  mobileNav.classList.toggle('is-open', open);
}

if (navToggle && mobileNav){
  navToggle.addEventListener('click', () => {
    const next = navToggle.getAttribute('aria-expanded') !== 'true';
    setMobileNav(next);
  });

  mobileNav.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', () => setMobileNav(false));
  });
}

// Close mobile nav on resize to desktop
window.addEventListener('resize', () => {
  if (window.innerWidth >= 880) setMobileNav(false);
});

// Header elevation on scroll
const elevateHeader = () => {
  if (!headerEl) return;
  headerEl.classList.toggle('is-elevated', window.scrollY > 6);
};
window.addEventListener('scroll', elevateHeader, { passive: true });
elevateHeader();

// Smooth scrolling with header offset
function getHeaderOffset(){
  if (!headerEl) return 0;
  return headerEl.getBoundingClientRect().height;
}

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href') || '';
    const id = href.slice(1);
    if (!id) return;
    const target = document.getElementById(id);
    if (!target) return;

    e.preventDefault();
    const y = target.getBoundingClientRect().top + window.scrollY - getHeaderOffset() - 10;
    window.scrollTo({ top: y, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });
});

// Active nav link highlighting
const sections = Array.from(document.querySelectorAll('main section[id]'));
const navLinks = Array.from(document.querySelectorAll('.nav-link'));

function setActive(id){
  navLinks.forEach(a => {
    const isActive = (a.getAttribute('href') || '') === `#${id}`;
    a.classList.toggle('is-active', isActive);
  });
}

if (sections.length && navLinks.length){
  const obs = new IntersectionObserver((entries) => {
    const visible = entries
      .filter(e => e.isIntersecting)
      .sort((a, b) => (b.intersectionRatio - a.intersectionRatio))[0];
    if (!visible) return;
    setActive(visible.target.id);
  }, { rootMargin: '-20% 0px -70% 0px', threshold: [0.1, 0.2, 0.35] });

  sections.forEach(s => obs.observe(s));
}

// Scroll reveal animations
const revealEls = Array.from(document.querySelectorAll('.reveal'));
if (revealEls.length){
  if (prefersReducedMotion){
    revealEls.forEach(el => el.classList.add('is-visible'));
  } else {
    const revealObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObs.unobserve(entry.target);
      });
    }, { threshold: 0.12 });

    revealEls.forEach(el => revealObs.observe(el));
  }
}

// Back to top button
const toTop = document.getElementById('toTop');
if (toTop){
  const updateToTop = () => {
    toTop.classList.toggle('is-visible', window.scrollY > 420);
  };
  window.addEventListener('scroll', updateToTop, { passive: true });
  updateToTop();

  toTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });
}
