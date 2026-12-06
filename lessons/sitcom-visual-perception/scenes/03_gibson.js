/* Scene 3: Gibson's Direct Theory (1966, 1979 — Bottom-Up, Optic Flow, Motion Parallax, Invariants, Affordances) &
   Gibson & Walk (1960) Visual Cliff Core Study (36 infants -> 27 moved -> 27/27 shallow vs 3/27 [11%] deep, 89% refused). */
scene('gibson', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.add('stage', psyStageBg(d.bg));
  d.who('dr_kerr'); d.who('tara'); d.who('hippo'); d.who('stat'); d.who('ethics');

  // 1. Bottom-Up Direct Pathway Card
  const dirG = G(d.fg);
  E('rect', { x: -375, y: -210, width: 750, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.emerald, 'stroke-width': 4 }, dirG);
  T(dirG, 0, -166, 'GIBSON’S DIRECT THEORY (1966, 1979) — BOTTOM-UP', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const box = (x, title, sub, stroke, fill) => {
    const g = G(dirG); tr(g, x, -26);
    E('rect', { x: -102, y: -74, width: 204, height: 148, rx: 16, fill, stroke, 'stroke-width': 3 }, g);
    T(g, 0, -24, title, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', lh: 24 });
    T(g, 0, 34, sub, { size: 17, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB, lh: 22 });
    return g;
  };
  box(-245, 'MOVING\nWORLD', 'Textured\nsurfaces', PSY.sky, 'rgba(56,189,248,0.16)');
  box(0, 'AMBIENT\nOPTIC ARRAY', 'Rich, 100%\nunambiguous', PSY.emerald, 'rgba(34,197,94,0.18)');
  box(245, 'DIRECT\nPERCEPTION', 'Instant 3D\naction!', PSY.gold, 'rgba(245,183,49,0.18)');
  const a1 = arrow(dirG, -140, -26, -106, -26, { color: PSY.emerald, width: 5, head: 13 });
  const a2 = arrow(dirG, 106, -26, 140, -26, { color: PSY.gold, width: 5, head: 13 });

  const noSch = G(dirG); tr(noSch, 0, 124);
  E('rect', { x: -315, y: -42, width: 630, height: 84, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: PSY.bad, 'stroke-width': 3 }, noSch);
  tr(cross(noSch, 16), -270, 0);
  T(noSch, 18, -8, 'ZERO TOP-DOWN SCHEMAS OR INFERENCE NEEDED', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(noSch, 18, 22, 'Data-driven (Bottom-up) · Nativist (Nature)', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 2. SHOWPIECE: Animated Radial Optic Flow & Motion Parallax
  const flowG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.sky, 'stroke-width': 4 }, flowG);
  T(flowG, 0, -184, 'OPTIC FLOW, MOTION PARALLAX & SLIP-ROAD STRIPES', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Dark cockpit viewport
  E('rect', { x: -340, y: -152, width: 680, height: 236, rx: 14, fill: '#020617', stroke: '#334155', 'stroke-width': 3 }, flowG);
  const rays = [];
  for (let i = 0; i < 12; i++) {
    const a = i * TAU / 12;
    E('line', { x1: 0, y1: -34, x2: Math.cos(a) * 320, y2: -34 + Math.sin(a) * 112, stroke: 'rgba(56,189,248,0.28)', 'stroke-width': 2 }, flowG);
    const dot = E('circle', { r: 5.5, fill: '#38BDF8' }, flowG);
    rays.push({ dot, a, ph: (i * 0.27) % 1 });
  }
  E('circle', { cx: 0, cy: -34, r: 24, fill: glow('#F5B731') }, flowG);
  E('circle', { cx: 0, cy: -34, r: 9, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2 }, flowG);
  const foeTag = chip(flowG, 'Focus of Expansion = Heading', { size: 17, fill: 'rgba(15,23,42,0.9)', stroke: PSY.gold, sw: 2, color: '#FFE45C' });
  tr(foeTag, 0, -112);

  // Lower strip: Motion Parallax + Narrowing Slip-Road Stripes
  E('rect', { x: -340, y: 102, width: 332, height: 96, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: PSY.sky, 'stroke-width': 2 }, flowG);
  T(flowG, -174, 134, 'MOTION PARALLAX', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(flowG, -174, 166, 'Near trees zip fast · Far hills crawl', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: 8, y: 102, width: 332, height: 96, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: PSY.gold, 'stroke-width': 2 }, flowG);
  T(flowG, 174, 134, 'MOTORWAY SLIP-ROAD STRIPES', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(flowG, 174, 166, 'Narrowing bars speed flow → brake!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 3. Affordances & Invariants 2x2 Grid
  const affG = G(d.fg);
  E('rect', { x: -375, y: -220, width: 750, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.emerald, 'stroke-width': 4 }, affG);
  T(affG, 0, -178, 'GIBSON’S INVARIANTS & AFFORDANCES', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -340, y: -146, width: 680, height: 54, rx: 12, fill: 'rgba(56,189,248,0.16)', stroke: PSY.sky, 'stroke-width': 2 }, affG);
  T(affG, 0, -112, 'INVARIANTS: Constant ratios (e.g. horizon cuts equal poles identically)', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  const affCards = [
    [-172, -16, 'FLAT BOULDER', 'Affords SITTING', PSY.good],
    [172, -16, 'DOOR HANDLE', 'Affords PULLING', PSY.gold],
    [-172, 118, 'RIGID FLOOR', 'Affords WALKING', PSY.sky],
    [172, 118, 'CLIFF EDGE', 'Affords FALLING!', PSY.bad],
  ].map(([cx, cy, t1, t2, col]) => {
    const cg = G(affG); tr(cg, cx, cy);
    E('rect', { x: -158, y: -54, width: 316, height: 108, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: col, 'stroke-width': 3 }, cg);
    T(cg, 0, -12, t1, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, 26, t2, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
    return cg;
  });

  // 4. SHOWPIECE: Gibson & Walk (1960) Visual Cliff Apparatus + Live Results Bars
  const clfG = G(d.fg);
  E('rect', { x: -375, y: -228, width: 750, height: 456, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.rose, 'stroke-width': 4 }, clfG);
  const clfTitle = T(clfG, 0, -188, 'GIBSON & WALK (1960): THE VISUAL CLIFF', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Apparatus cross-section (top half: y = -152 to +24)
  E('rect', { x: -340, y: -152, width: 680, height: 176, rx: 12, fill: '#F8FAFC', stroke: '#475569', 'stroke-width': 2.5 }, clfG);
  // Safety glass sheet
  E('rect', { x: -322, y: -92, width: 644, height: 10, fill: '#7DD3FC', stroke: '#0284C7', 'stroke-width': 2 }, clfG);
  T(clfG, 224, -106, 'Thick Solid Safety Glass', { size: 15, weight: 800, anchor: 'middle', fill: '#0369A1', font: FB });
  // Centre wooden board
  E('rect', { x: -28, y: -104, width: 56, height: 12, rx: 3, fill: '#92400E' }, clfG);
  // Shallow side checkerboard directly underneath glass (left)
  E('rect', { x: -322, y: -82, width: 294, height: 18, fill: '#FEE2E2', stroke: '#DC2626', 'stroke-width': 1.5 }, clfG);
  for (let i = 0; i < 8; i++) E('rect', { x: -322 + i * 36, y: -82, width: 18, height: 18, fill: '#DC2626' }, clfG);
  T(clfG, -175, -38, 'SHALLOW SIDE', { size: 18, weight: 800, anchor: 'middle', fill: '#15803D' });
  T(clfG, -175, -14, 'Pattern right under glass', { size: 15, weight: 700, anchor: 'middle', fill: '#166534', font: FB });
  // Vertical drop wall
  E('line', { x1: -28, y1: -82, x2: -28, y2: 14, stroke: '#475569', 'stroke-width': 4 }, clfG);
  // Deep side checkerboard 1.2 m below glass (right)
  E('rect', { x: -28, y: -4, width: 350, height: 18, fill: '#FEE2E2', stroke: '#DC2626', 'stroke-width': 1.5 }, clfG);
  for (let i = 0; i < 10; i++) E('rect', { x: -28 + i * 35, y: -4, width: 17, height: 18, fill: '#DC2626' }, clfG);
  T(clfG, 148, -46, 'DEEP (“CLIFF”) SIDE', { size: 18, weight: 800, anchor: 'middle', fill: '#B91C1C' });
  T(clfG, 148, -22, '1.2 m (4 ft) drop below glass', { size: 15, weight: 700, anchor: 'middle', fill: '#991B1B', font: FB });

  // Animated infant crawler
  const baby = G(clfG);
  E('circle', { cx: 0, cy: -116, r: 12, fill: '#FDE68A', stroke: '#78350F', 'stroke-width': 2.5 }, baby);
  E('circle', { cx: -4, cy: -118, r: 2, fill: '#1E293B' }, baby);
  E('circle', { cx: 4, cy: -118, r: 2, fill: '#1E293B' }, baby);
  T(baby, 0, -134, 'Infant (6–14 m)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#78350F', font: FB });

  // Bottom half: Procedure pill (cliffp) swapping into Live Animated Results Bars (cliffr)!
  const procBar = G(clfG); tr(procBar, 0, 120);
  E('rect', { x: -340, y: -74, width: 680, height: 148, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: PSY.sky, 'stroke-width': 2.5 }, procBar);
  T(procBar, 0, -34, 'SAMPLE: 36 Human Infants (6–14 months) + Young Animals', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(procBar, 0, 6, 'Mother stood alternately at Shallow & Deep edges calling across.', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(procBar, 0, 42, 'Solid glass eliminated touch/draft cues — isolating VISION!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  const resBar = G(clfG); tr(resBar, 0, 120);
  E('rect', { x: -340, y: -78, width: 680, height: 158, rx: 14, fill: 'rgba(15,23,42,0.95)', stroke: PSY.gold, 'stroke-width': 2.5 }, resBar);
  const mkBar = (y, lbl, col, valStr) => {
    T(resBar, -324, y + 6, lbl, { size: 17, weight: 800, fill: '#FFFFFF', font: FB });
    E('rect', { x: -92, y: y - 14, width: 266, height: 26, rx: 8, fill: '#1E293B' }, resBar);
    const b = E('rect', { x: -92, y: y - 14, width: 0, height: 26, rx: 8, fill: col }, resBar);
    T(resBar, 186, y + 6, valStr, { size: 17, weight: 800, fill: col, font: FB });
    return b;
  };
  const bShal = mkBar(-42, 'Shallow (27 crawlers)', PSY.good, '27/27 (100%)');
  const bDeep = mkBar(2, 'Deep cliff (27 crawlers)', PSY.bad, '3/27 (11%!)');
  const bChik = mkBar(46, 'Day-old chicks & kids', PSY.sky, '0% Deep!');

  // 5. Stat Denominator Maths (psySteps)
  const cCalc = psySteps(d.fg, 'GIBSON & WALK (1960) — GUARD THE DENOMINATOR!', [
    ['TESTED', '**36 infants** total · **9** stayed on centre board'],
    ['MOVED', '27 ÷ 36 × 100 = **75%** crawled off board'],
    ['REFUSED', '24 ÷ 27 × 100 = **89%** refused deep side!'],
    ['CROSSED', '3 ÷ 27 × 100 = **11%** crossed (NOT 3 ÷ 36!)'],
  ], { w: 740, stroke: PSY.gold });

  // 6. Evaluation Compare Card
  const cEval = psyCompare(d.fg, {
    title: 'STRENGTHS (GIBSON 1960/66)',
    col: PSY.good,
    body: '• High **ecological relevance** (aviation, sport, robotics)\n• Solid glass isolated visual depth cleanly\n• Day-old chicks & kids (**0% deep**) support **innateness**',
  }, {
    title: 'LIMITATIONS & ETHICS',
    col: PSY.bad,
    body: '• **6–14 m** babies had visual learning (**Campos 1970**: 2-month heart rate slowed)\n• Struggles on **2D illusions** & perceptual set\n• Crying babies → **psychological distress**',
  }, { w: 750 });

  d.shot(0, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('flow') - 0.05, { set: 'stage', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('afford') - 0.05, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('cliffp') - 0.05, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.96, mood: 'neutral' } } })
    .shot(at('cliffr') - 0.05, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.96, mood: 'shock' } } })
    .shot(at('calc') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'happy' } } })
    .shot(at('eval') - 0.05, { conf: 'ethics', cast: { ethics: { x: 245, y: 445, s: 1.0, mood: 'deadpan' } } });

  d.pop(dirG, at('direct') + 0.06, end('direct') + 0.2, 765, 385);
  d.pop(flowG, at('flow') + 0.06, end('flow') + 0.2, 765, 390);
  d.pop(affG, at('afford') + 0.06, end('afford') + 0.2, 765, 390);
  d.pop(clfG, at('cliffp') + 0.06, end('cliffr') + 0.22, 765, 392);
  d.pop(cCalc, at('calc') + 0.06, end('calc') + 0.2, 775, 385);
  d.pop(cEval, at('eval') + 0.06, end('eval') + 0.22, 775, 385);

  return t => {
    d.upd(t);
    if (t >= at('direct') && t < at('flow')) {
      a1.set(P(t, at('direct') + 0.2, 0.5, ease));
      a2.set(P(t, mid('direct', 0.35), 0.5, ease));
      op(noSch, P(t, mid('direct', 0.6), 0.4, pop));
    }
    if (t >= at('flow') && t < at('afford')) {
      rays.forEach(({ dot, a, ph }) => {
        const u = ((t - at('flow')) * 0.55 + ph) % 1;
        attr(dot, 'cx', Math.cos(a) * u * 315);
        attr(dot, 'cy', -34 + Math.sin(a) * u * 108);
        dot.style.opacity = (Math.sin(u * Math.PI)).toFixed(3);
      });
    }
    if (t >= at('afford') && t < at('cliffp')) {
      affCards.forEach((c, i) => op(c, P(t, mid('afford', 0.12 + i * 0.18), 0.35, pop)));
    }
    if (t >= at('cliffp') && t < at('calc')) {
      const inRes = t >= at('cliffr') - 0.05;
      op(procBar, inRes ? 0 : 1);
      op(resBar, inRes ? P(t, at('cliffr'), 0.35, ease) : 0);
      if (!inRes) {
        tr(baby, 0, 0);
        setText(clfTitle, 'GIBSON & WALK (1960): VISUAL CLIFF APPARATUS');
      } else {
        const p = P(t, at('cliffr') + 0.15, 1.4, ease);
        // Baby moves left onto shallow side, then hesitates at deep edge!
        const bx = p < 0.55 ? lerp(0, -145, p / 0.55) : lerp(-145, 22, (p - 0.55) / 0.45);
        tr(baby, bx, 0);
        attr(bShal, 'width', 266 * P(t, mid('cliffr', 0.18), 0.7, ease));
        attr(bDeep, 'width', 266 * 0.11 * P(t, mid('cliffr', 0.42), 0.7, ease));
        attr(bChik, 'width', 6 * P(t, mid('cliffr', 0.72), 0.4, ease));
        setText(clfTitle, 'VISUAL CLIFF RESULTS: 89% OF CRAWLERS REFUSED!');
      }
    }
    if (t >= at('calc') && t < at('eval')) {
      const p = clamp((t - at('calc')) / Math.max(0.1, end('calc') - at('calc')));
      cCalc.step(1 + p * 3.5);
    }
  };
});
