/* Scene 7: Quick-fire quiz (5 CIE 0266 Language Development questions with 4.0 s think pause) + sitcom callback stinger
   (Tara cancels Leo's TV cartoons for Bruner's LASS picture-book reading; Hippo's honeybee straight-UP callback). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 24, fill: 'rgba(15,23,42,0.96)', stroke: PSY.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -124, 'BRUNER LASS + WUG GOLD AWARD', { size: 27, weight: 800, anchor: 'middle', fill: PSY.gold, ls: 2 });
  const score = T(panel, 0, -26, '5 / 5  (Zero TV Cartoons!)', { size: 48, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Mini cartoon Wug on left + confused Bee pointing UP on right
  const miniWug = G(panel); tr(miniWug, -264, 54, 0.66);
  E('path', { d: 'M-30,6 C-34,-28 -12,-42 6,-34 C14,-30 22,-18 36,-14 C24,-4 28,16 14,28 C-2,36 -26,28 -30,6 Z', fill: ball('#38BDF8', '#0284C7'), stroke: '#0F172A', 'stroke-width': 3.5 }, miniWug);
  E('circle', { cx: 4, cy: -14, r: 7, fill: '#FFFFFF', stroke: '#0F172A', 'stroke-width': 2.5 }, miniWug);
  E('circle', { cx: 6, cy: -14, r: 3.2, fill: '#0F172A' }, miniWug);

  const miniBee = G(panel); tr(miniBee, 254, 54, 0.8);
  E('ellipse', { cx: 0, cy: 0, rx: 14, ry: 20, fill: '#F59E0B', stroke: '#0F172A', 'stroke-width': 3 }, miniBee);
  E('line', { x1: -11, y1: -4, x2: 11, y2: -4, stroke: '#0F172A', 'stroke-width': 3.5 }, miniBee);
  E('line', { x1: -11, y1: 6, x2: 11, y2: 6, stroke: '#0F172A', 'stroke-width': 3.5 }, miniBee);
  T(miniBee, 22, -10, '↑ ?', { size: 24, weight: 800, fill: '#FCA5A5' });

  const sub1 = T(panel, 0, 58, 'Picture-book reading with Leo tonight!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const sub2 = T(panel, 0, 128, '“Hold it straight UP and a bee loses the plot!” — Hippo', { size: 20, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = psyQuizScene(S, {
    accent: PSY.accent,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      psyPop(panel, t, at('sting1'), 760, 395);
      op(score, 0.35 + 0.65 * P(t, at('sting1') + 0.25, 0.35, pop));
      op(sub1, P(t, mid('sting1', 0.35), 0.35, linear));
      op(sub2, P(t, mid('sting2', 0.3), 0.35, linear));
      op(miniBee, P(t, at('sting2'), 0.35, pop));
    },
  });
  return base;
});
