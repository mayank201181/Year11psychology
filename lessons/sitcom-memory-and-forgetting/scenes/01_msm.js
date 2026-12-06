/* Scene 1: Multi-Store Model (Atkinson & Shiffrin, 1968) & Murdock (1962) Serial Position Effect.
   Bespoke animated showpieces: (1) Interactive 3-store MSM Flow with animated rehearsal loop, glowing transfer packets
   and red loss exits; (2) Animated Murdock U-shaped Serial Position Curve that flattens its Recency tail under
   Glanzer & Cunitz's (1966) 30-second counting distractor! */
scene('msm', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.add('stage', psyStageBg(d.bg));
  d.who('dr_kerr'); d.who('hippo'); d.who('tara'); d.who('stat');

  // 1. Three stages steps card
  const cStages = psySteps(d.fg, 'THREE SEQUENTIAL STAGES OF MEMORY', [
    ['ENCODING', 'Visual, **acoustic**, **semantic**, or motor code'],
    ['STORAGE', 'Held by **capacity** (how much) & **duration**'],
    ['RETRIEVAL', '**Free recall**, **cued recall**, or **recognition**'],
  ], { w: 740, stroke: PSY.accent });

  // 2. Bespoke Animated Multi-Store Model Flow (Atkinson & Shiffrin, 1968)
  const msmG = G(d.fg);
  E('rect', { x: -375, y: -220, width: 750, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.accent, 'stroke-width': 4 }, msmG);
  T(msmG, 0, -176, 'MULTI-STORE MODEL (ATKINSON & SHIFFRIN, 1968)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const makeStore = (cx, title, l1, l2, l3, stroke, fill) => {
    const sg = G(msmG); tr(sg, cx, -18);
    const hl = E('rect', { x: -88, y: -88, width: 176, height: 176, rx: 18, fill: 'none', stroke: '#FFE45C', 'stroke-width': 6, opacity: 0 }, sg);
    E('rect', { x: -82, y: -82, width: 164, height: 164, rx: 14, fill, stroke, 'stroke-width': 3.5 }, sg);
    T(sg, 0, -48, title, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(sg, 0, -10, l1, { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
    T(sg, 0, 22, l2, { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    T(sg, 0, 54, l3, { size: 15.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
    sg.hl = hl;
    return sg;
  };
  const bSR = makeStore(-262, 'SENSORY REG.', 'Iconic ~0.5 s', 'Echoic ~2 s', 'Raw · <1–2 s', PSY.sky, 'rgba(56,189,248,0.16)');
  const bSTM = makeStore(0, 'STM', 'Acoustic', '7 ± 2 chunks', '18–30 seconds', PSY.gold, 'rgba(245,183,49,0.16)');
  const bLTM = makeStore(262, 'LTM', 'Semantic', 'Unlimited', 'Up to lifetime', PSY.emerald, 'rgba(34,197,94,0.16)');

  // Arrows between stores
  const aAtt = arrow(msmG, -176, -18, -86, -18, { color: PSY.sky, width: 4.5, head: 14 });
  T(msmG, -131, -34, 'Attention', { size: 14.5, weight: 800, anchor: 'middle', fill: PSY.sky });
  const aReh = arrow(msmG, 86, -34, 176, -34, { color: PSY.emerald, width: 4.5, head: 14 });
  T(msmG, 131, -50, 'Rehearsal', { size: 14.5, weight: 800, anchor: 'middle', fill: PSY.emerald });
  const aRet = arrow(msmG, 176, 4, 86, 4, { color: '#CBD5E1', width: 3.5, head: 12 });
  T(msmG, 131, 28, 'Retrieval', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Maintenance rehearsal loop over STM
  const loopPath = E('path', { d: 'M-36,-102 C-36,-152 36,-152 36,-102', fill: 'none', stroke: PSY.gold, 'stroke-width': 4, 'stroke-linecap': 'round' }, msmG);
  E('polygon', { points: '36,-100 28,-112 44,-110', fill: PSY.gold }, msmG);
  T(msmG, 0, -144, 'Maintenance loop', { size: 16, weight: 800, anchor: 'middle', fill: PSY.gold });

  // Glowing animated memory packet
  const pkt = E('circle', { r: 9, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2.5 }, msmG);

  // Red loss arrows downward
  const loss = (cx, lbl) => {
    arrow(msmG, cx, 68, cx, 122, { color: PSY.bad, width: 3.5, head: 11 });
    T(msmG, cx, 148, lbl, { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  };
  loss(-262, 'Decay');
  loss(0, 'Displacement / Decay');
  loss(262, 'Interference / Cues');

  // Chunking banner at bottom (lights up during STM beat)
  const chunkBar = G(msmG); tr(chunkBar, 0, 188);
  E('rect', { x: -330, y: -20, width: 660, height: 40, rx: 10, fill: 'rgba(245,183,49,0.18)', stroke: PSY.gold, 'stroke-width': 2 }, chunkBar);
  T(chunkBar, 0, 7, 'Chunking (Miller, 1956):  16 digits → 4 chunks  (4532 · 8910 · 2027 · 1968)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 3. Murdock (1962) Procedure Card
  const cMurd = psyCard(d.fg, '**COMPULSORY STUDY — MURDOCK (1962)**\n• **Sample:** 103 psychology students\n• **Procedure:** Heard **10–40 unrelated words** at **1–2 s/word**\n• **Task:** **90 seconds** immediate **free recall** in any order', { w: 720, size: 28, stroke: PSY.sky, tab: 'NAMED STUDY', tabCol: '#0369A1', boldFill: '#FFE45C' });

  // 4. Bespoke Animated Serial Position Curve (Murdock 1962 + Glanzer & Cunitz 1966)
  const spG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.rose, 'stroke-width': 4 }, spG);
  const spTitle = T(spG, 0, -182, 'MURDOCK (1962): SERIAL POSITION CURVE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes
  E('line', { x1: -280, y1: 115, x2: 300, y2: 115, stroke: '#94A3B8', 'stroke-width': 3 }, spG);
  E('line', { x1: -280, y1: 115, x2: -280, y2: -135, stroke: '#94A3B8', 'stroke-width': 3 }, spG);
  T(spG, -298, -118, '90%', { size: 17, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  T(spG, -298, -8, '50%', { size: 17, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  T(spG, -298, 108, '10%', { size: 17, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  T(spG, 10, 152, 'Word Position in List  (Word 1 → Word 20)', { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // U-shaped baseline curve (immediate recall)
  const uPts = [[-255, -82], [-185, -35], [-100, 62], [10, 74], [120, 62], [205, -30], [275, -108]];
  const uCurve = E('path', { d: openPath(uPts), fill: 'none', stroke: '#F472B6', 'stroke-width': 6, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, spG);

  // Flattened curve after 30s distractor (Glanzer & Cunitz, 1966)
  const dPts = [[-255, -82], [-185, -35], [-100, 62], [10, 74], [120, 72], [205, 76], [275, 74]];
  const dCurve = E('path', { d: openPath(dPts), fill: 'none', stroke: PSY.sky, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-dasharray': '12 8' }, spG);

  // Region badges
  const bPri = chip(spG, 'PRIMACY (~70%+ · LTM)', { size: 18, fill: 'rgba(34,197,94,0.22)', stroke: PSY.emerald, sw: 2.5, color: '#56D69B' });
  tr(bPri, -165, -125);
  const bMid = chip(spG, 'MIDDLE (~20–30% · Displaced)', { size: 18, fill: 'rgba(255,107,107,0.2)', stroke: PSY.bad, sw: 2.5, color: '#FCA5A5' });
  tr(bMid, 10, 22);
  const bRec = chip(spG, 'RECENCY (~80%+ · STM)', { size: 18, fill: 'rgba(245,183,49,0.22)', stroke: PSY.gold, sw: 2.5, color: '#FFE45C' });
  tr(bRec, 195, -135);

  const distBanner = G(spG); tr(distBanner, 0, 192);
  E('rect', { x: -350, y: -22, width: 700, height: 44, rx: 12, fill: 'rgba(56,189,248,0.2)', stroke: PSY.sky, 'stroke-width': 2.5 }, distBanner);
  T(distBanner, 0, 7, 'Glanzer & Cunitz (1966): 30 s counting clears STM → Recency GONE, Primacy SAFE!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  // 5. Stat Worked Example Calculation
  const cCalc = psySteps(d.fg, 'MURDOCK REPLICATION MATHS (25 STUDENTS)', [
    ['WORD 1', '19 ÷ 25 × 100 = **76%**  (Primacy · LTM)'],
    ['WORD 11', '6 ÷ 25 × 100 = **24%**  (Middle · Displaced)'],
    ['GAP', '76% − 24% = **52 percentage points**'],
    ['WORD 20', '22 ÷ 25 × 100 = **88%**  (Recency · STM)'],
  ], { w: 740, stroke: PSY.gold });

  // 6. Evaluation compare card
  const cEval = psyCompare(d.fg, {
    title: 'STRENGTHS (MSM & MURDOCK)',
    col: PSY.good,
    body: '• High **internal validity** & **standardisation**\n• Fixed speed, objective recall scores\n• Replicable U-curve; backed by **Glanzer & Cunitz** & **H.M.**',
  }, {
    title: 'LIMITATIONS',
    col: PSY.bad,
    body: '• Low **ecological validity** & **mundane realism** (word lists)\n• Unrepresentative **student sample**\n• Oversimplifies STM & LTM into unitary boxes',
  }, { w: 750 });

  d.shot(0, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('sr') - 0.05, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('ltm') - 0.05, { set: 'stage', cast: { dr_kerr: { x: 195, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('murdock') - 0.05, { set: 'room', cast: { tara: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('curve') - 0.05, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('distract') - 0.05, { set: 'stage', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('calc') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'happy' } } })
    .shot(at('eval') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'deadpan' } } });

  d.pop(cStages, at('stages') + 0.06, end('stages') + 0.2, 765, 375);
  d.pop(msmG, at('sr') + 0.05, end('ltm') + 0.22, 765, 390);
  d.pop(cMurd, at('murdock') + 0.08, end('murdock') + 0.2, 765, 370);
  d.pop(spG, at('curve') + 0.06, end('distract') + 0.22, 765, 390);
  d.pop(cCalc, at('calc') + 0.08, end('calc') + 0.2, 775, 385);
  d.pop(cEval, at('eval') + 0.08, end('eval') + 0.22, 775, 385);

  return t => {
    d.upd(t);
    if (t >= at('stages') && t < at('sr')) {
      const p = clamp((t - at('stages')) / Math.max(0.1, end('stages') - at('stages')));
      cStages.step(1 + p * 2.6);
    }
    if (t >= at('sr') && t < at('murdock')) {
      const isSR = t < at('stm'), isSTM = t >= at('stm') && t < at('ltm'), isLTM = t >= at('ltm');
      op(bSR.hl, isSR ? 0.65 + 0.35 * wave(t, 1.0) : 0);
      op(bSTM.hl, isSTM ? 0.65 + 0.35 * wave(t, 1.0) : 0);
      op(bLTM.hl, isLTM ? 0.65 + 0.35 * wave(t, 1.0) : 0);
      op(chunkBar, isSTM ? P(t, mid('stm', 0.45), 0.35, ease) : 0);
      op(loopPath, isSTM || isLTM ? 1 : 0.35);
      aAtt.set(P(t, mid('sr', 0.45), 0.6, ease));
      aReh.set(P(t, at('ltm') + 0.1, 0.6, ease));
      aRet.set(P(t, mid('ltm', 0.4), 0.6, ease));
      // Packet travels SR -> STM -> LTM
      let px = -262, py = -18;
      if (isSR) { const u = (t * 0.7) % 1; px = lerp(-262, -90, u); }
      else if (isSTM) { const ang = (t * 2.8) % TAU; px = Math.cos(ang) * 34; py = -115 + Math.sin(ang) * 20; }
      else { const u = (t * 0.65) % 1; px = lerp(0, 262, u); py = -34; }
      tr(pkt, px, py);
    }
    if (t >= at('curve') && t < at('calc')) {
      const drawP = P(t, at('curve') + 0.15, 1.8, ease);
      uCurve.setAttribute('stroke-dashoffset', (1 - drawP).toFixed(4));
      op(bPri, P(t, mid('curve', 0.12), 0.35, ease));
      op(bRec, P(t, mid('curve', 0.45), 0.35, ease));
      op(bMid, P(t, mid('curve', 0.72), 0.35, ease));
      const dOn = P(t, at('distract') + 0.15, 0.55, ease);
      op(dCurve, dOn);
      op(distBanner, dOn);
      if (dOn > 0.2) {
        op(bRec, lerp(1, 0.28, dOn));
        setText(spTitle, 'GLANZER & CUNITZ (1966): 30 s DISTRACTOR EFFECT');
      } else {
        setText(spTitle, 'MURDOCK (1962): SERIAL POSITION CURVE');
      }
    }
    if (t >= at('calc') && t < at('eval')) {
      const p = clamp((t - at('calc')) / Math.max(0.1, end('calc') - at('calc')));
      cCalc.step(1 + p * 3.5);
    }
  };
});
