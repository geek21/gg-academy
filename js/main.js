/* ═══════════════════════════════════════════════════════
   GG – Genius Generation  |  Main JavaScript
   ═══════════════════════════════════════════════════════ */

// ── TABS ──────────────────────────────────────────
document.querySelectorAll('.tab').forEach(function(btn) {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.tab').forEach(function(b) { b.classList.remove('on'); });
    document.querySelectorAll('.pane').forEach(function(p) { p.classList.remove('on'); });
    btn.classList.add('on');
    var el = document.getElementById('tab-' + btn.getAttribute('data-tab'));
    if (el) el.classList.add('on');
  });
});

// ── SLIDER ────────────────────────────────────────
(function() {
  var track  = document.getElementById('strack');
  var dotsEl = document.getElementById('sdots');
  var prevBtn = document.getElementById('sprev');
  var nextBtn = document.getElementById('snext');
  if (!track) return;

  var slides = track.children;
  var N = slides.length;
  var cur = 0;
  var autoTimer = null;

  function pv() {
    return window.innerWidth < 660 ? 1 : window.innerWidth < 1020 ? 2 : 3;
  }
  function maxI() { return Math.max(0, N - pv()); }

  function setSizes() {
    var n = pv(), gap = 20;
    var w = (track.parentElement.offsetWidth - gap * (n - 1)) / n;
    for (var i = 0; i < N; i++) {
      slides[i].style.width = w + 'px';
      slides[i].style.marginLeft = (i === 0 ? 0 : gap) + 'px';
    }
  }

  function renderDots() {
    dotsEl.innerHTML = '';
    for (var i = 0; i <= maxI(); i++) {
      var d = document.createElement('button');
      d.className = 'sdot' + (i === cur ? ' on' : '');
      d.setAttribute('data-i', i);
      dotsEl.appendChild(d);
    }
  }

  dotsEl.addEventListener('click', function(e) {
    var btn = e.target.closest('.sdot');
    if (!btn) return;
    goTo(parseInt(btn.getAttribute('data-i')));
    startAuto();
  });

  function goTo(i) {
    cur = Math.max(0, Math.min(i, maxI()));
    var gap = 20;
    var sw = slides[0].offsetWidth + gap;
    track.style.transform = 'translateX(' + (cur * sw) + 'px)';
    dotsEl.querySelectorAll('.sdot').forEach(function(d, idx) {
      d.classList.toggle('on', idx === cur);
    });
  }

  function startAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(function() { goTo(cur >= maxI() ? 0 : cur + 1); }, 3500);
  }

  prevBtn.addEventListener('click', function() { goTo(cur - 1); startAuto(); });
  nextBtn.addEventListener('click', function() { goTo(cur + 1); startAuto(); });

  var tx = 0;
  track.addEventListener('touchstart', function(e) { tx = e.touches[0].clientX; }, {passive:true});
  track.addEventListener('touchend', function(e) {
    var diff = e.changedTouches[0].clientX - tx;
    if (Math.abs(diff) > 50) { goTo(diff < 0 ? cur + 1 : cur - 1); startAuto(); }
  }, {passive:true});

  window.addEventListener('resize', function() {
    setSizes();
    renderDots();
    goTo(Math.min(cur, maxI()));
  });

  setSizes();
  renderDots();
  goTo(0);
  startAuto();
})();

// ── REVEAL ────────────────────────────────────────
var obs = new IntersectionObserver(function(entries) {
  entries.forEach(function(e) {
    if (e.isIntersecting) { e.target.classList.add('show'); obs.unobserve(e.target); }
  });
}, {threshold: 0.12});
document.querySelectorAll('.rv').forEach(function(el) { obs.observe(el); });

// ── SMOOTH SCROLL ─────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(function(a) {
  a.addEventListener('click', function(e) {
    e.preventDefault();
    var t = document.querySelector(a.getAttribute('href'));
    if (t) t.scrollIntoView({behavior:'smooth'});
  });
});
