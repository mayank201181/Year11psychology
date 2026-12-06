/* Scene 0: Cold open (no card). Room P2, Singapore: Tara boasts her eyes are a 4K camera, shuts one eye and misses
   a 40 cm pen-cap drop -> Dr Kerr stamps OPTICAL MYTH! -> Hippo, Stat & Ethics confessional intervention ->
   CONTROL GROUP Episode 4 title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 28, fill: o.fill || 'rgba(22,16,38,0.94)', stroke: o.stroke || PSY.gold, sw: 3, color: o.color || '#FFFFFF' });
  };

  d.add('room', psyRoom(d.bg));
  d.add('title', psyTitle(d.bg, 'Episode 4: Seeing Is Deceiving'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('tara'); d.who('dr_kerr'); d.who('hippo'); d.who('stat'); d.who('ethics');

  const cLoc = pill('Room P2 · Singapore · CIE 0266 Psychology', { stroke: PSY.accent });

  // Bespoke animated Pen-Cap Drop Bench (40 cm one-eyed fail!)
  const benchG = G(d.fg);
  E('rect', { x: -355, y: -180, width: 710, height: 360, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.accent, 'stroke-width': 4 }, benchG);
  const bTab = chip(benchG, 'TARA’S 1-EYE PEN-CAP CHALLENGE (40 cm)', { size: 21, fill: '#9333EA', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2.5 });
  tr(bTab, -355 + 24 + bTab.w / 2, -180, 1, -1.5);

  // Two eyes indicator at top right: left eye open, right eye shut!
  const eyeBox = G(benchG); tr(eyeBox, 185, -108);
  E('rect', { x: -135, y: -32, width: 270, height: 64, rx: 14, fill: 'rgba(192,132,252,0.16)', stroke: PSY.accent, 'stroke-width': 2.5 }, eyeBox);
  E('ellipse', { cx: -75, cy: 0, rx: 22, ry: 13, fill: '#FFFFFF', stroke: SC_INK, 'stroke-width': 2.5 }, eyeBox);
  E('circle', { cx: -75, cy: 0, r: 7, fill: '#2563EB' }, eyeBox);
  E('path', { d: 'M-30,0 Q-10,12 10,0', fill: 'none', stroke: '#FCA5A5', 'stroke-width': 4, 'stroke-linecap': 'round' }, eyeBox);
  T(eyeBox, 72, 7, '1 EYE SHUT', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Target pen standing vertically at x = -110
  E('line', { x1: -280, y1: 112, x2: 300, y2: 112, stroke: '#475569', 'stroke-width': 4 }, benchG);
  E('rect', { x: -120, y: 12, width: 20, height: 100, rx: 5, fill: PSY.gold, stroke: '#B45309', 'stroke-width': 2.5 }, benchG);
  E('polygon', { points: '-120,12 -100,12 -110,-16', fill: '#E2E8F0', stroke: '#64748B', 'stroke-width': 2 }, benchG);
  E('circle', { cx: -110, cy: -16, r: 4, fill: '#0F172A' }, benchG);
  T(benchG, -110, 142, 'Dr Kerr’s pen tip (40 cm)', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Vertical target dashed line
  E('line', { x1: -110, y1: -135, x2: -110, y2: -22, stroke: '#56D69B', 'stroke-width': 2.5, 'stroke-dasharray': '6 6', opacity: 0.7 }, benchG);

  // Moving pen cap (drifts off to x = -48 and falls right past the tip!)
  const capG = G(benchG);
  E('rect', { x: -13, y: -26, width: 26, height: 48, rx: 7, fill: PSY.teal, stroke: '#CCFBF1', 'stroke-width': 2.5 }, capG);
  E('rect', { x: 11, y: -18, width: 6, height: 30, rx: 3, fill: '#99F6E4' }, capG);
  tr(capG, -110, -108);

  const missTag = chip(benchG, 'MISS! No binocular depth cues!', { size: 20, fill: 'rgba(239,68,68,0.25)', stroke: PSY.bad, sw: 2.5, color: '#FCA5A5' });
  tr(missTag, 140, 32);

  // Preview of Tara's wrong Müller-Lyer mock sketch on right
  const mlPrev = G(benchG); tr(mlPrev, 185, -18);
  E('line', { x1: -80, y1: -14, x2: 80, y2: -14, stroke: '#F87171', 'stroke-width': 3.5 }, mlPrev);
  E('polyline', { points: '-64,-26 -80,-14 -64,-2', fill: 'none', stroke: '#E2E8F0', 'stroke-width': 2.5 }, mlPrev);
  E('polyline', { points: '64,-26 80,-14 64,-2', fill: 'none', stroke: '#E2E8F0', 'stroke-width': 2.5 }, mlPrev);
  T(mlPrev, 0, -34, 'Tara’s mock: “Arrowheads look longer!”', { size: 16, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const stmp = psyStamp(d.fg, 'OPTICAL MYTH!', '#EF4444');
  const cKerr = psyCard(d.fg, '**Mock & Lab Audit:**\n• Retina image is **flat, upside-down** + **blind spot**\n• 1 eye killed **binocular depth cues**\n• Müller-Lyer **outward fins (>—<)** look longer!', { w: 660, size: 27, stroke: PSY.bad, tab: 'DR KERR AUDIT', tabCol: '#B91C1C', boldFill: '#FCA5A5' });
  const cHippo = psyCard(d.fg, '**EYES ≠ 4K CAMERA!**\nEyes detect raw light (**sensation**).\nThe visual cortex builds 3D **perception** — via motion or stored **schemas**!', { w: 690, size: 29, stroke: '#EC4899', tab: 'HIPPO', tabCol: '#9D174D', boldFill: '#FFE45C' });
  const cStat = psyCard(d.fg, '**VISUAL PERCEPTION INTERVENTION:**\n• Depth cues, constancies & **Gestalt laws**\n• **Gibson & Walk (1960)** vs **Gregory (1970)**\n• **Haber & Levin (2001)** & **Bremner et al. (2016)**', { w: 700, size: 27, stroke: PSY.gold, tab: 'STATISTICS & VALIDITY', tabCol: '#B45309', boldFill: '#FFE45C' });
  const cEth = psyCard(d.fg, '**PROTECTION FROM HARM!**\nNo unconsented glass cliffs or 20-hour fasts in Room P2!\nWe analyse the classic studies **safely**.', { w: 690, size: 29, stroke: PSY.teal, tab: 'ETHICS CHECK', tabCol: '#0F766E', boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('tara1') - 0.05, { set: 'room', cast: { tara: { x: 205, y: 495, s: 0.96, mood: 'smug' } } })
    .shot(at('kerr1') - 0.05, { set: 'room', cast: { dr_kerr: { x: 205, y: 490, s: 0.96, mood: 'deadpan' }, tara: { x: 1030, y: 515, s: 0.82, mood: 'shock' } } })
    .shot(at('hippo1') - 0.05, { conf: 'hippo', cast: { hippo: { x: 265, y: 435, s: 1.04, mood: 'happy' } } })
    .shot(at('stat1') - 0.05, { conf: 'stat', cast: { stat: { x: 265, y: 435, s: 1.02, mood: 'happy' } } })
    .shot(at('ethics1') - 0.05, { conf: 'ethics', cast: { ethics: { x: 265, y: 435, s: 1.02, mood: 'deadpan' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      tara: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      dr_kerr: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      hippo: { x: 600, y: 630, s: 0.44, mood: 'smug' },
      stat: { x: 800, y: 630, s: 0.42, mood: 'happy' },
      ethics: { x: 1000, y: 630, s: 0.42, mood: 'deadpan' },
    } });

  d.mood('tara', mid('tara1', 0.62), 'shock');
  d.lower('tara', at('tara1') + 0.1, 2.7);
  d.lower('dr_kerr', at('kerr1') + 0.1, 2.7);
  d.lower('hippo', at('hippo1') + 0.1, 2.8);
  d.lower('stat', at('stat1') + 0.1, 2.8);
  d.lower('ethics', at('ethics1') + 0.1, 2.8);
  d.shake(at('kerr1') + 0.1, 8);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(benchG, at('tara1') + 0.08, end('tara1') + 0.2, 765, 375);
  d.pop(cKerr, at('kerr1') + 0.08, end('kerr1') + 0.2, 645, 395);
  d.pop(stmp, at('kerr1') + 0.16, end('kerr1') + 0.22, 645, 195);
  d.pop(cHippo, at('hippo1') + 0.08, end('hippo1') + 0.2, 780, 365);
  d.pop(cStat, at('stat1') + 0.08, end('stat1') + 0.2, 780, 365);
  d.pop(cEth, at('ethics1') + 0.08, end('ethics1') + 0.22, 780, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('tara1') && t < at('kerr1')) {
      const drift = P(t, mid('tara1', 0.28), 0.7, ease);
      const drop = P(t, mid('tara1', 0.56), 0.55, ease);
      const cx = lerp(-110, -48, drift);
      const cy = lerp(-108, 86, drop);
      tr(capG, cx, cy, 1, drop * 28);
      op(missTag, P(t, mid('tara1', 0.68), 0.35, pop));
    }
    if (t >= at('kerr1') && t < at('hippo1')) stmp.set(P(t, at('kerr1') + 0.16, 0.35, linear));
  };
});
