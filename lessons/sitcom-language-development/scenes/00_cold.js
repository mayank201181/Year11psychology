/* Scene 0: Cold open (no card). Room P2, Singapore: Tara panics over cousin Leo saying 'Daddy goed' & 'two foots'
   and prescribes TV cartoons -> Dr Kerr stamps LANGUAGE MYTH! and flashes a blue Wug -> Hippo, Stat & Ethics
   confessional intervention -> CONTROL GROUP Episode 6 title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 28, fill: o.fill || 'rgba(22,16,38,0.94)', stroke: o.stroke || PSY.gold, sw: 3, color: o.color || '#FFFFFF' });
  };

  // Helper: cute Berko-style cartoon Wug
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

  d.add('room', psyRoom(d.bg));
  d.add('title', psyTitle(d.bg, 'Episode 6: One Wug, Two Wugs!'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('tara'); d.who('dr_kerr'); d.who('hippo'); d.who('stat'); d.who('ethics');

  const cLoc = pill('Room P2 · Singapore · CIE 0266 Paper 2', { stroke: PSY.accent });

  // Bespoke Leo Speech Board (Age 2 -> Age 2.5 dip + Tara's TV prescription)
  const leoG = G(d.fg);
  E('rect', { x: -350, y: -185, width: 700, height: 370, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.accent, 'stroke-width': 4 }, leoG);
  const lTab = chip(leoG, 'COUSIN LEO’S SPEECH LOG', { size: 22, fill: '#9333EA', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2.5 });
  tr(lTab, -350 + 24 + lTab.w / 2, -185, 1, -1.5);

  const bAge2 = G(leoG); tr(bAge2, -165, -45);
  E('rect', { x: -150, y: -74, width: 300, height: 148, rx: 16, fill: 'rgba(86,214,155,0.16)', stroke: PSY.good, 'stroke-width': 3 }, bAge2);
  T(bAge2, 0, -40, 'AGE 2 (Memorised)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(bAge2, 0, 4, '“Daddy went”', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(bAge2, 0, 44, '“two feet”', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const bAge25 = G(leoG); tr(bAge25, 165, -45);
  E('rect', { x: -150, y: -74, width: 300, height: 148, rx: 16, fill: 'rgba(245,183,49,0.18)', stroke: PSY.gold, 'stroke-width': 3 }, bAge25);
  T(bAge25, 0, -40, 'AGE 2½ (Rule Applied!)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bAge25, 0, 4, '“Daddy GOED!”', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bAge25, 0, 44, '“two FOOTS!”', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const aDip = arrow(leoG, -10, -45, 10, -45, { color: PSY.gold, width: 5, head: 14 });
  const tvBar = G(leoG); tr(tvBar, 0, 108);
  E('rect', { x: -315, y: -38, width: 630, height: 76, rx: 14, fill: 'rgba(255,107,107,0.18)', stroke: PSY.bad, 'stroke-width': 3 }, tvBar);
  T(tvBar, 0, -4, 'Tara’s Diagnosis: “Overextension! Going backwards!”', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(tvBar, 0, 26, 'Tara’s Cure: “Sit Leo in front of TV cartoons!”', { size: 21, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Dr Kerr's rebuttal card + cartoon Wug + red stamp
  const stmp = psyStamp(d.fg, 'LANGUAGE MYTH!', '#EF4444');
  const kerrG = G(d.fg);
  E('rect', { x: -310, y: -150, width: 620, height: 300, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.sky, 'stroke-width': 4 }, kerrG);
  const kTab = chip(kerrG, 'DR KERR AUDIT', { size: 22, fill: '#B91C1C', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2.5 });
  tr(kTab, -310 + 24 + kTab.w / 2, -150, 1, -1.5);
  drawWug(kerrG, -214, 6, 1.0);
  T(kerrG, -214, 86, '1 WUG → 2 WUGS!', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(kerrG, -138, -72, '• “Goed” = **Overregularisation**', { size: 22, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B' });
  T(kerrG, -138, -30, '  (huge grammar leap forward!)', { size: 19, weight: 700, fill: '#CBD5E1', font: FB });
  T(kerrG, -138, 20, '• Passive **TV fails** without live talk', { size: 22, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(kerrG, -138, 70, '• Bees show **spatial displacement**!', { size: 21, weight: 700, fill: '#FFFFFF', boldFill: '#FCA5A5' });

  const cHippo = psyCard(d.fg, '**36 MONTHS TO INFINITE GRAMMAR!**\nUniversal stages + innate syntax +\ncognitive **schemas** — zero textbooks!', { w: 690, size: 30, stroke: '#EC4899', tab: 'HIPPO', tabCol: '#9D174D', boldFill: '#FFE45C' });
  const cStat = psyCard(d.fg, '**ROOM P2 LANGUAGE INTERVENTION:**\n• **Berko (1958)** + **Chomsky** & **Senghas (1995)**\n• **Skinner** & **Goldstein, King & West (2003)**\n• **Piaget**, **Hewitt (2022)**, **Bruner** & **Hockett**', { w: 710, size: 27, stroke: PSY.gold, tab: 'STATISTICS & VALIDITY', tabCol: '#B45309', boldFill: '#FFE45C' });
  const cEth = psyCard(d.fg, '**PROTECTION FROM HARM!**\nNo isolating infants in Room P2!\nWe study **NSL**, **Genie**, & humane playrooms!', { w: 690, size: 29, stroke: PSY.teal, tab: 'ETHICS CHECK', tabCol: '#0F766E', boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('tara1') - 0.05, { set: 'room', cast: { tara: { x: 200, y: 495, s: 0.96, mood: 'shock' } } })
    .shot(at('kerr1') - 0.05, { set: 'room', cast: { dr_kerr: { x: 165, y: 495, s: 0.9, mood: 'deadpan' }, tara: { x: 1055, y: 520, s: 0.78, mood: 'shock' } } })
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

  d.lower('tara', at('tara1') + 0.1, 2.7);
  d.lower('dr_kerr', at('kerr1') + 0.1, 2.7);
  d.lower('hippo', at('hippo1') + 0.1, 2.8);
  d.lower('stat', at('stat1') + 0.1, 2.8);
  d.lower('ethics', at('ethics1') + 0.1, 2.8);
  d.shake(at('kerr1') + 0.1, 8);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(leoG, at('tara1') + 0.08, end('tara1') + 0.2, 765, 375);
  d.pop(kerrG, at('kerr1') + 0.08, end('kerr1') + 0.2, 610, 448);
  d.pop(stmp, at('kerr1') + 0.16, end('kerr1') + 0.22, 610, 186);
  d.pop(cHippo, at('hippo1') + 0.08, end('hippo1') + 0.2, 780, 365);
  d.pop(cStat, at('stat1') + 0.08, end('stat1') + 0.2, 780, 365);
  d.pop(cEth, at('ethics1') + 0.08, end('ethics1') + 0.22, 780, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('tara1') && t < at('kerr1')) {
      op(bAge25, P(t, mid('tara1', 0.3), 0.35, pop));
      aDip.set(P(t, mid('tara1', 0.28), 0.3, ease));
      op(tvBar, P(t, mid('tara1', 0.65), 0.35, ease));
    }
    if (t >= at('kerr1') && t < at('hippo1')) stmp.set(P(t, at('kerr1') + 0.16, 0.35, linear));
  };
});
