/**
 * contact.js – formulier verzendt naar contact-handler.php en maakt CTA-links service-aware.
 */
(function () {
  'use strict';

  function prefillServiceFromUrl() {
    const serviceSelect = document.getElementById('service');
    const subjectInput = document.getElementById('subject');
    if (!serviceSelect) return;

    const service = new URLSearchParams(window.location.search).get('service');
    const serviceMap = {
      fotografie: 'Fotografie',
      webdesign: 'Webdesign',
      beide: 'Fotografie & Webdesign',
    };

    if (service && serviceMap[service]) {
      serviceSelect.value = serviceMap[service];
      if (subjectInput && !subjectInput.value) {
        subjectInput.value = `${serviceMap[service]} aanvraag`;
      }
    }
  }

  function resetButton(btn, btnText, btnIcon) {
    btn.classList.add('bg-accent');
    btn.classList.remove('bg-green-500');
    btnText.textContent = 'Verstuur aanvraag';
    btnIcon.style.display = '';
    btn.disabled = false;
  }

  function handleSubmit(event) {
    event.preventDefault();

    const btn = document.getElementById('submit-btn');
    const btnText = document.getElementById('btn-text');
    const btnIcon = document.getElementById('btn-icon');
    const form = event.target;

    btn.disabled = true;
    btnText.textContent = 'Bezig met verzenden...';
    btnIcon.style.display = 'none';

    fetch('contact-handler.php', {
      method: 'POST',
      body: new FormData(form),
    })
      .then(function (res) { return res.json(); })
      .then(function (json) {
        if (json.success) {
          btn.classList.remove('bg-accent');
          btn.classList.add('bg-green-500');
          btnText.textContent = '✓ Aanvraag verzonden!';
          form.reset();

          setTimeout(function () {
            resetButton(btn, btnText, btnIcon);
          }, 3000);
        } else {
          btnText.textContent = json.message || 'Er ging iets mis.';
          btnIcon.style.display = '';
          btn.disabled = false;
        }
      })
      .catch(function () {
        btnText.textContent = 'Verbindingsfout. Probeer opnieuw.';
        btnIcon.style.display = '';
        btn.disabled = false;
      });
  }

  document.addEventListener('DOMContentLoaded', prefillServiceFromUrl);
  window.handleSubmit = handleSubmit;
})();
