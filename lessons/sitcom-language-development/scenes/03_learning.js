/* Scene 3: Learning & Behaviourist Theory (Skinner 1957, Bandura) & Goldstein, King & West (2003).
   Bespoke animated showpieces: (1) Skinner Shaping Staircase ('muh' -> 'mih' -> 'milk' -> 'more milk please')
   with glowing reward stars; (2) Goldstein, King & West (2003) Yoked-Control Lab Split-Screen showing Contingent
   immediate silent smile/touch vs Non-Contingent paired timer + rising canonical syllable gauges! */
scene('learning', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.add('stage', psyStageBg(d.bg));
  d.who('dr_kerr'); d.who('tara'); d.who('stat'); d.who('hippo');

  // 1. Skinner Shaping Staircase (skinner)
  const skG = G(d.fg);
  E('rect', { x: -375, y: -220, width: 750, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.gold, 'stroke-width': 4 }, skG);
  T(skG, 0, -176, 'SKINNER (1957): OPERANT SHAPING & REINFORCEMENT', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const steps = [
    [-255, 80,  '“muh”', 'Step 1 · Smile!'],
    [-90,  22,  '“mih”', 'Step 2 · Praise!'],
    [75,   -36, '“milk”', 'Step 3 · Milk!'],
    [245,  -94, '“more milk”', 'Step 4 · Full!'],
  ];
  const stEls = steps.map(([x, y, word, lbl]) => {
    const sg = G(skG); tr(sg, x, y);
    E('rect', { x: -78, y: -42, width: 156, height: 84, rx: 14, fill: 'rgba(245,183,49,0.18)', stroke: PSY.gold, 'stroke-width': 3 }, sg);
    T(sg, 0, -4, word, { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(sg, 0, 26, lbl, { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
    const sp = spark(sg, 14, { color: PSY.gold }); tr(sp, 62, -32);
    sg.sp = sp;
    return sg;
  });
  T(skG, 0, 178, 'Selective Positive Reinforcement + Successive Approximations (Shaping)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. Bandura Social Learning Card
  const cBand = psyCard(d.fg, '**BANDURA: SOCIAL LEARNING THEORY**\n• Children **observe & imitate** caregiver speech models\n• Explains home **vocabulary**, regional **accent**, & routines\n• Politeness: **“please”**, **“thank you”**, **“bye-bye”**\n• Strengthened by **vicarious reinforcement**!', { w: 720, size: 27, stroke: PSY.accent, tab: 'IMITATION & MODELLING', tabCol: '#9333EA', boldFill: '#FFE45C' });

  // 3. Goldstein, King & West (2003) Design Card
  const cGoldBg = psyCard(d.fg, '**COMPULSORY STUDY — GOLDSTEIN, KING & WEST (2003)**\n• **Sample:** **30 mothers** & **8-to-10-month-old infants**\n• **Design:** Controlled lab **independent-measures yoked-control**\n• **Three 10-minute phases:** Baseline → Social Response → Extinction', { w: 730, size: 27, stroke: PSY.sky, tab: 'NAMED STUDY', tabCol: '#0369A1', boldFill: '#FFE45C' });

  // 4. Bespoke Goldstein et al. Yoked-Control Lab Split-Screen (goldiv + goldres)
  const labG = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.emerald, 'stroke-width': 4 }, labG);
  T(labG, 0, -188, 'GOLDSTEIN, KING & WEST (2003): YOKED-CONTROL LAB', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const noSpChip = chip(labG, 'STRICT RULE: ZERO SPOKEN WORDS (Blocks Vocal Imitation!)', { size: 17, fill: 'rgba(239,68,68,0.22)', stroke: PSY.bad, sw: 2.5, color: '#FCA5A5' });
  tr(noSpChip, 0, -144);

  // Left: Contingent Group
  E('rect', { x: -352, y: -112, width: 340, height: 276, rx: 16, fill: 'rgba(16,185,129,0.14)', stroke: PSY.emerald, 'stroke-width': 3 }, labG);
  T(labG, -182, -80, 'CONTINGENT (15 Dyads)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(labG, -182, -48, 'Baby babbles → INSTANT smile + touch', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const cPulse = E('circle', { cx: -255, cy: 2, r: 16, fill: PSY.emerald }, labG);
  T(labG, -255, 8, '♪', { size: 20, weight: 800, anchor: 'middle', fill: '#0F172A' });
  arrow(labG, -230, 2, -142, 2, { color: PSY.gold, width: 4, head: 11 });
  const cSmile = E('circle', { cx: -112, cy: 2, r: 18, fill: PSY.gold, stroke: '#0F172A', 'stroke-width': 2.5 }, labG);
  T(labG, -112, 9, '☺', { size: 24, weight: 800, anchor: 'middle', fill: '#0F172A' });
  const mCont = meter(labG, { w: 280, h: 24, color: PSY.emerald, label: 'Mature Canonical Syllables', labelSize: 17, labelFill: '#56D69B' });
  tr(mCont, -322, 74);
  const cTag = T(labG, -182, 134, '↑ Faster CV transitions & fuller voicing!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Right: Non-Contingent Yoked Control
  E('rect', { x: 12, y: -112, width: 340, height: 276, rx: 16, fill: 'rgba(244,63,94,0.14)', stroke: PSY.bad, 'stroke-width': 3 }, labG);
  T(labG, 182, -80, 'YOKED CONTROL (15 Dyads)', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(labG, 182, -48, 'SAME total smiles, paired random timer', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const yPulse = E('circle', { cx: 109, cy: 2, r: 16, fill: '#94A3B8' }, labG);
  T(labG, 109, 8, '♪', { size: 20, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(labG, 182, 8, '≠', { size: 28, weight: 800, anchor: 'middle', fill: PSY.bad });
  const ySmile = E('circle', { cx: 252, cy: 2, r: 18, fill: PSY.gold, stroke: '#0F172A', 'stroke-width': 2.5 }, labG);
  T(labG, 252, 9, '☺', { size: 24, weight: 800, anchor: 'middle', fill: '#0F172A' });
  const mYoke = meter(labG, { w: 280, h: 24, color: PSY.bad, label: 'No Rise in Syllable Maturity', labelSize: 17, labelFill: '#FCA5A5' });
  tr(mYoke, 42, 74);
  const yTag = T(labG, 182, 134, 'Rules out general maternal warmth!', { size: 15, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const clinicBar = G(labG); tr(clinicBar, 0, 194);
  E('rect', { x: -340, y: -22, width: 680, height: 44, rx: 12, fill: 'rgba(56,189,248,0.18)', stroke: PSY.sky, 'stroke-width': 2 }, clinicBar);
  T(clinicBar, 0, 7, 'Real-world application: “Serve & Return” baby-clinic parent coaching!', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  // 5. Evaluation Compare Card
  const cEval = psyCompare(d.fg, {
    title: 'EXPLAINS WELL (NURTURE)',
    col: PSY.good,
    body: '• Specific home **vocabulary** & **accent**\n• Contingent babbling (**Goldstein 2003**)\n• Polite routines & **ABA** speech therapy',
  }, {
    title: 'FATAL SYNTAX CRITIQUES',
    col: PSY.bad,
    body: '• Novel sentences (“I hate you, spinach!”)\n• Unmodelled **“goed”** & **“wugs”** (~10 words/day)\n• **Brown & Hanlon (1970)**: parents praise **truth**, not grammar!',
  }, { w: 750 });

  d.shot(0, { set: 'stage', cast: { dr_kerr: { x: 195, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('bandura') - 0.05, { set: 'room', cast: { tara: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('goldbg') - 0.05, { set: 'room', cast: { dr_kerr: { x: 200, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('goldiv') - 0.05, { conf: 'stat', cast: { stat: { x: 240, y: 445, s: 0.98, mood: 'happy' } } })
    .shot(at('goldres') - 0.05, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('beheval') - 0.05, { set: 'room', cast: { dr_kerr: { x: 200, y: 495, s: 0.94, mood: 'deadpan' } } });

  d.pop(skG, at('skinner') + 0.06, end('skinner') + 0.2, 765, 390);
  d.pop(cBand, at('bandura') + 0.06, end('bandura') + 0.2, 765, 375);
  d.pop(cGoldBg, at('goldbg') + 0.06, end('goldbg') + 0.2, 765, 375);
  d.pop(labG, at('goldiv') + 0.06, end('goldres') + 0.22, 765, 390);
  d.pop(cEval, at('beheval') + 0.06, end('beheval') + 0.22, 765, 385);

  return t => {
    d.upd(t);
    if (t >= at('skinner') && t < at('bandura')) {
      const p = clamp((t - at('skinner')) / Math.max(0.1, end('skinner') - at('skinner')));
      stEls.forEach((sg, i) => {
        op(sg, P(p, i * 0.2, 0.18, pop));
        sg.sp.upd(t);
      });
    }
    if (t >= at('goldiv') && t < at('beheval')) {
      // Contingent pulse & smile blink in sync; yoked blink out of phase
      const sync = wave(t, 1.3);
      const outP = wave(t, 1.3, 0.5);
      tr(cPulse, -255, 2, 0.9 + 0.22 * sync);
      tr(cSmile, -112, 2, 0.9 + 0.22 * sync);
      tr(yPulse, 109, 2, 0.9 + 0.22 * sync);
      tr(ySmile, 252, 2, 0.9 + 0.22 * outP);
      const resOn = t >= at('goldres') - 0.02;
      mCont.set(resOn ? 0.92 * P(t, at('goldres') + 0.1, 0.85, ease) : 0.22);
      mYoke.set(resOn ? 0.26 * P(t, at('goldres') + 0.1, 0.85, ease) : 0.22);
      op(cTag, resOn ? P(t, mid('goldres', 0.25), 0.35, ease) : 0);
      op(yTag, P(t, mid('goldiv', 0.55), 0.35, ease));
      op(clinicBar, resOn ? P(t, mid('goldres', 0.55), 0.4, ease) : 0);
    }
  };
});
