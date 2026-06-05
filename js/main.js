/* main.js — scroll animations + nav behaviour */
(function () {
  'use strict';

  /* ── Intersection observer for fade-up / fade-left / fade-right ── */
  const observer = new IntersectionObserver(
    entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
    { threshold: 0.1 }
  );
  document.querySelectorAll('.fade-up, .fade-left, .fade-right').forEach(el => observer.observe(el));

  /* ── Nav: transparent over hero, solid elsewhere ───────────────── */
  const nav      = document.getElementById('main-nav');
  const hasHero  = document.body.classList.contains('has-hero');

  function updateNav() {
    if (!nav) return;
    if (hasHero) {
      const solid = window.scrollY > (window.innerHeight * 0.85);
      nav.classList.toggle('nav--solid', solid);
      nav.classList.toggle('nav--clear', !solid);
    } else {
      nav.classList.add('nav--solid');
      nav.classList.remove('nav--clear');
    }
  }
  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  /* ── Mobile hamburger ───────────────────────────────────────────── */
  const burger = document.getElementById('nav-burger');
  const drawer = document.getElementById('nav-drawer');
  if (burger && drawer) {
    burger.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      burger.classList.toggle('is-open', open);
      document.body.classList.toggle('menu-open', open);
    });
  }
})();
