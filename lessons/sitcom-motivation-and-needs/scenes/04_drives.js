/* Scene 4: Hull's Biological Drive-Reduction Theory ('Push'), Cognitive Incentive Theory ('Pull'),
   Yerkes-Dodson Law (1908), and Psychodynamic Motivation / Nostalgia — Merchant et al. (2013, Study 3).
   Bespoke animated showpieces: (1) Animated Hull (1943) I-N-D-B-R Homeostatic Loop with travelling pulse;
   (2) Animated Yerkes-Dodson Inverted-U Optimal Arousal Curve with live sweeping performance marker;
   (3) Animated Merchant et al. (2013, Study 3) Nostalgia Marketing Pathway. */
scene('drives', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.add('stage', psyStageBg(d.bg));
  d.who('dr_kerr'); d.who('hippo'); d.who('tara'); d.who('stat'); d.who('ethics');

  // 1. Bespoke Animated Hull (1943) Homeostatic Loop (I-N-D-B-R)
  const hullG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.sky, 'stroke-width': 4 }, hullG);
  T(hullG, 0, -182, 'HULL (1943): DRIVE-REDUCTION LOOP (“PUSH”)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hullG, 0, -150, 'Homeostasis (37 °C · glucose · hydration)  ·  Mnemonic: I-N-D-B-R', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const hBox = (cx, cy, badge, title, sub, fill, stroke, col) => {
    const g = G(hullG); tr(g, cx, cy);
    E('rect', { x: -138, y: -50, width: 276, height: 100, rx: 14, fill, stroke, 'stroke-width': 3 }, g);
    E('circle', { cx: -108, cy: -22, r: 17, fill: stroke }, g);
    T(g, -108, -15, badge, { size: 18, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(g, -82, -15, title, { size: 18, weight: 800, fill: col });
    T(g, 0, 22, sub, { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return g;
  };
  hBox(-185, -62, 'N', '1. BIOLOGICAL NEED', 'Imbalance (cellular dehydration)', 'rgba(56,189,248,0.18)', PSY.sky, '#7DD3FC');
  hBox(185, -62, 'D', '2. INTERNAL DRIVE', 'Unpleasant tension (thirst)', 'rgba(245,183,49,0.18)', PSY.gold, '#FFE45C');
  hBox(185, 86, 'B', '3. BEHAVIOUR', 'Find & drink water', 'rgba(167,139,250,0.2)', PSY.accent, '#DDD6FE');
  hBox(-185, 86, 'R', '4. DRIVE REDUCTION', 'Homeostasis restored!', 'rgba(34,197,94,0.2)', PSY.emerald, '#86EFAC');

  arrow(hullG, -44, -62, 42, -62, { color: PSY.gold, width: 4.5, head: 13 });
  arrow(hullG, 185, -10, 185, 32, { color: PSY.accent, width: 4.5, head: 13 });
  arrow(hullG, 42, 86, -44, 86, { color: PSY.emerald, width: 4.5, head: 13 });
  arrow(hullG, -185, 34, -185, -8, { color: '#64748B', width: 3.5, head: 11 });

  // Pulsing dot cycling clockwise around loop
  const loopDot = E('circle', { r: 9, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2.5 }, hullG);
  E('rect', { x: -338, y: 156, width: 676, height: 48, rx: 12, fill: 'rgba(239,68,68,0.18)', stroke: PSY.bad, 'stroke-width': 2 }, hullG);
  T(hullG, 0, 187, 'NEED (objective bodily deficit)  ≠  DRIVE (psychological tension pushing action)!', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 2. Primary vs Secondary Drives Compare
  const cPrim = psyCompare(d.fg, {
    title: 'PRIMARY DRIVES (INNATE)',
    col: PSY.sky,
    body: '• Unlearned biological survival drives\n• **Hunger, thirst, sleep, pain avoidance**\n• Directly restore **homeostasis**',
  }, {
    title: 'SECONDARY (ACQUIRED)',
    col: PSY.gold,
    body: '• **Learned** via association with primary drives\n• **Money** & **exam grades**\n• Newborns do NOT innately crave cash!',
  }, { w: 750 });

  // 3. Rohan Worked Example (Refuting Hull!)
  const cRohan = psyCard(d.fg, '**WORKED EXAMPLE — ROHAN’S WEEKEND**\n• Saturday overtime for **cash bonuses** → learned **secondary drive**\n• Sunday **bungee jumping** (plus skydiving, rollercoasters, eating dessert when full) deliberately **RAISES** arousal with zero deficit!\n• Directly **refutes** Hull’s Drive-Reduction Theory!', { w: 730, size: 26, stroke: PSY.bad, tab: 'REFUTING HULL', tabCol: '#B91C1C', boldFill: '#FFE45C' });

  // 4. Bespoke Animated Yerkes-Dodson (1908) Inverted-U Curve + Incentive Theory
  const ydG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.gold, 'stroke-width': 4 }, ydG);
  T(ydG, 0, -184, 'INCENTIVE (“PULL”) & YERKES-DODSON LAW (1908)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ydG, 0, -154, 'Incentive Theory: bakery aroma pulls action without hunger · Optimal Arousal = Inverted-U', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Axes
  E('line', { x1: -285, y1: 108, x2: 295, y2: 108, stroke: '#94A3B8', 'stroke-width': 3 }, ydG);
  E('line', { x1: -285, y1: 108, x2: -285, y2: -118, stroke: '#94A3B8', 'stroke-width': 3 }, ydG);
  T(ydG, -298, -104, 'High', { size: 16, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  T(ydG, -298, 102, 'Low', { size: 16, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  T(ydG, 5, 142, 'Physiological Arousal  (Low  →  Moderate  →  High)', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Inverted-U quadratic curve: x from -250 to 260, peak at x = 5, y = -98
  const ydCurve = E('path', { d: 'M-250,96 Q5,-248 260,96', fill: 'none', stroke: '#F59E0B', 'stroke-width': 6, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, ydG);
  E('line', { x1: 5, y1: -76, x2: 5, y2: 108, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, ydG);

  const bLow = chip(ydG, 'BOREDOM (Low)', { size: 15.5, fill: 'rgba(15,23,42,0.92)', stroke: '#94A3B8', sw: 2, color: '#CBD5E1' });
  tr(bLow, -196, -58);
  const bPeak = chip(ydG, 'OPTIMAL PEAK', { size: 16.5, fill: 'rgba(15,23,42,0.92)', stroke: PSY.emerald, sw: 2.5, color: '#86EFAC' });
  tr(bPeak, 5, -108);
  const bHigh = chip(ydG, 'PANIC / CHOKE', { size: 15.5, fill: 'rgba(15,23,42,0.92)', stroke: PSY.bad, sw: 2.5, color: '#FCA5A5' });
  tr(bHigh, 206, -58);

  // Moving dot tracing the quadratic curve
  const ydDot = E('circle', { r: 10, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 3 }, ydG);
  E('rect', { x: -335, y: 160, width: 670, height: 44, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: PSY.gold, 'stroke-width': 2 }, ydG);
  T(ydG, 0, 189, 'Simple, practised skills tolerate higher arousal than complex tasks!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5. Psychodynamic Motivation & Nostalgia Card
  const cPsych = psyCard(d.fg, '**FREUD’S PSYCHODYNAMIC APPROACH & NOSTALGIA**\n• Behaviour guided by **unconscious wishes**, emotional conflicts & ego defences\n• **Nostalgia**: bittersweet, warm longing for an idealised personal past\n• Unconsciously buffers **anxiety, loneliness & existential threat**', { w: 720, size: 26, stroke: PSY.accent, tab: 'PSYCHODYNAMIC LENS', tabCol: '#7E22CE', boldFill: '#C084FC' });

  // 6. Merchant et al. (2013, Study 3) Procedure Card
  const cMerchP = psyCard(d.fg, '**COMPULSORY STUDY — MERCHANT ET AL. (2013, STUDY 3)**\n• **Sample:** **145 adult consumers** (male & female non-students, online panel)\n• **Method:** Each viewed **1 of 3 nostalgic print ads** (park, food, or TV channel)\n• **Rated:** Personal nostalgia (“I relived the event from my past”), emotions, attitudes & **purchase intentions**', { w: 740, size: 25, stroke: PSY.sky, tab: 'NAMED STUDY', tabCol: '#0369A1', boldFill: '#FFE45C' });

  // 7. Bespoke Animated Merchant et al. (2013) Nostalgia Pathway
  const merchG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.rose, 'stroke-width': 4 }, merchG);
  T(merchG, 0, -182, 'MERCHANT ET AL. (2013, STUDY 3): NOSTALGIA PATHWAY', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(merchG, 0, -150, 'Correlational questionnaire · NO non-nostalgic control advert · NOT subliminal flashing!', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const mBox = (cx, cy, w, h, title, sub, fill, stroke, col) => {
    const g = G(merchG); tr(g, cx, cy);
    E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 14, fill, stroke, 'stroke-width': 3 }, g);
    T(g, 0, sub ? -8 : 7, title, { size: 18, weight: 800, anchor: 'middle', fill: col });
    if (sub) T(g, 0, 18, sub, { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return g;
  };
  const m1 = mBox(-240, -56, 200, 88, 'EVOKED PERSONAL', 'NOSTALGIA', 'rgba(244,114,182,0.2)', '#EC4899', '#F9A8D4');
  const m2 = mBox(0, -56, 194, 88, 'WARMER AD', 'ATTITUDE', 'rgba(56,189,248,0.2)', PSY.sky, '#7DD3FC');
  const m3 = mBox(242, -56, 200, 88, 'BRAND ATTITUDE &', 'PURCHASE INTENT', 'rgba(34,197,94,0.24)', PSY.emerald, '#86EFAC');
  const ma1 = arrow(merchG, -136, -56, -100, -56, { color: '#F9A8D4', width: 4.5, head: 12 });
  const ma2 = arrow(merchG, 100, -56, 138, -56, { color: PSY.emerald, width: 4.5, head: 12 });

  const mNeg = mBox(0, 88, 430, 84, 'NEGATIVE EMOTIONS (e.g. SADNESS)', 'LOWERED attitude towards the advert!', 'rgba(239,68,68,0.22)', PSY.bad, '#FCA5A5');
  const maNeg = arrow(merchG, 0, 42, 0, -8, { color: PSY.bad, width: 4, head: 11 });

  E('rect', { x: -335, y: 154, width: 670, height: 48, rx: 12, fill: 'rgba(192,132,252,0.16)', stroke: PSY.accent, 'stroke-width': 2 }, merchG);
  T(merchG, 0, 184, 'Emotional past bonds shape consumer choices beyond rational cost-benefit maths!', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 8. Merchant Evaluation & Ethics
  const cMerchE = psyCompare(d.fg, {
    title: 'STRENGTHS (MERCHANT 2013)',
    col: PSY.good,
    body: '• Diverse **non-student adult** consumers (145)\n• Explains festive & heritage ad campaigns\n• Real print adverts (park, food, TV)',
  }, {
    title: 'LIMITS & ETHICS',
    col: PSY.bad,
    body: '• **Correlational** (no control ad) + intentions ≠ buying\n• Unconscious motives hard to **falsify**\n• **Ethical debate:** fast-food / gambling manipulation!',
  }, { w: 750 });

  d.shot(0, { set: 'stage', cast: { dr_kerr: { x: 195, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('primsec') - 0.05, { set: 'room', cast: { hippo: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('rohan') - 0.05, { set: 'room', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('yerkes') - 0.05, { set: 'stage', cast: { stat: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('psych') - 0.05, { set: 'room', cast: { dr_kerr: { x: 195, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('merchp') - 0.05, { set: 'room', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('merchr') - 0.05, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.95, mood: 'smug' } } })
    .shot(at('merche') - 0.05, { conf: 'ethics', cast: { ethics: { x: 245, y: 445, s: 1.0, mood: 'deadpan' } } });

  d.pop(hullG, at('hull') + 0.06, end('hull') + 0.22, 765, 390);
  d.pop(cPrim, at('primsec') + 0.06, end('primsec') + 0.2, 765, 385);
  d.pop(cRohan, at('rohan') + 0.06, end('rohan') + 0.2, 765, 380);
  d.pop(ydG, at('yerkes') + 0.06, end('yerkes') + 0.22, 765, 390);
  d.pop(cPsych, at('psych') + 0.06, end('psych') + 0.2, 765, 380);
  d.pop(cMerchP, at('merchp') + 0.06, end('merchp') + 0.2, 765, 380);
  d.pop(merchG, at('merchr') + 0.06, end('merchr') + 0.22, 765, 390);
  d.pop(cMerchE, at('merche') + 0.06, end('merche') + 0.22, 775, 385);

  return t => {
    d.upd(t);
    if (t >= at('hull') && t < at('primsec')) {
      const u = ((t - at('hull')) * 0.35) % 1;
      let lx, ly;
      if (u < 0.25) { lx = lerp(-185, 185, u * 4); ly = -62; }
      else if (u < 0.5) { lx = 185; ly = lerp(-62, 86, (u - 0.25) * 4); }
      else if (u < 0.75) { lx = lerp(185, -185, (u - 0.5) * 4); ly = 86; }
      else { lx = -185; ly = lerp(86, -62, (u - 0.75) * 4); }
      tr(loopDot, lx, ly);
    }
    if (t >= at('yerkes') && t < at('psych')) {
      const drawP = P(t, at('yerkes') + 0.12, 1.5, ease);
      ydCurve.setAttribute('stroke-dashoffset', (1 - drawP).toFixed(4));
      const u = clamp((t - mid('yerkes', 0.2)) / Math.max(0.2, end('yerkes') - mid('yerkes', 0.2)));
      // Quadratic Bezier point P0=(-250,96), P1=(5,-248), P2=(260,96)
      const qx = (1 - u) * (1 - u) * (-250) + 2 * (1 - u) * u * 5 + u * u * 260;
      const qy = (1 - u) * (1 - u) * 96 + 2 * (1 - u) * u * (-248) + u * u * 96;
      tr(ydDot, qx, qy);
      op(bLow, P(t, mid('yerkes', 0.14), 0.3, ease));
      op(bPeak, P(t, mid('yerkes', 0.34), 0.3, ease));
      op(bHigh, P(t, mid('yerkes', 0.54), 0.3, ease));
    }
    if (t >= at('merchr') && t < at('merche')) {
      op(m1, P(t, at('merchr') + 0.08, 0.3, ease));
      ma1.set(P(t, mid('merchr', 0.18), 0.35, ease));
      op(m2, P(t, mid('merchr', 0.24), 0.3, ease));
      ma2.set(P(t, mid('merchr', 0.36), 0.35, ease));
      op(m3, P(t, mid('merchr', 0.42), 0.3, ease));
      op(mNeg, P(t, mid('merchr', 0.54), 0.35, ease));
      maNeg.set(P(t, mid('merchr', 0.58), 0.35, ease));
    }
  };
});
