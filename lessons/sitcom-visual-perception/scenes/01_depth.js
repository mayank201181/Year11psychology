/* Scene 1: Sensation vs Perception, 5 Monocular Depth Cues (L-R-O-H-T), 2 Binocular Depth Cues (Retinal Disparity &
   Convergence), and Perceptual Constancies (Size 4.8 mm -> 1.2 mm, Shape trapezoid door, Colour apple). */
scene('depth', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.add('stage', psyStageBg(d.bg));
  d.who('dr_kerr'); d.who('hippo'); d.who('stat'); d.who('tara');

  // 1. Sensation vs Perception Pipeline
  const sensG = G(d.fg);
  E('rect', { x: -375, y: -215, width: 750, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.accent, 'stroke-width': 4 }, sensG);
  T(sensG, 0, -172, 'SENSATION (PASSIVE)  vs  PERCEPTION (ACTIVE)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left box: Eye & Retina (Sensation)
  const sBox = G(sensG); tr(sBox, -200, 6);
  E('rect', { x: -148, y: -140, width: 296, height: 280, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: PSY.sky, 'stroke-width': 3 }, sBox);
  T(sBox, 0, -104, '1. SENSATION', { size: 23, weight: 800, anchor: 'middle', fill: PSY.sky });
  // Stylized eyeball cross-section
  E('circle', { cx: 0, cy: -22, r: 48, fill: '#F8FAFC', stroke: '#334155', 'stroke-width': 3.5 }, sBox);
  E('path', { d: 'M-44,-42 A48,48 0 0,0 -44,-2', fill: 'none', stroke: '#38BDF8', 'stroke-width': 6 }, sBox);
  E('path', { d: 'M28,-60 A48,48 0 0,1 28,16', fill: 'none', stroke: '#F59E0B', 'stroke-width': 7 }, sBox);
  const ray1 = arrow(sBox, -118, -38, -48, -28, { color: '#FFE45C', width: 3.5, head: 10 });
  const ray2 = arrow(sBox, -118, -6, -48, -16, { color: '#FFE45C', width: 3.5, head: 10 });
  T(sBox, 0, 56, 'Light waves hit retinal', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(sBox, 0, 82, 'rods & cones (transduction)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(sBox, 0, 112, 'Electrochemical nerve impulses', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Optic nerve arrow
  const aOpt = arrow(sensG, -46, 6, 46, 6, { color: '#FFE45C', width: 5, head: 14 });
  T(sensG, 0, -16, 'Optic\nnerve', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB, lh: 18 });

  // Right box: Visual Cortex (Perception)
  const pBox = G(sensG); tr(pBox, 200, 6);
  E('rect', { x: -148, y: -140, width: 296, height: 280, rx: 16, fill: 'rgba(192,132,252,0.16)', stroke: PSY.accent, 'stroke-width': 3 }, pBox);
  T(pBox, 0, -104, '2. PERCEPTION', { size: 23, weight: 800, anchor: 'middle', fill: PSY.accent });
  // Stylized 3D cube inside brain halo
  E('ellipse', { cx: 0, cy: -22, rx: 62, ry: 44, fill: 'rgba(192,132,252,0.22)', stroke: '#E9D5FF', 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, pBox);
  E('rect', { x: -24, y: -38, width: 34, height: 34, fill: 'none', stroke: '#56D69B', 'stroke-width': 3 }, pBox);
  E('rect', { x: -8, y: -50, width: 34, height: 34, fill: 'none', stroke: '#FFE45C', 'stroke-width': 3 }, pBox);
  E('line', { x1: -24, y1: -38, x2: -8, y2: -50, stroke: '#FFFFFF', 'stroke-width': 2 }, pBox);
  E('line', { x1: 10, y1: -38, x2: 26, y2: -50, stroke: '#FFFFFF', 'stroke-width': 2 }, pBox);
  E('line', { x1: -24, y1: -4, x2: -8, y2: -16, stroke: '#FFFFFF', 'stroke-width': 2 }, pBox);
  E('line', { x1: 10, y1: -4, x2: 26, y2: -16, stroke: '#FFFFFF', 'stroke-width': 2 }, pBox);
  T(pBox, 0, 56, 'Visual cortex selects,', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(pBox, 0, 82, 'organises & interprets', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(pBox, 0, 112, 'Meaningful 3D objects & depth', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 2. SHOWPIECE: Monocular Depth Cues Landscape (all 5 pictorial cues + L-R-O-H-T)
  const monoG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.emerald, 'stroke-width': 4 }, monoG);
  T(monoG, 0, -186, '5 MONOCULAR DEPTH CUES (1 EYE · 2D PICTORIAL)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Scenic frame (-335..-155 to 335..140)
  const scn = G(monoG);
  E('rect', { x: -335, y: -156, width: 670, height: 294, rx: 14, fill: '#BAE6FD', stroke: '#64748B', 'stroke-width': 3 }, scn);
  E('rect', { x: -335, y: -40, width: 670, height: 178, fill: '#BBF7D0' }, scn);
  E('line', { x1: -335, y1: -40, x2: 335, y2: -40, stroke: '#15803D', 'stroke-width': 3 }, scn);

  // Linear perspective railway tracks converging to horizon (0, -40)
  E('polygon', { points: '0,-40 -170,138 170,138', fill: '#94A3B8', stroke: '#334155', 'stroke-width': 2.5 }, scn);
  for (let i = 0; i < 6; i++) {
    const f = (i + 1) / 7;
    const yy = lerp(-40, 138, f * f);
    const hw = lerp(6, 150, f * f);
    E('line', { x1: -hw, y1: yy, x2: hw, y2: yy, stroke: '#475569', 'stroke-width': 2 + f * 3 }, scn);
  }
  E('line', { x1: 0, y1: -40, x2: -130, y2: 138, stroke: '#F8FAFC', 'stroke-width': 4 }, scn);
  E('line', { x1: 0, y1: -40, x2: 130, y2: 138, stroke: '#F8FAFC', 'stroke-width': 4 }, scn);

  // Texture gradient pebbles (coarse near, fine far)
  const pebG = G(scn);
  [[-115, 118, 8], [110, 116, 8], [-42, 122, 7.5], [48, 124, 7.5],
   [-76, 72, 5], [78, 70, 5], [-18, 76, 4.5], [22, 74, 4.5],
   [-42, 26, 3], [44, 24, 3], [-10, 28, 2.5], [14, 28, 2.5],
   [-18, -6, 1.8], [18, -6, 1.8]].forEach(([px, py, r]) => {
    E('circle', { cx: px, cy: py, r, fill: '#475569', stroke: '#1E293B', 'stroke-width': 1 }, pebG);
  });

  // Relative size: Big near tree (left) vs Tiny far tree (right near horizon)
  E('rect', { x: -268, y: 12, width: 22, height: 82, fill: '#78350F' }, scn);
  E('circle', { cx: -257, cy: -4, r: 42, fill: '#15803D', stroke: '#14532D', 'stroke-width': 2.5 }, scn);
  E('rect', { x: 220, y: -46, width: 8, height: 24, fill: '#78350F' }, scn);
  E('circle', { cx: 224, cy: -54, r: 15, fill: '#16A34A', stroke: '#14532D', 'stroke-width': 1.5 }, scn);

  // Occlusion: Orange crate overlapping the near tree trunk
  E('rect', { x: -242, y: 42, width: 66, height: 52, rx: 6, fill: '#F97316', stroke: '#9A3412', 'stroke-width': 3 }, scn);
  E('line', { x1: -242, y1: 68, x2: -176, y2: 68, stroke: '#9A3412', 'stroke-width': 2.5 }, scn);

  // Callout chips on scenic canvas
  const cLin = chip(monoG, '1. Linear perspective', { size: 17, fill: '#0F172A', stroke: '#FFE45C', sw: 2.5, color: '#FFE45C' });
  tr(cLin, 0, 22);
  const cRel = chip(monoG, '2. Relative size (small = far)', { size: 16, fill: '#0F172A', stroke: '#56D69B', sw: 2.5, color: '#56D69B' });
  tr(cRel, 206, -110);
  const cOcc = chip(monoG, '3. Occlusion (closer)', { size: 16, fill: '#0F172A', stroke: '#FB923C', sw: 2.5, color: '#FED7AA' });
  tr(cOcc, -205, 114);
  const cHgt = chip(monoG, '4. Height in plane (higher = far)', { size: 16, fill: '#0F172A', stroke: PSY.sky, sw: 2.5, color: '#7DD3FC' });
  tr(cHgt, -140, -110);
  const cTex = chip(monoG, '5. Texture gradient', { size: 17, fill: '#0F172A', stroke: PSY.accent, sw: 2.5, color: '#E9D5FF' });
  tr(cTex, 185, 108);

  const lrohtBar = G(monoG); tr(lrohtBar, 0, 186);
  E('rect', { x: -340, y: -22, width: 680, height: 44, rx: 12, fill: 'rgba(245,183,49,0.2)', stroke: PSY.gold, 'stroke-width': 2.5 }, lrohtBar);
  T(lrohtBar, 0, 7, 'Hook: L-R-O-H-T — Little Rabbits Often Hop Together', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 3. SHOWPIECE: Binocular Depth Cues (Retinal Disparity ~6.3 cm + Animated Convergence)
  const binoG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.sky, 'stroke-width': 4 }, binoG);
  T(binoG, 0, -184, '2 BINOCULAR DEPTH CUES (BOTH EYES · < 6–10 m)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left & right eyeballs at (-115, 105) and (115, 105)
  E('circle', { cx: -115, cy: 105, r: 44, fill: '#F8FAFC', stroke: '#1E293B', 'stroke-width': 4 }, binoG);
  E('circle', { cx: 115, cy: 105, r: 44, fill: '#F8FAFC', stroke: '#1E293B', 'stroke-width': 4 }, binoG);
  const pupL = E('circle', { cx: -115, cy: 76, r: 14, fill: '#2563EB' }, binoG);
  const pupR = E('circle', { cx: 115, cy: 76, r: 14, fill: '#2563EB' }, binoG);

  // Sightlines to moving target
  const sightL = E('line', { x1: -115, y1: 76, x2: 0, y2: -110, stroke: '#F87171', 'stroke-width': 3.5, 'stroke-dasharray': '8 6' }, binoG);
  const sightR = E('line', { x1: 115, y1: 76, x2: 0, y2: -110, stroke: '#F87171', 'stroke-width': 3.5, 'stroke-dasharray': '8 6' }, binoG);

  // Extraocular inward muscle tension arcs
  const musL = E('path', { d: 'M-72,115 Q-54,95 -70,76', fill: 'none', stroke: PSY.gold, 'stroke-width': 5, 'stroke-linecap': 'round' }, binoG);
  const musR = E('path', { d: 'M72,115 Q54,95 70,76', fill: 'none', stroke: PSY.gold, 'stroke-width': 5, 'stroke-linecap': 'round' }, binoG);

  // Moving red target
  const tgtG = G(binoG);
  E('circle', { r: 18, fill: '#EF4444', stroke: '#FEE2E2', 'stroke-width': 3 }, tgtG);
  const tgtLbl = T(tgtG, 0, -28, 'Near Target (40 cm)', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Eye spacing bracket
  E('line', { x1: -115, y1: 170, x2: 115, y2: 170, stroke: '#94A3B8', 'stroke-width': 3 }, binoG);
  T(binoG, 0, 198, 'Eyes ~6.3 cm apart → Retinal Disparity (greater difference = closer)', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  // Live Convergence meter badge on right
  const convBox = G(binoG); tr(convBox, 242, -25);
  E('rect', { x: -108, y: -62, width: 216, height: 124, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: PSY.gold, 'stroke-width': 2.5 }, convBox);
  T(convBox, 0, -28, 'CONVERGENCE', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const convVal = T(convBox, 0, 8, 'Strong inward pull!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(convBox, 0, 38, 'Extraocular eye muscles', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Live Retinal Disparity badge on left
  const dispBox = G(binoG); tr(dispBox, -242, -25);
  E('rect', { x: -108, y: -62, width: 216, height: 124, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: PSY.sky, 'stroke-width': 2.5 }, dispBox);
  T(dispBox, 0, -28, 'RETINAL DISPARITY', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const dispVal = T(dispBox, 0, 8, 'Large L/R offset!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(dispBox, 0, 38, 'Two horizontal angles', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 4. Compare card: Monocular vs Binocular
  const cComp = psyCompare(d.fg, {
    title: 'MONOCULAR (1 EYE)',
    col: PSY.good,
    body: '• Works with **1 eye** & flat **2D photos**\n• Effective from near to **kilometres**\n• **L-R-O-H-T**: Linear persp., Relative size, Occlusion, Height, Texture',
  }, {
    title: 'BINOCULAR (BOTH EYES)',
    col: PSY.sky,
    body: '• Needs **both eyes** (~6.3 cm apart)\n• Fails in flat 2D photos\n• Strongest close up (**< 6–10 m**): **Retinal disparity** & **Convergence**',
  }, { w: 750 });

  // 5. Animated Size Constancy Scaling Board (3 m -> 12 m, 4.8 mm -> 1.2 mm)
  const sizeG = G(d.fg);
  E('rect', { x: -375, y: -220, width: 750, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.gold, 'stroke-width': 4 }, sizeG);
  T(sizeG, 0, -178, 'SIZE CONSTANCY: RETINAL SHRINK vs PERCEIVED STABILITY', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Corridor floor track + subtle ghost silhouette at 3 m for instant 4x retinal contrast
  E('polygon', { points: '-325,-128 325,-128 325,38 -325,38', fill: '#1E293B', stroke: '#475569', 'stroke-width': 2.5 }, sizeG);
  E('line', { x1: -325, y1: -128, x2: 325, y2: -60, stroke: '#475569', 'stroke-width': 2, 'stroke-dasharray': '6 5' }, sizeG);
  E('line', { x1: -260, y1: 12, x2: 260, y2: 12, stroke: '#94A3B8', 'stroke-width': 3 }, sizeG);
  const ghostF = G(sizeG); tr(ghostF, -210, 12, 1.0); op(ghostF, 0.32);
  E('circle', { cx: 0, cy: -86, r: 14, fill: '#FDE68A' }, ghostF);
  E('line', { x1: 0, y1: -72, x2: 0, y2: -24, stroke: '#C084FC', 'stroke-width': 8, 'stroke-linecap': 'round' }, ghostF);
  E('line', { x1: -16, y1: -56, x2: 16, y2: -56, stroke: '#C084FC', 'stroke-width': 6, 'stroke-linecap': 'round' }, ghostF);
  E('line', { x1: 0, y1: -24, x2: -12, y2: 0, stroke: '#38BDF8', 'stroke-width': 6, 'stroke-linecap': 'round' }, ghostF);
  E('line', { x1: 0, y1: -24, x2: 12, y2: 0, stroke: '#38BDF8', 'stroke-width': 6, 'stroke-linecap': 'round' }, ghostF);
  T(sizeG, -210, 32, '3 metres (4.8 mm)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(sizeG, 210, 32, '12 metres (1.2 mm · ×4 far)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Stick friend walking from x = -210 (scale 1) to x = 210 (scale 0.35 retinal)
  const frG = G(sizeG);
  E('circle', { cx: 0, cy: -86, r: 14, fill: '#FDE68A', stroke: '#1E293B', 'stroke-width': 2.5 }, frG);
  E('line', { x1: 0, y1: -72, x2: 0, y2: -24, stroke: '#C084FC', 'stroke-width': 8, 'stroke-linecap': 'round' }, frG);
  E('line', { x1: -16, y1: -56, x2: 16, y2: -56, stroke: '#C084FC', 'stroke-width': 6, 'stroke-linecap': 'round' }, frG);
  E('line', { x1: 0, y1: -24, x2: -12, y2: 0, stroke: '#38BDF8', 'stroke-width': 6, 'stroke-linecap': 'round' }, frG);
  E('line', { x1: 0, y1: -24, x2: 12, y2: 0, stroke: '#38BDF8', 'stroke-width': 6, 'stroke-linecap': 'round' }, frG);

  // Live retinal readout box (left) and Perceived size box (right)
  E('rect', { x: -335, y: 56, width: 315, height: 82, rx: 14, fill: 'rgba(255,107,107,0.16)', stroke: PSY.bad, 'stroke-width': 2.5 }, sizeG);
  T(sizeG, -177, 84, 'RETINAL IMAGE HEIGHT', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const retVal = T(sizeG, -177, 120, '4.8 mm  →  1.2 mm (÷ 4)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: 20, y: 56, width: 315, height: 82, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: PSY.good, 'stroke-width': 2.5 }, sizeG);
  T(sizeG, 177, 84, 'PERCEIVED HEIGHT', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(sizeG, 177, 120, 'STILL 1.7 m (STABLE!)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: -335, y: 154, width: 670, height: 44, rx: 12, fill: 'rgba(245,183,49,0.2)', stroke: PSY.gold, 'stroke-width': 2 }, sizeG);
  T(sizeG, 0, 183, 'Perceived Size = Retinal Size × Perceived Distance  →  (¼) × 4 = 1!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 6. Shape & Colour Constancy split board
  const scG = G(d.fg);
  E('rect', { x: -375, y: -210, width: 750, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.accent, 'stroke-width': 4 }, scG);
  T(scG, 0, -168, 'SHAPE CONSTANCY  &  COLOUR CONSTANCY', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Swinging rectangular door -> trapezoid retinal projection
  E('rect', { x: -345, y: -135, width: 330, height: 315, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: PSY.sky, 'stroke-width': 2.5 }, scG);
  T(scG, -180, -98, 'SHAPE CONSTANCY', { size: 21, weight: 800, anchor: 'middle', fill: PSY.sky });
  E('rect', { x: -245, y: -74, width: 120, height: 166, fill: 'none', stroke: '#64748B', 'stroke-width': 4, 'stroke-dasharray': '6 4' }, scG);
  const doorPoly = E('polygon', { points: '-245,-74 -125,-74 -125,92 -245,92', fill: '#B45309', stroke: '#FDE68A', 'stroke-width': 3.5 }, scG);
  T(scG, -180, 128, 'Retina sees a TRAPEZOID', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(scG, -180, 156, 'Brain perceives RECTANGLE!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right: Red apple in Noon Sun vs Cool Shadow
  E('rect', { x: 15, y: -135, width: 330, height: 315, rx: 16, fill: 'rgba(86,214,155,0.12)', stroke: PSY.good, 'stroke-width': 2.5 }, scG);
  T(scG, 180, -98, 'COLOUR CONSTANCY', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: 42, y: -74, width: 136, height: 166, rx: 10, fill: '#FEF3C7' }, scG);
  E('rect', { x: 182, y: -74, width: 136, height: 166, rx: 10, fill: '#1E3A5F' }, scG);
  E('circle', { cx: 110, cy: 14, r: 34, fill: '#EF4444', stroke: '#991B1B', 'stroke-width': 2.5 }, scG);
  E('circle', { cx: 250, cy: 14, r: 34, fill: '#B91C1C', stroke: '#7F1D1D', 'stroke-width': 2.5 }, scG);
  T(scG, 110, -46, 'Noon Sun', { size: 17, weight: 800, anchor: 'middle', fill: '#92400E', font: FB });
  T(scG, 250, -46, 'Cool Shade', { size: 17, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(scG, 180, 128, 'Lighting wavelengths change', { size: 18, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(scG, 180, 156, 'Apple still perceived RED!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  d.shot(0, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('mono1') - 0.05, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('bino') - 0.05, { set: 'stage', cast: { dr_kerr: { x: 195, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('comp') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'deadpan' } } })
    .shot(at('size') - 0.05, { set: 'stage', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('shcol') - 0.05, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(sensG, at('sens') + 0.06, end('sens') + 0.2, 765, 385);
  d.pop(monoG, at('mono1') + 0.06, end('mono2') + 0.22, 765, 390);
  d.pop(binoG, at('bino') + 0.06, end('bino') + 0.2, 765, 390);
  d.pop(cComp, at('comp') + 0.06, end('comp') + 0.2, 775, 385);
  d.pop(sizeG, at('size') + 0.06, end('size') + 0.2, 765, 390);
  d.pop(scG, at('shcol') + 0.06, end('shcol') + 0.22, 765, 385);

  return t => {
    d.upd(t);
    if (t >= at('sens') && t < at('mono1')) {
      const p1 = P(t, at('sens') + 0.15, 0.7, ease);
      ray1.set(p1); ray2.set(p1);
      aOpt.set(P(t, mid('sens', 0.42), 0.55, ease));
      op(pBox, 0.3 + 0.7 * P(t, mid('sens', 0.48), 0.45, ease));
    }
    if (t >= at('mono1') && t < at('bino')) {
      op(cLin, P(t, mid('mono1', 0.24), 0.35, pop));
      op(cRel, P(t, mid('mono1', 0.54), 0.35, pop));
      op(cOcc, P(t, mid('mono1', 0.78), 0.35, pop));
      op(cHgt, P(t, mid('mono2', 0.12), 0.35, pop));
      op(cTex, P(t, mid('mono2', 0.46), 0.35, pop));
      op(lrohtBar, P(t, mid('mono2', 0.7), 0.4, ease));
    }
    if (t >= at('bino') && t < at('comp')) {
      const near = P(t, mid('bino', 0.22), 2.4, ease);
      const ty = lerp(-108, -28, near);
      tr(tgtG, 0, ty);
      attr(pupL, 'cx', lerp(-115, -96, near)); attr(pupL, 'cy', lerp(74, 80, near));
      attr(pupR, 'cx', lerp(115, 96, near)); attr(pupR, 'cy', lerp(74, 80, near));
      attr(sightL, 'x1', lerp(-115, -96, near)); attr(sightL, 'y1', lerp(74, 80, near)); attr(sightL, 'y2', ty);
      attr(sightR, 'x1', lerp(115, 96, near)); attr(sightR, 'y1', lerp(74, 80, near)); attr(sightR, 'y2', ty);
      const mOp = 0.2 + 0.8 * near * (0.7 + 0.3 * wave(t, 0.7));
      op(musL, mOp); op(musR, mOp);
      setText(tgtLbl, near > 0.55 ? 'Near Target (40 cm)' : 'Far Target (>10 m)');
      setText(convVal, near > 0.55 ? 'Strong inward pull!' : 'Eyes nearly parallel');
      setText(dispVal, near > 0.55 ? 'Large L/R offset!' : 'Near-zero disparity');
    }
    if (t >= at('size') && t < at('shcol')) {
      const walk = P(t, mid('size', 0.12), 2.6, ease);
      const fx = lerp(-210, 210, walk);
      const fScale = lerp(1.0, 0.42, walk);
      tr(frG, fx, 12, fScale);
      const mm = lerp(4.8, 1.2, walk).toFixed(1);
      setText(retVal, walk > 0.8 ? '4.8 mm → 1.2 mm (÷ 4)' : `Retinal height: ${mm} mm`);
    }
    if (t >= at('shcol')) {
      const swing = 0.5 + 0.5 * Math.sin((t - at('shcol')) * 1.9);
      const xR = lerp(-125, -182, swing);
      const yT = lerp(-74, -56, swing);
      const yB = lerp(92, 108, swing);
      attr(doorPoly, 'points', `-245,-74 ${xR.toFixed(1)},${yT.toFixed(1)} ${xR.toFixed(1)},${yB.toFixed(1)} -245,92`);
    }
  };
});
