/*
 * Engineering Ledger: colour scheme switch (System / Light / Dark).
 *
 * Redmine loads this file in <head> as an ordinary blocking script, so the
 * scheme is set on <html> before the page paints and no page flashes in the
 * wrong mode. The choice is kept per browser in localStorage. System, the
 * default, follows the operating system, also while the page is open.
 *
 * The switch goes first in the account list (#account > ul). On phones
 * Redmine moves that list into the slide-out menu, and the switch goes with it.
 *
 * Icons: Tabler Icons (MIT), the icon set Redmine 6 uses.
 */
(function () {
  'use strict';

  var KEY = 'engineering-ledger.scheme';
  var ATTR = 'data-ledger-scheme';
  var CHOICES = ['system', 'light', 'dark'];
  var SVG_NS = 'http://www.w3.org/2000/svg';
  var root = document.documentElement;
  var media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  var TEXT = {
    en: { group: 'Color scheme', system: 'Use the system setting', light: 'Light', dark: 'Dark' },
    no: { group: 'Fargetema', system: 'Bruk systeminnstillingen', light: 'Lys', dark: 'Mørk' }
  };
  TEXT.nb = TEXT.nn = TEXT.no;

  // path data for a 24 x 24 stroked icon
  var ICONS = {
    system: [
      'M3 5a1 1 0 0 1 1 -1h16a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-16a1 1 0 0 1 -1 -1v-10z',
      'M7 20h10', 'M9 16v4', 'M15 16v4'
    ],
    light: [
      'M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0',
      'M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7'
    ],
    dark: [
      'M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454z'
    ]
  };

  function readChoice() {
    try {
      var value = window.localStorage.getItem(KEY);
      if (CHOICES.indexOf(value) !== -1) return value;
    } catch (e) { /* storage blocked: fall back to System */ }
    return 'system';
  }

  function saveChoice(value) {
    try {
      if (value === 'system') window.localStorage.removeItem(KEY);
      else window.localStorage.setItem(KEY, value);
    } catch (e) { /* storage blocked: the choice lasts until the page closes */ }
  }

  var choice = readChoice();

  function currentScheme() {
    if (choice !== 'system') return choice;
    return media && media.matches ? 'dark' : 'light';
  }

  function syncButtons() {
    var buttons = document.querySelectorAll('.ledger-scheme__option');
    for (var i = 0; i < buttons.length; i++) {
      var pressed = buttons[i].getAttribute('data-choice') === choice;
      buttons[i].setAttribute('aria-pressed', pressed ? 'true' : 'false');
    }
  }

  function render(instant) {
    // While the page is open, switch in one step: hover and focus
    // transitions would otherwise fade parts of the page at different speeds.
    if (instant) root.classList.add('ledger-scheme-instant');
    root.setAttribute(ATTR, currentScheme());
    if (instant) {
      void window.getComputedStyle(root).color;
      root.classList.remove('ledger-scheme-instant');
    }
    syncButtons();
  }

  function setChoice(value) {
    if (CHOICES.indexOf(value) === -1 || value === choice) return;
    choice = value;
    saveChoice(value);
    render(true);
  }

  render(false);

  // follow the operating system while System is chosen
  if (media) {
    var onSystemChange = function () { if (choice === 'system') render(true); };
    if (media.addEventListener) media.addEventListener('change', onSystemChange);
    else if (media.addListener) media.addListener(onSystemChange);
  }

  // keep other open tabs in step
  window.addEventListener('storage', function (event) {
    if (event.key !== null && event.key !== KEY) return;
    choice = readChoice();
    render(true);
  });

  function icon(name) {
    var svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    ICONS[name].forEach(function (d) {
      var path = document.createElementNS(SVG_NS, 'path');
      path.setAttribute('d', d);
      svg.appendChild(path);
    });
    return svg;
  }

  function buildSwitch() {
    var list = document.querySelector('#account > ul, .js-profile-menu > ul');
    if (!list || list.querySelector('.ledger-scheme')) return;

    var lang = (root.getAttribute('lang') || 'en').toLowerCase().split('-')[0];
    var text = TEXT[lang] || TEXT.en;

    var item = document.createElement('li');
    item.className = 'ledger-scheme';
    var group = document.createElement('span');
    group.className = 'ledger-scheme__group';
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', text.group);

    CHOICES.forEach(function (value) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'ledger-scheme__option';
      button.setAttribute('data-choice', value);
      button.setAttribute('title', text[value]);
      button.setAttribute('aria-label', text[value]);
      button.appendChild(icon(value));
      group.appendChild(button);
    });

    group.addEventListener('click', function (event) {
      var target = event.target;
      while (target && target !== group &&
             !(target.classList && target.classList.contains('ledger-scheme__option'))) {
        target = target.parentNode;
      }
      if (target && target !== group) setChoice(target.getAttribute('data-choice'));
    });

    item.appendChild(group);
    list.insertBefore(item, list.firstChild);
    syncButtons();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', buildSwitch);
  else buildSwitch();
})();
