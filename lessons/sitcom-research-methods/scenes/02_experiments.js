/* Scene 2: Experimental Methods, Designs (Independent / Repeated + ABBA / Matched Pairs) & Sampling.
   Bespoke animated showpieces: (1) Experimental Designs & ABBA Counterbalancing Switchboard;
   (2) Stratified Sampling Proportional Bar (400 students -> Sample of 50 -> 20 Science & 30 Arts). */
scene('experiments', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.add('stage', psyStageBg(d.bg));
  d.who('dr_kerr'); d.who('stat'); d.who('tara'); d.who('hippo');

  // 1. Lab Experiment Card
  const cLab = psyCard(d.fg, '**LABORATORY EXPERIMENT**\n• Researcher **manipulates IV** in tightly controlled lab\n• ✓ High **internal validity** & easy **replication**\n• ✗ Low **ecological validity** / **mundane realism** & demand cues', { w: 730, size: 28, stroke: PSY.sky, tab: 'EXPERIMENT 1 OF 3', tabCol: '#0369A1', boldFill: '#7DD3FC' });

  // 2. Field vs Natural/Quasi Compare
  const cFieldNat = psyCompare(d.fg, {
    title: 'FIELD EXPERIMENT',
    col: PSY.emerald,
    body: '• Real-world setting (**Piliavin et al., 1969** subway)\n• Researcher **manipulates IV**\n• ✓ Higher ecological validity\n• ✗ Less control, consent issues',
  }, {
    title: 'NATURAL / QUASI',
    col: PSY.accent,
    body: '• IV varies **naturally** (age, brain injury H.M.)\n• ✓ Ethical for unmanipulable IVs\n• ✗ **No random allocation** → no certain cause & effect!',
  }, { w: 750 });

  // 3. Bespoke Experimental Designs & ABBA Counterbalancing Switchboard
  const desG = G(d.fg);
  E('rect', { x: -380, y: -228, width: 760, height: 456, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.gold, 'stroke-width': 4 }, desG);
  const desTitle = T(desG, 0, -186, 'EXPERIMENTAL DESIGNS & ABBA SWITCHBOARD', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const makeCol = (cx, title, col, fill) => {
    const cg = G(desG); tr(cg, cx, -8);
    const hl = E('rect', { x: -118, y: -154, width: 236, height: 308, rx: 16, fill: 'none', stroke: '#FFE45C', 'stroke-width': 6, opacity: 0 }, cg);
    E('rect', { x: -112, y: -148, width: 224, height: 296, rx: 14, fill, stroke: col, 'stroke-width': 3 }, cg);
    T(cg, 0, -116, title, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    cg.hl = hl;
    return cg;
  };

  // Col 1: Independent Measures
  const colInd = makeCol(-244, 'INDEPENDENT', PSY.sky, 'rgba(56,189,248,0.14)');
  E('rect', { x: -86, y: -94, width: 172, height: 36, rx: 8, fill: 'rgba(56,189,248,0.28)' }, colInd);
  T(colInd, 0, -70, 'Sample N = 20', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(colInd, 0, -40, 'Random Allocation', { size: 14.5, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });
  E('rect', { x: -96, y: -26, width: 88, height: 64, rx: 8, fill: 'rgba(56,189,248,0.22)', stroke: PSY.sky, 'stroke-width': 2 }, colInd);
  T(colInd, -52, 0, 'Group 1', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(colInd, -52, 22, 'Cond. A', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  E('rect', { x: 8, y: -26, width: 88, height: 64, rx: 8, fill: 'rgba(56,189,248,0.22)', stroke: PSY.sky, 'stroke-width': 2 }, colInd);
  T(colInd, 52, 0, 'Group 2', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(colInd, 52, 22, 'Cond. B', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(colInd, 0, 74, '✓ No order effects', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(colInd, 0, 102, '✗ Participant vars', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(colInd, 0, 128, '✗ Needs 2x people', { size: 15, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Col 2: Repeated Measures + ABBA Switchboard
  const colRep = makeCol(0, 'REPEATED + ABBA', PSY.emerald, 'rgba(34,197,94,0.14)');
  E('rect', { x: -88, y: -94, width: 176, height: 36, rx: 8, fill: 'rgba(34,197,94,0.28)' }, colRep);
  T(colRep, 0, -70, 'Same N = 10 (1/2!)', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const repSingle = G(colRep);
  E('rect', { x: -94, y: -38, width: 188, height: 42, rx: 8, fill: 'rgba(239,68,68,0.25)', stroke: PSY.bad, 'stroke-width': 2.5 }, repSingle);
  T(repSingle, 0, -11, 'All do A → then B', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(repSingle, 0, 26, 'Dr Tan: fatigue/practice!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const repAbba = G(colRep);
  E('rect', { x: -96, y: -44, width: 192, height: 36, rx: 8, fill: 'rgba(34,197,94,0.28)', stroke: PSY.emerald, 'stroke-width': 2 }, repAbba);
  T(repAbba, 0, -20, 'Half (n=5):  A → B', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: -96, y: 2, width: 192, height: 36, rx: 8, fill: 'rgba(245,183,49,0.28)', stroke: PSY.gold, 'stroke-width': 2 }, repAbba);
  T(repAbba, 0, 26, 'Half (n=5):  B → A', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  const abDot1 = E('circle', { r: 6, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 1.5 }, repAbba);
  const abDot2 = E('circle', { r: 6, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 1.5 }, repAbba);
  T(colRep, 0, 74, '✓ Zero participant vars', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(colRep, 0, 102, '✗ Order effects', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(colRep, 0, 128, 'ABBA balances order!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Col 3: Matched Pairs
  const colMat = makeCol(244, 'MATCHED PAIRS', PSY.accent, 'rgba(192,132,252,0.14)');
  E('rect', { x: -92, y: -94, width: 184, height: 36, rx: 8, fill: 'rgba(192,132,252,0.28)' }, colMat);
  T(colMat, 0, -70, 'Pre-Test (IQ / Twins)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: -96, y: -26, width: 84, height: 64, rx: 8, fill: 'rgba(192,132,252,0.22)', stroke: PSY.accent, 'stroke-width': 2 }, colMat);
  T(colMat, -54, 0, 'Twin 1', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(colMat, -54, 22, '→ A', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  E('rect', { x: 12, y: -26, width: 84, height: 64, rx: 8, fill: 'rgba(192,132,252,0.22)', stroke: PSY.accent, 'stroke-width': 2 }, colMat);
  T(colMat, 54, 0, 'Twin 2', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(colMat, 54, 22, '→ B', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  E('line', { x1: -12, y1: 6, x2: 12, y2: 6, stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-dasharray': '4 3' }, colMat);
  T(colMat, 0, 74, '✓ No order + low p-vars', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(colMat, 0, 102, '✗ Slow & imperfect', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(colMat, 0, 128, '✗ 1 dropout = pair lost', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Bottom ABBA Exam Rule Banner inside desG
  const abbaBanner = G(desG); tr(abbaBanner, 0, 184);
  E('rect', { x: -348, y: -22, width: 696, height: 44, rx: 12, fill: 'rgba(245,183,49,0.22)', stroke: PSY.gold, 'stroke-width': 2.5 }, abbaBanner);
  T(abbaBanner, 0, 7, 'KEY RULE: ABBA balances order effects across A & B — it does NOT stop them!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 4. Random Sampling vs Random Allocation Compare (samp1)
  const cRand = psyCompare(d.fg, {
    title: 'RANDOM SAMPLING',
    col: PSY.good,
    body: '• **Population → Sample**\n• Complete register + lottery / RNG\n• **Equal chance** for every member\n• NOT street chats!',
  }, {
    title: 'RANDOM ALLOCATION',
    col: PSY.sky,
    body: '• **Sample → Cond. A or B**\n• Splits already-recruited people by chance\n• Reduces participant bias in **Independent Measures**',
  }, { w: 750 });

  // 5. Three Other Sampling Methods (samp2)
  const cSamp2 = psySteps(d.fg, 'OPPORTUNITY, VOLUNTEER & SYSTEMATIC SAMPLING', [
    ['OPPORTUNITY', 'Whoever is nearby · fast, **low pop. validity**'],
    ['VOLUNTEER', 'Self-select via advert · **volunteer bias**'],
    ['SYSTEMATIC', 'Every **nth** name on list · watch list patterns'],
  ], { w: 750, stroke: PSY.accent });

  // 6. Bespoke Stratified Sampling Proportional Bar (strat: 400 -> 50)
  const stratG = G(d.fg);
  E('rect', { x: -375, y: -222, width: 750, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.gold, 'stroke-width': 4 }, stratG);
  T(stratG, 0, -178, 'STRATIFIED SAMPLING: WORKED EXAMPLE (400 → 50)', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Population bar (width 600: 60% = 360 Arts, 40% = 240 Science)
  T(stratG, -300, -124, 'TARGET POPULATION  (N = 400 Students)', { size: 18, weight: 800, fill: '#CBD5E1' });
  E('rect', { x: -300, y: -110, width: 360, height: 64, rx: 10, fill: 'rgba(167,139,250,0.35)', stroke: PSY.accent, 'stroke-width': 3 }, stratG);
  T(stratG, -120, -72, 'Arts: 240  (60%)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 64, y: -110, width: 236, height: 64, rx: 10, fill: 'rgba(56,189,248,0.35)', stroke: PSY.sky, 'stroke-width': 3 }, stratG);
  T(stratG, 182, -72, 'Science: 160  (40%)', { size: 21, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  // Projection arrows down (ending cleanly above sample bar label!)
  const stA1 = arrow(stratG, -120, -40, -120, -2, { color: PSY.accent, width: 4.5, head: 13 });
  const stA2 = arrow(stratG, 182, -40, 182, -2, { color: PSY.sky, width: 4.5, head: 13 });

  // Sample bar (same exact 60/40 proportion!)
  const sampBar = G(stratG);
  T(sampBar, -300, 22, 'STRATIFIED SAMPLE  (n = 50 — random draw inside each!)', { size: 17.5, weight: 800, fill: '#56D69B' });
  E('rect', { x: -300, y: 34, width: 360, height: 62, rx: 10, fill: 'rgba(167,139,250,0.45)', stroke: PSY.accent, 'stroke-width': 3 }, sampBar);
  T(sampBar, -120, 72, '30 Arts  (60%)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 64, y: 34, width: 236, height: 62, rx: 10, fill: 'rgba(56,189,248,0.45)', stroke: PSY.sky, 'stroke-width': 3 }, sampBar);
  T(sampBar, 182, 72, '20 Science  (40%)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Exact formula strip at bottom
  const formBar = G(stratG); tr(formBar, 0, 156);
  E('rect', { x: -335, y: -36, width: 670, height: 72, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: PSY.gold, 'stroke-width': 2.5 }, formBar);
  T(formBar, 0, -6, 'Step 1:  160 ÷ 400 = 0.4 (40%)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(formBar, 0, 24, 'Step 2:  0.4 × 50 = 20 Science students (+ 30 Arts)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  d.shot(0, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('fieldnat') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'happy' } } })
    .shot(at('indep') - 0.05, { set: 'stage', cast: { dr_kerr: { x: 195, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('repeat') - 0.05, { set: 'stage', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('abba') - 0.05, { set: 'stage', cast: { stat: { x: 195, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('matched') - 0.05, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('samp1') - 0.05, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('samp2') - 0.05, { set: 'room', cast: { tara: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('strat') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'happy' } } });

  d.pop(cLab, at('lab') + 0.06, end('lab') + 0.2, 770, 380);
  d.pop(cFieldNat, at('fieldnat') + 0.06, end('fieldnat') + 0.2, 775, 385);
  d.pop(desG, at('indep') + 0.05, end('matched') + 0.22, 770, 395);
  d.pop(cRand, at('samp1') + 0.06, end('samp1') + 0.2, 770, 385);
  d.pop(cSamp2, at('samp2') + 0.06, end('samp2') + 0.2, 770, 385);
  d.pop(stratG, at('strat') + 0.06, end('strat') + 0.22, 775, 395);

  return t => {
    d.upd(t);
    if (t >= at('indep') && t < at('samp1')) {
      const isInd = t < at('repeat'), isRep = t >= at('repeat') && t < at('abba');
      const isAbba = t >= at('abba') && t < at('matched'), isMat = t >= at('matched');
      const pulse = 0.65 + 0.35 * wave(t, 1.0);
      op(colInd.hl, isInd ? pulse : 0);
      op(colRep.hl, (isRep || isAbba) ? pulse : 0);
      op(colMat.hl, isMat ? pulse : 0);
      const showAbba = t >= at('abba') - 0.05;
      op(repSingle, showAbba ? 0 : 1);
      op(repAbba, showAbba ? 1 : 0);
      op(abbaBanner, isAbba ? P(t, mid('abba', 0.3), 0.35, ease) : 0);
      if (showAbba) {
        const u = (t * 0.7) % 1;
        tr(abDot1, lerp(-80, 80, u), -26);
        tr(abDot2, lerp(80, -80, u), 20);
      }
      if (isAbba) setText(desTitle, 'ABBA COUNTERBALANCING SWITCHBOARD');
      else setText(desTitle, 'EXPERIMENTAL DESIGNS & ABBA SWITCHBOARD');
    }
    if (t >= at('samp2') && t < at('strat')) {
      const p = clamp((t - at('samp2')) / Math.max(0.1, end('samp2') - at('samp2')));
      cSamp2.step(1 + p * 2.5);
    }
    if (t >= at('strat')) {
      stA1.set(P(t, mid('strat', 0.25), 0.5, ease));
      stA2.set(P(t, mid('strat', 0.25), 0.5, ease));
      op(sampBar, P(t, mid('strat', 0.45), 0.45, pop));
      op(formBar, P(t, mid('strat', 0.52), 0.45, ease));
    }
  };
});
