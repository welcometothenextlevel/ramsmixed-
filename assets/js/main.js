/* Rams Food — sample site behaviour. Vanilla JS, no dependencies. */
(function () {
  'use strict';

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ---------- Sticky header shadow ---------- */
  var header = $('#siteHeader');
  var onScroll = function () {
    header.classList.toggle('is-stuck', window.scrollY > 8);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  var burger = $('#burger');
  var overlay = $('#mobileMenu');

  var setMenu = function (open) {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    overlay.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
  };

  burger.addEventListener('click', function () {
    setMenu(burger.getAttribute('aria-expanded') !== 'true');
  });
  overlay.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !overlay.hidden) { setMenu(false); burger.focus(); }
  });

  /* ---------- Menu filtering + search ---------- */
  var items = $$('#menuCats .item');
  var cats = $$('#menuCats .cat');
  var chips = $$('.chip');
  var search = $('#menuSearch');
  var noResults = $('#noResults');
  var diet = 'all';
  var term = '';

  var applyFilters = function () {
    var anyVisible = false;

    items.forEach(function (item) {
      var matchesDiet = diet === 'all' || item.dataset.diet === diet;
      var matchesTerm = !term || item.textContent.toLowerCase().indexOf(term) > -1;
      var show = matchesDiet && matchesTerm;
      item.hidden = !show;
      if (show) anyVisible = true;
    });

    // Hide a whole category once every item inside it is filtered out.
    cats.forEach(function (cat) {
      var visible = $$('.item', cat).some(function (i) { return !i.hidden; });
      cat.hidden = !visible;
    });

    noResults.hidden = anyVisible;
  };

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
      diet = chip.dataset.filter;
      applyFilters();
    });
  });

  if (search) {
    search.addEventListener('input', function () {
      term = search.value.trim().toLowerCase();
      applyFilters();
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealables = $$('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    revealables.forEach(function (el) { io.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Active section in nav ---------- */
  var navLinks = $$('.nav a[href^="#"]');
  var sections = navLinks
    .map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) {
          a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Highlight today's trading hours ---------- */
  var todayRow = $('#hoursTable tr[data-day="' + new Date().getDay() + '"]');
  if (todayRow) todayRow.classList.add('is-today');

  /* ---------- Catering enquiry form ---------- */
  var card = $('#cateringForm');
  var form = card ? $('form', card) : null;

  var messageFor = function (field) {
    var input = field.querySelector('input, select, textarea');
    if (input.validity.valueMissing) {
      return input.tagName === 'SELECT' ? 'Please choose an option.' : 'This one is needed.';
    }
    if (input.validity.typeMismatch && input.type === 'email') return 'That email address looks off.';
    if (input.validity.rangeUnderflow) return 'At least one guest, please.';
    return input.validationMessage || '';
  };

  var validateField = function (field) {
    var input = field.querySelector('input, select, textarea');
    var errBox = field.querySelector('[data-err]');
    var ok = input.checkValidity();

    // Phone: accept Australian formats with spaces, +61 and brackets.
    if (ok && input.type === 'tel' && input.value.replace(/[^\d]/g, '').length < 8) ok = false;

    field.classList.toggle('is-invalid', !ok);
    if (errBox) {
      errBox.textContent = ok ? '' : (input.type === 'tel' && input.value ? 'Please check that phone number.' : messageFor(field));
    }
    return ok;
  };

  if (form) {
    $$('.field', form).forEach(function (field) {
      var input = field.querySelector('input, select, textarea');
      input.addEventListener('blur', function () {
        if (input.value || input.required) validateField(field);
      });
      input.addEventListener('input', function () {
        if (field.classList.contains('is-invalid')) validateField(field);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var fields = $$('.field', form);
      var firstBad = null;

      fields.forEach(function (field) {
        if (!validateField(field) && !firstBad) firstBad = field;
      });

      if (firstBad) {
        firstBad.querySelector('input, select, textarea').focus();
        return;
      }

      // Sample site: nothing is sent anywhere yet.
      card.classList.add('is-sent');
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  /* ---------- Footer year ---------- */
  var year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
