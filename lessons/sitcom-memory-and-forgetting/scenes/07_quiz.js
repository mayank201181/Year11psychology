/* Scene 7: Quick-fire quiz (5 CIE 0266 questions with 4.0 s think pause) + sitcom callback stinger
   (Tara scores 5/5 without pastel highlighters; Hippo celebrates hippocampal consolidation). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -175, width: 690, height: 350, rx: 24, fill: 'rgba(15,23,42,0.96)', stroke: PSY.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -112, 'HIPPO CONSOLIDATION AWARD', { size: 28, weight: 800, anchor: 'middle', fill: PSY.gold, ls: 2 });
  const score = T(panel, 0, 8, '5 / 5  (0 Highlighters!)', { size: 60, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const sub = T(panel, 0, 108, '“Where are my highlighters? Cue-dependent!” — Hippo', { size: 25, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = psyQuizScene(S, {
    accent: PSY.accent,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      psyPop(panel, t, at('sting1'), 760, 395);
      op(score, 0.35 + 0.65 * P(t, at('sting1') + 0.25, 0.35, pop));
      op(sub, P(t, mid('sting2', 0.35), 0.35, linear));
    },
  });
  return base;
});
