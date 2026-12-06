/* Scene 7: Quick-fire quiz (5 CIE 0266 Research Methods questions with 4.0 s think pause) + Season Finale stinger
   (Tara finally nails IV, DV, and zero confounds, graduating Room P2!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -175, width: 690, height: 350, rx: 24, fill: 'rgba(15,23,42,0.96)', stroke: PSY.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -112, 'CONTROL GROUP · SEASON FINALE GRADUATE', { size: 25, weight: 800, anchor: 'middle', fill: PSY.gold, ls: 1.5 });
  const score = T(panel, 0, 8, '5 / 5 · IV ✓ DV ✓', { size: 60, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const sub = T(panel, 0, 102, '“Field experiment on canteen curry puffs — with consent!” — Tara', { size: 22, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = psyQuizScene(S, {
    accent: PSY.accent,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      psyPop(panel, t, at('sting1'), 760, 395);
      op(score, 0.35 + 0.65 * P(t, at('sting1') + 0.25, 0.35, pop));
      op(sub, P(t, mid('sting2', 0.3), 0.35, linear));
    },
  });
  return base;
});
