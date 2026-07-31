'use strict';

document.documentElement.classList.add('js');

const menuToggle = document.querySelector('[data-menu-toggle]');
const siteNav = document.querySelector('[data-site-nav]');
const overlay = document.querySelector('[data-mobile-overlay]');

function setMenu(open) {
  if (!menuToggle || !siteNav || !overlay) return;
  siteNav.classList.toggle('is-open', open);
  overlay.classList.toggle('is-visible', open);
  document.body.classList.toggle('menu-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
}

menuToggle?.addEventListener('click', () => {
  setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
});

overlay?.addEventListener('click', () => setMenu(false));

siteNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenu(false);
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 820) setMenu(false);
});

// Automatically display the current year.
document.querySelectorAll('[data-current-year]').forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

// Lightweight reveal animation. Content stays visible when JS is unavailable.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

// Accessible testimonial slider.
const track = document.querySelector('[data-testimonial-track]');
const slides = track ? Array.from(track.children) : [];
const previousButton = document.querySelector('[data-testimonial-prev]');
const nextButton = document.querySelector('[data-testimonial-next]');
let currentSlide = 0;
let autoPlayTimer;

function showSlide(index) {
  if (!track || slides.length === 0) return;
  currentSlide = (index + slides.length) % slides.length;
  track.style.transform = `translateX(-${currentSlide * 100}%)`;
  slides.forEach((slide, slideIndex) => {
    slide.setAttribute('aria-hidden', String(slideIndex !== currentSlide));
  });
}

function startAutoPlay() {
  if (slides.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  clearInterval(autoPlayTimer);
  autoPlayTimer = window.setInterval(() => showSlide(currentSlide + 1), 7000);
}

previousButton?.addEventListener('click', () => {
  showSlide(currentSlide - 1);
  startAutoPlay();
});

nextButton?.addEventListener('click', () => {
  showSlide(currentSlide + 1);
  startAutoPlay();
});

showSlide(0);
startAutoPlay();
