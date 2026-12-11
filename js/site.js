/* HAPEXE website behaviour. Every page is fully readable and usable without
   this file; it only adds conveniences on top of the plain HTML. */
(function () {
  'use strict';

  var $ = function (selector, scope) { return (scope || document).querySelector(selector); };
  var $$ = function (selector, scope) { return Array.prototype.slice.call((scope || document).querySelectorAll(selector)); };

  /* ---- Opened straight from a folder (file://) ----
     Browsers do not load index.html for a folder link when a page is opened
     from disk, so point those links at the file itself. Has no effect online. */
  if (location.protocol === 'file:') {
    var toFile = function (value) {
      if (!value || /^(https?:|mailto:|tel:|#)/.test(value)) return value;
      var parts = value.match(/^([^?#]*)(.*)$/);
      return /(^|\/)$/.test(parts[1]) ? parts[1] + 'index.html' + parts[2] : value;
    };
    $$('a[href]').forEach(function (a) { a.setAttribute('href', toFile(a.getAttribute('href'))); });
    $$('form[action]').forEach(function (f) { f.setAttribute('action', toFile(f.getAttribute('action'))); });
  }

  /* ---- Header menus ---- */
  var nav = $('.nav');
  if (nav) {
    // Escape closes an open menu; it can be reopened by moving away and back.
    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape') return;
      nav.classList.add('nav--dismissed');
      if (nav.contains(document.activeElement)) document.activeElement.blur();
    });
    nav.addEventListener('mouseleave', function () { nav.classList.remove('nav--dismissed'); });
    nav.addEventListener('focusin', function () { nav.classList.remove('nav--dismissed'); });
  }
  var mobileNav = $('.mnav');
  if (mobileNav) {
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && mobileNav.open) { mobileNav.open = false; $('summary', mobileNav).focus(); }
    });
    document.addEventListener('click', function (event) {
      if (mobileNav.open && !mobileNav.contains(event.target)) mobileNav.open = false;
    });
  }

  /* ---- Date fields cannot be set in the past ---- */
  var today = new Date();
  var isoToday = today.getFullYear() + '-' + ('0' + (today.getMonth() + 1)).slice(-2) + '-' + ('0' + today.getDate()).slice(-2);
  $$('input[data-min-today]').forEach(function (input) { input.min = isoToday; });

  /* ---- Consultation form: carry over choices made elsewhere on the site ---- */
  var params = new URLSearchParams(location.search);
  var consultForm = $('form[data-form="consultation"]');
  if (consultForm) {
    (params.get('service') || '').split(',').forEach(function (slug) {
      var box = slug && $('input[data-slug="' + slug.replace(/[^a-z-]/g, '') + '"]', consultForm);
      if (box) box.checked = true;
    });
    var industry = (params.get('industry') || '').replace(/[^a-z-]/g, '');
    var option = industry && $('option[data-slug="' + industry + '"]', consultForm);
    if (option) option.selected = true;
    var date = params.get('date');
    if (/^\d{4}-\d{2}-\d{2}$/.test(date || '') && date >= isoToday) $('input[type="date"]', consultForm).value = date;
  }

  /* ---- Sending forms ----
     With a form address set in src/site.mjs the request is posted there.
     Without one, the visitor's email app opens with the request filled in. */
  $$('form[data-form]').forEach(function (form) {
    var fields = $('.form__fields', form);
    var done = $('.form__done', form);
    var doneText = $('[data-done-text]', form);
    var error = $('.form__error', form);
    var button = $('button[type="submit"]', form);
    var email = form.getAttribute('data-email');
    var endpoint = form.getAttribute('data-endpoint');

    var collect = function () {
      var entries = [];
      new FormData(form).forEach(function (value, key) {
        if (key === '_gotcha' || !String(value).trim()) return;
        var existing = entries.filter(function (entry) { return entry[0] === key; })[0];
        if (existing) existing[1] += ', ' + value; else entries.push([key, String(value).trim()]);
      });
      return entries;
    };
    var finish = function (message, heading) {
      if (heading) $('h2', done).textContent = heading;
      doneText.textContent = message;
      fields.hidden = true;
      done.hidden = false;
      done.focus();
    };
    var fail = function () {
      button.disabled = false;
      error.textContent = 'Sorry, your request could not be sent. Please email ' + email + ' instead.';
      error.hidden = false;
    };

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (form.elements._gotcha && form.elements._gotcha.value) return; // filled in by a bot
      error.hidden = true;
      var entries = collect();

      if (!endpoint) {
        var body = entries.map(function (entry) { return entry[0] + ': ' + entry[1]; }).join('\n');
        location.href = 'mailto:' + email + '?subject=' + encodeURIComponent(form.getAttribute('data-subject')) + '&body=' + encodeURIComponent(body);
        finish('Your email app should now be open with your request filled in. Press send there to complete it. If nothing opened, email ' + email + ' directly.', 'One more step: send the email');
        return;
      }

      button.disabled = true;
      var data = {};
      entries.forEach(function (entry) { data[entry[0]] = entry[1]; });
      data._subject = form.getAttribute('data-subject');
      fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) })
        .then(function (response) {
          if (!response.ok) throw new Error('Form service returned ' + response.status);
          finish('We have received it and will reply within one working day.');
        })
        .catch(fail);
    });
  });

  /* ---- Service finder ---- */
  var finder = $('#finder');
  if (finder) {
    var services = JSON.parse($('#finderData').textContent);
    var result = $('#finderResult');
    var finderError = $('#finderError');
    var reasons = {
      websites: 'A website you are happy with is how customers find you, and where every advert sends them.',
      'web-applications': 'A booking, ordering or sales system takes the routine work off your staff and is open at any hour.',
      advertising: 'Adverts on social media bring in customers quickly once there is somewhere good to send them.',
      'video-editing': 'Short video is the format that reaches the most new people, on your pages and in your adverts.',
      branding: 'A clear branding kit makes your website, adverts and signage look like one business.',
    };

    finder.addEventListener('submit', function (event) {
      event.preventDefault();
      var data = new FormData(finder);
      var goal = data.get('goal');
      var model = data.get('model');
      if (!goal || !model) { finderError.hidden = false; return; }
      finderError.hidden = true;
      var have = data.getAll('have');
      var has = function (item) { return have.indexOf(item) !== -1; };

      // The core services that serve the chosen goal come first; the creative
      // services are suggested after them, and only where they would help.
      var picks = [];
      var add = function (slug) { if (picks.indexOf(slug) === -1) picks.push(slug); };
      var needsSystem = !has('system') && model !== 'enquiries';
      if (goal === 'found') { if (!has('website')) add('websites'); if (!has('ads')) add('advertising'); add('video-editing'); }
      if (goal === 'enquiries') { if (!has('website')) add('websites'); if (needsSystem) add('web-applications'); if (!has('ads')) add('advertising'); }
      if (goal === 'sales') { if (needsSystem) add('web-applications'); if (!has('website') && model !== 'products') add('websites'); if (!has('ads')) add('advertising'); }
      if (goal === 'time') { add('web-applications'); if (!has('website')) add('websites'); }
      if (goal === 'look') { if (!has('brand')) add('branding'); if (!has('website')) add('websites'); add('video-editing'); }
      if (!has('brand')) add('branding');
      if (!picks.length) add('advertising');
      picks = picks.slice(0, 3);

      var prefix = finder.getAttribute('data-root') || '../../';
      result.innerHTML =
        '<h2>We would start with ' + (picks.length === 1 ? 'this' : 'these') + '</h2>' +
        '<p>Based on your answers. A consultation will confirm it, and may well simplify it.</p>' +
        '<ul class="finder__picks">' +
        picks.map(function (slug) {
          return '<li><a href="' + prefix + 'services/' + slug + '/' + (location.protocol === 'file:' ? 'index.html' : '') + '">' + services[slug].name + '</a><p>' + reasons[slug] + '</p></li>';
        }).join('') +
        '</ul>' +
        '<a class="btn btn--gold" href="' + prefix + 'consultation/' + (location.protocol === 'file:' ? 'index.html' : '') + '?service=' + picks.join(',') + '">Book a free consultation about these</a>';
      result.focus();
      if (result.getBoundingClientRect().top < 0 || result.getBoundingClientRect().top > window.innerHeight * 0.6) {
        result.scrollIntoView({ block: 'start' });
      }
    });
  }
})();
