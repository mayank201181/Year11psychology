/* Scene 1: Stages of Sleep, EEG Waves & ~90-Minute Ultradian Cycles + Dement & Kleitman (1957).
   Bespoke animated showpieces: (1) Live Polysomnography Monitor animating Beta -> Alpha -> Theta (+ spindles) ->
   towering Delta SWS -> Paradoxical REM with darting EOG & flatlined EMG atonia; (2) 8-Hour Ultradian Hypnogram
   tracing 5 ninety-minute cycles where SWS shrinks early->late and REM lengthens; (3) Dement & Kleitman recall bars. */
scene('stages', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.add('stage', psyStageBg(d.bg));
  d.who('dr_kerr'); d.who('hippo'); d.who('tara'); d.who('stat');

  // 1. PSG Steps card
  const cPsg = psySteps(d.fg, 'POLYSOMNOGRAPHY (PSG): OBJECTIVE SLEEP LAB', [
    ['EEG', 'Scalp brainwave **frequency** (Hz) & **amplitude**'],
    ['EOG', 'Electrooculogram tracking **eye movements**'],
    ['EMG', 'Electromyogram measuring chin **muscle tone**'],
  ], { w: 740, stroke: PSY.sky });

  // 2. Bespoke Animated EEG Waveforms & Paradoxical REM Monitor
  const eegG = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.accent, 'stroke-width': 4 }, eegG);
  const eegTitle = T(eegG, 0, -188, 'EEG WAVEFORMS BY STAGE  (HOOK: B.A.T.D.)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const makeRow = (y, tag, meta, col) => {
    const rg = G(eegG); tr(rg, 0, y);
    const hl = E('rect', { x: -348, y: -36, width: 696, height: 72, rx: 12, fill: 'rgba(255,228,92,0.1)', stroke: '#FFE45C', 'stroke-width': 3.5, opacity: 0 }, rg);
    E('rect', { x: -344, y: -32, width: 688, height: 64, rx: 10, fill: 'rgba(30,41,59,0.85)', stroke: col, 'stroke-width': 2 }, rg);
    T(rg, -330, -6, tag, { size: 17, weight: 800, fill: col });
    T(rg, -330, 18, meta, { size: 14, weight: 700, fill: '#CBD5E1', font: FB });
    const path = E('path', { d: '', fill: 'none', stroke: col, 'stroke-width': 3, 'stroke-linecap': 'round' }, rg);
    return { rg, hl, path };
  };
  const rBeta = makeRow(-120, 'AWAKE: BETA / ALPHA', '13–30 Hz → 8–12 Hz', PSY.sky);
  const rN12  = makeRow(-38,  'NREM 1–2: THETA', '4–7 Hz · Spindles 12–14 Hz', PSY.violet);
  const rN3   = makeRow(44,   'NREM 3 (SWS): DELTA', '0.5–4 Hz · High Amp · GH & Sleepwalk', PSY.emerald);
  const rRem  = makeRow(126,  'REM: PARADOXICAL', 'Fast EEG + Darting EOG + Atonia', PSY.rose);

  // Live wave builder helper (pure function of t)
  const wavePath = (t, freq, amp, spindle) => {
    let d_ = '';
    for (let i = 0; i <= 48; i++) {
      const x = 14 + i * 6.6;
      let y = Math.sin(i * freq + t * 5.2) * amp;
      if (spindle && i >= 16 && i <= 26) y += Math.sin(i * 3.1 + t * 9) * 11;
      if (spindle && i >= 35 && i <= 38) y += (i === 36 ? -18 : 16);
      d_ += (i ? 'L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1) + ' ';
    }
    return d_;
  };

  // Bottom live banner on EEG monitor
  const eegBanner = G(eegG); tr(eegBanner, 0, 194);
  const eegBanBox = E('rect', { x: -346, y: -22, width: 692, height: 44, rx: 12, fill: 'rgba(34,197,94,0.18)', stroke: PSY.emerald, 'stroke-width': 2.5 }, eegBanner);
  const eegBanTxt = T(eegBanner, 0, 7, 'Into NREM 3: Frequency DROPS (0.5–4 Hz) · Amplitude RISES!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3. Bespoke Animated 8-Hour Ultradian Hypnogram (~90 min cycles)
  const hypG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.teal, 'stroke-width': 4 }, hypG);
  T(hypG, 0, -182, '8-HOUR ULTRADIAN HYPNOGRAM  (~90 MIN × 4–6 CYCLES)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes & stage labels
  E('line', { x1: -245, y1: 112, x2: 330, y2: 112, stroke: '#94A3B8', 'stroke-width': 3 }, hypG);
  E('line', { x1: -245, y1: 112, x2: -245, y2: -135, stroke: '#94A3B8', 'stroke-width': 3 }, hypG);
  [[-120, 'Awake', '#CBD5E1'], [-62, 'REM', PSY.rose], [12, 'N1 / N2', '#94A3B8'], [88, 'N3 SWS', PSY.emerald]].forEach(([yy, lbl, col]) => {
    E('line', { x1: -245, y1: yy, x2: 330, y2: yy, stroke: 'rgba(148,163,184,0.18)', 'stroke-width': 1.5, 'stroke-dasharray': '6 6' }, hypG);
    T(hypG, -258, yy + 6, lbl, { size: 17, weight: 800, anchor: 'end', fill: col });
  });
  for (let h = 0; h <= 8; h += 2) {
    const x = -245 + (h / 8) * 565;
    T(hypG, x, 144, h + 'h', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  }

  // Pink REM highlight blocks widening across the night (10 min -> 30-60 min)
  const remBlocks = [
    [-142, 22], [-40, 38], [66, 54], [176, 76],
  ].map(([rx, rw]) => E('rect', { x: rx, y: -74, width: rw, height: 24, rx: 5, fill: 'rgba(240,106,138,0.42)', stroke: PSY.rose, 'stroke-width': 2 }, hypG));

  // Hypnogram trace
  const hPts = [
    [-245, -120], [-226, 12], [-205, 88], [-162, 88], [-142, -62], [-120, -62],
    [-104, 12], [-80, 88], [-55, 88], [-40, -62], [-2, -62],
    [16, 12], [38, 52], [54, 52], [66, -62], [120, -62],
    [140, 12], [164, 12], [176, -62], [252, -62], [282, 12], [318, -120],
  ];
  const hPath = E('path', { d: 'M' + hPts.map(p => p[0] + ',' + p[1]).join(' L'), fill: 'none', stroke: PSY.sky, 'stroke-width': 5, 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, hypG);

  const bEarly = chip(hypG, 'HOURS 1–4: DEEP N3 SWS', { size: 17, fill: 'rgba(34,197,94,0.22)', stroke: PSY.emerald, sw: 2, color: '#56D69B' });
  tr(bEarly, -105, -130);
  const bLate = chip(hypG, 'HOURS 5–8: LONG REM (30–60 min)', { size: 17, fill: 'rgba(240,106,138,0.22)', stroke: PSY.rose, sw: 2, color: '#F9A8D4' });
  tr(bLate, 170, -130);
  T(hypG, 0, 186, 'Cycle order:  N1 → N2 → N3 → N2 → REM  (Ultradian = <24 h)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 4. Worked Calculation (Stat)
  const cCalc = psySteps(d.fg, 'ULTRADIAN & REM MATHS (CIE 0266 WORKED)', [
    ['7.5 HOURS', '7.5 × 60 = **450 minutes** total sleep'],
    ['CYCLES', '450 ÷ 90 min = **5 complete ultradian cycles**'],
    ['22% REM', '0.22 × 450 = **99 minutes** of REM sleep'],
    ['8 H SWS', '25% × 480 min = **120 minutes** (2 hours) SWS'],
  ], { w: 740, stroke: PSY.gold });

  // 5. Dement & Kleitman (1957) Procedure + Animated Bar Chart + Evaluation
  const cDkProc = psyCard(d.fg, '**CLASSIC STUDY — DEMENT & KLEITMAN (1957)**\n• **Sample:** **9 adults** (**5** studied intensively over multiple nights)\n• **Method:** Lab **EEG** & **EOG** polysomnography\n• **Task:** Woken repeatedly during **REM** vs **NREM** to report dreams', { w: 720, size: 27, stroke: PSY.sky, tab: 'CLASSIC LAB STUDY', tabCol: '#0369A1', boldFill: '#FFE45C' });

  const dkG = G(d.fg);
  E('rect', { x: -365, y: -210, width: 730, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.rose, 'stroke-width': 4 }, dkG);
  T(dkG, 0, -166, 'DEMENT & KLEITMAN (1957): DREAM RECALL RATE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -250, y1: 112, x2: 260, y2: 112, stroke: '#94A3B8', 'stroke-width': 3 }, dkG);
  E('line', { x1: -250, y1: 112, x2: -250, y2: -115, stroke: '#94A3B8', 'stroke-width': 3 }, dkG);
  T(dkG, -264, -104, '100%', { size: 16, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  T(dkG, -264, 4, '50%', { size: 16, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  T(dkG, -264, 112, '0%', { size: 16, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });

  const barRem = E('rect', { x: -175, y: 112, width: 150, height: 0, rx: 10, fill: PSY.rose, stroke: '#FBCFE8', 'stroke-width': 3 }, dkG);
  const lblRem = T(dkG, -100, -78, '~79–80%', { size: 28, weight: 800, anchor: 'middle', fill: '#F9A8D4' });
  T(dkG, -100, 145, 'Woken in REM', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const barNrem = E('rect', { x: 45, y: 112, width: 150, height: 0, rx: 10, fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 3 }, dkG);
  const lblNrem = T(dkG, 120, 72, '~7–9%', { size: 26, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(dkG, 120, 145, 'Woken in NREM', { size: 20, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(dkG, 0, 184, 'REM duration also correlated strongly with estimated dream narrative length!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const cDkEval = psyCompare(d.fg, {
    title: 'STRENGTHS (DEMENT & KLEITMAN)',
    col: PSY.good,
    body: '• Quantitative **EEG / EOG** removes subjective guesswork\n• High **objectivity** & **internal validity**\n• Clear causal link between REM & vivid dreams',
  }, {
    title: 'LIMITATIONS',
    col: PSY.bad,
    body: '• Unfamiliar sleep lab wired to scalp electrodes\n• **First-night effect** lowers **ecological validity**\n• Small adult sample (**N = 9**, 5 intensive)',
  }, { w: 750 });

  d.shot(0, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('nrem12') - 0.05, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('rem') - 0.05, { set: 'stage', cast: { dr_kerr: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hypno') - 0.05, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('calc') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'happy' } } })
    .shot(at('dkproc') - 0.05, { set: 'room', cast: { tara: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('dkres') - 0.05, { set: 'stage', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('dkeval') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'deadpan' } } });

  d.pop(cPsg, at('psg') + 0.06, end('psg') + 0.2, 765, 375);
  d.pop(eegG, at('nrem12') + 0.05, end('rem') + 0.22, 765, 392);
  d.pop(hypG, at('hypno') + 0.06, end('hypno') + 0.22, 765, 390);
  d.pop(cCalc, at('calc') + 0.08, end('calc') + 0.2, 775, 385);
  d.pop(cDkProc, at('dkproc') + 0.08, end('dkproc') + 0.2, 765, 375);
  d.pop(dkG, at('dkres') + 0.06, end('dkres') + 0.22, 765, 385);
  d.pop(cDkEval, at('dkeval') + 0.08, end('dkeval') + 0.22, 775, 385);

  return t => {
    d.upd(t);
    if (t >= at('psg') && t < at('nrem12')) {
      const p = clamp((t - at('psg')) / Math.max(0.1, end('psg') - at('psg')));
      cPsg.step(1 + p * 2.6);
    }
    if (t >= at('nrem12') && t < at('hypno')) {
      const spd = S.reduce ? 0 : t;
      attr(rBeta.path, 'd', wavePath(spd, 1.45, 9, false));
      attr(rN12.path, 'd', wavePath(spd, 0.72, 12, true));
      attr(rN3.path, 'd', wavePath(spd, 0.26, 22, false));
      attr(rRem.path, 'd', wavePath(spd, 1.35, 10, false));
      const in12 = t < at('nrem3'), in3 = t >= at('nrem3') && t < at('rem'), inR = t >= at('rem');
      const pulse = 0.65 + 0.35 * wave(t, 1.0);
      op(rBeta.hl, in12 && t < mid('nrem12', 0.42) ? pulse : 0);
      op(rN12.hl, in12 && t >= mid('nrem12', 0.42) ? pulse : 0);
      op(rN3.hl, in3 ? pulse : 0);
      op(rRem.hl, inR ? pulse : 0);
      if (in12) {
        setText(eegTitle, 'EEG WAVEFORMS BY STAGE  (HOOK: B.A.T.D.)');
        attr(eegBanBox, 'stroke', PSY.violet); attr(eegBanBox, 'fill', 'rgba(167,139,250,0.18)');
        setText(eegBanTxt, 'B.A.T.D.: Beta (awake) → Alpha (relaxed) → Theta (NREM 1–2 + spindles)');
      } else if (in3) {
        setText(eegTitle, 'NREM STAGE 3 — SLOW-WAVE SLEEP (SWS)');
        attr(eegBanBox, 'stroke', PSY.emerald); attr(eegBanBox, 'fill', 'rgba(34,197,94,0.18)');
        setText(eegBanTxt, 'Frequency DROPS (0.5–4 Hz) · Amplitude RISES → GH surge & sleepwalking');
      } else {
        setText(eegTitle, 'REM — PARADOXICAL SLEEP');
        attr(eegBanBox, 'stroke', PSY.rose); attr(eegBanBox, 'fill', 'rgba(240,106,138,0.2)');
        setText(eegBanTxt, 'Active waking-like brain + ~80% dreaming vs PARALYSED muscles (atonia)!');
      }
    }
    if (t >= at('hypno') && t < at('calc')) {
      const p = P(t, at('hypno') + 0.15, 2.4, ease);
      hPath.setAttribute('stroke-dashoffset', (1 - p).toFixed(4));
      remBlocks.forEach((b, i) => op(b, clamp((p - 0.18 - i * 0.19) * 5)));
      op(bEarly, P(t, mid('hypno', 0.35), 0.35, ease));
      op(bLate, P(t, mid('hypno', 0.65), 0.35, ease));
    }
    if (t >= at('calc') && t < at('dkproc')) {
      const p = clamp((t - at('calc')) / Math.max(0.1, end('calc') - at('calc')));
      cCalc.step(1 + p * 3.6);
    }
    if (t >= at('dkres') && t < at('dkeval')) {
      const pR = P(t, at('dkres') + 0.12, 0.9, easeOut);
      const pN = P(t, mid('dkres', 0.38), 0.7, easeOut);
      const hR = 176 * pR, hN = 18 * pN;
      attr(barRem, 'y', 112 - hR); attr(barRem, 'height', hR);
      attr(barNrem, 'y', 112 - hN); attr(barNrem, 'height', hN);
      op(lblRem, pR); op(lblNrem, pN);
    }
  };
});
