// Jay's Yard Hustle - lightweight interactivity
(function () {
  'use strict';

  // Mobile nav toggle
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('primary-nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    // Close nav after clicking a link (mobile)
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Footer year
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Quote form (mockup-only — wire up to a real backend or service like Formspree before launch)
  var form = document.querySelector('.quote-form');
  if (form) {
    var note = form.querySelector('.form-note');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      note.classList.remove('error');
      note.textContent = '';

      var name = form.querySelector('#name');
      var phone = form.querySelector('#phone');

      if (!name.value.trim() || !phone.value.trim()) {
        note.classList.add('error');
        note.textContent = 'Please add your name and phone so Jay can text you back.';
        (name.value.trim() ? phone : name).focus();
        return;
      }

      // Mockup success state. Replace with a real submission (e.g., Formspree, Netlify Forms, or a backend).
      note.textContent = "Thanks! Jay will text you back within 24 hours. (Demo form — not yet sending.)";
      form.reset();
    });
  }
})();
