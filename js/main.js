/* Gedrag bovenop statische HTML. Zonder JavaScript blijft alles zichtbaar en werkt het formulier via een gewone POST. */
(function () {
  'use strict';

  // Only handle deliberate one-finger horizontal gestures; allow scroll and pinch zoom.
  function swipe(element, move) {
    let start;
    element.addEventListener('touchstart', event => {
      start = event.touches.length === 1 ? event.touches[0] : null;
    }, { passive: true });
    element.addEventListener('touchcancel', () => { start = null; });
    element.addEventListener('touchend', event => {
      if (!start) return;
      const end = event.changedTouches[0];
      const x = end.clientX - start.clientX;
      const y = end.clientY - start.clientY;
      start = null;
      if (Math.abs(x) > Math.max(48, 2 * Math.abs(y))) move(x < 0 ? 1 : -1);
    });
  }

  const reel = document.querySelector('.reel');
  if (reel) {
    const slides = document.querySelectorAll('.hero__image img');
    let active = 0;
    function move(delta) {
      slides[active].hidden = true;
      active = (active + delta + slides.length) % slides.length;
      slides[active].hidden = false;
      reel.querySelector('b').textContent = String(active + 1).padStart(2, '0');
      reel.querySelector('.caption').textContent = slides[active].dataset.title;
      reel.style.setProperty('--progress', 100 * (active + 1) / slides.length + '%');
    }
    reel.querySelectorAll('button').forEach((button, i) => {
      button.addEventListener('click', () => move(i ? 1 : -1));
    });
    reel.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft') move(-1);
      if (event.key === 'ArrowRight') move(1);
    });
    swipe(document.querySelector('.hero'), move);
    reel.hidden = false;
  }

  /* ---------- Projectfilter ---------- */
  const filterValue = new URLSearchParams(location.search).get('filter');
  const category = ['development', 'fotografie'].includes(filterValue) ? filterValue : 'alles';
  function withFilter(href, value) {
    const url = new URL(href);
    if (value === 'alles') url.searchParams.delete('filter');
    else url.searchParams.set('filter', value);
    return url.href;
  }
  function updateLinks(selector, value) {
    document.querySelectorAll(selector).forEach(link => {
      link.href = withFilter(link.href, value);
    });
  }
  if (category !== 'alles' && document.querySelector('.case')) {
    updateLinks('.nav__lang, .pager a, .case .link-arrow--back, .nav__link[aria-current]', category);
    const back = document.querySelector('.case .link-arrow--back');
    back.textContent = category === 'development' ? 'Development'
      : document.documentElement.lang === 'en' ? 'Photography' : 'Fotografie';
  }
  document.querySelectorAll('[data-filter]').forEach(function (root) {
    var group = root.querySelector('[data-filter-buttons]');
    var buttons = root.querySelectorAll('.filter__btn');
    var items = root.querySelectorAll('[data-category]');
    var status = root.querySelector('[data-filter-status]');
    var empty = root.querySelector('[data-filter-empty]');
    if (!group) return;
    group.hidden = false;

    function apply(value) {
      updateLinks('.project__link, .nav__lang, .nav__link[aria-current]', value);
      var shown = 0;
      items.forEach(function (item) {
        var match = value === 'alles' || item.dataset.category === value;
        item.hidden = !match;
        if (match) shown++;
      });
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.value === value)); });
      status.textContent = shown === 1 ? status.dataset.one : status.dataset.many.replace('{n}', shown);
      empty.hidden = shown !== 0;
    }

    apply(category);
    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        const value = b.dataset.value;
        history.replaceState(history.state, '', withFilter(location.href, value));
        apply(value);
      });
    });
  });

  /* ---------- Lightbox voor galerijen ----------
     Zonder JavaScript opent elke link gewoon de foto. */
  var dialog = document.querySelector('[data-lightbox-dialog]');
  var links = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox]'));
  if (dialog && links.length && typeof dialog.showModal === 'function') {
    var lbImg = dialog.querySelector('[data-lightbox-img]');
    var lbCap = dialog.querySelector('[data-lightbox-caption]');
    var lbPrev = dialog.querySelector('[data-lightbox-prev]');
    var lbNext = dialog.querySelector('[data-lightbox-next]');
    var current = 0, opener = null;
    lbPrev.hidden = lbNext.hidden = links.length < 2;
    lbImg.addEventListener('load', function () {
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        lbImg.animate([{ opacity: 0.4 }, { opacity: 1 }], { duration: 220 });
      }
    });

    function showImage(i) {
      current = (i + links.length) % links.length;
      var link = links[current];
      var thumb = link.querySelector('img');
      var fig = link.closest('figure');
      var cap = fig && fig.querySelector('figcaption');
      lbImg.src = link.getAttribute('href');
      lbImg.alt = thumb.alt;
      lbCap.textContent = (cap ? cap.textContent + ' \u00b7 ' : '') + (current + 1) + ' ' + dialog.dataset.of + ' ' + links.length;
    }
    links.forEach(function (link, i) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        opener = link;
        showImage(i);
        dialog.showModal();
        dialog.querySelector('[data-lightbox-close]').focus();
      });
    });
    lbPrev.addEventListener('click', function () { showImage(current - 1); });
    lbNext.addEventListener('click', function () { showImage(current + 1); });
    swipe(lbImg, delta => showImage(current + delta));
    dialog.querySelector('[data-lightbox-close]').addEventListener('click', function () { dialog.close(); });
    dialog.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') showImage(current - 1);
      if (e.key === 'ArrowRight') showImage(current + 1);
    });
    // Klik naast de foto sluit de lightbox
    dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('close', function () {
      lbImg.removeAttribute('src');
      if (opener) opener.focus();
    });
  }

  /* ---------- Contactformulier in 2 stappen ----------
     Zonder JavaScript staan beide stappen gewoon onder elkaar. */
  var form = document.querySelector('[data-contact-form]');
  if (!form) return;

  var msg = form.dataset;
  var statusBox = form.querySelector('[data-form-status]');
  var submit = form.querySelector('[data-submit]');
  // Lokaal (geen PHP) opent het formulier een e-mailconcept; online verstuurt het via contact-handler.php.
  const draft = location.protocol === 'file:' ||
    /^(localhost|127\.0\.0\.1|\[::1\])$|\.(localhost|test)$/.test(location.hostname);
  const english = document.documentElement.lang === 'en';
  if (draft) submit.textContent = english ? 'Open email draft' : 'Open e-mailconcept';
  var submitLabel = submit.textContent;
  var photoOnly = form.querySelectorAll('[data-only-for="fotografie"]');
  var radios = form.querySelectorAll('input[name="reden"]');
  var redenSet = form.querySelector('[data-field="reden"]');
  var step1 = form.querySelector('[data-step="1"]');
  var step2 = form.querySelector('[data-step="2"]');
  var stepTitle = form.querySelector('[data-step-title]');
  var steps = form.querySelector('[data-steps]');
  var indicators = form.querySelectorAll('[data-step-indicator]');
  var nextBtn = form.querySelector('[data-next]');
  var backBtns = form.querySelectorAll('[data-back]');
  var summary = form.querySelector('[data-summary]');
  var summaryValue = form.querySelector('[data-summary-value]');
  var hint = form.querySelector('[data-hint]');
  const website = form.querySelector('[data-website]');
  const scope = form.querySelector('#scope');
  const review = form.querySelector('[data-review]');
  const photoKeys = ['soort', 'datum', 'locatie'];

  function updateReview() {
    const details = currentReden() === 'website'
      ? [scope.value]
      : photoKeys.map(key => form.elements.namedItem(key).value);
    review.querySelector('[data-review-details]').textContent =
      [summaryValue.textContent, ...details].filter(Boolean).join(' · ');
    review.querySelector('[data-review-contact]').textContent =
      ['naam', 'email'].map(key => form.elements.namedItem(key).value.trim()).filter(Boolean).join(' · ');
    review.hidden = !currentReden();
  }
  form.addEventListener('input', updateReview);

  // Stappen pas tonen als JavaScript werkt
  steps.hidden = false;
  nextBtn.hidden = false;
  stepTitle.hidden = false;
  summary.hidden = false;
  backBtns.forEach(function (b) { b.hidden = false; });

  function currentRadio() { return form.querySelector('input[name="reden"]:checked'); }
  function currentReden() { var r = currentRadio(); return r ? r.value : ''; }

  function updateForReden() {
    var reden = currentReden();
    website.hidden = reden !== 'website';
    photoOnly.forEach(function (f) {
      f.hidden = reden !== 'fotografie';
      f.querySelectorAll('input, select').forEach(field => field.disabled = f.hidden);
    });
    if (reden && msg['hint' + reden.charAt(0).toUpperCase() + reden.slice(1)]) {
      hint.textContent = msg['hint' + reden.charAt(0).toUpperCase() + reden.slice(1)];
    }
    var r = currentRadio();
    summaryValue.textContent = r ? r.closest('label').querySelector('.choice__title').textContent : '';
    updateReview();
  }

  function showStep(n, moveFocus) {
    step1.hidden = n !== 1;
    step2.hidden = n !== 2;
    indicators.forEach(function (li) {
      var i = Number(li.dataset.stepIndicator);
      if (i === n) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
      li.classList.toggle('steps__item--done', i < n);
    });
    if (!moveFocus) return;
    if (n === 2) stepTitle.focus();
    else (currentRadio() || radios[0]).focus();
  }

  function validateReden() {
    var ok = currentReden() !== '';
    redenSet.setAttribute('aria-invalid', ok ? 'false' : 'true');
    form.querySelector('#reden-fout').textContent = ok ? '' : msg.msgRequiredReden;
    return ok;
  }

  radios.forEach(function (r) {
    r.addEventListener('change', function () { updateForReden(); validateReden(); });
  });
  nextBtn.addEventListener('click', function () {
    if (!validateReden()) { radios[0].focus(); return; }
    clearStatus();
    showStep(2, true);
  });
  backBtns.forEach(function (b) {
    b.addEventListener('click', function () { clearStatus(); showStep(1, true); });
  });

  // Reden vooraf invullen via ?reden=website|fotografie of ?reason=website|photography: dan meteen naar stap 2
  var params = new URLSearchParams(location.search);
  var wanted = params.get('reden') || params.get('reason');
  var map = { website: 'website', fotografie: 'fotografie', photography: 'fotografie' };
  if (map[wanted]) form.querySelector('input[name="reden"][value="' + map[wanted] + '"]').checked = true;
  updateForReden();
  showStep(currentReden() ? 2 : 1, false);

  function setError(input, errorEl, text) {
    input.setAttribute('aria-invalid', text ? 'true' : 'false');
    errorEl.textContent = text || '';
  }
  function validateField(input) {
    var err = form.querySelector('#' + input.id + '-fout');
    var value = input.value.trim();
    var text = '';
    if (!value) text = msg['msgRequired' + input.id.charAt(0).toUpperCase() + input.id.slice(1)];
    else if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) text = msg.msgInvalidEmail;
    setError(input, err, text);
    return !text;
  }

  var required = form.querySelectorAll('#naam, #email, #bericht');
  required.forEach(function (input) {
    // Foutmelding pas na het verlaten van een veld, en meteen weg zodra het klopt
    input.addEventListener('blur', function () { if (input.value) validateField(input); });
    input.addEventListener('input', function () { if (input.getAttribute('aria-invalid') === 'true') validateField(input); });
  });

  function showStatus(type, html) {
    statusBox.className = 'notice notice--' + type;
    statusBox.innerHTML = html;
    if (type !== 'success' && !step2.hidden) submit.closest('.actions').before(statusBox);
    else steps.after(statusBox);
  }
  function clearStatus() {
    statusBox.className = 'notice';
    statusBox.textContent = '';
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!validateReden()) {
      showStep(1, true);
      showStatus('error', '<strong>' + msg.msgSummary + '</strong>');
      return;
    }
    var ok = true, firstInvalid = null;
    required.forEach(function (input) {
      if (!validateField(input)) { ok = false; firstInvalid = firstInvalid || input; }
    });
    if (!ok) {
      showStatus('error', '<strong>' + msg.msgSummary + '</strong>');
      firstInvalid.focus();
      return;
    }

    const data = new FormData(form);
    if (currentReden() !== 'website') data.delete('opdracht');
    if (draft) {
      const lines = [data.get('naam'), data.get('email'), ''];
      if (currentReden() === 'website' && scope.value) lines.push(scope.value);
      if (currentReden() === 'fotografie') {
        lines.push(...photoKeys.map(key => data.get(key)).filter(Boolean));
      }
      lines.push('', data.get('bericht'));
      showStatus('loading', english
        ? 'Send the draft in your email app. Nothing opened? Email info@mcvisuals.be directly.'
        : 'Verstuur het concept in je mailapp. Opent er niets? Mail dan naar info@mcvisuals.be.');
      location.href = 'mailto:info@mcvisuals.be?subject=' + encodeURIComponent(summaryValue.textContent) +
        '&body=' + encodeURIComponent(lines.join('\n'));
      return;
    }
    // Laadstatus
    submit.disabled = true;
    submit.textContent = msg.msgLoading;
    showStatus('loading', msg.msgLoading);

    fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      .then(function (res) { return res.json().then(function (json) { return { ok: res.ok, json: json }; }); })
      .then(function (r) {
        if (!r.ok || !r.json.success) throw new Error(r.json && r.json.message);
        form.reset();
        updateForReden();
        showStep(1, false);
        showStatus('success', '<strong>' + msg.msgSuccessTitle + '</strong>' + msg.msgSuccess);
        statusBox.setAttribute('tabindex', '-1');
        statusBox.focus();
      })
      .catch(function () {
        showStatus('error', '<strong>' + msg.msgErrorTitle + '</strong>' + msg.msgError);
      })
      .finally(function () {
        submit.disabled = false;
        submit.textContent = submitLabel;
      });
  });
})();
