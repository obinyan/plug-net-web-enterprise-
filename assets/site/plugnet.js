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

/* Moving constellation in the closing banner.
   Stars drift slowly inside the banner and join up with lines when they come near each other.
   The drawn picture (svg) stays as the still version for people who ask for less motion. */
(function () {
  var boxes = document.querySelectorAll('.closing');
  if (!boxes.length || !window.requestAnimationFrame) return;
  var motion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  Array.prototype.forEach.call(boxes, function (box) {
    var canvas = document.createElement('canvas');
    canvas.className = 'stars';
    canvas.setAttribute('aria-hidden', 'true');
    box.insertBefore(canvas, box.firstChild);
    var ctx = canvas.getContext('2d');
    if (!ctx) { canvas.remove(); return; }

    var w = 0, h = 0, stars = [], visible = true, frame = null, last = 0;
    var LINK = 150;

    function makeStars() {
      var count = Math.max(26, Math.min(90, Math.round(w * h / 8500)));
      stars = [];
      for (var i = 0; i < count; i++) {
        var angle = Math.random() * Math.PI * 2, speed = 6 + Math.random() * 14; // pixels per second
        stars.push({
          x: Math.random() * w, y: Math.random() * h,
          vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
          r: Math.random() < 0.15 ? 2 + Math.random() * 0.8 : 0.8 + Math.random() * 1.1,
          phase: Math.random() * Math.PI * 2
        });
      }
    }
    function size() {
      var rect = box.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
      var nw = Math.round(rect.width), nh = Math.round(rect.height);
      if (nw === w && nh === h) return;
      var first = !w; w = nw; h = nh;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (first) makeStars();
      else stars.forEach(function (s) { s.x = Math.min(s.x, w); s.y = Math.min(s.y, h); });
    }
    function draw(t) {
      ctx.clearRect(0, 0, w, h);
      var i, j, a, b, dx, dy, d;
      ctx.lineWidth = 1;
      for (i = 0; i < stars.length; i++) {
        a = stars[i];
        for (j = i + 1; j < stars.length; j++) {
          b = stars[j]; dx = a.x - b.x; dy = a.y - b.y;
          if (dx > LINK || dx < -LINK || dy > LINK || dy < -LINK) continue;
          d = Math.sqrt(dx * dx + dy * dy);
          if (d < LINK) {
            ctx.strokeStyle = 'rgba(190,180,255,' + (0.34 * (1 - d / LINK)).toFixed(3) + ')';
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
      for (i = 0; i < stars.length; i++) {
        a = stars[i];
        var glow = 0.55 + 0.45 * Math.sin(t / 900 + a.phase);
        if (a.r > 2) {
          ctx.fillStyle = 'rgba(169,156,255,' + (0.18 * glow).toFixed(3) + ')';
          ctx.beginPath(); ctx.arc(a.x, a.y, a.r * 3.2, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = 'rgba(236,233,255,' + (0.45 + 0.55 * glow).toFixed(3) + ')';
        ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
      }
    }
    function step(t) {
      frame = null;
      var dt = last ? Math.min((t - last) / 1000, 0.05) : 0; last = t;
      stars.forEach(function (s) {
        s.x += s.vx * dt; s.y += s.vy * dt;
        if (s.x < 0) { s.x = 0; s.vx = Math.abs(s.vx); } else if (s.x > w) { s.x = w; s.vx = -Math.abs(s.vx); }
        if (s.y < 0) { s.y = 0; s.vy = Math.abs(s.vy); } else if (s.y > h) { s.y = h; s.vy = -Math.abs(s.vy); }
      });
      draw(t);
      run();
    }
    function still() { return (motion && motion.matches); }
    function run() {
      box.classList.toggle('has-stars', !still());
      if (still() || !visible || document.hidden) { last = 0; return; }
      if (!frame) frame = requestAnimationFrame(step);
    }

    size();
    draw(0);
    if (window.ResizeObserver) new ResizeObserver(function () { size(); draw(performance.now()); }).observe(box);
    else window.addEventListener('resize', size);
    if (window.IntersectionObserver) {
      new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; run(); }).observe(box);
    }
    document.addEventListener('visibilitychange', run);
    if (motion) {
      if (motion.addEventListener) motion.addEventListener('change', run);
      else if (motion.addListener) motion.addListener(run);
    }
    run();
  });
})();
