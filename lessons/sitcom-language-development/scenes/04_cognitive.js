/* Scene 4: Piaget's Cognitive Theory (Schemas, Object Permanence), Hewitt (2022) Case Studies & Bruner's LASS.
   Bespoke animated showpieces: (1) Piaget Thought-First & Hana Schema-Splitting Animation (Assimilation 'Pip!' ->
   Disequilibrium -> Accommodation Rabbit vs Squirrel); (2) Hewitt (2022) 2x2 Nursery Case Study Grid;
   (3) Nature-Nurture Interactionist Bridge (Child's LAD + Adult's LASS with CDS & Recasting)! */
scene('cognitive', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.add('stage', psyStageBg(d.bg));
  d.who('hippo'); d.who('tara'); d.who('stat'); d.who('dr_kerr'); d.who('ethics');

  // 1. Piaget Thought-Precedes-Language Steps (piaget)
  const cPiaget = psySteps(d.fg, 'PIAGET (1926, 1952): THOUGHT PRECEDES LANGUAGE', [
    ['SCHEMAS', 'Mental templates built by active play'],
    ['8–12 MONTHS', '**Object permanence** in sensorimotor stage'],
    ['12–18 MONTHS', 'Vocab spurt unlocks **“All gone!”** & **“Mummy?”**'],
    ['CONCEPTS', '**Seriation** → “bigger” · **Time** → verb tenses'],
  ], { w: 745, stroke: PSY.gold });

  // 2. Bespoke Animated Hana Assimilation -> Accommodation Visual (assacc)
  const hanaG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.gold, 'stroke-width': 4 }, hanaG);
  T(hanaG, 0, -182, 'HANA (16 MONTHS): ASSIMILATION → ACCOMMODATION', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const hMnem = chip(hanaG, 'aSSimilate = Same Schema  ·  aCCommodate = Change / Create', { size: 18, fill: 'rgba(245,183,49,0.2)', stroke: PSY.gold, sw: 2.5, color: '#FFE45C' });
  tr(hMnem, 0, -138);

  // Step 1: Assimilation
  const bAss = G(hanaG); tr(bAss, -238, 12);
  E('rect', { x: -110, y: -102, width: 220, height: 204, rx: 16, fill: 'rgba(56,189,248,0.16)', stroke: PSY.sky, 'stroke-width': 3 }, bAss);
  T(bAss, 0, -68, '1. ASSIMILATION', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(bAss, 0, -32, 'Sees zoo squirrel', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(bAss, 0, 2, 'Shouts: “Pip!”', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bAss, 0, 38, '(Same rabbit schema)', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(bAss, 0, 74, '→ Overextension!', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  // Step 2: Disequilibrium
  const bDis = G(hanaG); tr(bDis, 0, 12);
  E('rect', { x: -96, y: -84, width: 192, height: 168, rx: 16, fill: 'rgba(255,107,107,0.18)', stroke: PSY.bad, 'stroke-width': 3 }, bDis);
  T(bDis, 0, -46, '2. DISEQUILIBRIUM', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(bDis, 0, -6, 'Climbs vertical', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(bDis, 0, 20, 'tree trunks!', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(bDis, 0, 56, 'Rabbits don’t!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Step 3: Accommodation (2 split schemas)
  const bAcc = G(hanaG); tr(bAcc, 238, 12);
  E('rect', { x: -110, y: -102, width: 220, height: 204, rx: 16, fill: 'rgba(86,214,155,0.16)', stroke: PSY.good, 'stroke-width': 3 }, bAcc);
  T(bAcc, 0, -68, '3. ACCOMMODATION', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: -88, y: -42, width: 176, height: 52, rx: 10, fill: 'rgba(15,23,42,0.85)', stroke: PSY.sky, 'stroke-width': 2 }, bAcc);
  T(bAcc, 0, -10, 'Schema A: RABBIT', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  E('rect', { x: -88, y: 26, width: 176, height: 52, rx: 10, fill: 'rgba(15,23,42,0.85)', stroke: PSY.good, 'stroke-width': 2 }, bAcc);
  T(bAcc, 0, 58, 'Schema B: SQUIRREL', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  const hA1 = arrow(hanaG, -126, 12, -98, 12, { color: PSY.bad, width: 4, head: 10 });
  const hA2 = arrow(hanaG, 98, 12, 126, 12, { color: PSY.good, width: 4, head: 10 });
  T(hanaG, 0, 174, 'Schema updating drives accurate toddler vocabulary!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3. Hewitt (2022) Background Card
  const cHewBg = psyCard(d.fg, '**COMPULSORY STUDY — HEWITT (2022)**\n• **Method:** **4 naturalistic qualitative nursery case studies**\n• **Sample:** Children aged **1 y 11 m to 3 y 9 m**\n• **Procedure:** Observed speech & repetitive **action schemas** across different days + parent & nursery-worker interviews', { w: 730, size: 26, stroke: PSY.accent, tab: 'QUALITATIVE CASE STUDIES', tabCol: '#7E22CE', boldFill: '#FFE45C' });

  // 4. Bespoke Hewitt (2022) 2x2 Nursery Case Study Grid (hewres)
  const hewG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.accent, 'stroke-width': 4 }, hewG);
  T(hewG, 0, -182, 'HEWITT (2022): FOUR NURSERY CASE STUDIES', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const kids = [
    [-178, -68, 'ETHAN (1 y 11 m)', 'Heard “heavy” → “my heaby!”', 'Imperfect word accommodation', PSY.sky],
    [178,  -68, 'ROBERT (2 y 2 m)', 'Poured tap water → “more water”', 'Accommodated quantity schema', PSY.emerald],
    [-178,  88, 'JAMES (3 y 8 m)',  '“First to gate wins!” race', 'Movement & number-order schemas', PSY.gold],
    [178,   88, 'ANNIE (3 y 9 m)',  'Narrated closing the curtains', 'Revealed thinking & world role', PSY.rose],
  ];
  const kidEls = kids.map(([cx, cy, name, quote, note, col]) => {
    const kg = G(hewG); tr(kg, cx, cy);
    E('rect', { x: -162, y: -64, width: 324, height: 128, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: col, 'stroke-width': 3 }, kg);
    T(kg, 0, -30, name, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(kg, 0, 6, quote, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(kg, 0, 38, note, { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return kg;
  });
  T(hewG, 0, 192, 'NOT a lab experiment — naturalistic schema play supports Piaget!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 5. Evaluation Compare Card (heweval)
  const cHewEval = psyCompare(d.fg, {
    title: 'STRENGTHS (HEWITT & PIAGET)',
    col: PSY.good,
    body: '• High **ecological validity** & rich longitudinal depth\n• Links play schemas to nursery pedagogy\n• Explains **overextension** via assimilation',
  }, {
    title: 'LIMITATIONS & RIVALS',
    col: PSY.bad,
    body: '• **n = 4**: low **generalisability** & **subjectivity**\n• **Williams syndrome**: fluent syntax despite low IQ!\n• **Vygotsky**: speech merges into **inner speech** (~age 2)',
  }, { w: 750 });

  // 6. Bespoke Bruner LAD + LASS Bridge Visual (bruner)
  const bruG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.accent, 'stroke-width': 4 }, bruG);
  T(bruG, 0, -182, 'BRUNER (1983): INTERACTIONIST BRIDGE (LAD + LASS)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Child LAD Box
  const bLad = G(bruG); tr(bLad, -205, -62);
  E('rect', { x: -135, y: -74, width: 270, height: 148, rx: 16, fill: 'rgba(56,189,248,0.18)', stroke: PSY.sky, 'stroke-width': 3 }, bLad);
  T(bLad, 0, -36, 'CHILD’S LAD (Nature)', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(bLad, 0, 2, 'Innate biological', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(bLad, 0, 30, 'readiness for grammar', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  T(bruG, 0, -52, '+', { size: 54, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Adult LASS Box
  const bLass = G(bruG); tr(bLass, 205, -62);
  E('rect', { x: -135, y: -74, width: 270, height: 148, rx: 16, fill: 'rgba(192,132,252,0.2)', stroke: PSY.accent, 'stroke-width': 3 }, bLass);
  T(bLass, 0, -36, 'ADULT’S LASS (Nurture)', { size: 20, weight: 800, anchor: 'middle', fill: '#E9D5FF' });
  T(bLass, 0, 0, 'Scaffolding & Formats', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(bLass, 0, 28, '(peek-a-boo, book-reading)', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(bLass, 0, 54, 'External system — NOT a brain area!', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // CDS / Recasting Strip
  const cdsBox = G(bruG); tr(cdsBox, 0, 114);
  E('rect', { x: -340, y: -66, width: 680, height: 132, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: PSY.good, 'stroke-width': 3 }, cdsBox);
  T(cdsBox, 0, -30, 'CHILD-DIRECTED SPEECH (CDS / “MOTHERESE”)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(cdsBox, 0, 6, 'Higher pitch · Melodic intonation · Slower tempo · Clear pauses', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(cdsBox, 0, 42, 'Recasting: “Doggy bark”  →  “Yes, the big doggy is barking!”', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 7. Bruner Real-World & Cultural Limit Card (bruneval)
  const cBruEval = psyCard(d.fg, '**LIVE LASS vs PASSIVE SCREENS & CULTURAL LIMIT**\n• **Under age 2:** passive cartoons cannot replace live turn-taking!\n• **Cultural critique (Ochs & Schieffelin):** the **Kaluli** of Papua New Guinea rarely use baby-talk **CDS**, yet children still acquire fluent language on schedule!', { w: 730, size: 26, stroke: PSY.teal, tab: 'EVALUATION', tabCol: '#0F766E', boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('assacc') - 0.05, { set: 'stage', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hewbg') - 0.05, { set: 'room', cast: { tara: { x: 200, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('hewres') - 0.05, { set: 'stage', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('heweval') - 0.05, { conf: 'stat', cast: { stat: { x: 240, y: 445, s: 0.98, mood: 'deadpan' } } })
    .shot(at('bruner') - 0.05, { set: 'stage', cast: { dr_kerr: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('bruneval') - 0.05, { conf: 'ethics', cast: { ethics: { x: 240, y: 445, s: 0.98, mood: 'neutral' } } });

  d.pop(cPiaget, at('piaget') + 0.06, end('piaget') + 0.2, 765, 385);
  d.pop(hanaG, at('assacc') + 0.06, end('assacc') + 0.2, 765, 390);
  d.pop(cHewBg, at('hewbg') + 0.06, end('hewbg') + 0.2, 765, 375);
  d.pop(hewG, at('hewres') + 0.06, end('hewres') + 0.2, 765, 390);
  d.pop(cHewEval, at('heweval') + 0.06, end('heweval') + 0.2, 775, 385);
  d.pop(bruG, at('bruner') + 0.06, end('bruner') + 0.2, 765, 390);
  d.pop(cBruEval, at('bruneval') + 0.06, end('bruneval') + 0.22, 775, 380);

  return t => {
    d.upd(t);
    if (t >= at('piaget') && t < at('assacc')) {
      const p = clamp((t - at('piaget')) / Math.max(0.1, end('piaget') - at('piaget')));
      cPiaget.step(1 + p * 3.5);
    }
    if (t >= at('assacc') && t < at('hewbg')) {
      op(bAss, P(t, at('assacc') + 0.08, 0.35, pop));
      hA1.set(P(t, mid('assacc', 0.3), 0.3, ease));
      op(bDis, P(t, mid('assacc', 0.34), 0.35, pop));
      hA2.set(P(t, mid('assacc', 0.52), 0.3, ease));
      op(bAcc, P(t, mid('assacc', 0.56), 0.35, pop));
    }
    if (t >= at('hewres') && t < at('heweval')) {
      const p = clamp((t - at('hewres')) / Math.max(0.1, end('hewres') - at('hewres')));
      kidEls.forEach((kg, i) => op(kg, P(p, i * 0.22, 0.18, pop)));
    }
    if (t >= at('bruner') && t < at('bruneval')) {
      op(bLad, P(t, at('bruner') + 0.1, 0.35, pop));
      op(bLass, P(t, mid('bruner', 0.22), 0.35, pop));
      op(cdsBox, P(t, mid('bruner', 0.55), 0.4, ease));
    }
  };
});
