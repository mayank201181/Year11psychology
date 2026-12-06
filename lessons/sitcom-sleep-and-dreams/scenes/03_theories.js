/* Scene 3: Restoration Theory (Oswald 1966, 1980) + Compulsory Study Robinson et al. (2018) 7T fMRI
   vs Evolutionary Theory (Meddis 1975) + Allison & Cicchetti (1976) + Dolphin Unihemispheric SWS + Horne (1988).
   Bespoke animated showpieces: (1) Oswald Dual-Track Restoration Engine; (2) Robinson 7T fMRI Fronto-Limbic Scan;
   (3) Allison & Cicchetti Cross-Species Sleep Bar Chart; (4) Bottlenose Dolphin Unihemispheric Sleep Brain. */
scene('theories', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.add('stage', psyStageBg(d.bg));
  d.who('dr_kerr'); d.who('hippo'); d.who('tara'); d.who('stat');

  // 1. Bespoke Oswald (1966, 1980) Dual-Track Restoration Engine
  const oswG = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.emerald, 'stroke-width': 4 }, oswG);
  T(oswG, 0, -188, 'OSWALD (1966, 1980): RESTORATION THEORY', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left track: SWS -> BODY
  const trBody = G(oswG); tr(trBody, -178, -42);
  const hlBody = E('rect', { x: -172, y: -116, width: 344, height: 232, rx: 18, fill: 'none', stroke: '#FFE45C', 'stroke-width': 5, opacity: 0 }, trBody);
  E('rect', { x: -166, y: -110, width: 332, height: 220, rx: 14, fill: 'rgba(34,197,94,0.16)', stroke: PSY.emerald, 'stroke-width': 3 }, trBody);
  T(trBody, 0, -74, 'NREM 3 (SWS) → BODY', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(trBody, 0, -34, '• Pituitary Growth Hormone (GH)', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(trBody, 0, 0, '• Protein synthesis & cell mitosis', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(trBody, 0, 34, '• Muscle, tissue & immune repair', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(trBody, 0, 78, 'Shapiro (1981): ↑ SWS after 92 km race', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Right track: REM -> BRAIN
  const trBrain = G(oswG); tr(trBrain, 178, -42);
  const hlBrain = E('rect', { x: -172, y: -116, width: 344, height: 232, rx: 18, fill: 'none', stroke: '#FFE45C', 'stroke-width': 5, opacity: 0 }, trBrain);
  E('rect', { x: -166, y: -110, width: 332, height: 220, rx: 14, fill: 'rgba(240,106,138,0.16)', stroke: PSY.rose, 'stroke-width': 3 }, trBrain);
  T(trBrain, 0, -74, 'REM SLEEP → BRAIN', { size: 20, weight: 800, anchor: 'middle', fill: '#F9A8D4' });
  T(trBrain, 0, -34, '• Restores neurotransmitters', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(trBrain, 0, 0, '  (serotonin, norepinephrine, dopamine)', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(trBrain, 0, 34, '• Synaptic plasticity & memory', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(trBrain, 0, 78, 'Newborns: 8 h REM (50%) = 4× adult!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Lower evidence strip (lights up on oswev)
  const oswStrip = G(oswG); tr(oswStrip, 0, 142);
  E('rect', { x: -346, y: -48, width: 692, height: 96, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: PSY.gold, 'stroke-width': 2.5 }, oswStrip);
  T(oswStrip, 0, -16, 'NEWBORN 8 h REM ÷ ADULT 2 h REM = 4× MORE REM FOR BRAIN GROWTH', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(oswStrip, 0, 18, 'Randy Gardner (Dement, 1965): 264 h (11 days) awake → huge SWS & REM rebound!', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // 2. Robinson et al. (2018) Procedure Card + Animated 7T fMRI Brain Connectivity Showpiece
  const cRobProc = psyCard(d.fg, '**COMPULSORY STUDY — ROBINSON ET AL. (2018)**\n• **Sample:** **18 healthy adolescents** (**9 males, 9 females**, aged **13–15**)\n• **Design:** Counterbalanced **within-subjects crossover** (1 week apart)\n• **Method:** Ultra-high-field **7-Tesla fMRI** after **8 h normal** vs **1 restricted night**', { w: 730, size: 25, stroke: PSY.sky, tab: 'COMPULSORY 7T fMRI STUDY', tabCol: '#0369A1', boldFill: '#FFE45C' });

  const fmriG = G(d.fg);
  E('rect', { x: -375, y: -222, width: 750, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.sky, 'stroke-width': 4 }, fmriG);
  T(fmriG, 0, -180, 'ROBINSON ET AL. (2018): 7-TESLA fMRI FINDINGS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const makeScan = (cx, title, sub, col, intact) => {
    const sg = G(fmriG); tr(sg, cx, -8);
    E('rect', { x: -168, y: -140, width: 336, height: 280, rx: 16, fill: 'rgba(15,23,42,0.95)', stroke: col, 'stroke-width': 3 }, sg);
    T(sg, 0, -108, title, { size: 19, weight: 800, anchor: 'middle', fill: col });
    // Axial brain outline
    E('ellipse', { cx: 0, cy: -2, rx: 90, ry: 68, fill: 'rgba(148,163,184,0.16)', stroke: '#94A3B8', 'stroke-width': 3 }, sg);
    // Prefrontal cortex at top
    E('ellipse', { cx: 0, cy: -42, rx: 52, ry: 17, fill: 'rgba(56,189,248,0.28)', stroke: PSY.sky, 'stroke-width': 2.5 }, sg);
    T(sg, 0, -37, 'Prefrontal', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    // Bilateral amygdala
    const aL = E('circle', { cx: -32, cy: 20, r: 15, fill: intact ? 'rgba(86,214,155,0.55)' : 'rgba(255,107,107,0.35)', stroke: col, 'stroke-width': 3 }, sg);
    const aR = E('circle', { cx: 32, cy: 20, r: 15, fill: intact ? 'rgba(86,214,155,0.55)' : 'rgba(255,107,107,0.35)', stroke: col, 'stroke-width': 3 }, sg);
    T(sg, 0, 86, 'Bilateral Amygdala', { size: 14, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
    // Fronto-limbic connections
    const c1 = E('line', { x1: -20, y1: -26, x2: -30, y2: 5, stroke: col, 'stroke-width': intact ? 5 : 3, 'stroke-dasharray': intact ? '' : '6 6' }, sg);
    const c2 = E('line', { x1: 20, y1: -26, x2: 30, y2: 5, stroke: col, 'stroke-width': intact ? 5 : 3, 'stroke-dasharray': intact ? '' : '6 6' }, sg);
    T(sg, 0, 118, sub, { size: 15, weight: 800, anchor: 'middle', fill: '#F8FAFC', font: FB });
    sg.aL = aL; sg.aR = aR; sg.c1 = c1; sg.c2 = c2;
    return sg;
  };
  const scNorm = makeScan(-178, 'NORMAL 8-HOUR SLEEP', 'High amygdala & fronto-limbic efficiency', PSY.good, true);
  const scRest = makeScan(178,  '1 RESTRICTED NIGHT', 'Disrupted fronto-limbic emotion links!', PSY.bad, false);
  T(fmriG, 0, 184, 'Objective neuroimaging support for Oswald’s Restoration Theory!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 3. Robinson + Restoration Evaluation
  const cRobEval = psyCompare(d.fg, {
    title: 'STRENGTHS (ROBINSON 2018)',
    col: PSY.good,
    body: '• Objective **7-Tesla fMRI** avoids self-report bias\n• **Within-subjects crossover** controls participant variables',
  }, {
    title: 'LIMITATIONS',
    col: PSY.bad,
    body: '• Small adolescent sample (**N = 18**) & artificial scanner\n• **Rechtschaffen (1983)** rats had severe **stress confounds**\n• Quiet waking rest also relaxes muscles',
  }, { w: 750 });

  // 4. Meddis Evolutionary Theory Card
  const cMeddis = psyCard(d.fg, '**MEDDIS (1975) — EVOLUTIONARY / ECOLOGICAL THEORY**\nSleep evolved via natural selection for two survival advantages:\n• **Energy Conservation:** Lowering metabolism & body temperature when foraging is inefficient\n• **Predator Avoidance:** Staying motionless, silent & hidden during high-risk hours', { w: 730, size: 25, stroke: PSY.gold, tab: 'EVOLUTIONARY THEORY', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 5. Bespoke Animated Allison & Cicchetti (1976) Cross-Species Bar Chart
  const allG = G(d.fg);
  E('rect', { x: -370, y: -218, width: 740, height: 436, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.gold, 'stroke-width': 4 }, allG);
  T(allG, 0, -174, 'ALLISON & CICCHETTI (1976): PREDATOR VS PREY SLEEP', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const species = [
    ['Brown Bat (safe cave)', 19.9, PSY.gold],
    ['Lion (apex predator)', 15.0, '#F59E0B'],
    ['Human (shelter)', 8.0, PSY.sky],
    ['Giraffe (open-plain prey)', 1.9, PSY.bad],
  ].map(([name, hrs, col], i) => {
    const yy = -96 + i * 74;
    T(allG, -342, yy + 6, name, { size: 19, weight: 800, fill: '#F8FAFC' });
    E('rect', { x: -65, y: yy - 16, width: 350, height: 34, rx: 8, fill: 'rgba(30,41,59,0.9)', stroke: '#334155', 'stroke-width': 2 }, allG);
    const bar = E('rect', { x: -65, y: yy - 16, width: 0, height: 34, rx: 8, fill: col }, allG);
    const val = T(allG, 298, yy + 7, hrs.toFixed(1) + ' h', { size: 19, weight: 800, fill: col });
    return { bar, val, maxW: (hrs / 20) * 350 };
  });
  T(allG, 0, 184, 'Exposed prey (giraffes ~1.9 h, horses ~2–3 h) sleep FAR LESS than safe predators!', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 6. Bespoke Bottlenose Dolphin Unihemispheric SWS Graphic
  const dolG = G(d.fg);
  E('rect', { x: -365, y: -210, width: 730, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.sky, 'stroke-width': 4 }, dolG);
  T(dolG, 0, -166, 'COUNTER-EVIDENCE: DOLPHIN UNIHEMISPHERIC SLEEP', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Two hemispheres side by side
  const hemiL = G(dolG); tr(hemiL, -110, -4);
  E('path', { d: 'M-4,-98 C-98,-98 -124,-34 -112,40 C-102,92 -52,108 -4,100 Z', fill: 'rgba(34,197,94,0.28)', stroke: PSY.emerald, 'stroke-width': 4 }, hemiL);
  T(hemiL, -56, -24, 'LEFT', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(hemiL, -56, 6, 'Delta SWS', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(hemiL, -56, 34, '(ASLEEP)', { size: 16, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  const dolWave = E('path', { d: '', fill: 'none', stroke: '#56D69B', 'stroke-width': 3.5 }, hemiL);

  const hemiR = G(dolG); tr(hemiR, 110, -4);
  E('path', { d: 'M4,-98 C98,-98 124,-34 112,40 C102,92 52,108 4,100 Z', fill: 'rgba(56,189,248,0.28)', stroke: PSY.sky, 'stroke-width': 4 }, hemiR);
  T(hemiR, 56, -24, 'RIGHT', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(hemiR, 56, 6, 'Alert Beta', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(hemiR, 56, 34, '(SWIMMING!)', { size: 16, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });

  T(dolG, 0, 146, 'Must swim 24/7 to breathe — yet NEVER abandoned sleep!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dolG, 0, 180, 'Proves sleep serves an essential biological restoration need, not mere hiding.', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 7. Horne (1988) Integration Compare
  const cHorne = psyCompare(d.fg, {
    title: 'CORE SLEEP (RESTORATION)',
    col: PSY.good,
    body: '• Deep **NREM SWS** + part of **REM**\n• Essential for **cerebral / brain restoration**\n• Rebounds immediately after deprivation',
  }, {
    title: 'OPTIONAL SLEEP (EVOLUTION)',
    col: PSY.gold,
    body: '• Lighter **NREM** stages\n• Reflects **Meddis’s** energy saving & safe immobility\n• Bridges both theories in CIE 0266 essays!',
  }, { w: 740 });

  d.shot(0, { set: 'stage', cast: { dr_kerr: { x: 195, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('oswev') - 0.05, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('robproc') - 0.05, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('robres') - 0.05, { set: 'stage', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('robeval') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'deadpan' } } })
    .shot(at('meddis') - 0.05, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('allison') - 0.05, { set: 'stage', cast: { stat: { x: 195, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('dolphin') - 0.05, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('horne') - 0.05, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(oswG, at('oswald') + 0.05, end('oswev') + 0.22, 765, 392);
  d.pop(cRobProc, at('robproc') + 0.08, end('robproc') + 0.2, 765, 375);
  d.pop(fmriG, at('robres') + 0.06, end('robres') + 0.22, 765, 390);
  d.pop(cRobEval, at('robeval') + 0.08, end('robeval') + 0.2, 775, 385);
  d.pop(cMeddis, at('meddis') + 0.08, end('meddis') + 0.2, 765, 375);
  d.pop(allG, at('allison') + 0.06, end('allison') + 0.22, 765, 390);
  d.pop(dolG, at('dolphin') + 0.06, end('dolphin') + 0.22, 765, 388);
  d.pop(cHorne, at('horne') + 0.08, end('horne') + 0.22, 765, 385);

  return t => {
    d.upd(t);
    if (t >= at('oswald') && t < at('robproc')) {
      const inOsw = t < at('oswev'), pulse = 0.65 + 0.35 * wave(t, 1.0);
      op(hlBody, inOsw && t < mid('oswald', 0.52) ? pulse : 0);
      op(hlBrain, inOsw && t >= mid('oswald', 0.52) ? pulse : 0);
      op(oswStrip, !inOsw ? P(t, at('oswev') + 0.1, 0.4, ease) : 0.28);
    }
    if (t >= at('robres') && t < at('robeval')) {
      const pN = 0.65 + 0.35 * wave(t, 1.1);
      op(scNorm.aL, pN); op(scNorm.aR, pN);
      const flick = t >= mid('robres', 0.42) ? (0.3 + 0.5 * wave(t, 0.45)) : 0.85;
      op(scRest.c1, flick); op(scRest.c2, flick);
    }
    if (t >= at('allison') && t < at('dolphin')) {
      const p = P(t, at('allison') + 0.15, 1.4, easeOut);
      species.forEach(({ bar, val, maxW }, i) => {
        const k = clamp((p * 1.4 - i * 0.14));
        attr(bar, 'width', maxW * k);
        op(val, k);
      });
    }
    if (t >= at('dolphin') && t < at('horne')) {
      let wd = '';
      for (let i = 0; i <= 14; i++) {
        const x = -94 + i * 5.6;
        const y = 66 + Math.sin(i * 0.6 + t * 3.2) * 11;
        wd += (i ? 'L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1) + ' ';
      }
      attr(dolWave, 'd', wd);
    }
  };
});
