/* Scene 4: Batson's Empathy-Altruism Hypothesis (1981) & Bandura's Social Learning Theory (1977) + Social Norms.
   Bespoke animated showpieces: (1) Batson (1981) 'Elaine' 2x2 Easy vs Difficult Escape Bar Chart (64% -> 18% vs
   82% -> 91%); (2) Bandura (1977) A-R-M-M Mediational Stepper + Modelling & Norms comparisons! */
scene('empathy', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.add('stage', psyStageBg(d.bg));
  d.who('dr_kerr'); d.who('stat'); d.who('tara'); d.who('hippo');

  // 1. Batson Dual-Pathway compare card
  const cBatson = psyCompare(d.fg, {
    title: 'PERSONAL DISTRESS',
    col: PSY.bad,
    body: '• **Self-focused** anxiety & alarm\n• Drives **egoistic** motivation to stop own discomfort\n• Walks away if escape is **easy**!',
  }, {
    title: 'EMPATHIC CONCERN',
    col: PSY.good,
    body: '• **Other-focused** sympathy & warmth (via perspective-taking)\n• Drives **true altruism**\n• Helps even when escape is **easy**!',
  }, { w: 750 });

  // 2. Batson (1981) 'Elaine' Procedure card
  const cElaine = psyCard(d.fg, '**CLASSIC STUDY — BATSON ET AL. (1981): “ELAINE” SHOCK STUDY**\n• Female undergraduates watched confederate **“Elaine”** struggle with electric shocks\n• **IV 1 (Empathy):** High (similar values) vs Low (dissimilar values)\n• **IV 2 (Escape):** **Easy** (leave after Trial 2) vs **Difficult** (watch Trials 3–10)\n• **DV:** % volunteering to take Elaine’s remaining shocks', { w: 745, size: 24, stroke: PSY.sky, tab: '2 × 2 EXPERIMENT', tabCol: '#0369A1', boldFill: '#FFE45C' });

  // 3. Bespoke Showpiece 1: Batson (1981) 2x2 Bar Chart
  const elG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.emerald, 'stroke-width': 4 }, elG);
  T(elG, 0, -182, 'BATSON ET AL. (1981): % TAKING ELAINE’S SHOCKS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes
  E('line', { x1: -285, y1: 95, x2: 315, y2: 95, stroke: '#94A3B8', 'stroke-width': 3 }, elG);
  E('line', { x1: -285, y1: 95, x2: -285, y2: -130, stroke: '#94A3B8', 'stroke-width': 3 }, elG);
  T(elG, -298, -118, '100%', { size: 15, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  T(elG, -298, -10, '50%', { size: 15, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  T(elG, -298, 95, '0%', { size: 15, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });

  // Group headers
  T(elG, -145, 146, 'LOW EMPATHY (Egoistic)', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(elG, 165, 146, 'HIGH EMPATHY (Altruistic)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const bBars = [
    { x: -200, pct: 64, col: '#F59E0B', sub: 'Difficult' },
    { x: -90,  pct: 18, col: PSY.bad,   sub: 'Easy' },
    { x: 110,  pct: 82, col: '#34D399', sub: 'Difficult' },
    { x: 220,  pct: 91, col: PSY.emerald, sub: 'Easy' },
  ].map(c => {
    const h = 205 * (c.pct / 100);
    const r = E('rect', { x: c.x - 38, y: 95, width: 76, height: 0, rx: 8, fill: c.col }, elG);
    const tEl = T(elG, c.x, 95 - h - 10, `${c.pct}%`, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(elG, c.x, 120, c.sub, { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return { r, tEl, h };
  });

  const dropChip = chip(elG, '−46 pts flight!', { size: 16, fill: 'rgba(239,68,68,0.24)', stroke: PSY.bad, sw: 2, color: '#FCA5A5' });
  tr(dropChip, -145, -110);
  const gapChip = chip(elG, 'Easy Escape: 91% vs 18% (+73 pts!)', { size: 17, fill: 'rgba(34,197,94,0.22)', stroke: PSY.emerald, sw: 2, color: '#56D69B' });
  tr(gapChip, 10, 186);

  // 4. Cialdini Counter-Argument card
  const cCiald = psyCard(d.fg, '**COUNTER-ARGUMENT — CIALDINI ET AL. (1987)**\n• **Negative-State Relief Model:** High-empathy observers feel lingering **sadness** that would follow them even out the door!\n• Helping could still be an **egoistic mood-repair strategy** to gain a warm inner glow.', { w: 735, size: 25, stroke: PSY.gold, tab: 'EGOISM DEBATE', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 5. Bandura (1977) Social Learning Theory A-R-M-M stepper
  const cBand = psySteps(d.fg, 'BANDURA (1977) SOCIAL LEARNING: A-R-M-M', [
    ['ATTENTION', 'Notice a helpful role model in action'],
    ['RETENTION', 'Store the prosocial script in memory'],
    ['MOTOR REP.', 'Have the physical skill to perform help'],
    ['MOTIVATION', 'Expect direct or **vicarious** reinforcement'],
  ], { w: 745, stroke: PSY.accent });

  // 6. Modelling vs Direct & Vicarious Reinforcement card
  const cModels = psyCard(d.fg, '**MODELLING & REINFORCEMENT EVIDENCE**\n• **Bryan & Test (1967):** Motorists **~65% more likely** to help a flat tyre after passing a helpful model 400 m earlier (plus Salvation Army kettle!)\n• **Direct reinforcement (Moss & Page, 1972):** Helper praised directly\n• **Vicarious reinforcement (Rushton & Teachman, 1978):** Seeing a model praised boosted children’s token donations to “Bobby”!', { w: 745, size: 24, stroke: PSY.sky, tab: 'SOCIAL LEARNING', tabCol: '#0369A1', boldFill: '#FFE45C' });

  // 7. Social Norms compare card
  const cNorms = psyCompare(d.fg, {
    title: 'RECIPROCITY NORM',
    col: PSY.gold,
    body: '• **Gouldner (1960):** Help — and never harm — those who have helped us\n• Real world: free charity pens or labels **double donations**!',
  }, {
    title: 'SOCIAL RESPONSIBILITY',
    col: PSY.emerald,
    body: '• **Berkowitz (1972):** Moral duty to help dependent people (children, elderly, sick)\n• Provided they aren’t **blamed** for causing their own need',
  }, { w: 750 });

  // 8. Evaluation compare card
  const cEmpEval = psyCompare(d.fg, {
    title: 'EMPATHY–ALTRUISM',
    col: PSY.sky,
    body: '• **Strength:** Tight experimental control over escape & empathy\n• **Limit:** Artificial lab shocks & unresolved egoism debate (**Cialdini**)',
  }, {
    title: 'SOCIAL LEARNING',
    col: PSY.accent,
    body: '• **Strength:** Explains cultural teaching, modelling & reinforcement\n• **Limit:** Downplays innate **genetic** & evolutionary predispositions',
  }, { w: 750 });

  d.shot(0, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('elaine') - 0.05, { set: 'room', cast: { stat: { x: 205, y: 465, s: 0.96, mood: 'neutral' } } })
    .shot(at('elres') - 0.05, { set: 'stage', cast: { stat: { x: 195, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('cialdini') - 0.05, { set: 'room', cast: { tara: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('bandura') - 0.05, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('models') - 0.05, { set: 'room', cast: { tara: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('norms') - 0.05, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('empeval') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'deadpan' } } });

  d.pop(cBatson, at('batson') + 0.06, end('batson') + 0.2, 765, 375);
  d.pop(cElaine, at('elaine') + 0.06, end('elaine') + 0.2, 765, 375);
  d.pop(elG, at('elres') + 0.06, end('elres') + 0.22, 765, 390);
  d.pop(cCiald, at('cialdini') + 0.06, end('cialdini') + 0.2, 765, 375);
  d.pop(cBand, at('bandura') + 0.06, end('bandura') + 0.2, 765, 385);
  d.pop(cModels, at('models') + 0.06, end('models') + 0.2, 765, 375);
  d.pop(cNorms, at('norms') + 0.06, end('norms') + 0.2, 765, 375);
  d.pop(cEmpEval, at('empeval') + 0.08, end('empeval') + 0.22, 775, 385);

  return t => {
    d.upd(t);
    if (t >= at('elres') && t < at('cialdini')) {
      bBars.forEach(({ r, tEl, h }, i) => {
        const bp = P(t, at('elres') + 0.12 + i * 0.35, 0.58, easeOut);
        attr(r, 'y', 95 - h * bp); attr(r, 'height', h * bp); op(tEl, bp);
      });
      op(dropChip, P(t, mid('elres', 0.35), 0.3, ease));
      op(gapChip, P(t, mid('elres', 0.65), 0.35, ease));
    }
    if (t >= at('bandura') && t < at('models')) {
      const p = clamp((t - at('bandura')) / Math.max(0.1, end('bandura') - at('bandura')));
      cBand.step(1 + p * 3.5);
    }
  };
});
