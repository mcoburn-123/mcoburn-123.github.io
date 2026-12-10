/* Animated tab icon: three rings slide in, the gold core lights up, then it settles on favicon.svg.
   Plays once per page load. Skipped for reduced motion. */
(function () {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var STATIC = '/favicon.svg', SIZE = 64, DUR = 1800, STEP = 70;
  var cv = document.createElement('canvas'); cv.width = cv.height = SIZE;
  var ctx = cv.getContext('2d'); if (!ctx) return;
  var R = 13, C = [[32, 23, 6, -20], [24, 38, -20, 12], [40, 38, 20, 12]];
  function ease(t) { return 1 - Math.pow(1 - t, 3); }
  function circle(x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); }
  function frame(t) {
    var e = ease(Math.min(t / 0.7, 1)), core = Math.max(0, (t - 0.6) / 0.4);
    ctx.clearRect(0, 0, SIZE, SIZE);
    ctx.fillStyle = '#3E7C4A'; ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(0, 0, SIZE, SIZE, 14); else ctx.rect(0, 0, SIZE, SIZE);
    ctx.fill();
    ctx.strokeStyle = '#F3EBD3'; ctx.lineWidth = 3.5;
    C.forEach(function (c) { circle(c[0] + c[2] * (1 - e), c[1] + c[3] * (1 - e), R); ctx.stroke(); });
    if (core > 0) {
      ctx.save(); circle(32, 23, R); ctx.clip(); circle(24, 38, R); ctx.clip();
      ctx.globalAlpha = Math.min(core, 1); circle(40, 38, R); ctx.fillStyle = '#FFD27A'; ctx.fill(); ctx.restore();
    }
  }
  function set(href, type) {
    var old = document.querySelectorAll('link[rel~="icon"]');
    for (var i = 0; i < old.length; i++) old[i].parentNode.removeChild(old[i]);
    var l = document.createElement('link'); l.rel = 'icon'; l.type = type; l.href = href;
    document.head.appendChild(l);
  }
  var start = null, timer;
  function tick() {
    if (document.hidden) { start = null; return; }
    var now = Date.now(); if (start === null) start = now;
    var t = (now - start) / DUR;
    if (t >= 1) { clearInterval(timer); set(STATIC, 'image/svg+xml'); return; }
    frame(t); set(cv.toDataURL('image/png'), 'image/png');
  }
  timer = setInterval(tick, STEP);
})();
