/* Scene 2: Gestalt Laws (Law of Prägnanz, Figure-Ground Rubin's Vase, Proximity, Similarity, Continuity, Closure
   Kanizsa Triangle — F-P-S-C-C) & Visual Illusions (Necker Cube, Live Müller-Lyer & Ponzo Ruler Reveal, Ebbinghaus). */
scene('gestalt', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.add('stage', psyStageBg(d.bg));
  d.who('hippo'); d.who('tara'); d.who('dr_kerr'); d.who('stat');

  // 1. Law of Prägnanz + Animated Rubin's Vase (1915)
  const g1 = G(d.fg);
  E('rect', { x: -375, y: -220, width: 750, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.accent, 'stroke-width': 4 }, g1);
  T(g1, 0, -178, 'GESTALT: LAW OF PRÄGNANZ & FIGURE–GROUND', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left definition panel
  E('rect', { x: -345, y: -140, width: 340, height: 318, rx: 16, fill: 'rgba(192,132,252,0.14)', stroke: PSY.accent, 'stroke-width': 2.5 }, g1);
  T(g1, -175, -96, 'GESTALT = “WHOLE FORM”', { size: 21, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(g1, -175, -48, '“The whole is other than\nthe sum of its parts.”', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C', lh: 30 });
  T(g1, -175, 36, 'Law of Prägnanz (simplicity):\nBrain groups raw dots into\nthe simplest coherent whole.', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 28 });
  T(g1, -175, 146, '1. Figure–Ground (Rubin, 1915)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right: Rubin's Vase reversible silhouette
  const rvG = G(g1); tr(rvG, 182, 6);
  E('rect', { x: -145, y: -142, width: 290, height: 244, rx: 14, fill: '#0F172A', stroke: '#64748B', 'stroke-width': 3 }, rvG);
  // Central white goblet whose curved sides form two black facing profiles!
  const goblet = E('path', { d: 'M-66,-116 L66,-116 C64,-82 32,-70 48,-48 C34,-34 52,-18 22,-4 C30,18 22,38 56,58 L64,84 L-64,84 L-56,58 C-22,38 -30,18 -22,-4 C-52,-18 -34,-34 -48,-48 C-32,-70 -64,-82 -66,-116 Z', fill: '#F8FAFC', stroke: '#FFE45C', 'stroke-width': 4 }, rvG);
  const faceHL = E('path', { d: 'M-135,-124 L-66,-116 C-64,-82 -32,-70 -48,-48 C-34,-34 -52,-18 -22,-4 C-30,18 -22,38 -56,58 L-64,84 L-135,84 Z M135,-124 L66,-116 C64,-82 32,-70 48,-48 C34,-34 52,-18 22,-4 C30,18 22,38 56,58 L64,84 L135,84 Z', fill: 'rgba(56,189,248,0.28)', stroke: PSY.sky, 'stroke-width': 4 }, rvG);
  const rvLbl = T(rvG, 0, 142, 'FIGURE: 1 White Goblet', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(rvG, 0, 168, '(Cannot see both at once!)', { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // 2. Three Gestalt Laws: Proximity, Similarity, Continuity
  const g2 = G(d.fg);
  E('rect', { x: -375, y: -215, width: 750, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.sky, 'stroke-width': 4 }, g2);
  T(g2, 0, -174, 'GESTALT LAWS: PROXIMITY · SIMILARITY · CONTINUITY', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Col 1: Proximity
  const pxG = G(g2); tr(pxG, -235, 10);
  E('rect', { x: -112, y: -145, width: 224, height: 295, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: PSY.sky, 'stroke-width': 2.5 }, pxG);
  T(pxG, 0, -108, '2. PROXIMITY', { size: 20, weight: 800, anchor: 'middle', fill: PSY.sky });
  const pDots = [];
  for (let i = 0; i < 6; i++) pDots.push(E('circle', { cx: -75 + i * 30, cy: -15, r: 11, fill: '#38BDF8', stroke: '#E0F2FE', 'stroke-width': 2 }, pxG));
  T(pxG, 0, 62, 'Close dots group\ninto 3 pairs!', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 26 });

  // Col 2: Similarity (Scoreboard Home Blue vs Away Yellow)
  const smG = G(g2); tr(smG, 0, 10);
  E('rect', { x: -112, y: -145, width: 224, height: 295, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: PSY.gold, 'stroke-width': 2.5 }, smG);
  T(smG, 0, -108, '3. SIMILARITY', { size: 20, weight: 800, anchor: 'middle', fill: PSY.gold });
  for (let r = 0; r < 3; r++) {
    E('rect', { x: -82, y: -68 + r * 38, width: 72, height: 26, rx: 6, fill: '#2563EB' }, smG);
    E('rect', { x: 10, y: -68 + r * 38, width: 72, height: 26, rx: 6, fill: '#F59E0B' }, smG);
  }
  T(smG, -46, 56, 'HOME', { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(smG, 46, 56, 'AWAY', { size: 15, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(smG, 0, 96, 'Matching colours\ngroup teams!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 24 });

  // Col 3: Continuity
  const cnG = G(g2); tr(cnG, 235, 10);
  E('rect', { x: -112, y: -145, width: 224, height: 295, rx: 14, fill: 'rgba(86,214,155,0.12)', stroke: PSY.good, 'stroke-width': 2.5 }, cnG);
  T(cnG, 0, -108, '4. CONTINUITY', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('path', { d: 'M-82,12 Q0,-56 82,12', fill: 'none', stroke: '#56D69B', 'stroke-width': 5, 'stroke-linecap': 'round' }, cnG);
  E('path', { d: 'M-82,-48 Q0,24 82,-48', fill: 'none', stroke: '#94A3B8', 'stroke-width': 4, 'stroke-dasharray': '7 6' }, cnG);
  const cDot = E('circle', { cx: -82, cy: 12, r: 9, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2 }, cnG);
  T(cnG, 0, 66, 'Smooth unbroken\npaths preferred!', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 26 });

  // 3. SHOWPIECE: Closure + Kanizsa Subjective Triangle (1955) + F-P-S-C-C
  const kanG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.good, 'stroke-width': 4 }, kanG);
  T(kanG, 0, -184, '5. CLOSURE: KANIZSA TRIANGLE (1955) · FICTION', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Bright white inner card so Kanizsa phantom white triangle pops dramatically!
  E('rect', { x: -338, y: -152, width: 390, height: 292, rx: 16, fill: '#F8FAFC', stroke: '#94A3B8', 'stroke-width': 3 }, kanG);
  const pacs = [[-143, -96], [-235, 62], [-51, 62]].map(([cx, cy]) => E('circle', { cx, cy, r: 34, fill: '#0F172A' }, kanG));
  const kanTri = E('polygon', { points: '-143,-96 -235,62 -51,62', fill: '#F8FAFC' }, kanG);
  const kanGlow = E('polygon', { points: '-143,-96 -235,62 -51,62', fill: 'none', stroke: '#38BDF8', 'stroke-width': 3.5, 'stroke-dasharray': '8 6' }, kanG);
  T(kanG, -143, 122, 'Zero ink drawn along edges — illusory contours!', { size: 16, weight: 800, anchor: 'middle', fill: '#0F172A', font: FB });

  // Right panel: Dashed LED digits + explanation
  E('rect', { x: 76, y: -152, width: 264, height: 292, rx: 16, fill: 'rgba(86,214,155,0.14)', stroke: PSY.good, 'stroke-width': 2.5 }, kanG);
  T(kanG, 208, -110, 'LED CLOSURE', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Dashed LED "8"
  const led = G(kanG); tr(led, 208, -28);
  [[-26, -50, 26, -50], [-26, 0, 26, 0], [-26, 50, 26, 50],
   [-32, -42, -32, -8], [32, -42, 32, -8], [-32, 8, -32, 42], [32, 8, 32, 42]].forEach(([x1, y1, x2, y2]) => {
    E('line', { x1, y1, x2, y2, stroke: '#FFE45C', 'stroke-width': 8, 'stroke-linecap': 'round' }, led);
  });
  T(kanG, 208, 66, 'Brain bridges gaps to\nperceive closed shapes!', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 26 });

  // F-P-S-C-C hook bar
  E('rect', { x: -338, y: 158, width: 678, height: 44, rx: 12, fill: 'rgba(245,183,49,0.2)', stroke: PSY.gold, 'stroke-width': 2.5 }, kanG);
  T(kanG, 0, 187, 'Hook: F-P-S-C-C — Five Painters Sketch Crisp Contours', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 4. Three Families of Illusions + Animated Necker Cube (1832)
  const ambG = G(d.fg);
  E('rect', { x: -375, y: -220, width: 750, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.accent, 'stroke-width': 4 }, ambG);
  T(ambG, 0, -178, 'THREE FAMILIES OF VISUAL ILLUSIONS (CIE 0266)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Col 1: Ambiguous + Live Necker Cube
  E('rect', { x: -348, y: -140, width: 226, height: 325, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: PSY.sky, 'stroke-width': 2.5 }, ambG);
  T(ambG, -235, -104, '1. AMBIGUOUS', { size: 19, weight: 800, anchor: 'middle', fill: PSY.sky });
  const ncG = G(ambG); tr(ncG, -235, -6);
  const ncBack = E('rect', { x: -24, y: -58, width: 82, height: 82, fill: 'rgba(245,183,49,0.18)', stroke: '#F5B731', 'stroke-width': 3.5 }, ncG);
  const ncFront = E('rect', { x: -58, y: -24, width: 82, height: 82, fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 3.5 }, ncG);
  [[-58, -24, -24, -58], [24, -24, 58, -58], [-58, 58, -24, 24], [24, 58, 58, 24]].forEach(([x1, y1, x2, y2]) => {
    E('line', { x1, y1, x2, y2, stroke: '#CBD5E1', 'stroke-width': 2.5 }, ncG);
  });
  T(ambG, -235, 92, 'Necker Cube (1832)\n& Rubin’s Vase', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 24 });
  T(ambG, -235, 152, 'Flips between 2 views', { size: 16, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });

  // Col 2: Fictions
  E('rect', { x: -112, y: -140, width: 224, height: 325, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: PSY.good, 'stroke-width': 2.5 }, ambG);
  T(ambG, 0, -104, '2. FICTIONS', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: -64, y: -64, width: 128, height: 112, rx: 10, fill: '#F8FAFC' }, ambG);
  [[0, -40], [-36, 22], [36, 22]].forEach(([x, y]) => E('circle', { cx: x, cy: y, r: 15, fill: '#0F172A' }, ambG));
  E('polygon', { points: '0,-40 -36,22 36,22', fill: '#F8FAFC' }, ambG);
  T(ambG, 0, 92, 'Kanizsa Triangle\n(1955)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 24 });
  T(ambG, 0, 152, 'Invents absent edges', { size: 16, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // Col 3: Distortions
  E('rect', { x: 122, y: -140, width: 226, height: 325, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: PSY.gold, 'stroke-width': 2.5 }, ambG);
  T(ambG, 235, -104, '3. DISTORTIONS', { size: 19, weight: 800, anchor: 'middle', fill: PSY.gold });
  E('line', { x1: 180, y1: -28, x2: 290, y2: -28, stroke: '#EF4444', 'stroke-width': 4 }, ambG);
  E('polyline', { points: '164,-44 180,-28 164,-12', fill: 'none', stroke: '#FFFFFF', 'stroke-width': 3 }, ambG);
  E('polyline', { points: '306,-44 290,-28 306,-12', fill: 'none', stroke: '#FFFFFF', 'stroke-width': 3 }, ambG);
  E('line', { x1: 180, y1: 24, x2: 290, y2: 24, stroke: '#EF4444', 'stroke-width': 4 }, ambG);
  E('polyline', { points: '196,8 180,24 196,40', fill: 'none', stroke: '#FFFFFF', 'stroke-width': 3 }, ambG);
  E('polyline', { points: '274,8 290,24 274,40', fill: 'none', stroke: '#FFFFFF', 'stroke-width': 3 }, ambG);
  T(ambG, 235, 92, 'Müller-Lyer, Ponzo\n& Ebbinghaus', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB, lh: 24 });
  T(ambG, 235, 152, 'Misjudged size/length', { size: 16, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5. SHOWPIECE: Live Müller-Lyer (1889) Equal-Length Ruler Reveal
  const mlG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.rose, 'stroke-width': 4 }, mlG);
  T(mlG, 0, -182, 'MÜLLER-LYER ILLUSION (1889) — LIVE RULER REVEAL', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top shaft: OUTWARD feather fins (>---<), exact x = -140 to +140 (280 px)
  E('line', { x1: -140, y1: -66, x2: 140, y2: -66, stroke: '#EF4444', 'stroke-width': 7, 'stroke-linecap': 'round' }, mlG);
  E('polyline', { points: '-184,-106 -140,-66 -184,-26', fill: 'none', stroke: '#F8FAFC', 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, mlG);
  E('polyline', { points: '184,-106 140,-66 184,-26', fill: 'none', stroke: '#F8FAFC', 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, mlG);
  T(mlG, 0, -118, 'Outward feather fins (>———<) → LOOKS LONGER!', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Bottom shaft: INWARD arrowheads (<--->), exact x = -140 to +140 (280 px)
  E('line', { x1: -140, y1: 68, x2: 140, y2: 68, stroke: '#EF4444', 'stroke-width': 7, 'stroke-linecap': 'round' }, mlG);
  E('polyline', { points: '-96,28 -140,68 -96,108', fill: 'none', stroke: '#F8FAFC', 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, mlG);
  E('polyline', { points: '96,28 140,68 96,108', fill: 'none', stroke: '#F8FAFC', 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, mlG);
  T(mlG, 0, 134, 'Inward arrowheads (<———>) → LOOKS SHORTER!', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  // Animated vertical laser ruler guides sweeping downward at x = -140 and +140
  const rulL = E('line', { x1: -140, y1: -102, x2: -140, y2: -102, stroke: '#56D69B', 'stroke-width': 4, 'stroke-dasharray': '8 6' }, mlG);
  const rulR = E('line', { x1: 140, y1: -102, x2: 140, y2: -102, stroke: '#56D69B', 'stroke-width': 4, 'stroke-dasharray': '8 6' }, mlG);
  const mlBadge = chip(mlG, 'EXACTLY EQUAL (280 px) — COGNITIVE IMPENETRABILITY!', { size: 19, fill: 'rgba(34,197,94,0.22)', stroke: PSY.good, sw: 2.5, color: '#56D69B' });
  tr(mlBadge, 0, 184);

  // 6. SHOWPIECE: Live Ponzo (1911) Illusion Reveal
  const pnzG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.gold, 'stroke-width': 4 }, pnzG);
  T(pnzG, 0, -182, 'PONZO ILLUSION (1911) — CONVERGING RAILS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Converging railway tracks + ties
  E('line', { x1: -260, y1: 148, x2: -54, y2: -142, stroke: '#94A3B8', 'stroke-width': 6 }, pnzG);
  E('line', { x1: 260, y1: 148, x2: 54, y2: -142, stroke: '#94A3B8', 'stroke-width': 6 }, pnzG);
  for (let i = 0; i < 6; i++) {
    const f = (i + 0.5) / 6;
    const yy = lerp(-130, 136, f);
    const hw = lerp(68, 250, f);
    E('line', { x1: -hw, y1: yy, x2: hw, y2: yy, stroke: '#475569', 'stroke-width': 4 }, pnzG);
  }
  // Two identical 156 px gold horizontal bars
  E('rect', { x: -78, y: -96, width: 156, height: 18, rx: 4, fill: '#FACC15', stroke: '#FEF9C3', 'stroke-width': 2 }, pnzG);
  E('rect', { x: -78, y: 74, width: 156, height: 18, rx: 4, fill: '#FACC15', stroke: '#FEF9C3', 'stroke-width': 2 }, pnzG);
  T(pnzG, 218, -82, 'Upper bar\nLOOKS LONGER', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB, lh: 24 });
  T(pnzG, 294, 88, 'Lower bar', { size: 18, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Sliding green equality ghost bar from y = -96 to y = 74
  const pnzCopy = E('rect', { x: -78, y: -96, width: 156, height: 18, rx: 4, fill: 'none', stroke: '#56D69B', 'stroke-width': 5 }, pnzG);
  const pnzBadge = chip(pnzG, 'IDENTICAL LENGTH — UPPER BAR LOOKS LONGER!', { size: 19, fill: 'rgba(34,197,94,0.22)', stroke: PSY.good, sw: 2.5, color: '#56D69B' });
  tr(pnzBadge, 0, 184);

  // 7. SHOWPIECE: Live Ebbinghaus / Titchener Circles (1901)
  const ebbG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: '#F97316', 'stroke-width': 4 }, ebbG);
  T(ebbG, 0, -182, 'EBBINGHAUS / TITCHENER CIRCLES (1901)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Orange circle (r=28) ringed by 6 TINY circles
  E('circle', { cx: -175, cy: -8, r: 28, fill: '#F97316', stroke: '#FED7AA', 'stroke-width': 3 }, ebbG);
  for (let i = 0; i < 6; i++) {
    const a = i * TAU / 6;
    E('circle', { cx: -175 + Math.cos(a) * 56, cy: -8 + Math.sin(a) * 56, r: 12, fill: '#94A3B8', stroke: '#E2E8F0', 'stroke-width': 2 }, ebbG);
  }
  T(ebbG, -175, 114, 'Tiny rings → LOOKS LARGER!', { size: 19, weight: 800, anchor: 'middle', fill: '#FDBA74', font: FB });

  // Right: Identical orange circle (r=28) ringed by 6 GIANT circles
  E('circle', { cx: 165, cy: -8, r: 28, fill: '#F97316', stroke: '#FED7AA', 'stroke-width': 3 }, ebbG);
  for (let i = 0; i < 6; i++) {
    const a = i * TAU / 6;
    E('circle', { cx: 165 + Math.cos(a) * 86, cy: -8 + Math.sin(a) * 86, r: 34, fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 2 }, ebbG);
  }
  T(ebbG, 165, 134, 'Giant rings → LOOKS SMALLER!', { size: 19, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Gliding comparison ring moving left -> right
  const ebbCopy = E('circle', { cx: -175, cy: -8, r: 28, fill: 'none', stroke: '#56D69B', 'stroke-width': 5, 'stroke-dasharray': '7 5' }, ebbG);
  const ebbBar = G(ebbG); tr(ebbBar, 0, 184);
  E('rect', { x: -340, y: -22, width: 680, height: 44, rx: 12, fill: 'rgba(249,115,22,0.2)', stroke: '#F97316', 'stroke-width': 2.5 }, ebbBar);
  T(ebbBar, 0, 7, 'Exact same size! Small dinner plates make portions look 15–20% bigger!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('gest2') - 0.05, { set: 'stage', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('kanizsa') - 0.05, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('ambig') - 0.05, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('muller') - 0.05, { set: 'stage', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('ponzo') - 0.05, { set: 'stage', cast: { dr_kerr: { x: 195, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('ebbing') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'happy' } } });

  d.pop(g1, at('gest1') + 0.06, end('gest1') + 0.2, 765, 390);
  d.pop(g2, at('gest2') + 0.06, end('gest2') + 0.2, 765, 385);
  d.pop(kanG, at('kanizsa') + 0.06, end('kanizsa') + 0.2, 765, 390);
  d.pop(ambG, at('ambig') + 0.06, end('ambig') + 0.2, 765, 390);
  d.pop(mlG, at('muller') + 0.06, end('muller') + 0.2, 765, 390);
  d.pop(pnzG, at('ponzo') + 0.06, end('ponzo') + 0.2, 765, 390);
  d.pop(ebbG, at('ebbing') + 0.06, end('ebbing') + 0.22, 765, 390);

  return t => {
    d.upd(t);
    if (t >= at('gest1') && t < at('gest2')) {
      const faces = Math.sin((t - at('gest1')) * 1.9) > 0;
      op(faceHL, faces ? 1 : 0.12);
      attr(goblet, 'stroke-width', faces ? 1.5 : 5);
      setText(rvLbl, faces ? 'FIGURE: 2 Black Profiles' : 'FIGURE: 1 White Goblet');
    }
    if (t >= at('gest2') && t < at('kanizsa')) {
      const grp = P(t, mid('gest2', 0.08), 0.9, ease);
      const targets = [-78, -50, -14, 14, 50, 78];
      pDots.forEach((el, i) => attr(el, 'cx', lerp(-75 + i * 30, targets[i], grp)));
      const u = ((t - at('gest2')) * 0.45) % 1;
      const cx = lerp(-82, 82, u);
      const cy = 12 - 68 * 4 * u * (1 - u) * 0.5;
      attr(cDot, 'cx', cx); attr(cDot, 'cy', cy);
    }
    if (t >= at('kanizsa') && t < at('ambig')) {
      const rev = P(t, mid('kanizsa', 0.25), 0.7, ease);
      op(kanTri, rev);
      op(kanGlow, rev * (0.45 + 0.55 * wave(t, 1.0)));
    }
    if (t >= at('ambig') && t < at('muller')) {
      const flip = Math.sin((t - at('ambig')) * 2.2) > 0;
      attr(ncFront, 'stroke-width', flip ? 5.5 : 2);
      attr(ncBack, 'stroke-width', flip ? 2 : 5.5);
    }
    if (t >= at('muller') && t < at('ponzo')) {
      const sw = P(t, mid('muller', 0.42), 0.75, ease);
      const y2 = lerp(-102, 108, sw);
      attr(rulL, 'y2', y2); attr(rulR, 'y2', y2);
      op(rulL, sw > 0.02 ? 1 : 0); op(rulR, sw > 0.02 ? 1 : 0);
      op(mlBadge, P(t, mid('muller', 0.56), 0.35, pop));
    }
    if (t >= at('ponzo') && t < at('ebbing')) {
      const sl = P(t, mid('ponzo', 0.42), 0.9, ease);
      op(pnzCopy, sl > 0.02 ? 1 : 0);
      attr(pnzCopy, 'y', lerp(-96, 74, sl));
      op(pnzBadge, P(t, mid('ponzo', 0.62), 0.35, pop));
    }
    if (t >= at('ebbing')) {
      const gl = P(t, mid('ebbing', 0.38), 1.0, ease);
      op(ebbCopy, gl > 0.02 ? 1 : 0);
      attr(ebbCopy, 'cx', lerp(-175, 165, gl));
    }
  };
});
