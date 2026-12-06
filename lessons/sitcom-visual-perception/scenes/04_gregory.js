/* Scene 4: Gregory's Constructivist Theory (1970 — Top-Down, Hollow Mask, Perceptual Hypothesis, Misplaced
   Size-Constancy Scaling), Haber & Levin (2001) Outdoor Study, Gibson vs Gregory Split Pipeline & Neisser (1976). */
scene('gregory', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.add('stage', psyStageBg(d.bg));
  d.who('tara'); d.who('dr_kerr'); d.who('hippo'); d.who('stat');

  // 1. Hollow Charlie Chaplin Mask Visual
  const maskG = G(d.fg);
  E('rect', { x: -375, y: -215, width: 750, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.accent, 'stroke-width': 4 }, maskG);
  T(maskG, 0, -172, 'THE HOLLOW CHARLIE CHAPLIN MASK ILLUSION', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Physical concave hollow back
  E('rect', { x: -338, y: -136, width: 300, height: 266, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: PSY.sky, 'stroke-width': 2.5 }, maskG);
  T(maskG, -188, -100, 'PHYSICAL REALITY', { size: 19, weight: 800, anchor: 'middle', fill: PSY.sky });
  E('ellipse', { cx: -188, cy: -8, rx: 64, ry: 78, fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 3.5 }, maskG);
  E('path', { d: 'M-214,-24 Q-188,-6 -162,-24', fill: 'none', stroke: '#64748B', 'stroke-width': 4 }, maskG);
  E('path', { d: 'M-188,-16 L-188,20', stroke: '#38BDF8', 'stroke-width': 4, 'stroke-dasharray': '5 4' }, maskG);
  T(maskG, -188, 102, 'Hollow CONCAVE inside', { size: 18, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const mArr = arrow(maskG, -30, -8, 30, -8, { color: PSY.gold, width: 5, head: 14 });

  // Right: Brain perceives outward CONVEX face!
  E('rect', { x: 38, y: -136, width: 300, height: 266, rx: 16, fill: 'rgba(192,132,252,0.16)', stroke: PSY.accent, 'stroke-width': 2.5 }, maskG);
  T(maskG, 188, -100, 'WHAT YOUR BRAIN SEES', { size: 19, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  const mFace = G(maskG); tr(mFace, 188, -8);
  E('ellipse', { cx: 0, cy: 0, rx: 64, ry: 78, fill: ball('#FDE68A', '#B45309'), stroke: '#FFE45C', 'stroke-width': 3.5 }, mFace);
  E('circle', { cx: -22, cy: -20, r: 8, fill: '#1E293B' }, mFace);
  E('circle', { cx: 22, cy: -20, r: 8, fill: '#1E293B' }, mFace);
  E('polygon', { points: '0,-10 -12,18 12,18', fill: '#F59E0B', stroke: '#78350F', 'stroke-width': 2 }, mFace);
  E('rect', { x: -16, y: 26, width: 32, height: 10, rx: 3, fill: '#1E293B' }, mFace);
  T(maskG, 188, 102, '3D CONVEX nose pops out!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: -338, y: 146, width: 676, height: 46, rx: 12, fill: 'rgba(192,132,252,0.22)', stroke: PSY.accent, 'stroke-width': 2 }, maskG);
  T(maskG, 0, 176, 'Lifelong schema “Faces stick outward” overrides raw binocular depth cues!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 2. Gregory's Constructivist Theory Loop (1970)
  const conG = G(d.fg);
  E('rect', { x: -375, y: -215, width: 750, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.accent, 'stroke-width': 4 }, conG);
  T(conG, 0, -172, 'GREGORY’S CONSTRUCTIVIST THEORY (1970) — TOP-DOWN', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -340, y: -132, width: 295, height: 152, rx: 14, fill: 'rgba(255,107,107,0.16)', stroke: PSY.bad, 'stroke-width': 2.5 }, conG);
  T(conG, -192, -94, 'INCOMPLETE INPUT', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(conG, -192, -52, '~90% of raw light lost!\nFlat 2D retina, blind spot,\nblinks & shadows.', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 26 });

  T(conG, 0, -48, '+', { size: 46, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: 45, y: -132, width: 295, height: 152, rx: 14, fill: 'rgba(192,132,252,0.18)', stroke: PSY.accent, 'stroke-width': 2.5 }, conG);
  T(conG, 192, -94, 'STORED SCHEMAS', { size: 20, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(conG, 192, -52, 'Past experience, memory\n& expectations (NURTURE)\nflow TOP-DOWN.', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 26 });

  const cArr = arrow(conG, 0, 26, 0, 74, { color: PSY.gold, width: 6, head: 15 });
  const hypBox = G(conG); tr(hypBox, 0, 134);
  E('rect', { x: -320, y: -52, width: 640, height: 104, rx: 16, fill: 'rgba(245,183,49,0.2)', stroke: PSY.gold, 'stroke-width': 3 }, hypBox);
  T(hypBox, 0, -10, 'PERCEPTUAL HYPOTHESIS (Best Educated Guess)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hypBox, 0, 24, 'Active, indirect, conceptually driven construction of reality', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 3. SHOWPIECE: Misplaced Size-Constancy Scaling (3D Corners + Ponzo 6.0 -> 7.2 cm)
  const scG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.gold, 'stroke-width': 4 }, scG);
  T(scG, 0, -184, 'MISPLACED SIZE-CONSTANCY SCALING (MARK-SCHEME PHRASE)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Inside Room Corner (>---<) scaled UP
  E('rect', { x: -345, y: -152, width: 330, height: 288, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: PSY.bad, 'stroke-width': 2.5 }, scG);
  T(scG, -180, -118, 'INSIDE ROOM CORNER (>—<)', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const inRoom = G(scG); tr(inRoom, -180, -18);
  const inWall = E('path', { d: 'M-90,-82 L0,-46 L90,-82 M-90,82 L0,46 L90,82', fill: 'none', stroke: '#94A3B8', 'stroke-width': 3.5 }, inRoom);
  E('line', { x1: 0, y1: -46, x2: 0, y2: 46, stroke: '#EF4444', 'stroke-width': 7, 'stroke-linecap': 'round' }, inRoom);
  E('polyline', { points: '-36,-72 0,-46 36,-72', fill: 'none', stroke: '#FFFFFF', 'stroke-width': 4 }, inRoom);
  E('polyline', { points: '-36,72 0,46 36,72', fill: 'none', stroke: '#FFFFFF', 'stroke-width': 4 }, inRoom);
  T(scG, -180, 94, 'Inferred FAR AWAY →', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(scG, -180, 120, 'SCALED UP (Looks LONGER!)', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Right: Outside Building Corner (<--->) scaled DOWN
  E('rect', { x: 15, y: -152, width: 330, height: 288, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: PSY.sky, 'stroke-width': 2.5 }, scG);
  T(scG, 180, -118, 'OUTSIDE CORNER (<—>)', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const outBld = G(scG); tr(outBld, 180, -18);
  const outWall = E('path', { d: 'M-90,-10 L0,-46 L90,-10 M-90,10 L0,46 L90,10', fill: 'none', stroke: '#94A3B8', 'stroke-width': 3.5 }, outBld);
  E('line', { x1: 0, y1: -46, x2: 0, y2: 46, stroke: '#38BDF8', 'stroke-width': 7, 'stroke-linecap': 'round' }, outBld);
  E('polyline', { points: '-36,-24 0,-46 36,-24', fill: 'none', stroke: '#FFFFFF', 'stroke-width': 4 }, outBld);
  E('polyline', { points: '-36,24 0,46 36,24', fill: 'none', stroke: '#FFFFFF', 'stroke-width': 4 }, outBld);
  T(scG, 180, 94, 'Inferred NEARBY →', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(scG, 180, 120, 'SCALED DOWN (Looks SHORTER!)', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  // Ponzo banner at bottom
  E('rect', { x: -345, y: 154, width: 690, height: 48, rx: 12, fill: 'rgba(245,183,49,0.2)', stroke: PSY.gold, 'stroke-width': 2.5 }, scG);
  T(scG, 0, 185, 'Ponzo: converging rails → 6.0 cm top bar looks 7.2 cm (+20% scaled UP!)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 4. Haber & Levin (2001) Procedure & 3 Object Tiers
  const hlmG = G(d.fg);
  E('rect', { x: -375, y: -220, width: 750, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.emerald, 'stroke-width': 4 }, hlmG);
  T(hlmG, 0, -178, 'CORE STUDY: HABER & LEVIN (2001) — 45 REAL OBJECTS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hlmG, 0, -142, 'Exp. 1 (n = 109): Size from memory  ·  Exp. 2 (n = 9): Grassy outdoor field up to 100 m', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  const tiers = [
    [-234, '15 INVARIANT', '1 standard size\nBasketball,\n2L soda bottle,\nstop sign', PSY.good, 'rgba(34,197,94,0.16)'],
    [0, '15 VARIANT', 'Real size varies\nChristmas tree,\nsuitcase,\nteddy bear', PSY.sky, 'rgba(56,189,248,0.16)'],
    [234, '15 UNFAMILIAR', 'Arbitrary sizes\nBlack cardboard\ncircles, triangles\n& rectangles', '#F97316', 'rgba(249,115,22,0.16)'],
  ].map(([cx, title, body, col, fill]) => {
    const g = G(hlmG); tr(g, cx, 32);
    E('rect', { x: -108, y: -146, width: 216, height: 292, rx: 16, fill, stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -104, title, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, -48, body, { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 32 });
    return g;
  });

  // 5. SHOWPIECE: Haber & Levin (2001) Animated Accuracy Bar Chart
  const hlrG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.gold, 'stroke-width': 4 }, hlrG);
  T(hlrG, 0, -182, 'HABER & LEVIN (2001): REAL-WORLD SIZE ACCURACY', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Baseline axis at y = 84
  E('line', { x1: -310, y1: 84, x2: 310, y2: 84, stroke: '#94A3B8', 'stroke-width': 3 }, hlrG);
  const hlBar1 = E('rect', { x: -258, y: 84, width: 120, height: 0, rx: 10, fill: '#22C55E' }, hlrG);
  const hlBar2 = E('rect', { x: -60, y: 84, width: 120, height: 0, rx: 10, fill: '#38BDF8' }, hlrG);
  const hlBar3 = E('rect', { x: 138, y: 84, width: 120, height: 0, rx: 10, fill: '#F97316' }, hlrG);
  const hlL1 = T(hlrG, -198, -124, 'HIGHEST!', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const hlL2 = T(hlrG, 0, -58, 'MODERATE', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const hlL3 = T(hlrG, 198, 4, 'LOWEST', { size: 19, weight: 800, anchor: 'middle', fill: '#FDBA74' });

  T(hlrG, -198, 116, 'Familiar Invariant\n(Basketball)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 22 });
  T(hlrG, 0, 116, 'Familiar Variant\n(Christmas tree)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 22 });
  T(hlrG, 198, 116, 'Unfamiliar\n(Cut-outs)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 22 });

  E('rect', { x: -340, y: 158, width: 680, height: 46, rx: 12, fill: 'rgba(192,132,252,0.18)', stroke: PSY.accent, 'stroke-width': 2 }, hlrG);
  T(hlrG, 0, 188, 'Equal accuracy from memory alone! Limit: All-male US undergrad sample.', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 6. SHOWPIECE: Split Bottom-Up Gibson vs Top-Down Gregory Brain Pipeline
  const splG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.accent, 'stroke-width': 4 }, splG);
  T(splG, 0, -184, 'GIBSON (BOTTOM-UP)  vs  GREGORY (TOP-DOWN)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Gibson Bottom-Up
  E('rect', { x: -348, y: -150, width: 334, height: 344, rx: 16, fill: 'rgba(34,197,94,0.12)', stroke: PSY.good, 'stroke-width': 3 }, splG);
  T(splG, -181, -114, 'GiBson = BOTTOM-UP', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: -312, y: -92, width: 262, height: 52, rx: 10, fill: '#0F172A', stroke: PSY.good, 'stroke-width': 2 }, splG);
  T(splG, -181, -59, 'DIRECT PERCEPTION', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const upArr = arrow(splG, -181, 40, -181, -34, { color: PSY.good, width: 6, head: 15 });
  E('rect', { x: -312, y: 46, width: 262, height: 56, rx: 10, fill: '#0F172A', stroke: PSY.sky, 'stroke-width': 2 }, splG);
  T(splG, -181, 80, 'RICH OPTIC ARRAY', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(splG, -181, 134, 'NATURE · Data-driven\nBabies on Visual Cliff (1960)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB, lh: 24 });

  // Right: Gregory Top-Down
  E('rect', { x: 14, y: -150, width: 334, height: 344, rx: 16, fill: 'rgba(192,132,252,0.14)', stroke: PSY.accent, 'stroke-width': 3 }, splG);
  T(splG, 181, -114, 'GreGory = TOP-DOWN', { size: 22, weight: 800, anchor: 'middle', fill: '#C084FC' });
  E('rect', { x: 50, y: -92, width: 262, height: 52, rx: 10, fill: '#0F172A', stroke: PSY.accent, 'stroke-width': 2 }, splG);
  T(splG, 181, -59, 'STORED SCHEMAS', { size: 18, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  const dnArr = arrow(splG, 181, -34, 181, 40, { color: PSY.accent, width: 6, head: 15 });
  E('rect', { x: 50, y: 46, width: 262, height: 56, rx: 10, fill: '#0F172A', stroke: PSY.gold, 'stroke-width': 2 }, splG);
  T(splG, 181, 80, 'GUESSING GAPS (HYPOTHESIS)', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(splG, 181, 134, 'NURTURE · Illusions\n& Haber & Levin (2001)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB, lh: 24 });

  // 7. Neisser (1976) Perceptual Cycle Synthesis
  const cNeiss = psyCard(d.fg, '**AO3 SYNTHESIS — NEISSER’S (1976) PERCEPTUAL CYCLE**\n• **Bright, moving outdoors** → **Gibson’s** bottom-up optic flow leads!\n• **Brief, foggy, distant, or ambiguous** → **Gregory’s** top-down schemas step in!\n• Both bottom-up data and top-down knowledge work **together**!', { w: 720, size: 27, stroke: PSY.gold, tab: 'TOP MARK SYNTHESIS', tabCol: '#0F766E', boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('constr') - 0.05, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('scale') - 0.05, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('hlmeth') - 0.05, { set: 'stage', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('hlres') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'happy' } } })
    .shot(at('split') - 0.05, { set: 'stage', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('neiss') - 0.05, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(maskG, at('mask') + 0.06, end('mask') + 0.2, 765, 385);
  d.pop(conG, at('constr') + 0.06, end('constr') + 0.2, 765, 385);
  d.pop(scG, at('scale') + 0.06, end('scale') + 0.2, 765, 390);
  d.pop(hlmG, at('hlmeth') + 0.06, end('hlmeth') + 0.2, 765, 390);
  d.pop(hlrG, at('hlres') + 0.06, end('hlres') + 0.2, 775, 390);
  d.pop(splG, at('split') + 0.06, end('split') + 0.2, 765, 390);
  d.pop(cNeiss, at('neiss') + 0.06, end('neiss') + 0.22, 765, 380);

  return t => {
    d.upd(t);
    if (t >= at('mask') && t < at('constr')) {
      mArr.set(P(t, mid('mask', 0.25), 0.5, ease));
      const pulse = 1 + 0.06 * wave(t, 1.4);
      tr(mFace, 188, -8, pulse);
    }
    if (t >= at('constr') && t < at('scale')) {
      cArr.set(P(t, mid('constr', 0.42), 0.5, ease));
      op(hypBox, P(t, mid('constr', 0.52), 0.4, pop));
    }
    if (t >= at('scale') && t < at('hlmeth')) {
      const wOn = P(t, mid('scale', 0.16), 0.7, ease);
      op(inWall, wOn); op(outWall, wOn);
    }
    if (t >= at('hlmeth') && t < at('hlres')) {
      tiers.forEach((g, i) => op(g, P(t, mid('hlmeth', 0.22 + i * 0.22), 0.35, pop)));
    }
    if (t >= at('hlres') && t < at('split')) {
      const p1 = P(t, at('hlres') + 0.12, 0.8, ease);
      const p2 = P(t, mid('hlres', 0.3), 0.8, ease);
      const p3 = P(t, mid('hlres', 0.5), 0.8, ease);
      const h1 = 196 * p1, h2 = 132 * p2, h3 = 68 * p3;
      attr(hlBar1, 'y', 84 - h1); attr(hlBar1, 'height', h1);
      attr(hlBar2, 'y', 84 - h2); attr(hlBar2, 'height', h2);
      attr(hlBar3, 'y', 84 - h3); attr(hlBar3, 'height', h3);
      op(hlL1, p1); op(hlL2, p2); op(hlL3, p3);
    }
    if (t >= at('split') && t < at('neiss')) {
      upArr.set(P(t, mid('split', 0.14), 0.65, ease));
      dnArr.set(P(t, mid('split', 0.52), 0.65, ease));
    }
  };
});
