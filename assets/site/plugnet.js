/* PlugNet site script: the top menu on smaller screens, and the self-changing hero slider. */
(function () {
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = String(new Date().getFullYear()); });

  // ---------- Menu ----------
  var nav = document.querySelector('.pn-nav');
  var menuBtn = nav && nav.querySelector('.pn-menu-btn');
  if (nav && menuBtn) {
    var setOpen = function (open) {
      nav.classList.toggle('open', open);
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    menuBtn.addEventListener('click', function () { setOpen(!nav.classList.contains('open')); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { setOpen(false); menuBtn.focus(); } });
    document.addEventListener('click', function (e) { if (nav.classList.contains('open') && !nav.contains(e.target)) setOpen(false); });
    nav.querySelectorAll('.pn-links a').forEach(function (a) { a.addEventListener('click', function () { setOpen(false); }); });
  }

  // ---------- Plug AI box: people can type and send; the reply says Plug AI is not open yet ----------
  document.querySelectorAll('form[data-ask]').forEach(function (form) {
    var input = form.querySelector('input');
    var chat = document.getElementById(form.getAttribute('data-ask'));
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var text = (input.value || '').trim();
      if (!text || !chat) { input.focus(); return; }
      var typing = chat.querySelector('.typing');
      var me = document.createElement('div');
      me.className = 'bubble me glass new';
      me.textContent = text;
      chat.insertBefore(me, typing);
      input.value = '';
      setTimeout(function () {
        var ai = document.createElement('div');
        ai.className = 'bubble ai glass new';
        ai.textContent = "Thanks for asking! Plug AI isn't open yet, so I can't answer this one. It will be soon.";
        chat.insertBefore(ai, typing);
      }, 900);
    });
  });

  // ---------- Finder: optional search box plus filter buttons (Services, Work) ----------
  document.querySelectorAll('[data-finder]').forEach(function (finder) {
    var search = finder.querySelector('input[type="search"]');
    var clearBtn = finder.querySelector('.clear');
    var countEl = finder.querySelector('.count');
    var noun = finder.getAttribute('data-noun') || 'service';
    var pills = Array.prototype.slice.call(finder.querySelectorAll('.pill'));
    var scope = document.querySelector(finder.getAttribute('data-items') || 'body');
    var cards = Array.prototype.slice.call(scope.querySelectorAll('[data-category]'));
    var emptyEl = document.querySelector(finder.getAttribute('data-empty-el') || '[data-empty]');
    var cat = 'all';
    var plural = function (n) { return noun + (n === 1 ? '' : 's'); };
    var run = function () {
      var q = search ? search.value.trim().toLowerCase() : '', shown = 0;
      cards.forEach(function (c) {
        var text = (c.textContent + ' ' + (c.getAttribute('data-search') || '')).toLowerCase();
        var ok = (cat === 'all' || c.getAttribute('data-category') === cat) && (!q || text.indexOf(q) !== -1);
        c.hidden = !ok; if (ok) shown++;
      });
      if (clearBtn) clearBtn.hidden = !search.value;
      if (countEl) countEl.textContent = shown === cards.length ? 'Showing all ' + cards.length + ' ' + plural(cards.length) : shown + ' ' + plural(shown) + ' found';
      if (emptyEl) emptyEl.hidden = shown !== 0;
    };
    if (search) search.addEventListener('input', run);
    if (clearBtn) clearBtn.addEventListener('click', function () { search.value = ''; run(); search.focus(); });
    pills.forEach(function (b) {
      b.addEventListener('click', function () {
        cat = b.getAttribute('data-filter');
        pills.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        run();
      });
    });
    run();
  });

  // ---------- Pop-up that shows a design (Theme Designs, Mockup Designs) ----------
  var dlg = document.getElementById('detail');
  if (dlg && typeof dlg.showModal === 'function') {
    var last = null;
    document.querySelectorAll('[data-detail]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        last = btn;
        dlg.querySelector('img').src = btn.getAttribute('data-image');
        dlg.querySelector('img').alt = btn.getAttribute('data-alt') || '';
        dlg.querySelector('.type').textContent = btn.getAttribute('data-kicker') || '';
        dlg.querySelector('h2').textContent = btn.getAttribute('data-title') || '';
        dlg.querySelector('p').textContent = btn.getAttribute('data-description') || '';
        var full = dlg.querySelector('[data-full-link]');
        if (full) full.href = btn.getAttribute('data-full') || btn.getAttribute('data-image');
        dlg.showModal();
      });
    });
    dlg.querySelector('.x').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', function () { if (last) last.focus(); });
  }

  // ---------- Hero slider ----------
  var hero = document.querySelector('[data-slider]');
  if (!hero) return;
  var slides = Array.prototype.slice.call(hero.querySelectorAll('.slide'));
  if (slides.length < 2) return;
  var current = 0, timer = null, hovering = false, focused = false;
  var delay = parseInt(hero.getAttribute('data-delay'), 10) || 7000;
  var motion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  function show(i) {
    slides.forEach(function (s, n) {
      var on = n === i;
      s.classList.toggle('is-active', on);
      s.setAttribute('aria-hidden', on ? 'false' : 'true');
      if ('inert' in s) s.inert = !on;
    });
    current = i;
  }
  function stop() { if (timer) { clearInterval(timer); timer = null; } }
  function start() {
    stop();
    if ((motion && motion.matches) || hovering || focused || document.hidden) return;
    timer = setInterval(function () { show((current + 1) % slides.length); }, delay);
  }

  show(0);
  start();
  hero.addEventListener('mouseenter', function () { hovering = true; stop(); });
  hero.addEventListener('mouseleave', function () { hovering = false; start(); });
  hero.addEventListener('focusin', function () { focused = true; stop(); });
  hero.addEventListener('focusout', function (e) { if (!hero.contains(e.relatedTarget)) { focused = false; start(); } });
  document.addEventListener('visibilitychange', start);
  if (motion) {
    if (motion.addEventListener) motion.addEventListener('change', start);
    else if (motion.addListener) motion.addListener(start);
  }
})();
