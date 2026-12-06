/* Scene 1: Variables, Operationalisation, Hypotheses & Experimental Controls.
   Bespoke animated showpiece: IV -> DV Causal Pipeline with Confounding Variable Ambush & Controls Shield! */
scene('variables', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.add('stage', psyStageBg(d.bg));
  d.who('dr_kerr'); d.who('stat'); d.who('tara'); d.who('hippo');

  // 1. Bespoke Animated IV -> DV Causal Pipeline + Operationalisation + Confounding Ambush + Controls Shield
  const pipeG = G(d.fg);
  E('rect', { x: -375, y: -222, width: 750, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.sky, 'stroke-width': 4 }, pipeG);
  const pipeTitle = T(pipeG, 0, -178, 'EXPERIMENTAL CAUSAL PIPELINE: IV → DV', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // IV Box (left) & DV Box (right)
  const ivBox = G(pipeG); tr(ivBox, -238, -82);
  E('rect', { x: -116, y: -66, width: 232, height: 132, rx: 16, fill: 'rgba(56,189,248,0.18)', stroke: PSY.sky, 'stroke-width': 3.5 }, ivBox);
  T(ivBox, 0, -34, 'INDEPENDENT (IV)', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(ivBox, 0, -4, 'Manipulated by', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(ivBox, 0, 18, 'researcher', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const ivVague = T(ivBox, 0, 48, '"caffeine"', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const ivStrike = strike(ivBox, -56, 42, 56, PSY.bad);

  const dvBox = G(pipeG); tr(dvBox, 238, -82);
  E('rect', { x: -116, y: -66, width: 232, height: 132, rx: 16, fill: 'rgba(34,197,94,0.18)', stroke: PSY.emerald, 'stroke-width': 3.5 }, dvBox);
  T(dvBox, 0, -34, 'DEPENDENT (DV)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(dvBox, 0, -4, 'Measured', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(dvBox, 0, 18, 'outcome', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const dvVague = T(dvBox, 0, 48, '"memory"', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const dvStrike = strike(dvBox, -56, 42, 56, PSY.bad);

  // Operationalised upgrade chips tucked tightly below IV and DV
  const ivOp = G(pipeG); tr(ivOp, -238, 18);
  E('rect', { x: -120, y: -24, width: 240, height: 48, rx: 12, fill: 'rgba(56,189,248,0.22)', stroke: PSY.sky, 'stroke-width': 2.5 }, ivOp);
  T(ivOp, 0, -3, '150 mg caffeine vs', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ivOp, 0, 16, '150 ml plain water', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  const dvOp = G(pipeG); tr(dvOp, 238, 18);
  E('rect', { x: -120, y: -24, width: 240, height: 48, rx: 12, fill: 'rgba(34,197,94,0.22)', stroke: PSY.emerald, 'stroke-width': 2.5 }, dvOp);
  T(dvOp, 0, -3, 'Words recalled / 20', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(dvOp, 0, 16, 'after 2 minutes', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Main Cause-and-Effect arrow IV -> DV
  const causeArr = arrow(pipeG, -118, -82, 118, -82, { color: PSY.gold, width: 6, head: 18 });
  T(pipeG, 0, -102, 'Cause & Effect', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pkt = E('circle', { r: 8, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2 }, pipeG);

  // Extraneous & Confounding Ambush panel at bottom
  const evBox = G(pipeG); tr(evBox, 0, 164);
  const evRect = E('rect', { x: -338, y: -38, width: 676, height: 76, rx: 14, fill: 'rgba(239,68,68,0.2)', stroke: PSY.bad, 'stroke-width': 3 }, evBox);
  const evHead = T(evBox, 0, -8, 'EXTRANEOUS → CONFOUNDING AMBUSH!', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(evBox, 0, 20, 'Situational (noise, instructions) · Participant (IQ, fatigue)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Red ambush arrows attacking the IV -> DV link
  const amb1 = arrow(pipeG, -68, 122, -42, -66, { color: PSY.bad, width: 4.5, head: 14 });
  const amb2 = arrow(pipeG, 0, 122, 0, -66, { color: PSY.bad, width: 4.5, head: 14 });
  const amb3 = arrow(pipeG, 68, 122, 42, -66, { color: PSY.bad, width: 4.5, head: 14 });

  // Golden Controls Shield slamming cleanly below ivOp/dvOp and above evBox (zero overlap!)
  const shieldG = G(pipeG); tr(shieldG, 0, 82);
  E('rect', { x: -245, y: -28, width: 490, height: 56, rx: 14, fill: 'rgba(245,183,49,0.96)', stroke: '#FFFFFF', 'stroke-width': 3.5 }, shieldG);
  T(shieldG, 0, -3, 'BLOCKED BY CONTROLS ✓', { size: 21, weight: 800, anchor: 'middle', fill: '#161026' });
  T(shieldG, 0, 19, 'Standardisation (identical rules) · Randomisation (chance)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#1E293B', font: FB });

  // 2. Hypotheses Ladder (hyp1 + hyp2)
  const cHyp = psySteps(d.fg, 'THREE TYPES OF HYPOTHESES (OPERATIONALISED!)', [
    ['DIRECTIONAL', 'Silence > 70 dB music (score / 25, 15 min)'],
    ['NON-DIR.', 'Predicts **a difference** (no direction)'],
    ['NULL', '**No significant difference** (due to **chance**)'],
  ], { w: 750, stroke: PSY.accent });
  const noProve = chip(d.fg, 'EXAM RULE: Never write "cause" or "prove"!', { size: 22, fill: '#991B1B', stroke: '#FCA5A5', sw: 2.5, color: '#FFFFFF' });

  // 3. Demand Characteristics vs Investigator Effects (bias)
  const cBias = psyCompare(d.fg, {
    title: 'DEMAND CHARACTERISTICS',
    col: PSY.bad,
    body: '• **Participants** guess the aim & alter behaviour\n• Try to help (**please-you**) or sabotage (**screw-you**)\n• Threatens **internal validity**',
  }, {
    title: 'INVESTIGATOR EFFECTS',
    col: PSY.gold,
    body: '• **Researcher** gives unconscious cues\n• Tone of voice, smiling, body language, prompts\n• Biases performance & recording',
  }, { w: 750 });

  // 4. Single-Blind vs Double-Blind (ctrl2)
  const cBlind = psyCompare(d.fg, {
    title: 'SINGLE-BLIND',
    col: PSY.sky,
    body: '• **Participants** do not know their condition (e.g. caffeine vs placebo)\n• Curbs **demand characteristics**\n• Researcher still knows condition',
  }, {
    title: 'DOUBLE-BLIND',
    col: PSY.good,
    body: '• **Neither** participants **nor** experimenter knows who gets what\n• Blocks **BOTH** demand characteristics & investigator effects!',
  }, { w: 750 });

  d.shot(0, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('oper') - 0.05, { set: 'stage', cast: { stat: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('hyp1') - 0.05, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('hyp2') - 0.05, { set: 'room', cast: { tara: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('evcv') - 0.05, { set: 'stage', cast: { stat: { x: 205, y: 465, s: 0.96, mood: 'shock' } } })
    .shot(at('bias') - 0.05, { conf: 'hippo', cast: { hippo: { x: 245, y: 445, s: 1.0, mood: 'annoyed' } } })
    .shot(at('ctrl1') - 0.05, { set: 'stage', cast: { dr_kerr: { x: 205, y: 495, s: 0.94, mood: 'smug' } } })
    .shot(at('ctrl2') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'happy' } } });

  d.shake(mid('evcv', 0.55), 7);
  d.shake(mid('ctrl1', 0.15), 6);

  d.pop(pipeG, at('ivdv') + 0.05, end('oper') + 0.2, 770, 395);
  d.pop(cHyp, at('hyp1') + 0.06, end('hyp2') + 0.22, 770, 360);
  d.pop(noProve, mid('hyp2', 0.55), end('hyp2') + 0.22, 770, 565);
  // Reuse pipeG for evcv and ctrl1 manually via wrapper visibility inside render
  d.pop(cBias, at('bias') + 0.06, end('bias') + 0.2, 770, 390);
  d.pop(cBlind, at('ctrl2') + 0.06, end('ctrl2') + 0.22, 770, 390);

  return t => {
    d.upd(t);
    const inPipe1 = t >= at('ivdv') && t < at('hyp1') - 0.02;
    const inEv = t >= at('evcv') - 0.02 && t < at('bias') - 0.02;
    const inCtrl = t >= at('ctrl1') - 0.02 && t < at('ctrl2') - 0.02;
    if (inEv || inCtrl) {
      const t0 = inEv ? at('evcv') : at('ctrl1');
      const t1 = inEv ? end('evcv') + 0.2 : end('ctrl1') + 0.2;
      psyOut(pipeG, t, t0 + 0.05, t1, 770, 395);
    }
    if (inPipe1 || inEv || inCtrl) {
      causeArr.set(inPipe1 ? P(t, at('ivdv') + 0.2, 0.7, ease) : 1);
      const u = (t * 0.75) % 1;
      tr(pkt, lerp(-112, 108, u), -82);
      op(pkt, inEv ? 0.35 : 1);

      const opOn = inPipe1 ? P(t, at('oper') + 0.12, 0.45, pop) : 1;
      op(ivOp, opOn); op(dvOp, opOn);
      ivStrike.set(opOn); dvStrike.set(opOn);
      op(ivVague, lerp(1, 0.45, opOn)); op(dvVague, lerp(1, 0.45, opOn));

      const evOn = inEv ? P(t, at('evcv') + 0.12, 0.45, ease) : (inCtrl ? 1 : 0);
      op(evBox, evOn);
      const ambP = inEv ? P(t, mid('evcv', 0.42), 0.55, ease) : (inCtrl ? 0.22 : 0);
      [amb1, amb2, amb3].forEach(a => { op(a, evOn > 0.05 ? 1 : 0); a.set(ambP); });

      const shOn = inCtrl ? P(t, at('ctrl1') + 0.12, 0.4, pop) : 0;
      op(shieldG, shOn);
      if (shOn > 0.01) tr(shieldG, 0, lerp(25, 82, shOn), 0.8 + 0.2 * shOn);

      if (inCtrl) {
        setText(pipeTitle, 'CONTROLS SHIELD: PROTECTING INTERNAL VALIDITY');
        setText(evHead, 'THREATS NEUTRALISED BY CONTROLS');
        attr(evRect, 'stroke', PSY.good);
      } else if (inEv) {
        setText(pipeTitle, 'CONFOUNDING VARIABLE AMBUSH!');
        setText(evHead, 'CONFOUNDING = VARIES WITH IV → RUINS VALIDITY!');
        attr(evRect, 'stroke', PSY.bad);
      } else if (t >= at('oper')) {
        setText(pipeTitle, 'OPERATIONALISATION: EXACT, REPLICABLE UNITS');
      } else {
        setText(pipeTitle, 'EXPERIMENTAL CAUSAL PIPELINE: IV → DV');
      }
    }
    if (t >= at('hyp1') && t < at('evcv')) {
      const stepVal = t < at('hyp2') ? 1 : (t < mid('hyp2', 0.42) ? 2 : 3);
      cHyp.step(stepVal);
    }
  };
});
