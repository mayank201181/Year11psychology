/* Scene 2: Circadian Rhythms, the SCN & Melatonin + Siffre (1962, 1972) + Ralph et al. (1990) + Jet Lag & Shift Work.
   Bespoke animated showpieces: (1) Retina -> Hypothalamic SCN -> Pineal Gland Melatonin Pathway + 24-Hour Melatonin
   Curve comparing normal dark surge vs blue-light delay; (2) Siffre Cave Isolation Dual-Clock Dial (24.0h vs 24.5h);
   (3) Eastward Phase Advance vs Westward Phase Delay Jet Lag Comparator. */
scene('circadian', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.add('stage', psyStageBg(d.bg));
  d.who('dr_kerr'); d.who('hippo'); d.who('tara'); d.who('stat'); d.who('ethics');

  // 1. Circadian vs Ultradian comparison
  const cCirca = psyCompare(d.fg, {
    title: 'CIRCADIAN (~24 HOURS)',
    col: PSY.gold,
    body: '• **Circa diem** = “about a day”\n• Daily **sleep-wake** & core body temperature\n• Hook: **Circa-Day (24 h)**',
  }, {
    title: 'ULTRADIAN (<24 HOURS)',
    col: PSY.sky,
    body: '• Repeats **more than once** per 24 h\n• **~90-min** NREM/REM cycle (4–6/night)\n• Hook: **Ultra-Many (~90 m)**',
  }, { w: 740 });

  // 2. Bespoke Animated Retina -> SCN -> Pineal Melatonin Pathway + 24h Curve
  const scnG = G(d.fg);
  E('rect', { x: -375, y: -232, width: 750, height: 464, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.accent, 'stroke-width': 4 }, scnG);
  const scnTitle = T(scnG, 0, -190, 'CIRCADIAN PATHWAY:  R → S → P → M', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top flow: 3 boxes (Retina/Zeitgeber -> SCN -> Pineal/Melatonin)
  const makeNode = (cx, title, l1, l2, col, fill) => {
    const ng = G(scnG); tr(ng, cx, -98);
    const hl = E('rect', { x: -94, y: -56, width: 188, height: 112, rx: 16, fill: 'none', stroke: '#FFE45C', 'stroke-width': 5, opacity: 0 }, ng);
    E('rect', { x: -88, y: -50, width: 176, height: 100, rx: 12, fill, stroke: col, 'stroke-width': 3 }, ng);
    T(ng, 0, -22, title, { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(ng, 0, 6, l1, { size: 14, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
    T(ng, 0, 30, l2, { size: 13, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    ng.hl = hl;
    return ng;
  };
  const nRet = makeNode(-256, 'EXOGENOUS LIGHT', 'Zeitgeber → Retina', 'Ganglion cells', PSY.gold, 'rgba(245,183,49,0.18)');
  const nScn = makeNode(0,    'SCN (MASTER CLOCK)', 'Endogenous Pacemaker', '~20,000 neurons', PSY.sky, 'rgba(56,189,248,0.18)');
  const nPin = makeNode(256,  'PINEAL GLAND', 'Secretes Melatonin', 'Dark ↑ · Blue light ↓', PSY.violet, 'rgba(167,139,250,0.18)');

  const aRS = arrow(scnG, -166, -98, -92, -98, { color: PSY.gold, width: 4, head: 13 });
  T(scnG, -129, -114, 'Optic', { size: 14, weight: 700, anchor: 'middle', fill: PSY.gold, font: FB });
  const aSP = arrow(scnG, 92, -98, 166, -98, { color: PSY.sky, width: 4, head: 13 });
  const sigDot = E('circle', { r: 7, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2 }, scnG);

  // Bottom half: 24-Hour Melatonin Hormone Curve
  E('rect', { x: -346, y: -18, width: 692, height: 196, rx: 14, fill: 'rgba(30,41,59,0.85)', stroke: '#475569', 'stroke-width': 2 }, scnG);
  T(scnG, 0, 10, '24-HOUR MELATONIN CURVE  (PEAK: 2:00–4:00 AM)', { size: 18, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  E('line', { x1: -310, y1: 136, x2: 315, y2: 136, stroke: '#94A3B8', 'stroke-width': 2.5 }, scnG);
  [[-265, '12 pm'], [-105, '9 pm'], [40, '3 am Peak'], [215, '7 am Dawn']].forEach(([tx, lbl]) => {
    T(scnG, tx, 162, lbl, { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  });

  const melNorm = E('path', { d: 'M-300,130 L-140,130 Q-70,126 -25,68 Q35,28 90,50 Q150,82 200,130 L305,130', fill: 'none', stroke: PSY.violet, 'stroke-width': 5, pathLength: 1, 'stroke-dasharray': '1 1' }, scnG);
  const melBlue = E('path', { d: 'M-300,130 L-60,130 Q0,128 45,86 Q100,52 150,74 Q205,104 250,130 L305,130', fill: 'none', stroke: PSY.bad, 'stroke-width': 4, 'stroke-dasharray': '10 6' }, scnG);
  const lblNorm = T(scnG, -42, 46, 'Normal dark', { size: 16, weight: 800, anchor: 'middle', fill: '#C084FC' });
  const lblBlue = T(scnG, 188, 60, 'Blue-light delay →', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  T(scnG, 0, 206, 'Mnemonic:  Retina Sees Pitch Midnight  (Darkness triggers melatonin!)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 3. Bespoke Animated Siffre Cave Clock Drift Dial (24.0 h vs 24.5 h)
  const sifG = G(d.fg);
  E('rect', { x: -370, y: -215, width: 740, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.sky, 'stroke-width': 4 }, sifG);
  T(sifG, 0, -172, 'MICHEL SIFFRE (1962, 1972): CAVE ISOLATION', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const makeClock = (cx, title, sub, col) => {
    const cg = G(sifG); tr(cg, cx, -12);
    E('circle', { r: 88, fill: 'rgba(30,41,59,0.95)', stroke: col, 'stroke-width': 5 }, cg);
    for (let k = 0; k < 12; k++) {
      const a = k * TAU / 12;
      E('line', { x1: Math.cos(a) * 72, y1: Math.sin(a) * 72, x2: Math.cos(a) * 82, y2: Math.sin(a) * 82, stroke: '#94A3B8', 'stroke-width': 3 }, cg);
    }
    const hand = E('line', { x1: 0, y1: 0, x2: 0, y2: -62, stroke: col, 'stroke-width': 6, 'stroke-linecap': 'round' }, cg);
    E('circle', { r: 7, fill: '#FFFFFF' }, cg);
    T(cg, 0, -108, title, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, 122, sub, { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    cg.hand = hand;
    return cg;
  };
  const clkEarth = makeClock(-175, 'SURFACE EARTH DAY', '24.0 hours (with sunlight)', PSY.emerald);
  const clkCave  = makeClock(175,  'SIFFRE IN PITCH CAVE', '~24.5–25 h free-running', PSY.gold);
  T(sifG, 0, 152, 'Proves an endogenous clock exists — AND needs ~30–60 min daily light reset!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(sifG, 0, 184, '2 months in glacial cavern · Zero clocks, daylight, or radio', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 4. Siffre Cave Drift Worked Maths (Stat)
  const cDrift = psySteps(d.fg, 'SIFFRE FREE-RUNNING DRIFT MATHS', [
    ['RATE', 'Endogenous clock = **24.5 hours** per cycle'],
    ['28 CYCLES', '28 × 24.5 h = **686 total hours** elapsed'],
    ['SURFACE', '686 ÷ 24 h ≈ **28.6 surface days** (drifted!)'],
    ['25 H CASE', '12 cycles × 1 h drift = **12 hours** (day = night!)'],
  ], { w: 740, stroke: PSY.gold });

  // 5. Ralph et al. (1990) Mutant Hamster SCN Transplants
  const cRalph = psyCard(d.fg, '**BIOLOGICAL PROOF — RALPH ET AL. (1990)**\n• Transplanted **SCN cells** from **20-hour mutant hamsters** into normal **24-hour** hosts.\n• Host sleep-wake cycles shifted immediately to **20 hours** — proving the **SCN** is the genetic master clock!\n• **Limit:** Animal physiology may not generalise identically to complex human social schedules.', { w: 730, size: 25, stroke: PSY.gold, tab: 'SCN TRANSPLANT STUDY', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 6. Eastward vs Westward Jet Lag Comparator
  const cJet = psyCompare(d.fg, {
    title: 'EASTWARD (HARDER!)',
    col: PSY.bad,
    body: '• e.g. **London → Singapore**\n• **Shortens** the day (**phase advance**)\n• Hard to compress our **~24.5 h** endogenous clock',
  }, {
    title: 'WESTWARD (EASIER)',
    col: PSY.good,
    body: '• e.g. **Singapore → London**\n• **Lengthens** the day (**phase delay**)\n• Matches our clock’s natural **~24.5 h** tendency',
  }, { w: 740 });

  // 7. Shift Work & Adolescent Phase Delay
  const cShift = psyCard(d.fg, '**REAL-WORLD CIRCADIAN DESYNCHRONISATION**\n• **Night-shift work:** Bright 3:00 am light + trying to sleep at dawn cuts sleep by **1–3 hours** & raises accident errors.\n• **Adolescent phase delay:** At puberty, teen SCN shifts melatonin **~1–2 hours later** — shifting school starts from 7:30 am to **8:30 am** boosts REM and grades!', { w: 720, size: 25, stroke: PSY.teal, tab: 'REAL-WORLD IMPACT', tabCol: '#0F766E', boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('scn') - 0.05, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('melat') - 0.05, { set: 'stage', cast: { dr_kerr: { x: 195, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('siffre') - 0.05, { set: 'stage', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('drift') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'happy' } } })
    .shot(at('ralph') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'smug' } } })
    .shot(at('jetlag') - 0.05, { set: 'stage', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('shift') - 0.05, { conf: 'ethics', cast: { ethics: { x: 245, y: 445, s: 1.02, mood: 'deadpan' } } });

  d.pop(cCirca, at('circa') + 0.06, end('circa') + 0.2, 765, 380);
  d.pop(scnG, at('scn') + 0.05, end('melat') + 0.22, 765, 392);
  d.pop(sifG, at('siffre') + 0.06, end('siffre') + 0.22, 765, 390);
  d.pop(cDrift, at('drift') + 0.08, end('drift') + 0.2, 775, 385);
  d.pop(cRalph, at('ralph') + 0.08, end('ralph') + 0.2, 775, 385);
  d.pop(cJet, at('jetlag') + 0.06, end('jetlag') + 0.22, 765, 385);
  d.pop(cShift, at('shift') + 0.08, end('shift') + 0.22, 775, 385);

  return t => {
    d.upd(t);
    if (t >= at('scn') && t < at('siffre')) {
      const inScn = t < at('melat'), pulse = 0.65 + 0.35 * wave(t, 0.95);
      op(nRet.hl, inScn && t < mid('scn', 0.45) ? pulse : 0);
      op(nScn.hl, inScn && t >= mid('scn', 0.45) ? pulse : 0);
      op(nPin.hl, !inScn ? pulse : 0);
      aRS.set(P(t, at('scn') + 0.2, 0.7, ease));
      aSP.set(P(t, at('melat') + 0.1, 0.7, ease));
      const u = (t * 0.7) % 1;
      const sx = u < 0.5 ? lerp(-164, -96, u * 2) : lerp(96, 164, (u - 0.5) * 2);
      tr(sigDot, sx, -98);
      const normP = !inScn ? P(t, at('melat') + 0.2, 1.3, ease) : 0.25;
      melNorm.setAttribute('stroke-dashoffset', (1 - normP).toFixed(4));
      const blueOn = !inScn ? P(t, mid('melat', 0.65), 0.45, ease) : 0;
      op(melBlue, blueOn); op(lblBlue, blueOn); op(lblNorm, normP);
      setText(scnTitle, inScn ? 'ENDOGENOUS PACEMAKER (SCN) & EXOGENOUS ZEITGEBERS' : 'CIRCADIAN PATHWAY:  R → S → P → M');
    }
    if (t >= at('siffre') && t < at('drift')) {
      const dt = Math.max(0, t - at('siffre'));
      const angE = (dt * 68) % 360;
      const angC = (dt * 68 * (24 / 24.5)) % 360;
      clkEarth.hand.setAttribute('transform', `rotate(${angE.toFixed(1)})`);
      clkCave.hand.setAttribute('transform', `rotate(${angC.toFixed(1)})`);
    }
    if (t >= at('drift') && t < at('ralph')) {
      const p = clamp((t - at('drift')) / Math.max(0.1, end('drift') - at('drift')));
      cDrift.step(1 + p * 3.6);
    }
  };
});
