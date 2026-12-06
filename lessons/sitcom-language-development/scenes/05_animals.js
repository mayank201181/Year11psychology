/* Scene 5: Animal Communication vs Human Language (Hockett 1960, von Frisch 1967 Honeybees, Washoe, Nim & Kanzi).
   Bespoke animated showpieces: (1) Hockett's 4 Design Features (SDPC); (2) Live Animated Honeybee Figure-of-Eight
   Waggle Dance with moving scout bee, sun-angle arc, duration meter & hilarious 'UP Radio Mast = FAIL!' gag;
   (3) Great-Ape Lexigram/Kanzi 72% Gauge & 3-Column Comparison Matrix! */
scene('animals', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.add('stage', psyStageBg(d.bg));
  d.who('dr_kerr'); d.who('hippo'); d.who('stat'); d.who('tara');

  // 1. Hockett Intro Card
  const cHock = psyCard(d.fg, '**ANIMAL SIGNALLING vs HUMAN LANGUAGE**\n• Vervet monkeys give distinct calls for leopards, eagles & snakes\n• **Charles Hockett (1960)** defined **4 core design features**\n• Memory hook: **Some Dogs Play Catch (S · D · P · C)**', { w: 730, size: 27, stroke: PSY.gold, tab: 'HOCKETT (1960)', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 2. Hockett 4 Design Features Steps (sdpc)
  const cSDPC = psySteps(d.fg, 'HOCKETT’S FOUR CORE DESIGN FEATURES (S·D·P·C)', [
    ['SEMANTICITY', 'Signals reliably carry **specific meanings**'],
    ['DISPLACEMENT', '**Absent places, past, future & imaginary**'],
    ['PRODUCTIVITY', '**Infinite novel sentences** via recursion'],
    ['CULTURAL', 'Specific code **learned socially**, not DNA'],
  ], { w: 745, stroke: PSY.sky });

  // 3. Bespoke Animated Karl von Frisch (1967) Honeybee Waggle Dance (bees + beeval)
  const beeG = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.gold, 'stroke-width': 4 }, beeG);
  T(beeG, 0, -186, 'KARL VON FRISCH (1967): HONEYBEE WAGGLE DANCE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Honeycomb Figure-of-8 Arena
  E('rect', { x: -350, y: -152, width: 356, height: 292, rx: 16, fill: 'rgba(245,183,49,0.12)', stroke: PSY.gold, 'stroke-width': 2.5 }, beeG);
  // Vertical Sun reference line
  E('line', { x1: -172, y1: -112, x2: -172, y2: 112, stroke: '#94A3B8', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, beeG);
  E('circle', { cx: -172, cy: -128, r: 12, fill: '#FFE45C' }, beeG);
  T(beeG, -172, -104, 'SUN ↑ (Vertical)', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Figure-of-8 loops rotated ~30 deg around (-172, -10)
  const danceL = G(beeG); tr(danceL, -172, -10, 0.8, 30);
  E('ellipse', { cx: -48, cy: 0, rx: 48, ry: 72, fill: 'none', stroke: '#F59E0B', 'stroke-width': 3.5, opacity: 0.85 }, danceL);
  E('ellipse', { cx: 48, cy: 0, rx: 48, ry: 72, fill: 'none', stroke: '#F59E0B', 'stroke-width': 3.5, opacity: 0.85 }, danceL);
  E('line', { x1: 0, y1: 62, x2: 0, y2: -62, stroke: '#FFE45C', 'stroke-width': 6, 'stroke-linecap': 'round' }, danceL);
  // Moving animated bee!
  const bee = G(danceL);
  E('ellipse', { cx: -8, cy: -8, rx: 9, ry: 5, fill: 'rgba(224,242,254,0.85)', transform: 'rotate(-25 -8 -8)' }, bee);
  E('ellipse', { cx: 8, cy: -8, rx: 9, ry: 5, fill: 'rgba(224,242,254,0.85)', transform: 'rotate(25 8 -8)' }, bee);
  E('ellipse', { cx: 0, cy: 0, rx: 10, ry: 15, fill: '#F59E0B', stroke: '#0F172A', 'stroke-width': 2.5 }, bee);
  E('line', { x1: -8, y1: -3, x2: 8, y2: -3, stroke: '#0F172A', 'stroke-width': 3 }, bee);
  E('line', { x1: -8, y1: 5, x2: 8, y2: 5, stroke: '#0F172A', 'stroke-width': 3 }, bee);

  T(beeG, -172, 102, 'Clover 1.2 km · Angle = Sun Direction', { size: 15, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(beeG, -172, 126, 'Duration = Distance · Scent = Species', { size: 15, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right: Hockett Checklist + Radio Mast UP Gag
  E('rect', { x: 24, y: -152, width: 326, height: 292, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: PSY.sky, 'stroke-width': 2.5 }, beeG);
  T(beeG, 187, -120, 'HOCKETT AUDIT: HONEYBEES', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(beeG, 44, -82, '✓  Semanticity (angle, duration, scent)', { size: 16, weight: 800, fill: '#56D69B', font: FB });
  T(beeG, 44, -48, '✓  Limited SPATIAL displacement', { size: 16, weight: 800, fill: '#FFE45C', font: FB });
  T(beeG, 44, -14, '✗  ZERO open-ended productivity', { size: 16, weight: 800, fill: '#FCA5A5', font: FB });
  T(beeG, 44, 20, '✗  ZERO cultural transmission (DNA)', { size: 16, weight: 800, fill: '#FCA5A5', font: FB });

  const mastBox = G(beeG); tr(mastBox, 187, 86);
  E('rect', { x: -148, y: -42, width: 296, height: 84, rx: 12, fill: 'rgba(239,68,68,0.2)', stroke: PSY.bad, 'stroke-width': 2.5 }, mastBox);
  T(mastBox, 0, -10, 'RADIO MAST TEST (STRAIGHT UP ↑)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(mastBox, 0, 22, 'No dance word for “UP” → FAIL!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  T(beeG, 0, 186, 'Exam trap: write “limited spatial displacement” — NEVER “zero displacement”!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 4. Great Apes Compare Card (apes)
  const cApes = psyCompare(d.fg, {
    title: 'WASHOE (Gardner & Gardner, 1969)',
    col: PSY.sky,
    body: '• Chimpanzee raised using **ASL** (primate vocal tracts cannot speak)\n• Learned **~130–250 signs**\n• Reportedly signed **“water bird”** for a swan',
  }, {
    title: 'NIM CHIMPSKY (Terrace et al., 1979)',
    col: PSY.bad,
    body: '• Video reanalysis: strings (**“Give orange me…”**) were repetitive\n• Unconsciously **trainer-cued operant food requests**\n• Lacked growing sentence grammar',
  }, { w: 750 });

  // 5. Kanzi (Savage-Rumbaugh et al., 1993) Visual Card (kanzi)
  const kanG = G(d.fg);
  E('rect', { x: -370, y: -210, width: 740, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.emerald, 'stroke-width': 4 }, kanG);
  T(kanG, 0, -166, 'SAVAGE-RUMBAUGH ET AL. (1993): BONOBO KANZI', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(kanG, -335, -110, '• Learned **350+ geometric Yerkish lexigrams** (visual symbols)', { size: 18.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(kanG, -335, -68, '• Acquired **observationally** watching his mother **Matata**!', { size: 18.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  const mKan = meter(kanG, { w: 580, h: 30, color: PSY.emerald, label: 'Novel Spoken Requests Obeyed: ~72% of 660!', labelSize: 21, labelFill: '#56D69B' });
  tr(mKan, -290, 8);
  E('rect', { x: -330, y: 78, width: 660, height: 94, rx: 14, fill: 'rgba(56,189,248,0.15)', stroke: PSY.sky, 'stroke-width': 2.5 }, kanG);
  T(kanG, 0, 114, '“Put the pine needles in the refrigerator”', { size: 22, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(kanG, 0, 150, 'Impressive comprehension & semanticity — yet hits a grammar ceiling!', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 6. Final 3-Way Comparison Matrix (human)
  const matG = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.accent, 'stroke-width': 4 }, matG);
  T(matG, 0, -188, 'HONEYBEES vs GREAT APES vs HUMAN LANGUAGE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cols = [-130, 55, 255];
  T(matG, -345, -142, 'FEATURE', { size: 17, weight: 800, fill: '#94A3B8' });
  T(matG, cols[0], -142, 'BEES', { size: 18, weight: 800, anchor: 'middle', fill: PSY.gold });
  T(matG, cols[1], -142, 'APES (Kanzi)', { size: 18, weight: 800, anchor: 'middle', fill: PSY.sky });
  T(matG, cols[2], -142, 'HUMANS', { size: 18, weight: 800, anchor: 'middle', fill: PSY.emerald });

  const rows = [
    ['Semanticity', '✓ Location', '✓ 350+ symbols', '✓ 10,000s words'],
    ['Displacement', '△ Spatial only', '△ Very limited', '✓ Past/Future/Mars'],
    ['Productivity', '✗ Closed code', '△ ~2-yr ceiling', '✓ Infinite syntax'],
    ['Cultural Trans.', '✗ DNA wired', '△ Modest obs.', '✓ Full evolution'],
  ];
  rows.forEach(([feat, b, a, h], i) => {
    const ry = -96 + i * 56;
    E('rect', { x: -352, y: ry - 24, width: 704, height: 46, rx: 10, fill: i % 2 === 0 ? 'rgba(30,41,59,0.85)' : 'rgba(30,41,59,0.55)' }, matG);
    T(matG, -338, ry + 6, feat, { size: 17, weight: 800, fill: '#FFFFFF', font: FB });
    T(matG, cols[0], ry + 6, b, { size: 16, weight: 700, anchor: 'middle', fill: b.startsWith('✗') ? '#FCA5A5' : '#FFE45C', font: FB });
    T(matG, cols[1], ry + 6, a, { size: 16, weight: 700, anchor: 'middle', fill: a.startsWith('✓') ? '#56D69B' : '#7DD3FC', font: FB });
    T(matG, cols[2], ry + 6, h, { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  });

  E('rect', { x: -352, y: 122, width: 704, height: 86, rx: 14, fill: 'rgba(192,132,252,0.18)', stroke: PSY.accent, 'stroke-width': 2.5 }, matG);
  T(matG, 0, 155, '4-yr-old: “What would happen if dinosaurs rode buses to Mars tomorrow?”', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(matG, 0, 188, 'Kanzi: ~90%+ food/play requests · Child: hypothetical displacement + recursion!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  d.shot(0, { set: 'room', cast: { dr_kerr: { x: 200, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('sdpc') - 0.05, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('bees') - 0.05, { set: 'stage', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('beeval') - 0.05, { conf: 'stat', cast: { stat: { x: 240, y: 445, s: 0.98, mood: 'smug' } } })
    .shot(at('apes') - 0.05, { set: 'room', cast: { tara: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('kanzi') - 0.05, { set: 'stage', cast: { dr_kerr: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('human') - 0.05, { conf: 'stat', cast: { stat: { x: 240, y: 445, s: 0.98, mood: 'happy' } } });

  d.pop(cHock, at('hockett') + 0.06, end('hockett') + 0.2, 765, 375);
  d.pop(cSDPC, at('sdpc') + 0.06, end('sdpc') + 0.2, 765, 385);
  d.pop(beeG, at('bees') + 0.06, end('beeval') + 0.22, 765, 390);
  d.pop(cApes, at('apes') + 0.06, end('apes') + 0.2, 765, 385);
  d.pop(kanG, at('kanzi') + 0.06, end('kanzi') + 0.2, 765, 385);
  d.pop(matG, at('human') + 0.06, end('human') + 0.22, 775, 390);

  return t => {
    d.upd(t);
    if (t >= at('sdpc') && t < at('bees')) {
      const p = clamp((t - at('sdpc')) / Math.max(0.1, end('sdpc') - at('sdpc')));
      cSDPC.step(1 + p * 3.5);
    }
    if (t >= at('bees') && t < at('apes')) {
      // Smooth figure-of-8 path with straight waggle run down the middle!
      const u = (t * 0.42) % 2;
      let bx = 0, by = 0, rot = 0;
      if (u < 0.5) { // straight waggle run upward with vibration
        const f = u / 0.5;
        bx = Math.sin(t * 48) * 6;
        by = lerp(60, -60, f);
        rot = 0;
      } else if (u < 1.0) { // right return loop
        const a = lerp(-Math.PI / 2, Math.PI / 2, (u - 0.5) / 0.5);
        bx = 48 + Math.cos(a) * 48;
        by = Math.sin(a) * 70;
        rot = (a * 180 / Math.PI) + 90;
      } else if (u < 1.5) { // straight waggle run upward again
        const f = (u - 1.0) / 0.5;
        bx = Math.sin(t * 48) * 6;
        by = lerp(60, -60, f);
        rot = 0;
      } else { // left return loop
        const a = lerp(-Math.PI / 2, -3 * Math.PI / 2, (u - 1.5) / 0.5);
        bx = -48 + Math.cos(a) * 48;
        by = Math.sin(a) * 70;
        rot = (a * 180 / Math.PI) - 90;
      }
      tr(bee, bx, by, 1, rot);
      op(mastBox, P(t, mid('beeval', 0.22), 0.35, pop));
    }
    if (t >= at('kanzi') && t < at('human')) {
      mKan.set(0.72 * P(t, mid('kanzi', 0.35), 0.8, ease));
    }
  };
});
