/* Scene 3: Self-Determination Theory (Deci & Ryan, 1985, 2000) & Calvo et al. (2010).
   Bespoke animated showpieces: (1) Animated SDT Continuum + ARC of Intrinsic Fire Nutrient Engine;
   (2) Animated Calvo et al. (2010) 1-Year Longitudinal Predictor Diagram (492 Spanish male footballers -> Persisters vs Dropouts). */
scene('sdt', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.add('stage', psyStageBg(d.bg));
  d.who('dr_kerr'); d.who('hippo'); d.who('tara'); d.who('stat'); d.who('ethics');

  // 1. Bespoke Animated SDT Continuum + ARC Nutrient Engine
  const sdtG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.accent, 'stroke-width': 4 }, sdtG);
  T(sdtG, 0, -182, 'SELF-DETERMINATION THEORY (DECI & RYAN, 1985/2000)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top strip: Self-Determination Continuum
  const contG = G(sdtG); tr(contG, 0, -108);
  const cBox = (cx, lbl, sub, fill, stroke, col) => {
    const b = G(contG); tr(b, cx, 0);
    E('rect', { x: -102, y: -38, width: 204, height: 76, rx: 12, fill, stroke, 'stroke-width': 3 }, b);
    T(b, 0, -6, lbl, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(b, 0, 20, sub, { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return b;
  };
  const cb1 = cBox(-232, 'AMOTIVATION', 'Zero intention / value', 'rgba(239,68,68,0.2)', PSY.bad, '#FCA5A5');
  const cb2 = cBox(0, 'CONTROLLED', 'Rewards, fear or guilt', 'rgba(245,183,49,0.2)', PSY.gold, '#FFE45C');
  const cb3 = cBox(232, 'AUTONOMOUS', 'Full endorsement / joy', 'rgba(34,197,94,0.22)', PSY.emerald, '#56D69B');
  arrow(contG, -126, 0, -106, 0, { color: '#94A3B8', width: 3.5, head: 10 });
  arrow(contG, 106, 0, 126, 0, { color: '#94A3B8', width: 3.5, head: 10 });

  // Bottom 3 Nutrient Cards: ARC of Intrinsic Fire
  const arcG = G(sdtG); tr(arcG, 0, 62);
  T(arcG, 0, -90, 'ARC OF INTRINSIC FIRE — THREE INNATE PSYCHOLOGICAL NEEDS', { size: 18, weight: 800, anchor: 'middle', fill: '#C084FC' });
  const needBox = (cx, letter, title, l1, l2, fill, stroke, col) => {
    const ng = G(arcG); tr(ng, cx, 10);
    const hl = E('rect', { x: -112, y: -82, width: 224, height: 164, rx: 16, fill: 'none', stroke: '#FFE45C', 'stroke-width': 5, opacity: 0 }, ng);
    E('rect', { x: -106, y: -76, width: 212, height: 152, rx: 14, fill, stroke, 'stroke-width': 3 }, ng);
    E('circle', { cx: 0, cy: -42, r: 22, fill: stroke }, ng);
    T(ng, 0, -34, letter, { size: 24, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(ng, 0, 6, title, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(ng, 0, 34, l1, { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    T(ng, 0, 56, l2, { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
    ng.hl = hl;
    return ng;
  };
  const nA = needBox(-232, 'A', 'AUTONOMY', 'Choice & ownership', 'NOT “working alone”!', 'rgba(56,189,248,0.18)', PSY.sky, '#7DD3FC');
  const nR = needBox(0, 'R', 'RELATEDNESS', 'Warm connection', '& team belonging', 'rgba(244,114,182,0.18)', '#EC4899', '#F9A8D4');
  const nC = needBox(232, 'C', 'COMPETENCE', 'Optimal challenge', '& mastery feedback', 'rgba(34,197,94,0.18)', PSY.emerald, '#86EFAC');

  T(sdtG, 0, 196, 'Starving ANY one nutrient stunts autonomous motivation (even if the other two are met)!', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 2. Coach X vs Coach Y Compare
  const cCoach = psyCompare(d.fg, {
    title: 'COACH X (THWARTING)',
    col: PSY.bad,
    body: '• Dictates every pass & yells at errors\n• Benchmarks players against rivals\n• Crushes ARC → **35% quit** by next season!',
  }, {
    title: 'COACH Y (SUPPORTIVE)',
    col: PSY.good,
    body: '• Explains rationales & co-designs drills (**A**)\n• Praises technical progress (**C**)\n• Builds warm team camaraderie (**R**)',
  }, { w: 750 });

  // 3. Calvo et al. (2010) Procedure Card
  const cCalvoP = psyCard(d.fg, '**COMPULSORY STUDY — CALVO ET AL. (2010)**\n• **Sample:** **492 Spanish male adolescent footballers** (aged **13–17**)\n• **Method:** Validated self-report questionnaires on **SDT needs** & motivation\n• **1-Year Follow-Up:** Objective status — **persisters** vs **dropouts**', { w: 730, size: 26, stroke: PSY.sky, tab: 'NAMED STUDY', tabCol: '#0369A1', boldFill: '#FFE45C' });

  // 4. Bespoke Animated Calvo et al. (2010) Longitudinal Outcome Flow
  const calG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.emerald, 'stroke-width': 4 }, calG);
  T(calG, 0, -182, 'CALVO ET AL. (2010): 1-YEAR LONGITUDINAL PREDICTORS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left inputs
  const mkNode = (x, y, w, h, title, sub, fill, stroke, col) => {
    const g = G(calG); tr(g, x, y);
    E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 14, fill, stroke, 'stroke-width': 3 }, g);
    T(g, 0, sub ? -8 : 7, title, { size: 19, weight: 800, anchor: 'middle', fill: col });
    if (sub) T(g, 0, 18, sub, { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return g;
  };
  const cPersIn = mkNode(-215, -76, 255, 84, 'HIGH AUTONOMY &', 'HIGH RELATEDNESS', 'rgba(34,197,94,0.18)', PSY.emerald, '#86EFAC');
  const cPersMid = mkNode(45, -76, 210, 84, 'INTRINSIC /', 'AUTONOMOUS', 'rgba(16,185,129,0.22)', PSY.emerald, '#56D69B');
  const cPersOut = mkNode(268, -76, 160, 84, 'PERSISTED', 'Next season', 'rgba(34,197,94,0.32)', '#22C55E', '#FFFFFF');
  const aP1 = arrow(calG, -84, -76, -62, -76, { color: PSY.emerald, width: 4, head: 11 });
  const aP2 = arrow(calG, 152, -76, 186, -76, { color: PSY.emerald, width: 4, head: 11 });

  const cDropIn = mkNode(-215, 58, 255, 84, 'LOW AUTONOMY &', 'LOW RELATEDNESS', 'rgba(239,68,68,0.18)', PSY.bad, '#FCA5A5');
  const cDropMid = mkNode(45, 58, 210, 84, 'AMOTIVATION &', 'EXTERNAL REG.', 'rgba(239,68,68,0.24)', PSY.bad, '#FCA5A5');
  const cDropOut = mkNode(268, 58, 160, 84, 'DROPPED OUT', 'Quit sport', 'rgba(220,38,38,0.38)', '#EF4444', '#FFFFFF');
  const aD1 = arrow(calG, -84, 58, -62, 58, { color: PSY.bad, width: 4, head: 11 });
  const aD2 = arrow(calG, 152, 58, 186, 58, { color: PSY.bad, width: 4, head: 11 });

  const compNote = G(calG); tr(compNote, 0, 166);
  E('rect', { x: -340, y: -32, width: 680, height: 64, rx: 14, fill: 'rgba(245,183,49,0.18)', stroke: PSY.gold, 'stroke-width': 2.5 }, compNote);
  T(compNote, 0, -2, 'KEY EXAM DETAIL: Perceived COMPETENCE did NOT predict persistence!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(compNote, 0, 22, 'Skilful teens still quit when autonomy & team belonging are thwarted!', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 5. Mei Worked Example Card
  const cMei = psySteps(d.fg, 'WORKED EXAMPLE: MEI QUITS SCHOOL ORCHESTRA', [
    ['C: SKILL', 'Skilful violinist & top grades — **MET ✓**'],
    ['A: CHOICE', 'Conductor picks every piece — **THWARTED ✗**'],
    ['R: TEAM', 'Nobody talks to her on breaks — **THWARTED ✗**'],
  ], { w: 740, stroke: PSY.rose });

  // 6. SDT & Calvo Evaluation
  const cEval = psyCompare(d.fg, {
    title: 'STRENGTHS (CALVO 2010)',
    col: PSY.good,
    body: '• **12-month longitudinal**: proves temporal order\n• Real youth leagues = high **ecological relevance**\n• Objective dropout + 3 practical levers',
  }, {
    title: 'LIMITATIONS',
    col: PSY.bad,
    body: '• **Non-experimental** (cannot force quitting)\n• **Androcentric**: Spanish teenage boys in 1 sport\n• Questionnaires risk **social desirability bias**',
  }, { w: 750 });

  d.shot(0, { set: 'stage', cast: { dr_kerr: { x: 195, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('arc') - 0.05, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('coach') - 0.05, { set: 'room', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('calvop') - 0.05, { set: 'room', cast: { dr_kerr: { x: 195, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('calvor') - 0.05, { set: 'stage', cast: { stat: { x: 195, y: 465, s: 0.95, mood: 'smug' } } })
    .shot(at('mei') - 0.05, { set: 'room', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'sad' } } })
    .shot(at('sdteval') - 0.05, { conf: 'ethics', cast: { ethics: { x: 245, y: 445, s: 1.0, mood: 'deadpan' } } });

  d.pop(sdtG, at('cont') + 0.06, end('arc') + 0.22, 765, 390);
  d.pop(cCoach, at('coach') + 0.06, end('coach') + 0.2, 765, 385);
  d.pop(cCalvoP, at('calvop') + 0.06, end('calvop') + 0.2, 765, 375);
  d.pop(calG, at('calvor') + 0.06, end('calvor') + 0.22, 765, 390);
  d.pop(cMei, at('mei') + 0.06, end('mei') + 0.2, 765, 380);
  d.pop(cEval, at('sdteval') + 0.06, end('sdteval') + 0.22, 775, 385);

  return t => {
    d.upd(t);
    if (t >= at('cont') && t < at('coach')) {
      op(cb1, P(t, mid('cont', 0.2), 0.35, ease));
      op(cb2, P(t, mid('cont', 0.45), 0.35, ease));
      op(cb3, P(t, mid('cont', 0.7), 0.35, ease));
      const inArc = t >= at('arc');
      op(arcG, inArc ? P(t, at('arc') + 0.08, 0.35, ease) : 0.22);
      const pulse = 0.55 + 0.45 * wave(t, 0.9);
      op(nA.hl, inArc && t < mid('arc', 0.38) ? pulse : 0);
      op(nC.hl, inArc && t >= mid('arc', 0.38) && t < mid('arc', 0.72) ? pulse : 0);
      op(nR.hl, inArc && t >= mid('arc', 0.72) ? pulse : 0);
    }
    if (t >= at('calvor') && t < at('mei')) {
      const p1 = P(t, at('calvor') + 0.1, 0.6, ease);
      const p2 = P(t, mid('calvor', 0.32), 0.6, ease);
      op(cPersIn, p1); op(cDropIn, p1);
      aP1.set(p1); aD1.set(p1);
      op(cPersMid, p2); op(cDropMid, p2);
      aP2.set(p2); aD2.set(p2);
      op(cPersOut, P(t, mid('calvor', 0.55), 0.45, ease));
      op(cDropOut, P(t, mid('calvor', 0.55), 0.45, ease));
      op(compNote, P(t, mid('calvor', 0.42), 0.4, ease));
    }
    if (t >= at('mei') && t < at('sdteval')) {
      const p = clamp((t - at('mei')) / Math.max(0.1, end('mei') - at('mei')));
      cMei.step(1 + p * 2.6);
    }
  };
});
