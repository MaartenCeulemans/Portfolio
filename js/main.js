/**
 * main.js – shared across all pages
 * Activates fade-up / fade-left / fade-right / scale-in animations
 * via IntersectionObserver as elements enter the viewport.
 */
(function () {
  'use strict';

  const ANIMATED_SELECTORS = '.fade-up, .fade-left, .fade-right, .scale-in';

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll(ANIMATED_SELECTORS).forEach((el) => {
    observer.observe(el);
  });
})();