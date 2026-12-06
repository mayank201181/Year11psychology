/* Scene 2: Cost-Reward Arousal Model (Piliavin et al., 1969; 1981) & Situational/Social Identity Factors (Levine 2001/2005).
   Bespoke animated showpieces: (1) Piliavin 2x2 Arousal-Cost-Reward Matrix; (2) Piliavin (1969) NYC Subway Cane vs Drunk
   Bar Chart & Latency Race (95% in 5 s vs 50% in 109 s); (3) Levine (2001) 23-City Bars + Levine (2005) Football Shirt Shift! */
scene('costreward', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.add('stage', psyStageBg(d.bg));
  d.who('dr_kerr'); d.who('stat'); d.who('ethics'); d.who('tara'); d.who('hippo');

  // 1. Arousal-Cost-Reward introduction card
  const cArousal = psyCard(d.fg, '**AROUSAL–COST–REWARD MODEL (PILIAVIN ET AL., 1969; 1981)**\n1. Witnessing an emergency triggers unpleasant **physiological arousal**.\n2. **Egoistic** calculation reduces own distress by weighing:\n• **Costs of Helping:** danger, effort, disgust, delay\n• **Costs of Not Helping:** guilt, empathic distress, public blame', { w: 740, size: 25, stroke: PSY.gold, tab: 'EGOISTIC MODEL', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 2. Bespoke Showpiece 1: Animated 2x2 Arousal-Cost-Reward Matrix
  const matG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.gold, 'stroke-width': 4 }, matG);
  T(matG, 0, -182, 'PILIAVIN (1981): AROUSAL–COST–REWARD MATRIX', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(matG, -40, -138, 'LOW Cost of Helping', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(matG, 210, -138, 'HIGH Cost of Helping', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(matG, -268, -48, 'HIGH Cost of\nNot Helping', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC', lh: 22 });
  T(matG, -268, 108, 'LOW Cost of\nNot Helping', { size: 17, weight: 800, anchor: 'middle', fill: '#CBD5E1', lh: 22 });

  const cells = [
    { cx: -40, cy: -42, stroke: PSY.emerald, fill: 'rgba(34,197,94,0.2)',  t: 'DIRECT INTERVENTION', s1: 'Rush in personally', s2: 'Cane victim: 95% (5 s)' },
    { cx: 210, cy: -42, stroke: PSY.gold,    fill: 'rgba(245,183,49,0.2)', t: 'INDIRECT / REINTERPRET', s1: 'Call police OR redefine', s2: 'victim as undeserving' },
    { cx: -40, cy: 112, stroke: PSY.sky,     fill: 'rgba(56,189,248,0.18)', t: 'NORM / MOOD DEPENDENT', s1: 'Guided by social norms', s2: '& bystander’s mood' },
    { cx: 210, cy: 112, stroke: PSY.bad,     fill: 'rgba(239,68,68,0.2)',  t: 'LEAVE / IGNORE', s1: 'Walk or look away', s2: 'Drunk: 50% ignored <70 s' },
  ];
  const cellEls = cells.map(c => {
    const cg = G(matG); tr(cg, c.cx, c.cy);
    const hl = E('rect', { x: -120, y: -68, width: 240, height: 136, rx: 14, fill: 'none', stroke: '#FFE45C', 'stroke-width': 5, opacity: 0 }, cg);
    E('rect', { x: -115, y: -62, width: 230, height: 124, rx: 12, fill: c.fill, stroke: c.stroke, 'stroke-width': 2.5 }, cg);
    T(cg, 0, -24, c.t, { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(cg, 0, 8, c.s1, { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    T(cg, 0, 34, c.s2, { size: 14, weight: 700, anchor: 'middle', fill: c.stroke, font: FB });
    return { cg, hl };
  });

  // 3. Piliavin (1969) Subway Study Procedure card
  const cSub = psyCard(d.fg, '**CORE FIELD EXPERIMENT — PILIAVIN, RODIN & PILIAVIN (1969)**\n• **Sample:** ~**4,450 NYC subway commuters** (~45% Black, ~55% White; ~43/car) across **103 trials** (7.5-min express runs)\n• **Procedure:** At **70 s**, male victim collapsed: black **cane** (**65 trials**) vs **drunk** smelling of alcohol (**38 trials**)\n• **Other IVs:** Victim race (White vs Black) & model helper timing (none, 70 s, 150 s)', { w: 745, size: 24, stroke: PSY.sky, tab: 'FIELD EXPERIMENT', tabCol: '#0369A1', boldFill: '#FFE45C' });

  // 4. Bespoke Showpiece 2: Piliavin (1969) Subway Bar Chart & Latency Race
  const subG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.emerald, 'stroke-width': 4 }, subG);
  T(subG, 0, -182, 'PILIAVIN (1969): CANE 95 IN 5 · DRUNK 50 IN 109', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: % Spontaneous Help before 70s bars
  E('line', { x1: -300, y1: 88, x2: -20, y2: 88, stroke: '#94A3B8', 'stroke-width': 3 }, subG);
  E('line', { x1: -300, y1: 88, x2: -300, y2: -130, stroke: '#94A3B8', 'stroke-width': 3 }, subG);
  T(subG, -310, -118, '100%', { size: 15, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  T(subG, -310, -14, '50%', { size: 15, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  const caneBar = E('rect', { x: -265, y: 88, width: 88, height: 0, rx: 8, fill: PSY.emerald }, subG);
  const canePct = T(subG, -221, -124, '95% (62/65)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(subG, -221, 114, 'ILL (CANE)', { size: 17, weight: 800, anchor: 'middle', fill: '#E2E8F0' });

  const drunkBar = E('rect', { x: -135, y: 88, width: 88, height: 0, rx: 8, fill: PSY.bad }, subG);
  const drunkPct = T(subG, -91, -28, '50% (19/38)', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(subG, -91, 114, 'DRUNK', { size: 17, weight: 800, anchor: 'middle', fill: '#E2E8F0' });

  // Right: Latency & key findings panel
  const rBox = G(subG); tr(rBox, 180, -18);
  E('rect', { x: -162, y: -120, width: 324, height: 242, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: PSY.gold, 'stroke-width': 2.5 }, rBox);
  T(rBox, 0, -86, 'MEDIAN LATENCY', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rBox, -142, -46, 'Cane: 5 s', { size: 17, weight: 800, fill: '#56D69B', font: FB });
  const mCane = meter(rBox, { w: 170, h: 18, color: PSY.emerald }); tr(mCane, -24, -62);
  T(rBox, -142, -6, 'Drunk: 109 s', { size: 17, weight: 800, fill: '#FCA5A5', font: FB });
  const mDrunk = meter(rBox, { w: 170, h: 18, color: PSY.bad }); tr(mDrunk, -24, -22);

  const zBadge = chip(rBox, 'ZERO DIFFUSION! (7+ helped FASTER)', { size: 15, fill: 'rgba(56,189,248,0.22)', stroke: PSY.sky, sw: 2, color: '#7DD3FC' });
  tr(zBadge, 0, 40);
  T(rBox, 0, 82, '90% first helpers = male', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(rBox, 0, 106, 'Same-race bias ONLY in drunk trials', { size: 15, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  T(subG, 0, 178, 'Total spontaneous help before 70 s:  62 + 19 = 81 out of 103 trials', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5. Piliavin Ethics & Validity compare card
  const cSubEth = psyCompare(d.fg, {
    title: 'FIELD STRENGTHS',
    col: PSY.good,
    body: '• High **ecological validity** (real express train)\n• **Zero demand characteristics** (unaware commuters behaved naturally)',
  }, {
    title: '3 ETHICAL BREACHES',
    col: PSY.bad,
    body: '• **No informed consent**\n• **No right to withdraw** (trapped on a moving express train!)\n• **No debriefing** for ~4,450 passengers',
  }, { w: 750 });

  // 6. Darley & Batson (1973) Time Pressure steps
  const cTime = psySteps(d.fg, 'DARLEY & BATSON (1973): TIME PRESSURE', [
    ['UNHURRIED', '**63%** helped the slumped coughing victim'],
    ['MODERATE', '**45%** helped (heading to Good Samaritan talk!)'],
    ['LATE', 'Only **10%** helped — hurry crushed helping!'],
  ], { w: 740, stroke: PSY.accent });

  // 7. Bespoke Horizontal Bar Chart: Levine et al. (2001) 23-City Helping
  const cityG = G(d.fg);
  E('rect', { x: -375, y: -215, width: 750, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.sky, 'stroke-width': 4 }, cityG);
  T(cityG, 0, -172, 'LEVINE ET AL. (2001): HELPING ACROSS 23 CITIES', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cities = [
    ['Rio de Janeiro', 93, PSY.emerald, 'Simpatía culture'],
    ['San José', 91, PSY.emerald, 'Simpatía culture'],
    ['Lilongwe', 86, PSY.emerald, 'High warmth'],
    ['Singapore', 48, PSY.bad, 'High GDP'],
    ['New York', 45, PSY.bad, 'High GDP'],
    ['Kuala Lumpur', 40, PSY.bad, 'High GDP'],
  ];
  const cityBars = cities.map(([name, pct, col, note], i) => {
    const y = -114 + i * 48;
    T(cityG, -175, y + 6, name, { size: 18, weight: 800, anchor: 'end', fill: '#F8FAFC', font: FB });
    const bar = E('rect', { x: -160, y: y - 14, width: 0, height: 28, rx: 7, fill: col, opacity: 0.9 }, cityG);
    const val = T(cityG, -150 + pct * 3.2, y + 6, `${pct}% · ${note}`, { size: 16, weight: 800, fill: col, font: FB });
    return { bar, val, w: pct * 3.2 };
  });
  T(cityG, 0, 184, '3 tests (pen, leg-brace magazines, blind pedestrian): Simpatía ↑ vs High GDP ↓', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 8. Levine et al. (2005) Football Fans Procedure card
  const cFans1 = psyCard(d.fg, '**COMPULSORY STUDY — LEVINE, PROSSER, EVANS & REICHER (2005)**\n• **Aim:** Test how **in-group social identity** and widening group boundaries shape real-world emergency helping\n• **Procedure:** Male **Manchester United** fans passed an injured jogger clutching his ankle wearing a **Man Utd**, rival **Liverpool FC**, or **plain** shirt.', { w: 740, size: 25, stroke: PSY.rose, tab: 'COMPULSORY STUDY', tabCol: '#BE123C', boldFill: '#FFE45C' });

  // 9. Bespoke Showpiece 3: Levine (2005) Study 1 vs Study 2 Bar Shift
  const fansG = G(d.fg);
  E('rect', { x: -375, y: -220, width: 750, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.rose, 'stroke-width': 4 }, fansG);
  T(fansG, 0, -178, 'LEVINE ET AL. (2005): WIDENING “US” TRANSFORMS HELPING', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Study 1 (Left) vs Study 2 (Right)
  T(fansG, -175, -134, 'STUDY 1: Man Utd Identity', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(fansG, 185, -134, 'STUDY 2: “Football Fan” Prime', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: 5, y1: -145, x2: 5, y2: 122, stroke: '#475569', 'stroke-width': 2.5, 'stroke-dasharray': '6 6' }, fansG);

  const mkFanBar = (cx, pct, col, lbl, sub) => {
    const maxH = 190, h = maxH * (pct / 100);
    const b = E('rect', { x: cx - 38, y: 92, width: 76, height: 0, rx: 8, fill: col }, fansG);
    const pt = T(fansG, cx, 92 - h - 10, `${pct}%`, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(fansG, cx, 118, lbl, { size: 15, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
    if (sub) T(fansG, cx, 138, sub, { size: 13, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
    return { b, pt, h };
  };
  const fb1 = [
    mkFanBar(-285, 92, PSY.emerald, 'Man Utd', '12/13'),
    mkFanBar(-175, 30, PSY.bad, 'Liverpool', 'Rival'),
    mkFanBar(-65,  33, '#94A3B8', 'Plain', '4/12'),
  ];
  const fb2 = [
    mkFanBar(125, 70, PSY.gold, 'Liverpool!', '30% → 70%!'),
    mkFanBar(255, 22, '#94A3B8', 'Plain', 'Unbranded'),
  ];
  const jumpBadge = chip(fansG, 'RIVAL HELPING JUMPED +40 POINTS!', { size: 17, fill: 'rgba(245,183,49,0.22)', stroke: PSY.gold, sw: 2.5, color: '#FFE45C' });
  tr(jumpBadge, 0, 182);

  d.shot(0, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('matrix') - 0.05, { set: 'stage', cast: { dr_kerr: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('subway') - 0.05, { set: 'room', cast: { stat: { x: 205, y: 465, s: 0.96, mood: 'neutral' } } })
    .shot(at('subres') - 0.05, { set: 'stage', cast: { stat: { x: 195, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('subeth') - 0.05, { conf: 'ethics', cast: { ethics: { x: 245, y: 445, s: 1.02, mood: 'shock' } } })
    .shot(at('time') - 0.05, { set: 'room', cast: { tara: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('cities') - 0.05, { set: 'stage', cast: { stat: { x: 195, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('fans1') - 0.05, { set: 'room', cast: { hippo: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('fans2') - 0.05, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.96, mood: 'smug' } } });

  d.pop(cArousal, at('arousal') + 0.06, end('arousal') + 0.2, 765, 375);
  d.pop(matG, at('matrix') + 0.06, end('matrix') + 0.22, 765, 390);
  d.pop(cSub, at('subway') + 0.06, end('subway') + 0.2, 765, 375);
  d.pop(subG, at('subres') + 0.06, end('subres') + 0.22, 765, 390);
  d.pop(cSubEth, at('subeth') + 0.08, end('subeth') + 0.22, 775, 385);
  d.pop(cTime, at('time') + 0.06, end('time') + 0.2, 765, 375);
  d.pop(cityG, at('cities') + 0.06, end('cities') + 0.22, 765, 385);
  d.pop(cFans1, at('fans1') + 0.06, end('fans1') + 0.2, 765, 375);
  d.pop(fansG, at('fans2') + 0.06, end('fans2') + 0.22, 765, 390);

  return t => {
    d.upd(t);
    if (t >= at('matrix') && t < at('subway')) {
      const p = clamp((t - at('matrix')) / Math.max(0.1, end('matrix') - at('matrix')));
      const pulse = 0.65 + 0.35 * wave(t, 0.9);
      const activeIdx = p < 0.3 ? 0 : p < 0.7 ? 1 : p < 0.85 ? 2 : 3;
      cellEls.forEach(({ hl }, i) => op(hl, i === activeIdx ? pulse : 0));
    }
    if (t >= at('subres') && t < at('subeth')) {
      const pC = P(t, at('subres') + 0.12, 0.7, easeOut);
      const pD = P(t, mid('subres', 0.28), 0.7, easeOut);
      attr(caneBar, 'y', 88 - 200 * 0.95 * pC); attr(caneBar, 'height', 200 * 0.95 * pC); op(canePct, pC);
      attr(drunkBar, 'y', 88 - 200 * 0.50 * pD); attr(drunkBar, 'height', 200 * 0.50 * pD); op(drunkPct, pD);
      mCane.set(0.08 * pC);
      mDrunk.set(0.95 * pD);
      op(zBadge, P(t, mid('subres', 0.52), 0.35, ease));
    }
    if (t >= at('time') && t < at('cities')) {
      const p = clamp((t - at('time')) / Math.max(0.1, end('time') - at('time')));
      cTime.step(1 + p * 2.6);
    }
    if (t >= at('cities') && t < at('fans1')) {
      cityBars.forEach(({ bar, val, w }, i) => {
        const bp = P(t, at('cities') + 0.1 + i * 0.22, 0.55, easeOut);
        attr(bar, 'width', w * bp);
        op(val, bp);
      });
    }
    if (t >= at('fans2')) {
      fb1.forEach(({ b, pt, h }, i) => {
        const bp = P(t, at('fans2') + 0.1 + i * 0.18, 0.55, easeOut);
        attr(b, 'y', 92 - h * bp); attr(b, 'height', h * bp); op(pt, bp);
      });
      fb2.forEach(({ b, pt, h }, i) => {
        const bp = P(t, mid('fans2', 0.45) + i * 0.22, 0.6, easeOut);
        attr(b, 'y', 92 - h * bp); attr(b, 'height', h * bp); op(pt, bp);
      });
      op(jumpBadge, P(t, mid('fans2', 0.68), 0.35, ease));
    }
  };
});
