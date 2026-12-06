/* Scene 3: Non-Experimental Methods (Questionnaires, Interviews, Observations, Case Studies & Correlations).
   Bespoke animated showpiece: Scattergraph Positive / Negative / Zero Trio + Ice-Cream & Shark Attack
   Third-Variable Reveal stamping CORRELATION ≠ CAUSATION! */
scene('nonexp', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.add('stage', psyStageBg(d.bg));
  d.who('dr_kerr'); d.who('tara'); d.who('ethics'); d.who('hippo'); d.who('stat');

  // 1. Questionnaires Compare (quest)
  const cQuest = psyCompare(d.fg, {
    title: 'CLOSED QUESTIONS',
    col: PSY.sky,
    body: '• Yes/No, MCQ, **Likert scales (1–5)**\n• ✓ Objective **quantitative** data\n• ✓ Easy to compare & graph\n• ✗ Forced choice; lacks depth',
  }, {
    title: 'OPEN QUESTIONS',
    col: PSY.accent,
    body: '• Free written explanations\n• ✓ Rich **qualitative** insight\n• ✗ Hard to summarise numerically\n• ✗ Researcher interpretation bias',
  }, { w: 750 });

  // 2. Interviews Steps + Bias Pill (interv)
  const cInt = psySteps(d.fg, 'THREE INTERVIEW FORMATS', [
    ['STRUCTURED', 'Fixed order · high **reliability**, no probes'],
    ['UNSTRUCT.', 'Informal themes · rich **validity**, bias risk'],
    ['SEMI-STR.', 'Core standardised list + follow-up probes'],
  ], { w: 750, stroke: PSY.gold });
  const cBiasPill = chip(d.fg, 'PITFALLS: Social Desirability Bias & Acquiescence Bias!', { size: 21, fill: '#991B1B', stroke: '#FCA5A5', sw: 2.5, color: '#FFFFFF' });

  // 3. Bespoke Observation Dimensions Matrix (obs1)
  const obsG = G(d.fg);
  E('rect', { x: -375, y: -205, width: 750, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.teal, 'stroke-width': 4 }, obsG);
  T(obsG, 0, -162, 'OBSERVATIONAL METHODS: THREE DIMENSIONS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const obsRows = [
    ['SETTING', 'Naturalistic (real life)', 'Controlled (Strange Situation)'],
    ['AWARENESS', 'Covert (hidden, privacy risk)', 'Overt (ethical, acting risk)'],
    ['ROLE', 'Participant (joins group)', 'Non-Participant (from afar)'],
  ];
  const obsEls = obsRows.map(([lbl, a, b], i) => {
    const rg = G(obsG); tr(rg, 0, -90 + i * 102);
    E('rect', { x: -348, y: -32, width: 146, height: 64, rx: 12, fill: 'rgba(20,184,166,0.22)', stroke: PSY.teal, 'stroke-width': 2.5 }, rg);
    T(rg, -275, 7, lbl, { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
    E('rect', { x: -190, y: -32, width: 262, height: 64, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: PSY.sky, 'stroke-width': 2 }, rg);
    T(rg, -59, 7, a, { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    E('rect', { x: 86, y: -32, width: 262, height: 64, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: PSY.accent, 'stroke-width': 2 }, rg);
    T(rg, 217, 7, b, { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    return rg;
  });

  // 4. Structured Observations & Event vs Time Sampling (obs2)
  const cObs2 = psyCard(d.fg, '**OPERATIONALISED BEHAVIOURAL CATEGORIES:**\n• ✗ Vague: "being aggressive"\n• ✓ Observable: **hitting**, **kicking**, **snatching a toy**\n• **Event sampling:** count EVERY occurrence\n• **Time sampling:** tally at fixed intervals (every **30 s**)', { w: 740, size: 26.5, stroke: PSY.emerald, tab: 'STRUCTURED OBSERVATIONS', tabCol: '#047857', boldFill: '#56D69B' });

  // 5. Case Studies — Milner et al. (1968), Patient H.M. (case)
  const cCase = psyCard(d.fg, '**CASE STUDY: MILNER ET AL. (1968) — PATIENT H.M.**\n• In-depth, **longitudinal** study via **triangulation** (tests, scans, interviews)\n• ✓ Rich holistic detail; can **falsify** universal theories\n• ✗ **n = 1** cannot generalise safely; researcher bias', { w: 740, size: 27, stroke: '#EC4899', tab: 'CASE STUDIES (n = 1)', tabCol: '#9D174D', boldFill: '#FFE45C' });

  // 6. Bespoke Animated Scattergraph Trio (corr1 + corr2)
  const corG = G(d.fg);
  E('rect', { x: -380, y: -226, width: 760, height: 452, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.gold, 'stroke-width': 4 }, corG);
  T(corG, 0, -184, 'CORRELATIONS: TWO CO-VARIABLES ON SCATTERGRAPHS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const noIvPill = chip(corG, 'NO IV & NO DV — Co-variable X vs Co-variable Y ONLY!', { size: 19, fill: '#991B1B', stroke: '#FCA5A5', sw: 2.5, color: '#FFFFFF' });
  tr(noIvPill, 0, -138);

  const makeScatter = (cx, title, col, pts, linePts, sub) => {
    const sg = G(corG); tr(sg, cx, 18);
    E('rect', { x: -114, y: -116, width: 228, height: 242, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: col, 'stroke-width': 2.5 }, sg);
    T(sg, 0, -88, title, { size: 18, weight: 800, anchor: 'middle', fill: col });
    // Axes
    E('line', { x1: -86, y1: 68, x2: 92, y2: 68, stroke: '#CBD5E1', 'stroke-width': 2.5 }, sg);
    E('line', { x1: -86, y1: 68, x2: -86, y2: -66, stroke: '#CBD5E1', 'stroke-width': 2.5 }, sg);
    T(sg, 88, 86, 'X', { size: 14, weight: 800, fill: '#94A3B8', font: FB });
    T(sg, -98, -56, 'Y', { size: 14, weight: 800, fill: '#94A3B8', font: FB });
    const dots = pts.map(([x, y]) => E('circle', { cx: x, cy: y, r: 5.5, fill: col, stroke: '#FFFFFF', 'stroke-width': 1.5 }, sg));
    let fit = null;
    if (linePts) {
      fit = E('line', { x1: linePts[0], y1: linePts[1], x2: linePts[2], y2: linePts[3], stroke: col, 'stroke-width': 3, 'stroke-dasharray': '6 5' }, sg);
    }
    T(sg, 0, 108, sub, { size: 15, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return { sg, dots, fit };
  };

  const scPos = makeScatter(-244, 'POSITIVE ↗', PSY.emerald,
    [[-68, 52], [-48, 38], [-28, 22], [-6, 12], [18, -8], [40, -24], [62, -40], [78, -54]],
    [-72, 54, 82, -56], 'X rises → Y rises');
  const scNeg = makeScatter(0, 'NEGATIVE ↘', PSY.sky,
    [[-68, -52], [-46, -34], [-24, -22], [-4, -4], [18, 12], [40, 28], [62, 42], [78, 54]],
    [-72, -54, 82, 56], 'STRONG inverse link!');
  const scZero = makeScatter(244, 'ZERO (NO LINK)', '#94A3B8',
    [[-64, -36], [-44, 42], [-22, -6], [2, -48], [18, 46], [42, -16], [62, 34], [76, -38]],
    null, 'Random cloud');

  const negNote = chip(corG, 'Example: Screen time ↑ → Sleep hours ↓ (Negative, NOT zero!)', { size: 18, fill: 'rgba(56,189,248,0.2)', stroke: PSY.sky, sw: 2, color: '#7DD3FC' });
  tr(negNote, 0, 184);

  // 7. Bespoke Ice-Cream vs Shark Attacks Third-Variable Reveal + CORRELATION != CAUSATION Stamp (shark + caus)
  const sharkG = G(d.fg);
  E('rect', { x: -375, y: -222, width: 750, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.bad, 'stroke-width': 4 }, sharkG);
  T(sharkG, 0, -178, 'THIRD-VARIABLE & DIRECTIONALITY TRAP', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Sun 3rd variable box at top
  const sunBox = G(sharkG); tr(sunBox, 0, -96);
  E('rect', { x: -215, y: -38, width: 430, height: 76, rx: 16, fill: 'rgba(245,183,49,0.28)', stroke: PSY.gold, 'stroke-width': 3.5 }, sunBox);
  T(sunBox, 0, -4, 'HOT SUMMER WEATHER', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sunBox, 0, 24, 'Intervening 3rd Variable drives BOTH!', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const sArrL = arrow(sharkG, -95, -56, -185, 22, { color: PSY.gold, width: 4.5, head: 14 });
  const sArrR = arrow(sharkG, 95, -56, 185, 22, { color: PSY.gold, width: 4.5, head: 14 });

  // Left Ice Cream & Right Shark boxes
  E('rect', { x: -328, y: 28, width: 256, height: 92, rx: 16, fill: 'rgba(56,189,248,0.2)', stroke: PSY.sky, 'stroke-width': 3 }, sharkG);
  T(sharkG, -200, 68, 'ICE-CREAM SALES', { size: 21, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(sharkG, -200, 98, 'Co-variable X ↑', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: 72, y: 28, width: 256, height: 92, rx: 16, fill: 'rgba(240,106,138,0.2)', stroke: PSY.rose, 'stroke-width': 3 }, sharkG);
  T(sharkG, 200, 68, 'SHARK ATTACKS', { size: 21, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(sharkG, 200, 98, 'Co-variable Y ↑', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('line', { x1: -66, y1: 74, x2: 66, y2: 74, stroke: '#94A3B8', 'stroke-width': 4, 'stroke-dasharray': '8 6' }, sharkG);
  T(sharkG, 0, 62, '?', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sharkG, 0, 174, 'Plus directionality problem: does X cause Y, or Y cause X?', { size: 18.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const causStamp = psyStamp(d.fg, 'CORRELATION ≠ CAUSATION', '#EF4444');

  d.shot(0, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('interv') - 0.05, { set: 'room', cast: { tara: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('obs1') - 0.05, { conf: 'ethics', cast: { ethics: { x: 245, y: 445, s: 1.0, mood: 'neutral' } } })
    .shot(at('obs2') - 0.05, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('case') - 0.05, { conf: 'hippo', cast: { hippo: { x: 245, y: 445, s: 1.02, mood: 'smug' } } })
    .shot(at('corr1') - 0.05, { set: 'stage', cast: { stat: { x: 195, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('shark') - 0.05, { set: 'stage', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('caus') - 0.05, { set: 'stage', cast: { stat: { x: 195, y: 465, s: 0.96, mood: 'annoyed' } } });

  d.shake(mid('caus', 0.55), 9);

  d.pop(cQuest, at('quest') + 0.06, end('quest') + 0.2, 770, 385);
  d.pop(cInt, at('interv') + 0.06, end('interv') + 0.2, 770, 355);
  d.pop(cBiasPill, mid('interv', 0.52), end('interv') + 0.2, 770, 560);
  d.pop(obsG, at('obs1') + 0.06, end('obs1') + 0.2, 775, 390);
  d.pop(cObs2, at('obs2') + 0.06, end('obs2') + 0.2, 770, 385);
  d.pop(cCase, at('case') + 0.06, end('case') + 0.2, 775, 385);
  d.pop(corG, at('corr1') + 0.05, end('corr2') + 0.22, 770, 395);
  d.pop(sharkG, at('shark') + 0.06, end('caus') + 0.24, 770, 395);
  d.pop(causStamp, mid('caus', 0.52), end('caus') + 0.24, 770, 520, 0.84);

  return t => {
    d.upd(t);
    if (t >= at('interv') && t < at('obs1')) {
      const p = clamp((t - at('interv')) / Math.max(0.1, end('interv') - at('interv')));
      cInt.step(1 + p * 2.5);
    }
    if (t >= at('obs1') && t < at('obs2')) {
      obsEls.forEach((rg, i) => op(rg, P(t, at('obs1') + i * 2.2, 0.4, ease)));
    }
    if (t >= at('corr1') && t < at('shark')) {
      const inC2 = t >= at('corr2');
      const plotSet = (sc, tStart) => {
        sc.dots.forEach((dot, i) => op(dot, inC2 ? P(t, tStart + i * 0.07, 0.2, pop) : 0));
        if (sc.fit) op(sc.fit, inC2 ? P(t, tStart + 0.55, 0.35, ease) : 0);
      };
      plotSet(scPos, at('corr2') + 0.1);
      plotSet(scNeg, mid('corr2', 0.22));
      plotSet(scZero, mid('corr2', 0.52));
      op(negNote, inC2 ? P(t, mid('corr2', 0.35), 0.35, ease) : 0);
    }
    if (t >= at('shark')) {
      const sunOn = P(t, at('caus') + 0.12, 0.45, pop);
      op(sunBox, sunOn);
      sArrL.set(P(t, at('caus') + 0.25, 0.5, ease));
      sArrR.set(P(t, at('caus') + 0.25, 0.5, ease));
      if (t >= mid('caus', 0.52)) causStamp.set(P(t, mid('caus', 0.52), 0.32, linear));
    }
  };
});
