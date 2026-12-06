/* Scene 1: Bystander Apathy, Diffusion of Responsibility & Pluralistic Ignorance.
   Bespoke animated showpieces: (1) Darley & Latané (1968) Crowd Diffusion Curve & Bars (85% -> 62% -> 31%) with
   latency badges & 100/n duty share; (2) Latané & Darley (1970) 5-Step Cognitive Decision Model Flowchart (N-I-R-K-I)
   lighting up sequentially with red psychological barriers below! */
scene('bystander', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.add('stage', psyStageBg(d.bg));
  d.who('dr_kerr'); d.who('tara'); d.who('stat'); d.who('hippo'); d.who('ethics');

  // 1. Prosocial vs Altruism compare card
  const cDef = psyCompare(d.fg, {
    title: 'PROSOCIAL BEHAVIOUR',
    col: PSY.sky,
    body: '• Umbrella term: **any voluntary act** intended to benefit another\n• Regardless of helper’s motive (may include praise or guilt relief)',
  }, {
    title: 'ALTRUISM (STRICTER)',
    col: PSY.good,
    body: '• Purely **unselfish** concern for another’s welfare\n• At personal cost with **zero expected external or internal reward**',
  }, { w: 750 });

  // 2. Bystander Effect intro card
  const cEffect = psyCard(d.fg, '**BYSTANDER APATHY (BYSTANDER EFFECT)**\n• Sparked by **1964** Kitty Genovese case (New York)\n• **Latané & Darley:** Individuals are **less likely and slower** to help when passive others are present than when alone.', { w: 720, size: 27, stroke: PSY.accent, tab: 'KEY CONCEPT', tabCol: '#7E22CE', boldFill: '#FFE45C' });

  // 3. Darley & Latané (1968) Procedure card
  const cStudy = psyCard(d.fg, '**CORE STUDY — DARLEY & LATANÉ (1968)**\n• **Sample & Design:** **72 NYU students** (59 F, 13 M); **independent measures** lab experiment\n• **Procedure:** Isolated soundproof cubicles, one-way 2-min intercom turns; pre-recorded **confederate** simulated an epileptic seizure\n• **IV:** Perceived group size (0, 1, or 4 other bystanders) · **DVs:** % reporting & latency (s)', { w: 740, size: 25, stroke: PSY.sky, tab: 'NAMED CORE STUDY', tabCol: '#0369A1', boldFill: '#FFE45C' });

  // 4. Bespoke Showpiece 1: Bystander Crowd Diffusion Curve & Bars (Darley & Latané, 1968)
  const diffG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.gold, 'stroke-width': 4 }, diffG);
  T(diffG, 0, -182, 'DARLEY & LATANÉ (1968): INTERCOM SEIZURE DROP', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes
  E('line', { x1: -285, y1: 96, x2: 315, y2: 96, stroke: '#94A3B8', 'stroke-width': 3 }, diffG);
  E('line', { x1: -285, y1: 96, x2: -285, y2: -130, stroke: '#94A3B8', 'stroke-width': 3 }, diffG);
  T(diffG, -298, -118, '100%', { size: 16, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  T(diffG, -298, -10, '50%', { size: 16, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  T(diffG, -298, 96, '0%', { size: 16, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });

  // 3 condition bars + latency & duty chips
  const conds = [
    { x: -185, pct: 85, col: PSY.emerald, lbl: '2-Person (0 others)', lat: '52 s', duty: '100% duty' },
    { x: 15,   pct: 62, col: PSY.gold,    lbl: '3-Person (1 other)',  lat: '93 s', duty: '50% duty' },
    { x: 215,  pct: 31, col: PSY.bad,     lbl: '6-Person (4 others)', lat: '166 s', duty: '20% (100÷5)' },
  ];
  const barEls = conds.map(c => {
    const maxH = 212, h = maxH * (c.pct / 100);
    const rEl = E('rect', { x: c.x - 48, y: 96, width: 96, height: 0, rx: 8, fill: c.col, opacity: 0.88 }, diffG);
    const pTxt = T(diffG, c.x, 96 - h - 12, `${c.pct}%`, { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(diffG, c.x, 124, c.lbl, { size: 16, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
    const sub = T(diffG, c.x, 148, `${c.lat} · ${c.duty}`, { size: 15, weight: 700, anchor: 'middle', fill: c.col, font: FB });
    return { rEl, pTxt, sub, h };
  });
  // Diffusion curve connecting tops
  const dCurvePts = [[-185, 96 - 212 * 0.85], [15, 96 - 212 * 0.62], [215, 96 - 212 * 0.31]];
  const dCurve = E('path', { d: openPath(dCurvePts), fill: 'none', stroke: '#FFFFFF', 'stroke-width': 4, 'stroke-dasharray': '1 1', pathLength: 1 }, diffG);

  const dropBanner = G(diffG); tr(dropBanner, 0, 188);
  E('rect', { x: -342, y: -22, width: 684, height: 44, rx: 11, fill: 'rgba(245,183,49,0.18)', stroke: PSY.gold, 'stroke-width': 2 }, dropBanner);
  T(dropBanner, 0, 7, '85% − 31% = 54 percentage-point drop  ·  Non-helpers: sweaty palms (moral conflict!)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5. Bespoke Showpiece 2: Latané & Darley (1970) 5-Step Cognitive Decision Flowchart
  const flowG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.accent, 'stroke-width': 4 }, flowG);
  T(flowG, 0, -182, 'LATANÉ & DARLEY (1970): 5-STEP DECISION MODEL', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const gates = [
    ['1. NOTICE', 'Spot event', 'Distraction', 'Noise / rushing', PSY.sky],
    ['2. INTERPRET', 'Emergency?', 'Pluralistic', 'Ignorance (75→10%)', PSY.sky],
    ['3. DUTY', 'My job?', 'Diffusion of', 'Resp. (1/n)', PSY.sky],
    ['4. KNOW HOW', 'Competence', 'Skill Deficit', 'No CPR / aid', PSY.sky],
    ['5. ACT!', 'HELP GIVEN', 'Audience', 'Inhibition / fear', PSY.emerald],
  ];
  const gateEls = gates.map(([top, sub, b1, b2, col], i) => {
    const cx = -284 + i * 142;
    const gg = G(flowG); tr(gg, cx, -58);
    const hl = E('rect', { x: -64, y: -50, width: 128, height: 100, rx: 14, fill: 'none', stroke: '#FFE45C', 'stroke-width': 5, opacity: 0 }, gg);
    E('rect', { x: -58, y: -44, width: 116, height: 88, rx: 10, fill: i === 4 ? 'rgba(34,197,94,0.22)' : 'rgba(56,189,248,0.18)', stroke: col, 'stroke-width': 2.5 }, gg);
    T(gg, 0, -10, top, { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(gg, 0, 18, sub, { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    // Red barrier drop-out below
    const bg = G(flowG); tr(bg, cx, 78);
    E('line', { x1: 0, y1: -92, x2: 0, y2: -40, stroke: PSY.bad, 'stroke-width': 3, 'stroke-dasharray': '5 4' }, bg);
    E('rect', { x: -62, y: -38, width: 124, height: 76, rx: 10, fill: 'rgba(239,68,68,0.2)', stroke: PSY.bad, 'stroke-width': 2 }, bg);
    T(bg, 0, -8, b1, { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
    T(bg, 0, 14, b2, { size: 13, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });
    if (i < 4) arrow(flowG, cx + 60, -58, cx + 82, -58, { color: PSY.gold, width: 3, head: 10 });
    return { gg, hl, bg };
  });

  const nirkiBar = G(flowG); tr(nirkiBar, 0, 178);
  E('rect', { x: -340, y: -24, width: 680, height: 48, rx: 12, fill: 'rgba(192,132,252,0.2)', stroke: PSY.accent, 'stroke-width': 2.5 }, nirkiBar);
  T(nirkiBar, 0, 7, 'Hook N-I-R-K-I:  Never Ignore Real Kind Impulse  (Smoke study: 75% alone vs 10%)', { size: 18, weight: 800, anchor: 'middle', fill: '#E9D5FF', font: FB });

  // 6. Real-world break card (Point & Assign + Singapore myResponder)
  const cPoint = psyCard(d.fg, '**HOW TO SHATTER STEPS 2 & 3 IN A CROWD**\n• **Point & Assign:** “You in the blue shirt — call 995!” (gives **100% responsibility** to one person!)\n• **Singapore SCDF myResponder App:** Alerts trained helpers within **400 m** + marks the nearest **AED**!', { w: 730, size: 26, stroke: PSY.emerald, tab: 'REAL-WORLD APPLICATION', tabCol: '#15803D', boldFill: '#56D69B' });

  // 7. Evaluation compare card
  const cEval = psyCompare(d.fg, {
    title: 'STRENGTHS (DARLEY & LATANÉ)',
    col: PSY.good,
    body: '• High **internal validity** & standardisation\n• Isolated cubicles removed visual cues → proved **diffusion alone** cuts helping',
  }, {
    title: 'LIMITATIONS & ETHICS',
    col: PSY.bad,
    body: '• Low **ecological validity** (disembodied headphone voice)\n• US student **population bias**\n• **Deception** & acute distress (mitigated by full **debriefing**)',
  }, { w: 750 });

  d.shot(0, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('effect') - 0.05, { set: 'room', cast: { tara: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('study') - 0.05, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('curve') - 0.05, { set: 'stage', cast: { stat: { x: 195, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('steps1') - 0.05, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('point') - 0.05, { set: 'room', cast: { tara: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('eval') - 0.05, { conf: 'ethics', cast: { ethics: { x: 245, y: 445, s: 1.0, mood: 'deadpan' } } });

  d.pop(cDef, at('def') + 0.06, end('def') + 0.2, 765, 375);
  d.pop(cEffect, at('effect') + 0.06, end('effect') + 0.2, 765, 375);
  d.pop(cStudy, at('study') + 0.06, end('study') + 0.2, 765, 375);
  d.pop(diffG, at('curve') + 0.06, end('curve') + 0.22, 765, 390);
  d.pop(flowG, at('steps1') + 0.06, end('steps2') + 0.22, 765, 390);
  d.pop(cPoint, at('point') + 0.06, end('point') + 0.2, 765, 375);
  d.pop(cEval, at('eval') + 0.08, end('eval') + 0.22, 775, 385);

  return t => {
    d.upd(t);
    if (t >= at('curve') && t < at('steps1')) {
      barEls.forEach(({ rEl, pTxt, sub, h }, i) => {
        const bp = P(t, at('curve') + 0.15 + i * 0.45, 0.65, easeOut);
        const curH = h * bp;
        attr(rEl, 'y', 96 - curH);
        attr(rEl, 'height', curH);
        op(pTxt, bp);
        op(sub, bp);
      });
      const cp = P(t, mid('curve', 0.35), 1.0, ease);
      dCurve.setAttribute('stroke-dashoffset', (1 - cp).toFixed(4));
      op(dropBanner, P(t, mid('curve', 0.52), 0.4, ease));
    }
    if (t >= at('steps1') && t < at('point')) {
      const in1 = t < at('steps2');
      const p1 = in1 ? clamp((t - at('steps1')) / Math.max(0.1, end('steps1') - at('steps1'))) : 1;
      const p2 = in1 ? 0 : clamp((t - at('steps2')) / Math.max(0.1, end('steps2') - at('steps2')));
      const pulse = 0.65 + 0.35 * wave(t, 0.9);
      gateEls.forEach(({ gg, hl, bg }, i) => {
        const shown = i === 0 ? p1 > 0.05 : i === 1 ? p1 > 0.25 : i === 2 ? p1 > 0.65 : i === 3 ? p2 > 0.05 : p2 > 0.35;
        op(gg, shown ? 1 : 0.24);
        op(bg, shown ? 1 : 0.18);
        const active = (in1 && ((i === 0 && p1 < 0.25) || (i === 1 && p1 >= 0.25 && p1 < 0.65) || (i === 2 && p1 >= 0.65))) ||
                       (!in1 && ((i === 3 && p2 < 0.35) || (i === 4 && p2 >= 0.35)));
        op(hl, active ? pulse : 0);
      });
      op(nirkiBar, !in1 ? P(t, mid('steps2', 0.55), 0.35, ease) : P(t, mid('steps1', 0.4), 0.35, ease) * 0.7);
    }
  };
});
