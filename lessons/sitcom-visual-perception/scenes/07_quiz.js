/* Scene 7: Quick-fire quiz (5 CIE 0266 Visual Perception questions with 4.0 s think pause) + sitcom callback stinger
   (Tara nails the pen-cap drop with BOTH eyes open; Hippo serves her celebratory biscuit on a tiny Ebbinghaus saucer!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 24, fill: 'rgba(15,23,42,0.96)', stroke: PSY.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -126, 'BOTH EYES OPEN — BINOCULAR REDEMPTION!', { size: 25, weight: 800, anchor: 'middle', fill: PSY.gold, ls: 1 });
  const score = T(panel, 0, -48, '5 / 5  (DEAD CENTRE!)', { size: 54, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Mini pen + landing green cap on left, tiny Ebbinghaus biscuit saucer on right!
  const penG = G(panel); tr(penG, -155, 42);
  E('rect', { x: -8, y: 0, width: 16, height: 50, rx: 4, fill: PSY.gold, stroke: '#B45309', 'stroke-width': 2 }, penG);
  const cap = E('rect', { x: -11, y: -58, width: 22, height: 34, rx: 6, fill: PSY.teal, stroke: '#CCFBF1', 'stroke-width': 2 }, penG);
  T(penG, 0, 72, 'Convergence locked!', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  const bisG = G(panel); tr(bisG, 145, 32);
  E('circle', { cx: 0, cy: 0, r: 40, fill: '#F8FAFC', stroke: '#94A3B8', 'stroke-width': 3 }, bisG);
  E('circle', { cx: 0, cy: 0, r: 26, fill: '#D97706', stroke: '#92400E', 'stroke-width': 2.5 }, bisG);
  [[-10, -8], [12, -4], [-4, 12], [8, 10]].forEach(([x, y]) => E('circle', { cx: x, cy: y, r: 3.5, fill: '#451A03' }, bisG));
  T(bisG, 0, 70, 'Ebbinghaus saucer (+20%!)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  const sub = T(panel, 0, 154, '“Looks 20% bigger — zero extra calories!” — Hippo', { size: 22, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = psyQuizScene(S, {
    accent: PSY.accent,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      psyPop(panel, t, at('sting1'), 760, 395);
      op(score, 0.35 + 0.65 * P(t, at('sting1') + 0.25, 0.35, pop));
      const land = P(t, mid('sting1', 0.32), 0.55, ease);
      attr(cap, 'y', lerp(-62, -28, land));
      op(bisG, P(t, at('sting2') + 0.08, 0.35, pop));
      op(sub, P(t, mid('sting2', 0.35), 0.35, linear));
    },
  });
  return base;
});
