/* Scene 7: Quick-fire quiz (5 CIE 0266 Sleep & Dreams questions with 4.0 s think pause) + sitcom callback stinger
   (Tara scores 5/5 and pledges 90-min pre-bed screen cut; Hippo warns about SWS-rebound sleepwalking). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -175, width: 690, height: 350, rx: 24, fill: 'rgba(15,23,42,0.96)', stroke: PSY.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -112, 'PINEAL SLEEP HYGIENE AWARD', { size: 28, weight: 800, anchor: 'middle', fill: PSY.gold, ls: 2 });
  const score = T(panel, 0, 8, '5 / 5  (0 Midnight Laptops!)', { size: 50, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const sub = T(panel, 0, 106, '“No all-nighters — or SWS rebound sends you sleepwalking!” — Hippo', { size: 18.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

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
