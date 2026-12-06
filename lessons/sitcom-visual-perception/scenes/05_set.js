/* Scene 5: Perceptual Set (Allport 1955; M-E-E-C), Bruner & Minturn (1955) B/13 Tachistoscope, Gilchrist & Nesberg
   (1952) Brightness Dial, McGinnies (1949) GSR Trace, Segall et al. (1966) Carpentered World & Bremner et al. (2016). */
scene('set', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.add('stage', psyStageBg(d.bg));
  d.who('dr_kerr'); d.who('tara'); d.who('hippo'); d.who('stat'); d.who('ethics');

  // 1. Perceptual Set (Allport, 1955) + M-E-E-C
  const defG = G(d.fg);
  E('rect', { x: -375, y: -220, width: 750, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.accent, 'stroke-width': 4 }, defG);
  T(defG, 0, -176, 'PERCEPTUAL SET (ALLPORT, 1955) — M-E-E-C', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -340, y: -144, width: 680, height: 64, rx: 14, fill: 'rgba(192,132,252,0.16)', stroke: PSY.accent, 'stroke-width': 2.5 }, defG);
  T(defG, 0, -104, 'Top-down readiness acting as SELECTOR + INTERPRETER', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const meec = [
    [-172, 2, 'M — MOTIVATION', 'Gilchrist & Nesberg (1952)\n20-hour fast', PSY.gold],
    [172, 2, 'E — EMOTION', 'McGinnies (1949)\nTaboo words + GSR', PSY.rose],
    [-172, 134, 'E — EXPECTATION', 'Bruner & Minturn (1955)\nBroken B or 13', PSY.sky],
    [172, 134, 'C — CULTURE', 'Segall (1966) &\nBremner et al. (2016)', PSY.good],
  ].map(([cx, cy, t1, t2, col]) => {
    const cg = G(defG); tr(cg, cx, cy);
    E('rect', { x: -158, y: -56, width: 316, height: 112, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: col, 'stroke-width': 3 }, cg);
    T(cg, 0, -18, t1, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, 14, t2, { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 22 });
    return cg;
  });

  // 2. SHOWPIECE: Bruner & Minturn (1955) Tachistoscope B vs 13
  const brG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.sky, 'stroke-width': 4 }, brG);
  T(brG, 0, -182, 'EXPECTATION: BRUNER & MINTURN (1955) — n = 24', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(brG, 0, -148, 'Tachistoscope flash (30–90 ms) of identical broken figure “I3”', { size: 18, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });

  // Left: Letter-primed -> 92% saw B
  E('rect', { x: -345, y: -118, width: 325, height: 292, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: PSY.sky, 'stroke-width': 2.5 }, brG);
  T(brG, -182, -80, 'LETTER PRIME: L, M, Y, A', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  // Ambiguous B/13 drawing (closed slightly toward B)
  const bFig = G(brG); tr(bFig, -182, 16);
  E('rect', { x: -72, y: -56, width: 144, height: 112, rx: 14, fill: '#F8FAFC', stroke: '#38BDF8', 'stroke-width': 3 }, bFig);
  E('line', { x1: -20, y1: -34, x2: -20, y2: 34, stroke: '#1E293B', 'stroke-width': 8, 'stroke-linecap': 'round' }, bFig);
  E('path', { d: 'M-10,-32 C26,-32 26,0 -10,0 C28,0 28,32 -10,32', fill: 'none', stroke: '#1E293B', 'stroke-width': 8, 'stroke-linecap': 'round' }, bFig);
  const bPct = chip(brG, '92% saw “B”', { size: 22, fill: 'rgba(56,189,248,0.26)', stroke: PSY.sky, sw: 2.5, color: '#FFFFFF' });
  tr(bPct, -182, 128);

  // Right: Number-primed -> 83% saw 13 (17% did not)
  E('rect', { x: 20, y: -118, width: 325, height: 292, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: PSY.gold, 'stroke-width': 2.5 }, brG);
  T(brG, 182, -80, 'NUMBER PRIME: 16, 17, 10, 12', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const nFig = G(brG); tr(nFig, 182, 16);
  E('rect', { x: -72, y: -56, width: 144, height: 112, rx: 14, fill: '#F8FAFC', stroke: '#F5B731', 'stroke-width': 3 }, nFig);
  E('line', { x1: -24, y1: -34, x2: -24, y2: 34, stroke: '#1E293B', 'stroke-width': 8, 'stroke-linecap': 'round' }, nFig);
  E('path', { d: 'M-4,-32 C32,-32 32,0 -4,0 C34,0 34,32 -4,32', fill: 'none', stroke: '#1E293B', 'stroke-width': 8, 'stroke-linecap': 'round' }, nFig);
  const nPct = chip(brG, '83% saw “13” (17% did not)', { size: 19, fill: 'rgba(245,183,49,0.24)', stroke: PSY.gold, sw: 2.5, color: '#FFE45C' });
  tr(nPct, 182, 128);

  // 3. SHOWPIECE: Gilchrist & Nesberg (1952) Animated Hunger Brightness Dial
  const hunG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.gold, 'stroke-width': 4 }, hunG);
  T(hunG, 0, -182, 'MOTIVATION: GILCHRIST & NESBERG (1952) — n = 26', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Meal slide projector screen getting progressively BRIGHTER!
  E('rect', { x: -342, y: -140, width: 325, height: 266, rx: 16, fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 3 }, hunG);
  const slideGlow = E('rect', { x: -322, y: -120, width: 285, height: 170, rx: 10, fill: '#FDE68A', opacity: 0.25 }, hunG);
  E('ellipse', { cx: -180, cy: -34, rx: 86, ry: 44, fill: '#F8FAFC', stroke: '#CBD5E1', 'stroke-width': 3 }, hunG);
  E('ellipse', { cx: -195, cy: -36, rx: 38, ry: 22, fill: '#B45309' }, hunG);
  E('circle', { cx: -142, cy: -32, r: 18, fill: '#EF4444' }, hunG);
  const fastLbl = T(hunG, -180, 96, '20-hour water-only fast', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Right: Rotary Brightness Dial turning clockwise UP -> BRIGHTER
  E('rect', { x: 18, y: -140, width: 325, height: 266, rx: 16, fill: 'rgba(245,183,49,0.12)', stroke: PSY.gold, 'stroke-width': 2.5 }, hunG);
  T(hunG, 180, -104, 'BRIGHTNESS DIAL', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('circle', { cx: 180, cy: 2, r: 66, fill: '#0F172A', stroke: '#94A3B8', 'stroke-width': 4 }, hunG);
  T(hunG, 94, 42, 'Dim', { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(hunG, 266, 42, 'BRIGHT', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  const needle = G(hunG); tr(needle, 180, 2);
  E('line', { x1: 0, y1: 0, x2: 0, y2: -52, stroke: '#FFE45C', 'stroke-width': 6, 'stroke-linecap': 'round' }, needle);
  E('circle', { cx: 0, cy: 0, r: 9, fill: '#EF4444' }, needle);
  T(hunG, 180, 102, 'Fed controls stayed accurate', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: -342, y: 146, width: 685, height: 50, rx: 12, fill: 'rgba(34,197,94,0.2)', stroke: PSY.good, 'stroke-width': 2.5 }, hunG);
  T(hunG, 0, 178, 'Hungry group turned dial BRIGHTER (NOT dimmer!) — food seemed vivid!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 4. SHOWPIECE: McGinnies (1949) GSR Sweat Waveform
  const gsrG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.rose, 'stroke-width': 4 }, gsrG);
  T(gsrG, 0, -182, 'EMOTION: MCGINNIES (1949) — GSR PERCEPTUAL DEFENCE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gsrG, 0, -148, 'n = 16 students  ·  11 neutral words vs 7 emotionally taboo words', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Oscilloscope box
  E('rect', { x: -340, y: -120, width: 680, height: 224, rx: 14, fill: '#020617', stroke: '#334155', 'stroke-width': 3 }, gsrG);
  E('line', { x1: -315, y1: 54, x2: 315, y2: 54, stroke: '#334155', 'stroke-width': 2 }, gsrG);
  const gsrPts = [[-310, 50], [-220, 48], [-150, 52], [-90, 46], [-20, -64], [30, -78], [85, -36], [150, 32], [230, 44], [305, 46]];
  const gsrPath = E('path', { d: openPath(gsrPts), fill: 'none', stroke: '#F472B6', 'stroke-width': 5.5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, gsrG);
  T(gsrG, -220, 84, 'Neutral (“apple”, “music”)', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  const spkTag = chip(gsrG, 'GSR SWEAT SPIKE BEFORE RECOGNITION!', { size: 17, fill: 'rgba(244,114,182,0.22)', stroke: '#F472B6', sw: 2, color: '#FBCFE8' });
  tr(spkTag, 65, -94);
  E('line', { x1: 145, y1: -50, x2: 145, y2: 70, stroke: '#FFE45C', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, gsrG);
  T(gsrG, 145, 90, 'Spoken aloud later', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: -340, y: 122, width: 680, height: 74, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: PSY.gold, 'stroke-width': 2.5 }, gsrG);
  T(gsrG, 0, 152, 'CRITIQUE: SOCIAL EMBARRASSMENT (RESPONSE BIAS)!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gsrG, 0, 180, 'Students may have recognised taboo words early and hesitated to say them!', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 5. Segall et al. (1966) Carpentered-World Hypothesis
  const cCarp = psyCompare(d.fg, {
    title: 'CARPENTERED URBAN WORLD',
    col: PSY.bad,
    body: '• Rectangular rooms, straight streets & **90° corners**\n• Across **17 societies** (Segall et al., 1966)\n• **FAR STRONGER** Müller-Lyer illusion!',
  }, {
    title: 'RURAL ZULU VILLAGERS',
    col: PSY.good,
    body: '• South Africa: **round huts**, curved doors & circular kraals\n• Fewer 90° carpentered cues\n• **MUCH WEAKER** Müller-Lyer illusion!',
  }, { w: 750 });

  // 6. Bremner et al. (2016) Experiment 2 Exam Focus Card
  const cBremM = psyCard(d.fg, '**CORE STUDY — BREMNER ET AL. (2016) · EXP. 2 (EXAM FOCUS)**\n• **Sample:** **46 rural Himba children (11–17)** + **45 Himba adults** (Namibia) vs matched urban **UK** groups\n• **Task:** Same computer screen — **24 Ebbinghaus** + **20 control trials**\n• **Result:** Rural **Himba were MORE ACCURATE than UK at EVERY age!**', { w: 720, size: 26, stroke: PSY.good, tab: 'NAMED STUDY', tabCol: '#0F766E', boldFill: '#FFE45C' });

  // 7. SHOWPIECE: Bremner et al. (2016) Developmental Age-by-Culture Trajectory Graph
  const brChart = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.gold, 'stroke-width': 4 }, brChart);
  T(brChart, 0, -184, 'BREMNER ET AL. (2016): EBBINGHAUS BY AGE & CULTURE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes
  E('line', { x1: -270, y1: 112, x2: 315, y2: 112, stroke: '#94A3B8', 'stroke-width': 3 }, brChart);
  E('line', { x1: -270, y1: 112, x2: -270, y2: -135, stroke: '#94A3B8', 'stroke-width': 3 }, brChart);
  T(brChart, -286, -120, 'High', { size: 17, weight: 800, anchor: 'end', fill: '#FCA5A5', font: FB });
  T(brChart, -286, 108, 'Low', { size: 17, weight: 800, anchor: 'end', fill: '#56D69B', font: FB });
  T(brChart, -210, 146, '3–6 yrs', { size: 18, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(brChart, 20, 146, '7–10 yrs', { size: 18, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(brChart, 255, 146, 'Adults', { size: 18, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // UK line (steep jump from 7-8 yrs -> High)
  const ukPts = [[-210, 88], [-90, 20], [20, -48], [140, -96], [255, -112]];
  const ukLine = E('path', { d: openPath(ukPts), fill: 'none', stroke: '#EF4444', 'stroke-width': 6, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, brChart);
  const ukTag = T(brChart, 142, -124, 'UK Urban (Global context set)', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Rural Himba line (flat no illusion up to 9-10, low adult)
  const hmPts = [[-210, 92], [-90, 90], [20, 86], [140, 74], [255, 68]];
  const hmLine = E('path', { d: openPath(hmPts), fill: 'none', stroke: '#22C55E', 'stroke-width': 6, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, brChart);
  const hmTag = T(brChart, 165, 100, 'Rural Himba (Local detail set)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Urban Namibian (Opuwo) intermediate dot & dashed path
  const opuPts = [[-210, 90], [20, 26], [255, -12]];
  const opuLine = E('path', { d: openPath(opuPts), fill: 'none', stroke: '#F59E0B', 'stroke-width': 5, 'stroke-dasharray': '10 7' }, brChart);
  const opuDot = E('circle', { cx: 255, cy: -12, r: 9, fill: '#F59E0B', stroke: '#FEF3C7', 'stroke-width': 2.5 }, brChart);
  const opuTag = T(brChart, 148, -32, 'Urban Namibians (Opuwo) — MIDDLE!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Baseline highlight badge at 3-6 yrs
  const baseChip = chip(brChart, '3–6 yrs: NO ILLUSION in EITHER culture!', { size: 17, fill: 'rgba(56,189,248,0.22)', stroke: PSY.sky, sw: 2, color: '#7DD3FC' });
  tr(baseChip, 20, 186);

  // 8. Ethics & Cross-Cultural Verdict Card
  const cEth = psyCard(d.fg, '**CROSS-CULTURAL CONCLUSION (NOT GENETICS!)**\n• Daily **visual environment & cultural attention habits** sculpt perception across childhood.\n• Single-culture urban Western studies **cannot automatically generalise** to perceptual development worldwide!', { w: 710, size: 28, stroke: PSY.teal, tab: 'BREMNER VERDICT', tabCol: '#0F766E', boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('bruner') - 0.05, { set: 'stage', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hunger') - 0.05, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('emot') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'deadpan' } } })
    .shot(at('carp') - 0.05, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('bremm') - 0.05, { set: 'stage', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('bremr') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'happy' } } })
    .shot(at('bremev') - 0.05, { conf: 'ethics', cast: { ethics: { x: 245, y: 445, s: 1.0, mood: 'happy' } } });

  d.pop(defG, at('setdef') + 0.06, end('setdef') + 0.2, 765, 390);
  d.pop(brG, at('bruner') + 0.06, end('bruner') + 0.2, 765, 390);
  d.pop(hunG, at('hunger') + 0.06, end('hunger') + 0.2, 765, 390);
  d.pop(gsrG, at('emot') + 0.06, end('emot') + 0.2, 775, 390);
  d.pop(cCarp, at('carp') + 0.06, end('carp') + 0.2, 765, 385);
  d.pop(cBremM, at('bremm') + 0.06, end('bremm') + 0.2, 765, 380);
  d.pop(brChart, at('bremr') + 0.06, end('bremr') + 0.2, 775, 390);
  d.pop(cEth, at('bremev') + 0.06, end('bremev') + 0.22, 775, 380);

  return t => {
    d.upd(t);
    if (t >= at('setdef') && t < at('bruner')) {
      meec.forEach((c, i) => op(c, P(t, mid('setdef', 0.28 + i * 0.14), 0.35, pop)));
    }
    if (t >= at('bruner') && t < at('hunger')) {
      op(bPct, P(t, mid('bruner', 0.42), 0.35, pop));
      op(nPct, P(t, mid('bruner', 0.68), 0.35, pop));
    }
    if (t >= at('hunger') && t < at('emot')) {
      const fast = P(t, mid('hunger', 0.16), 2.2, ease);
      attr(slideGlow, 'opacity', lerp(0.18, 0.88, fast));
      tr(needle, 180, 2, 1, lerp(-45, 72, fast));
      const hrs = Math.round(lerp(0, 20, fast));
      setText(fastLbl, `${hrs}-hour water-only fast`);
    }
    if (t >= at('emot') && t < at('carp')) {
      const dr = P(t, at('emot') + 0.2, 1.8, ease);
      gsrPath.setAttribute('stroke-dashoffset', (1 - dr).toFixed(4));
      op(spkTag, P(t, mid('emot', 0.45), 0.35, pop));
    }
    if (t >= at('bremr') && t < at('bremev')) {
      const p1 = P(t, mid('bremr', 0.16), 1.4, ease);
      ukLine.setAttribute('stroke-dashoffset', (1 - p1).toFixed(4));
      hmLine.setAttribute('stroke-dashoffset', (1 - p1).toFixed(4));
      op(ukTag, p1); op(hmTag, p1);
      const p2 = P(t, mid('bremr', 0.68), 0.5, ease);
      op(opuLine, p2); op(opuDot, p2); op(opuTag, p2);
    }
  };
});
