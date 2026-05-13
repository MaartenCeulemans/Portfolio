/**
 * main.js – shared interactions across all pages.
 * - Reveals elements on scroll.
 * - Powers the accessible mobile navigation.
 */
(function () {
  'use strict';

  const ANIMATED_SELECTORS = '.fade-up, .fade-left, .fade-right, .scale-in';

  function initScrollAnimations() {
    const animatedElements = document.querySelectorAll(ANIMATED_SELECTORS);

    if (!('IntersectionObserver' in window)) {
      animatedElements.forEach((el) => el.classList.add('visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    animatedElements.forEach((el) => observer.observe(el));
  }

  function initMobileMenu() {
    const toggle = document.querySelector('.mobile-menu-toggle');
    const menu = document.getElementById('mobile-menu');

    if (!toggle || !menu) return;

    const setMenuState = (isOpen) => {
      toggle.classList.toggle('is-open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Menu sluiten' : 'Menu openen');
      menu.hidden = !isOpen;
      document.body.classList.toggle('menu-open', isOpen);
    };

    toggle.addEventListener('click', () => {
      setMenuState(toggle.getAttribute('aria-expanded') !== 'true');
    });

    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuState(false));
    });

    window.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') setMenuState(false);
    });

    window.addEventListener('resize', () => {
      if (window.matchMedia('(min-width: 768px)').matches) setMenuState(false);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initScrollAnimations();
    initMobileMenu();
  });
})();
