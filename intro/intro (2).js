/* Soulstoones — calm wrap intro.
   Built from the reference prototype (Soulstoones_calm-intro-prototype.html):
   same shell, same sequence and timings, same session rule.
   Changes are the brief's section 3, nothing else. */
(function () {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';
  var intro = document.getElementById('intro');
  var seen = false;
  try { seen = sessionStorage.getItem('ss-intro') === '1'; } catch (e) {}

  var params = new URLSearchParams(location.search);
  if (seen && !params.has('replay')) {
    intro.remove();
    return;
  }

  function el(name, attrs) {
    var node = document.createElementNS(NS, name);
    for (var key in attrs) node.setAttribute(key, attrs[key]);
    return node;
  }

  /* One cord segment = an edge stroke, the ivory rope, and (front only)
     a twist line that is revealed through #reveal by the same draw. */
  function cord(layer, d, t, dur, w) {
    var group = document.getElementById(layer);
    [['sh', w + 2.4], ['rope', w]].forEach(function (pair) {
      var p = el('path', { d: d, pathLength: '1', 'stroke-width': pair[1], 'class': 'cord ' + pair[0] });
      p.style.setProperty('--t', t + 's');
      p.style.setProperty('--d', dur + 's');
      group.appendChild(p);
    });
    if (layer !== 'front') return;
    var mask = el('path', { d: d, pathLength: '1', 'stroke-width': w + 3, 'class': 'cord' });
    mask.style.setProperty('--t', t + 's');
    mask.style.setProperty('--d', dur + 's');
    document.getElementById('masklayer').appendChild(mask);
    document.getElementById('weave').appendChild(el('path', { d: d, 'stroke-width': 1.3, 'class': 'weave-line' }));
  }

  /* a junction is the cord thickening at a crossing, not a bead:
     a small flattened ellipse, slightly darker than the cord, set askew */
  function knot(cx, cy, rx, t, rot) {
    var c = el('ellipse', { cx: cx, cy: cy, rx: rx, ry: (rx * 0.62).toFixed(2),
      transform: 'rotate(' + rot + ' ' + cx + ' ' + cy + ')',
      fill: '#f3e8d3', stroke: '#6a4a33', 'stroke-opacity': '.42',
      'stroke-width': '.9', 'class': 'knot' });
    c.style.setProperty('--t', t + 's');
    document.getElementById('knots').appendChild(c);
  }

  /* 1) two strands come down from above and meet at the top knot */
  cord('front', 'M188 30 C190 90 196 170 200 250', 0.5, 0.9, 5);
  cord('front', 'M212 30 C210 90 204 170 200 250', 0.62, 0.9, 5);
  knot(200, 252, 7.4, 1.35, -18);

  /* 2) the cord wraps the stone: back halves behind it, front halves in front */
  cord('back', 'M200 250 C128 280 122 440 200 490', 1.5, 1.0, 4);
  cord('back', 'M200 250 C272 280 278 440 200 490', 1.6, 1.0, 4);
  cord('front', 'M200 250 C150 290 148 440 200 490', 1.7, 1.0, 4.4);
  cord('front', 'M200 250 C250 290 252 440 200 490', 1.85, 1.0, 4.4);

  /* 3) two horizontal turns close the net — each goes behind the stone as well */
  cord('back', 'M120 332 C155 304 243 304 278 332', 2.5, 0.7, 4);
  cord('back', 'M123 410 C158 382 245 382 280 410', 2.8, 0.7, 4);
  cord('front', 'M120 332 C155 354 243 354 278 332', 2.55, 0.7, 4);
  cord('front', 'M123 410 C158 436 245 436 280 410', 2.85, 0.7, 4);
  knot(154, 342, 4.6, 3.3, 22);
  knot(246, 342, 4.4, 3.4, -28);
  knot(152, 421, 4.5, 3.55, -14);
  knot(248, 421, 4.6, 3.65, 31);

  /* 4) bottom knot and a short loose tail */
  knot(200, 490, 7.2, 3.75, 12);
  cord('front', 'M200 498 C206 516 196 526 204 536', 3.8, 0.5, 4);

  /* ---------------------------------------------------------------- shell */

  var closed = false;
  function close() {
    if (closed) return;
    closed = true;
    try { sessionStorage.setItem('ss-intro', '1'); } catch (e) {}
    intro.classList.add('done');
    document.body.style.overflow = '';
    window.setTimeout(function () { intro.remove(); }, 1000);
  }

  document.body.style.overflow = 'hidden';
  document.getElementById('enter').addEventListener('click', close);
  document.getElementById('skip').addEventListener('click', close);
  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' || e.key === 'Esc') close();
  });

  var reduce = false;
  try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  var enter = document.getElementById('enter');
  window.setTimeout(function () {
    enter.disabled = false;                 /* focusable only once it is on screen */
    enter.focus({ preventScroll: true });
  }, reduce ? 0 : 5200);
})();
