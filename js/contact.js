/**
 * contact.js – formulier verzendt naar contact-handler.php
 */
(function () {
  'use strict';

  function handleSubmit(event) {
    event.preventDefault();

    const btn     = document.getElementById('submit-btn');
    const btnText = document.getElementById('btn-text');
    const btnIcon = document.getElementById('btn-icon');
    const form    = event.target;

    // Laadstatus
    btn.disabled         = true;
    btnText.textContent  = 'Bezig met verzenden...';
    btnIcon.style.display = 'none';

    fetch('contact-handler.php', {
      method: 'POST',
      body: new FormData(form)
    })
      .then(function (res) { return res.json(); })
      .then(function (json) {
        if (json.success) {
          // Successtatus
          btn.classList.remove('bg-accent');
          btn.classList.add('bg-green-500');
          btnText.textContent = '✓ Bericht verzonden!';
          form.reset();

          // Na 3 seconden terugzetten
          setTimeout(function () {
            btn.classList.add('bg-accent');
            btn.classList.remove('bg-green-500');
            btnText.textContent   = 'Verstuur';
            btnIcon.style.display = '';
            btn.disabled          = false;
          }, 3000);
        } else {
          // Foutmelding tonen
          btnText.textContent   = json.message || 'Er ging iets mis.';
          btnIcon.style.display = '';
          btn.disabled          = false;
        }
      })
      .catch(function () {
        btnText.textContent   = 'Verbindingsfout. Probeer opnieuw.';
        btnIcon.style.display = '';
        btn.disabled          = false;
      });
  }

  window.handleSubmit = handleSubmit;
})();