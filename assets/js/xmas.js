/* Christmas intro on the home page (index.html decides and loads it; styles: mc.css, CHRISTMAS INTRO).
   Snow falls, the logo's three roofs rise and snow settles on them, the window under the red roof lights up
   warm and the greeting comes in; then the window's four panes grow into the home page's four panes (heating,
   cooling, ventilation, water) and the page is there. About five seconds; a click, a key or the wheel skips to
   the last step. index.html's head shows it once a day per browser, from 29 December to 14 January (the Old
   New Year), never with reduced motion or to robots; ?xmas on the address shows it any day, for a look.  */
(function () {
  var root = document.documentElement;
  if (root.dataset.xmas !== 'run') return;
  var WARM = '#FFC860';

  var ROOFS = [   // the symbol (assets/brand/logo/mc-symbol-white.svg): back to front, with each roof's snow
    { d: 'M715.9 0C807.58 115.23 899.22 230.47 990.9 345.66C976.91 345.66 962.93 345.66 948.95 345.66C871.29 248.09 793.59 150.55 715.9 52.97C685.7 90.7 655.51 128.48 625.27 166.21C618.4 157.58 611.48 148.91 604.57 140.23C641.68 93.52 678.79 46.76 715.9 0', cap: 'M613.0 129.0L611.0 119.3L613.1 112.9L615.3 106.4L616.4 99.2L617.7 92.1L620.6 86.3L624.9 81.6L628.7 76.5L631.1 70.3L633.7 64.3L638.1 59.7L643.7 56.1L648.0 51.3L649.8 44.7L651.2 37.7L654.4 32.1L659.1 27.8L662.9 22.7L664.8 16.1L666.8 9.5L671.4 5.1L678.0 2.2L683.6 -1.4L686.6 -7.1L688.9 -13.4L692.9 -18.4L697.2 -23.5L702.9 -27.0L709.2 -29.3L715.9 -30.0L722.6 -29.2L728.9 -27.0L734.6 -23.4L739.0 -18.3L744.0 -11.1L747.5 -2.5L755.3 2.5L763.9 7.1L767.5 15.5L770.7 24.3L777.2 30.4L782.0 37.8L783.9 47.6L789.2 54.7L797.6 59.3L802.9 66.4L806.7 74.7L813.5 80.6L819.5 87.1L821.6 96.7L824.7 105.6L830.8 112.0L835.6 119.5L838.9 128.2L844.5 135.1L850.7 141.5L854.0 150.1L856.6 159.4L860.0 168.0L859.1 180.0L856.7 181.9L715.9 3.9L615.3 130.8Z', t: .45 },
    { d: 'M494.18 0C585.86 115.23 677.54 230.47 769.22 345.66C755.23 345.66 741.25 345.66 727.27 345.66C649.57 248.09 571.88 150.55 494.18 52.97C464.38 90.23 434.57 127.5 404.77 164.77C398.16 155.66 391.6 146.6 385 137.54C421.41 91.72 457.77 45.86 494.18 0', cap: 'M394.4 125.0L391.7 115.0L392.6 107.9L395.1 102.0L398.2 96.6L400.5 90.6L402.5 84.3L405.4 78.8L410.0 74.5L414.8 70.5L418.0 65.2L419.5 58.5L421.4 52.2L425.0 47.2L429.4 42.8L432.4 37.3L433.9 30.6L435.9 24.4L440.5 20.1L446.6 17.1L451.6 13.3L454.6 7.8L457.0 1.8L461.0 -2.8L466.4 -6.4L470.7 -10.9L472.4 -17.4L476.1 -22.7L481.6 -26.1L487.7 -28.3L494.2 -29.0L500.7 -28.3L506.8 -26.1L512.3 -22.7L516.0 -17.3L518.6 -9.6L524.8 -4.7L530.7 0.4L534.0 7.6L538.0 14.2L545.3 18.3L552.1 22.7L555.2 30.1L557.3 38.2L562.1 44.3L567.4 49.8L570.2 57.4L572.5 65.5L577.8 71.1L584.6 75.5L589.3 81.6L592.1 89.2L596.5 95.5L601.9 101.1L605.2 108.3L606.8 116.8L609.7 124.4L614.0 130.7L617.5 137.8L619.5 146.1L618.7 156.5L616.4 158.4L494.2 3.9L396.7 126.9Z', t: .3 },
    { d: 'M275.9 0C367.54 115.23 459.22 230.47 550.9 345.66C536.91 345.66 522.93 345.66 508.95 345.66C431.29 248.09 353.59 150.55 275.9 52.97C197.93 150.55 119.92 248.09 41.91 345.66L0 345.66C91.95 230.43 183.91 115.23 275.9 0', cap: 'M144.9 164.1L143.3 152.5L146.6 144.8L150.4 137.5L152.3 128.7L154.3 120.0L158.9 113.3L163.8 106.9L166.7 98.8L170.4 91.5L177.4 86.7L183.6 81.4L186.3 73.2L189.1 65.1L194.7 59.2L199.5 52.7L201.2 43.7L204.4 36.0L211.9 31.6L218.9 26.9L222.5 19.3L226.8 12.5L234.1 8.0L239.6 2.0L240.7 -7.4L243.2 -15.8L249.8 -20.9L256.0 -25.0L262.0 -28.8L268.8 -31.2L275.9 -32.0L283.0 -31.2L289.8 -28.8L295.9 -25.0L302.1 -20.8L307.3 -17.1L310.3 -11.7L311.1 -4.4L312.2 2.6L316.0 7.4L321.7 10.8L326.4 14.9L329.0 20.7L331.5 26.5L335.9 30.9L341.9 34.0L346.6 38.1L348.8 44.2L349.7 51.4L352.0 57.4L355.9 62.2L359.7 67.1L361.8 73.2L363.1 80.0L365.7 85.9L369.8 90.5L373.8 95.1L376.3 101.0L377.5 107.9L378.3 115.2L375.5 125.2L373.2 127.1L275.9 3.9L147.2 166.0Z', t: .15 }
  ];
  var PANES = [[201.1, 214.9, 58], [287.9, 214.9, 58], [201.1, 287.4, 58.3], [287.9, 287.4, 58.3]];   // the window: x, y, height (63.3 wide)

  function svg() {
    return '<svg class="xmas__sym" viewBox="-14 -34 1019 392"><defs>'
      + '<radialGradient id="xmas-glow"><stop offset="0" stop-color="#FFC860" stop-opacity=".6"/><stop offset=".4" stop-color="#FFB042" stop-opacity=".2"/><stop offset="1" stop-color="#FFB042" stop-opacity="0"/></radialGradient>'
      + '<filter id="xmas-sh" x="-5%" y="-30%" width="110%" height="190%"><feDropShadow dx="0" dy="6" stdDeviation="5" flood-color="#0A0D30" flood-opacity=".5"/></filter></defs>'
      + '<circle class="xmas__glow" cx="276" cy="280" r="250" fill="url(#xmas-glow)"/>'
      + ROOFS.map(function (r) { return '<path class="xmas__roof" style="--d:' + r.t + 's" d="' + r.d + '"/>'; }).join('')
      + ROOFS.map(function (r, i) { return '<path class="xmas__cap" style="--d:' + (1.75 - i * .15).toFixed(2) + 's" filter="url(#xmas-sh)" d="' + r.cap + '"/>'; }).join('')
      + '<g class="xmas__win">' + PANES.map(function (p, i) {
        return '<rect class="xmas__pane" style="--d:' + (.95 + i * .13).toFixed(2) + 's" x="' + p[0] + '" y="' + p[1] + '" width="63.3" height="' + p[2] + '" rx="3"/>';
      }).join('') + '</g></svg>';
  }

  function start() {
    // too late (a slow line): the night over the page has lifted by now (mc.css), so no intro
    if (performance.now() > 2600) { root.dataset.xmas = 'done'; dispatchEvent(new Event('mc:xmas-done')); return; }
    var el = document.createElement('div');
    el.className = 'xmas';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<div class="xmas__stage">' + svg()
      + '<p class="xmas__t">გილოცავთ <span>შობა-ახალ წელს!</span></p><p class="xmas__s">გისურვებთ თბილ და მყუდრო ზამთარს</p></div>'
      + '<canvas class="xmas__snow"></canvas><button class="xmas__skip" type="button" tabindex="-1">გამოტოვება</button>';
    document.body.appendChild(el);
    var stage = el.querySelector('.xmas__stage');

    // the snow: flakes near and far, falling and swaying, a little wind
    var cv = el.querySelector('canvas'), cx = cv.getContext('2d'), dpr = Math.min(window.devicePixelRatio || 1, 2), W, H, flakes = [], raf = 0, last = 0;
    function size() { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    function flake(top) {
      var z = Math.random();
      return { x: Math.random() * W, y: top ? -6 : Math.random() * H, z: z, r: .7 + z * z * 2.8, v: 16 + z * 64, s: Math.random() * 6.3, w: .5 + Math.random() * 1.2, a: .3 + z * .65 };
    }
    size();
    for (var i = Math.round(Math.min(260, W * H / 5200)); i--;) flakes.push(flake(false));
    function frame(t) {
      var dt = last ? Math.min(.05, (t - last) / 1000) : 0;
      last = t;
      cx.clearRect(0, 0, W, H);
      cx.fillStyle = '#fff';
      for (var j = 0; j < flakes.length; j++) {
        var f = flakes[j];
        f.y += f.v * dt; f.s += f.w * dt; f.x += (4 + f.z * 8) * dt;
        if (f.y > H + 6) { flakes[j] = flake(true); continue; }
        cx.globalAlpha = f.a;
        cx.beginPath();
        cx.arc((f.x + Math.sin(f.s) * (5 + f.z * 12) + W) % W, f.y, f.r, 0, 6.2832);
        cx.fill();
      }
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    addEventListener('resize', size);

    // the end: the window's panes become the page's panes
    var asked = false, timer = setTimeout(go, 4100);
    function skip(e) { if (e.type !== 'keydown' || !/^(Tab|Shift|Control|Alt|Meta)$/.test(e.key)) go(true); }
    el.addEventListener('pointerdown', skip);
    addEventListener('keydown', skip);
    addEventListener('wheel', skip, { passive: true });
    function go(quick) {
      if (asked) return;
      asked = true;
      clearTimeout(timer);
      land(0, quick === true ? 600 : 2500);
    }
    function land(waited, wait) {   // the page's panes come with the catalogue: wait for them a little
      var panes = document.querySelectorAll('.xwin .xpane');
      if (panes.length < 4 && waited < wait) { setTimeout(function () { land(waited + 100, wait); }, 100); return; }
      var to = panes.length >= 4 ? [].slice.call(panes, 0, 4).map(function (p) {
        var cs = getComputedStyle(p);
        return { r: p.getBoundingClientRect(), c: cs.backgroundColor, rad: cs.borderTopLeftRadius };
      }) : grid();
      var win = el.querySelector('.xmas__win').getBoundingClientRect();
      stage.style.transformOrigin = (win.left + win.width / 2) + 'px ' + (win.top + win.height / 2) + 'px';
      [].forEach.call(el.querySelectorAll('.xmas__pane'), function (p, i) {
        var a = p.getBoundingClientRect(), b = to[i], tile = document.createElement('i');
        tile.className = 'xmas__tile';
        el.insertBefore(tile, cv);
        // the warm light turns into the pane's colour while the pane is still small (halfway, the two make grey)
        tile.animate([
          { offset: 0, left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px', borderRadius: '3px', backgroundColor: WARM, boxShadow: '0 0 26px 6px rgba(255,180,70,.5)' },
          { offset: .3, backgroundColor: b.c, boxShadow: '0 0 0 1.5px rgba(255,255,255,.4)' },   // a light edge: MC Blue on the night
          { offset: 1, left: b.r.left + 'px', top: b.r.top + 'px', width: b.r.width + 'px', height: b.r.height + 'px', borderRadius: b.rad, backgroundColor: b.c, boxShadow: '0 0 0 0 rgba(255,255,255,0)' }
        ], { duration: 1100, delay: i * 30, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'both' });
      });
      el.classList.add('is-go');
      setTimeout(function () {
        el.classList.add('is-out');
        root.dataset.xmas = 'done';
        dispatchEvent(new Event('mc:xmas-done'));
      }, 1280);
      setTimeout(function () {
        cancelAnimationFrame(raf);
        removeEventListener('resize', size);
        removeEventListener('keydown', skip);
        removeEventListener('wheel', skip);
        el.remove();
      }, 1850);
    }
    // without the page's panes (the catalogue is late): the window's four panes over the first screen
    function grid() {
      var w = document.querySelector('.xwin'), r = w && w.getBoundingClientRect(), g = 12, cols = ['#E32226', '#2B3179', '#00A551', '#6EB3D6'];
      if (!r || r.height < 200) r = { left: 0, top: r ? r.top : 84, width: innerWidth, height: innerHeight - (r ? r.top : 84) };
      var cw = (r.width - 3 * g) / 2, ch = (r.height - 3 * g) / 2;
      return cols.map(function (c, i) {
        return { r: { left: r.left + g + (i % 2) * (cw + g), top: r.top + g + (i > 1) * (ch + g), width: cw, height: ch }, c: c, rad: '28px' };
      });
    }
  }
  (function wait() { if (document.body) start(); else setTimeout(wait, 10); })();
})();
