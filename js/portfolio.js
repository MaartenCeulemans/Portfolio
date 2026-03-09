/**
 * portfolio.js – category filter logic for portfolio.html
 */
(function () {
  'use strict';

  /**
   * Shows only project cards that match the given category.
   * Passing 'all' makes every card visible.
   * @param {string} category
   */
  function filterProjects(category) {
    const cards   = document.querySelectorAll('.project-card');
    const buttons = document.querySelectorAll('.filter-btn');

    // Reset all buttons
    buttons.forEach((btn) => {
      btn.classList.remove('bg-accent', 'text-white', 'shadow-lg');
      btn.classList.add('bg-background-secondary', 'text-text-primary');
    });

    // Activate the clicked button
    const activeBtn = document.getElementById('btn-' + category);
    if (activeBtn) {
      activeBtn.classList.add('bg-accent', 'text-white', 'shadow-lg');
      activeBtn.classList.remove('bg-background-secondary', 'text-text-primary');
    }

    // Show / hide cards
    let visibleCount = 0;
    cards.forEach((card) => {
      const matches = category === 'all' || card.dataset.category === category;
      card.style.display = matches ? '' : 'none';
      if (matches) visibleCount++;
    });

    // Toggle empty state
    const emptyState = document.getElementById('empty-state');
    if (emptyState) {
      emptyState.classList.toggle('hidden', visibleCount > 0);
    }
  }

  // Expose globally so inline onclick attributes can call it
  window.filterProjects = filterProjects;
})();