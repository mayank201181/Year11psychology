/* Scene 1: Universal Stages of Early Language Acquisition & Berko Gleason's (1958) Wug Test.
   Bespoke animated showpieces: (1) 4-Stage Acquisition Milestone Timeline (0-12 m -> 30+ m) with live highlight
   and Pretty Happy Toddlers Multiply mnemonic; (2) Overextension vs Underextension split visual;
   (3) Animated Berko (1958) Wug Test (1 Wug -> 2 Wugs!) with 76% / 97% bars & Leo's U-shaped curve! */
scene('stages', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.add('stage', psyStageBg(d.bg));
  d.who('dr_kerr'); d.who('hippo'); d.who('tara'); d.who('stat');

  // Helper: cute cartoon Wug
  const drawWug = (parent, x, y, s) => {
    const g = G(parent); tr(g, x, y, s || 1);
    E('line', { x1: -10, y1: 28, x2: -14, y2: 46, stroke: '#F59E0B', 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
    E('line', { x1: 10, y1: 28, x2: 14, y2: 46, stroke: '#F59E0B', 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
    E('line', { x1: -20, y1: 46, x2: -8, y2: 46, stroke: '#F59E0B', 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
    E('line', { x1: 8, y1: 46, x2: 20, y2: 46, stroke: '#F59E0B', 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
    E('path', { d: 'M-30,6 C-34,-28 -12,-42 6,-34 C14,-30 22,-18 36,-14 C24,-4 28,16 14,28 C-2,36 -26,28 -30,6 Z', fill: ball('#38BDF8', '#0284C7'), stroke: '#0F172A', 'stroke-width': 3.5 }, g);
    E('path', { d: 'M-6,-36 Q-2,-52 6,-40 Q12,-50 14,-34', fill: 'none', stroke: '#7DD3FC', 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
    E('circle', { cx: 4, cy: -14, r: 7, fill: '#FFFFFF', stroke: '#0F172A', 'stroke-width': 2.5 }, g);
    E('circle', { cx: 6, cy: -14, r: 3.2, fill: '#0F172A' }, g);
    return g;
  };

  // 1. Bespoke 4-Stage Acquisition Timeline Panel (stays across intro, pre, holo, tele, multi)
  const tlG = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.accent, 'stroke-width': 4 }, tlG);
  T(tlG, 0, -186, 'FOUR UNIVERSAL STAGES OF LANGUAGE ACQUISITION', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mnemChip = chip(tlG, 'Mnemonic: Pretty Happy Toddlers Multiply', { size: 19, fill: 'rgba(192,132,252,0.2)', stroke: PSY.accent, sw: 2.5, color: '#E9D5FF' });
  tr(mnemChip, 0, -142);

  // Connecting rail cleanly ABOVE the 4 stage cards
  E('line', { x1: -265, y1: -102, x2: 265, y2: -102, stroke: '#475569', 'stroke-width': 5, 'stroke-linecap': 'round' }, tlG);
  const railDot = E('circle', { cx: -265, cy: -102, r: 10, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 3 }, tlG);

  const stageSpecs = [
    [-265, '1. PRE-LINGUISTIC', '0–12 months', 'Crying → Cooing', 'Babbling (bababa)', PSY.sky, 'rgba(56,189,248,0.16)'],
    [-88,  '2. HOLOPHRASTIC',  '12–18 months', '1-word sentences', '“Juice!” + gesture', PSY.emerald, 'rgba(34,197,94,0.16)'],
    [88,   '3. TELEGRAPHIC',   '18–30 months', '2-word → Content', 'Omits functors', PSY.gold, 'rgba(245,183,49,0.16)'],
    [265,  '4. MULTI-WORD',    '30+ months', 'Full syntax + -ed/-s', 'Overregularisation', PSY.rose, 'rgba(240,106,138,0.16)'],
  ];
  const stCards = stageSpecs.map(([cx, t1, age, l1, l2, col, bg]) => {
    const sg = G(tlG); tr(sg, cx, 16);
    const hl = E('rect', { x: -85, y: -96, width: 170, height: 158, rx: 16, fill: 'none', stroke: '#FFE45C', 'stroke-width': 5.5, opacity: 0 }, sg);
    E('rect', { x: -80, y: -90, width: 160, height: 146, rx: 14, fill: bg, stroke: col, 'stroke-width': 3 }, sg);
    T(sg, 0, -60, t1, { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(sg, 0, -34, age, { size: 16, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(sg, 0, 2, l1, { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    T(sg, 0, 28, l2, { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    sg.hl = hl;
    return sg;
  });

  // Dynamic detail strip at bottom of Timeline Panel
  const detBox = G(tlG); tr(detBox, 0, 145);
  E('rect', { x: -345, y: -62, width: 690, height: 124, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: PSY.gold, 'stroke-width': 2.5 }, detBox);
  const detHead = T(detBox, 0, -28, 'UNIVERSAL SEQUENCE (SPOKEN & SIGNED)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const detLine1 = T(detBox, 0, 8, 'Exact ages vary slightly, but order is predictable worldwide.', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const detLine2 = T(detBox, 0, 38, 'Check BOTH age in months & utterance length in CIE stems!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // 2. Semantic Errors Split-Screen (Overextension vs Underextension)
  const cSem = psyCompare(d.fg, {
    title: 'OVEREXTENSION (Too Broad)',
    col: PSY.gold,
    body: '• 1 word stretched across wider category\n• Calls cats, cows & sheep **“doggy”**\n• Calls the moon **“ball”**\n• Shares visual/perceptual features',
  }, {
    title: 'UNDEREXTENSION (Too Narrow)',
    col: PSY.sky,
    body: '• 1 word restricted to ONE item only\n• Only family pet = **“doggy”**\n• 15 m **Maya**: only her blue sippy cup = **“cup”** (rejects mugs!)',
  }, { w: 750 });

  // 3. Bespoke Berko (1958) Wug Test + U-Shaped Curve Showpiece
  const wugG = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.sky, 'stroke-width': 4 }, wugG);
  T(wugG, 0, -186, 'JEAN BERKO GLEASON (1958): THE “WUG” TEST', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left card: 1 Wug -> 2 Wugs
  E('rect', { x: -348, y: -152, width: 356, height: 220, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: PSY.sky, 'stroke-width': 2.5 }, wugG);
  T(wugG, -170, -120, '4-to-7-Year-Olds · Novel Creature', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  const wug1 = drawWug(wugG, -278, -42, 0.92);
  T(wugG, -278, 30, '“1 wug”', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const wArr = arrow(wugG, -218, -42, -162, -42, { color: PSY.gold, width: 4.5, head: 13 });
  const wug2a = drawWug(wugG, -110, -48, 0.78);
  const wug2b = drawWug(wugG, -46, -34, 0.78);
  const wugAns = chip(wugG, '“Two WUGS!” (/z/)', { size: 20, fill: 'rgba(86,214,155,0.25)', stroke: PSY.good, sw: 2.5, color: '#56D69B' });
  tr(wugAns, -90, 34);

  // Right card: Animated Percentage Bars + rick -> ricked
  E('rect', { x: 26, y: -152, width: 322, height: 220, rx: 16, fill: 'rgba(30,41,59,0.9)', stroke: PSY.emerald, 'stroke-width': 2.5 }, wugG);
  T(wugG, 187, -120, 'PRODUCED “WUGS” CORRECTLY', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const mPre = meter(wugG, { w: 260, h: 24, color: PSY.gold, label: 'Preschoolers: >76%', labelSize: 18, labelFill: '#FFE45C' });
  tr(mPre, 57, -64);
  const mFir = meter(wugG, { w: 260, h: 24, color: PSY.emerald, label: 'First-graders: 97%', labelSize: 18, labelFill: '#56D69B' });
  tr(mFir, 57, 4);
  const rickBadge = T(wugG, 187, 52, 'Verb “rick” → “ricked”!', { size: 19, weight: 800, anchor: 'middle', fill: '#E9D5FF', font: FB });

  // Bottom U-shaped Curve Strip
  E('rect', { x: -348, y: 86, width: 696, height: 122, rx: 16, fill: 'rgba(192,132,252,0.14)', stroke: PSY.accent, 'stroke-width': 2.5 }, wugG);
  T(wugG, -210, 118, 'U-SHAPED OVERREGULARISATION', { size: 17, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  const uPath = E('path', { d: 'M-315,134 Q-210,206 -105,134', fill: 'none', stroke: '#FFE45C', 'stroke-width': 4.5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, wugG);
  T(wugG, -315, 160, 'went', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(wugG, -210, 195, 'goed / foots', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(wugG, -105, 160, 'went', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(wugG, 130, 134, 'PROVES RULE EXTRACTION,', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(wugG, 130, 166, 'NOT ADULT IMITATION!', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(wugG, 130, 194, '(Never heard “wugs” or “goed” before)', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  d.shot(0, { set: 'room', cast: { dr_kerr: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('pre') - 0.05, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('holo') - 0.05, { set: 'stage', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('semerr') - 0.05, { set: 'room', cast: { dr_kerr: { x: 200, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('tele') - 0.05, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('multi') - 0.05, { set: 'stage', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('wug') - 0.05, { set: 'stage', cast: { tara: { x: 195, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('wugres') - 0.05, { conf: 'stat', cast: { stat: { x: 240, y: 445, s: 0.98, mood: 'smug' } } });

  op(tlG, 0);
  d.pop(cSem, at('semerr') + 0.06, end('semerr') + 0.2, 765, 385);
  d.pop(wugG, at('wug') + 0.06, end('wugres') + 0.22, 765, 390);

  return t => {
    d.upd(t);
    // Clean two-window display for tlG: (intro..holo) and (tele..multi)
    if (t >= at('intro') && t <= end('holo') + 0.45) {
      psyOut(tlG, t, at('intro') + 0.06, end('holo') + 0.18, 765, 390);
    } else if (t >= at('tele') && t <= end('multi') + 0.45) {
      psyOut(tlG, t, at('tele') + 0.05, end('multi') + 0.18, 765, 390);
    } else {
      op(tlG, 0);
    }
    // Highlight active stage on timeline
    let activeIdx = -1;
    if (t >= at('pre') && t < at('holo')) activeIdx = 0;
    else if (t >= at('holo') && t < at('semerr')) activeIdx = 1;
    else if (t >= at('tele') && t < at('multi')) activeIdx = 2;
    else if (t >= at('multi') && t < at('wug')) activeIdx = 3;

    stCards.forEach((sg, i) => op(sg.hl, i === activeIdx ? 0.65 + 0.35 * wave(t, 1.0) : 0));
    const dotXs = [-265, -88, 88, 265];
    attr(railDot, 'cx', activeIdx >= 0 ? dotXs[activeIdx] : -265);

    if (activeIdx === 0) {
      setText(detHead, 'STAGE 1: PRE-LINGUISTIC (0–12 MONTHS)');
      setText(detLine1, 'Crying (0–2 m) → Cooing (2–5 m) → Canonical “bababa” (6–9 m)');
      setText(detLine2, 'Variegated “bamido” (9–12 m) · Deaf infants manual-babble (<10 m)!');
    } else if (activeIdx === 1) {
      setText(detHead, 'STAGE 2: HOLOPHRASTIC / ONE-WORD (12–18 MONTHS)');
      setText(detLine1, 'Holophrases carry whole intentions: “Juice!” = “Give me juice!”');
      setText(detLine2, 'Supported by gesture & tone — watch for Over- & Underextension!');
    } else if (activeIdx === 2) {
      setText(detHead, 'STAGE 3: TWO-WORD (18–24 m) & TELEGRAPHIC (24–30 m)');
      setText(detLine1, '2-word: “Mummy sock” · Telegraphic: Noah “Doggy eat biscuit garden”');
      setText(detLine2, 'Keeps content words in order, omitting functors (the, is, -ing).');
    } else if (activeIdx === 3) {
      setText(detHead, 'STAGE 4: MULTI-WORD / POST-TELEGRAPHIC (30+ MONTHS)');
      setText(detLine1, 'Auxiliaries, questions & morphological endings (-ed, -s) explode!');
      setText(detLine2, 'U-shaped curve (2.5–5 yrs): “went” → “goed / runned / foots / mouses”!');
    } else {
      setText(detHead, 'UNIVERSAL SEQUENCE (SPOKEN & SIGNED LANGUAGES)');
      setText(detLine1, 'Exact ages vary slightly, but order is predictable worldwide.');
      setText(detLine2, 'Check BOTH age in months & utterance length in CIE 0266 stems!');
    }

    // Wug test animation
    if (t >= at('wug') - 0.05) {
      const p2 = P(t, mid('wug', 0.35), 0.45, pop);
      wArr.set(P(t, mid('wug', 0.3), 0.4, ease));
      op(wug2a, p2); op(wug2b, p2);
      const resOn = t >= at('wugres') - 0.02;
      op(wugAns, resOn ? P(t, at('wugres') + 0.05, 0.4, pop) : 0);
      mPre.set(resOn ? 0.76 * P(t, at('wugres') + 0.15, 0.8, ease) : 0);
      mFir.set(resOn ? 0.97 * P(t, at('wugres') + 0.35, 0.8, ease) : 0);
      op(rickBadge, resOn ? P(t, mid('wugres', 0.45), 0.35, ease) : 0);
      const up = resOn ? P(t, mid('wugres', 0.55), 0.8, ease) : 0.3;
      uPath.setAttribute('stroke-dashoffset', (1 - up).toFixed(4));
    }
  };
});
