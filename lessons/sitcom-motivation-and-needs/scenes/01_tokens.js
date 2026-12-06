/* Scene 1: Intrinsic vs Extrinsic Motivation, Positive Reinforcement & Token Economies, Boniecki & Moore (2003),
   and the Overjustification Effect (Lepper, Greene & Nisbett, 1973; Deci, 1971).
   Bespoke animated showpieces: (1) Animated Intrinsic vs Extrinsic Motivation Seesaw illustrating locus of causality;
   (2) Animated Boniecki & Moore (2003) A-B-A Reversal Graph (A1 Baseline -> B Tokens >2x -> A2 Reversal);
   (3) Animated 3-Step Overjustification Cascade (nursery drawing study). */
scene('tokens', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.add('stage', psyStageBg(d.bg));
  d.who('dr_kerr'); d.who('hippo'); d.who('tara'); d.who('stat');

  // 1. Bespoke Animated Intrinsic vs Extrinsic Motivation Seesaw
  const seeG = G(d.fg);
  E('rect', { x: -370, y: -220, width: 740, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.accent, 'stroke-width': 4 }, seeG);
  T(seeG, 0, -176, 'LOCUS OF CAUSALITY: INTRINSIC vs EXTRINSIC', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(seeG, 0, -142, 'Motivation = internal & external processes that initiate, direct & sustain behaviour', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Pivot fulcrum
  E('polygon', { points: '0,10 -34,74 34,74', fill: '#475569', stroke: '#94A3B8', 'stroke-width': 3 }, seeG);
  E('circle', { cx: 0, cy: 10, r: 9, fill: PSY.gold }, seeG);
  T(seeG, 0, 102, 'Locus of Causality', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Tilting beam
  const beam = G(seeG); tr(beam, 0, 10);
  E('rect', { x: -290, y: -7, width: 580, height: 14, rx: 7, fill: '#E2E8F0', stroke: '#475569', 'stroke-width': 2.5 }, beam);
  // Left pan: Intrinsic
  const panL = G(beam); tr(panL, -210, -70);
  E('rect', { x: -125, y: -56, width: 250, height: 112, rx: 14, fill: 'rgba(34,197,94,0.2)', stroke: PSY.emerald, 'stroke-width': 3.5 }, panL);
  T(panL, 0, -24, 'INTRINSIC', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(panL, 0, 8, 'Joy · Curiosity · Mastery', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(panL, 0, 34, 'Inside the task itself', { size: 16, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });
  // Right pan: Extrinsic
  const panR = G(beam); tr(panR, 210, -70);
  E('rect', { x: -125, y: -56, width: 250, height: 112, rx: 14, fill: 'rgba(245,183,49,0.2)', stroke: PSY.gold, 'stroke-width': 3.5 }, panR);
  T(panR, 0, -24, 'EXTRINSIC', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(panR, 0, 8, 'Money · Grades · Tokens', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(panR, 0, 34, 'Separable reward / penalty', { size: 16, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  E('rect', { x: -330, y: 126, width: 660, height: 64, rx: 14, fill: 'rgba(192,132,252,0.14)', stroke: PSY.accent, 'stroke-width': 2 }, seeG);
  T(seeG, 0, 152, 'Intrinsic persists when nobody is watching;', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(seeG, 0, 178, 'Extrinsic sparks fast action on dull tasks — but fades once prizes stop!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. Skinner's Positive Reinforcement & Token Economy Steps
  const cOper = psySteps(d.fg, 'SKINNER: POSITIVE REINFORCEMENT & TOKEN ECONOMY', [
    ['1. TARGET', 'Operationalise behaviour (e.g. **raising hand**)'],
    ['2. TOKEN', 'Immediate **secondary reinforcer** (chip/star)'],
    ['3. BACKUP', 'Swap for **backup reinforcer** (extra credit)'],
  ], { w: 740, stroke: PSY.gold });

  // 3. Boniecki & Moore (2003) Procedure Card
  const cBMProc = psyCard(d.fg, '**COMPULSORY STUDY — BONIECKI & MOORE (2003)**\n“Breaking the Silence” · **63 US psychology undergrads**\n• Single-group **A-B-A reversal field experiment** (11 meetings)\n• Back-row confederate logged **hands raised** & **response latency**', { w: 730, size: 26, stroke: PSY.sky, tab: 'NAMED STUDY', tabCol: '#0369A1', boldFill: '#FFE45C' });

  // 4. Bespoke Animated Boniecki & Moore (2003) A-B-A Reversal Graph
  const abaG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.sky, 'stroke-width': 4 }, abaG);
  T(abaG, 0, -182, 'BONIECKI & MOORE (2003): A-B-A TOKEN REVERSAL', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Phase shaded bands
  E('rect', { x: -290, y: -140, width: 190, height: 245, fill: 'rgba(148,163,184,0.08)' }, abaG);
  E('rect', { x: -100, y: -140, width: 200, height: 245, fill: 'rgba(56,189,248,0.14)' }, abaG);
  E('rect', { x: 100, y: -140, width: 190, height: 245, fill: 'rgba(255,107,107,0.08)' }, abaG);
  E('line', { x1: -100, y1: -140, x2: -100, y2: 105, stroke: '#94A3B8', 'stroke-width': 2.5, 'stroke-dasharray': '7 6' }, abaG);
  E('line', { x1: 100, y1: -140, x2: 100, y2: 105, stroke: '#94A3B8', 'stroke-width': 2.5, 'stroke-dasharray': '7 6' }, abaG);

  // Axes
  E('line', { x1: -290, y1: 105, x2: 295, y2: 105, stroke: '#CBD5E1', 'stroke-width': 3 }, abaG);
  E('line', { x1: -290, y1: 105, x2: -290, y2: -140, stroke: '#CBD5E1', 'stroke-width': 3 }, abaG);
  T(abaG, -304, -104, 'High', { size: 17, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  T(abaG, -304, 48, 'Low', { size: 17, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });

  // Phase headers
  T(abaG, -195, -114, 'A1: Baseline', { size: 18, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(abaG, -195, -92, '(Meetings 1–4)', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(abaG, 0, -114, 'B: Tokens (+1 pt)', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(abaG, 0, -92, '(Meetings 5–8)', { size: 15, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(abaG, 195, -114, 'A2: Withdrawal', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(abaG, 195, -92, '(Meetings 9–11)', { size: 15, weight: 700, anchor: 'middle', fill: '#F87171', font: FB });

  // Animated line trace
  const abaPts = [[-265, 42], [-215, 36], [-165, 46], [-125, 40], [-75, -62], [-25, -72], [25, -68], [75, -66], [130, 38], [195, 46], [260, 43]];
  const abaPath = E('path', { d: openPath(abaPts), fill: 'none', stroke: '#38BDF8', 'stroke-width': 6, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, abaG);
  const abaDots = abaPts.map(([x, y]) => E('circle', { cx: x, cy: y, r: 6.5, fill: y < 0 ? '#FFE45C' : '#38BDF8', stroke: '#0F172A', 'stroke-width': 2 }, abaG));

  const bSurge = chip(abaG, '>2× HIGHER + FASTER!', { size: 16, fill: 'rgba(15,23,42,0.92)', stroke: PSY.emerald, sw: 2.5, color: '#56D69B' });
  tr(bSurge, 0, 24);
  const bBack = chip(abaG, 'RETURNED TO BASELINE', { size: 15, fill: 'rgba(15,23,42,0.92)', stroke: PSY.bad, sw: 2.5, color: '#FCA5A5' });
  tr(bBack, 195, 82);

  E('rect', { x: -340, y: 126, width: 680, height: 76, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: PSY.sky, 'stroke-width': 2 }, abaG);
  T(abaG, 0, 156, 'Wooden token redeemable for 1 point of extra exam credit', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(abaG, 0, 184, 'Spontaneous questions also rose in Phase B — then faded when tokens ceased!', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 5. Bespoke 3-Step Overjustification Cascade (Nursery Felt-Tip Study)
  const ojG = G(d.fg);
  E('rect', { x: -365, y: -220, width: 730, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: '#FB923C', 'stroke-width': 4 }, ojG);
  T(ojG, 0, -176, 'THE OVERJUSTIFICATION EFFECT', { size: 25, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  T(ojG, 0, -144, 'Lepper, Greene & Nisbett (1973) · Deci (1971) — Nursery Felt-Tip Drawing', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const ojBox = (y, num, title, sub, fill, stroke, tcol) => {
    const bg = G(ojG); tr(bg, 0, y);
    E('rect', { x: -320, y: -42, width: 640, height: 84, rx: 14, fill, stroke, 'stroke-width': 3 }, bg);
    E('circle', { cx: -278, cy: 0, r: 22, fill: stroke }, bg);
    T(bg, -278, 8, num, { size: 22, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(bg, -236, -6, title, { size: 21, weight: 800, fill: tcol });
    T(bg, -236, 24, sub, { size: 17, weight: 700, fill: '#E2E8F0', font: FB });
    return bg;
  };
  const oj1 = ojBox(-74, '1', 'High Intrinsic Joy', 'Children already love drawing — “because I love it”', 'rgba(34,197,94,0.16)', PSY.emerald, '#56D69B');
  const oj2 = ojBox(36, '2', 'Expected Tangible Prize Offered', 'Promised shiny “Good Player Award” → “because I get a certificate”', 'rgba(245,183,49,0.16)', PSY.gold, '#FFE45C');
  const oj3 = ojBox(146, '3', 'Prize Removed → Interest Crowded Out!', 'Two weeks later with no prize: drew roughly HALF as much!', 'rgba(255,107,107,0.18)', PSY.bad, '#FCA5A5');
  const oja1 = arrow(ojG, 0, -30, 0, -8, { color: '#FDBA74', width: 4, head: 11 });
  const oja2 = arrow(ojG, 0, 80, 0, 102, { color: PSY.bad, width: 4, head: 11 });

  // 6. Praise vs Tangible Rewards Compare
  const cPraise = psyCompare(d.fg, {
    title: 'EXPECTED TANGIBLE PRIZE',
    col: PSY.bad,
    body: '• Feels controlling on hobbies you already love\n• Shifts attribution outward → **overjustification**\n• Save tokens for **initially dull** tasks!',
  }, {
    title: 'VERBAL PRAISE & SURPRISE',
    col: PSY.good,
    body: '• Sincere effort-focused **verbal praise**\n• Informational feedback boosts **competence**\n• **Unexpected** rewards protect intrinsic drive!',
  }, { w: 750 });

  // 7. Stat Worked Maths Card (BOTH calculations from guide.ts!)
  const cMaths = psySteps(d.fg, 'CIE 0266 PERCENTAGE CALCULATIONS', [
    ['VOUCHERS', 'Baseline **8** → Term 1 **12** → Term 2 **5**'],
    ['DROP %', '(8 − 5) ÷ 8 × 100 = **37.5% drop**'],
    ['LATENCY', 'Baseline **5.0 s** → Token Phase **1.8 s**'],
    ['SPEED-UP', '(5.0 − 1.8) ÷ 5.0 × 100 = **64% faster**'],
  ], { w: 740, stroke: PSY.gold });

  // 8. Boniecki & Moore Evaluation
  const cEval = psyCompare(d.fg, {
    title: 'STRENGTHS (BONIECKI 2003)',
    col: PSY.good,
    body: '• Real lecture **field experiment** (high realism)\n• **A-B-A reversal** proves immediate operant control\n• Bridges timing gap to distant exams',
  }, {
    title: 'LIMITATIONS',
    col: PSY.bad,
    body: '• **Phase A2** drop exposes **reward dependency**\n• Return to baseline = **extinction** (not below baseline)\n• US undergrad sample limits generalisability',
  }, { w: 750 });

  d.shot(0, { set: 'stage', cast: { dr_kerr: { x: 195, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('operant') - 0.05, { set: 'room', cast: { hippo: { x: 200, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('bmproc') - 0.05, { set: 'room', cast: { tara: { x: 200, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('bmres') - 0.05, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.95, mood: 'smug' } } })
    .shot(at('overjust') - 0.05, { set: 'stage', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('praise') - 0.05, { set: 'room', cast: { dr_kerr: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('maths') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'happy' } } })
    .shot(at('bmeval') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'deadpan' } } });

  d.pop(seeG, at('def') + 0.06, end('def') + 0.2, 765, 390);
  d.pop(cOper, at('operant') + 0.06, end('operant') + 0.2, 765, 380);
  d.pop(cBMProc, at('bmproc') + 0.06, end('bmproc') + 0.2, 765, 375);
  d.pop(abaG, at('bmres') + 0.06, end('bmres') + 0.22, 765, 390);
  d.pop(ojG, at('overjust') + 0.06, end('overjust') + 0.22, 765, 390);
  d.pop(cPraise, at('praise') + 0.06, end('praise') + 0.2, 765, 385);
  d.pop(cMaths, at('maths') + 0.06, end('maths') + 0.2, 775, 385);
  d.pop(cEval, at('bmeval') + 0.06, end('bmeval') + 0.22, 775, 385);

  return t => {
    d.upd(t);
    if (t >= at('def') && t < at('operant')) {
      const ang = Math.sin((t - at('def')) * 1.4) * 7.5;
      tr(beam, 0, 10, 1, ang);
      tr(panL, -210, -70, 1, -ang);
      tr(panR, 210, -70, 1, -ang);
    }
    if (t >= at('operant') && t < at('bmproc')) {
      const p = clamp((t - at('operant')) / Math.max(0.1, end('operant') - at('operant')));
      cOper.step(1 + p * 2.6);
    }
    if (t >= at('bmres') && t < at('overjust')) {
      const pDraw = P(t, at('bmres') + 0.12, Math.max(2.2, (end('bmres') - at('bmres')) * 0.78), ease);
      abaPath.setAttribute('stroke-dashoffset', (1 - pDraw).toFixed(4));
      abaDots.forEach((dot, i) => op(dot, clamp((pDraw * abaDots.length - i) * 2)));
      op(bSurge, P(t, mid('bmres', 0.36), 0.35, ease));
      op(bBack, P(t, mid('bmres', 0.74), 0.35, ease));
    }
    if (t >= at('overjust') && t < at('praise')) {
      op(oj1, P(t, at('overjust') + 0.1, 0.35, ease));
      op(oja1, P(t, mid('overjust', 0.28), 0.3, ease));
      op(oj2, P(t, mid('overjust', 0.32), 0.35, ease));
      op(oja2, P(t, mid('overjust', 0.62), 0.3, ease));
      op(oj3, P(t, mid('overjust', 0.66), 0.35, ease));
    }
    if (t >= at('maths') && t < at('bmeval')) {
      const p = clamp((t - at('maths')) / Math.max(0.1, end('maths') - at('maths')));
      cMaths.step(1 + p * 4.5);
    }
  };
});
