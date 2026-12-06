/* Scene 0: Cold open (no card). Room P2 Season Finale: Tara presents her doomed research proposal ->
   Dr Kerr stamps ZERO MARKS! -> Stat, Ethics & Hippo confessionals -> CONTROL GROUP Episode 7 title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 27, fill: o.fill || 'rgba(22,16,38,0.94)', stroke: o.stroke || PSY.gold, sw: 3, color: o.color || '#FFFFFF' });
  };

  d.add('room', psyRoom(d.bg));
  d.add('title', psyTitle(d.bg, "Episode 7: Wait, Which One's the IV?"), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('tara'); d.who('dr_kerr'); d.who('stat'); d.who('ethics'); d.who('hippo');

  const cLoc = pill('Room P2 · Singapore · CIE 0266 Season Finale', { stroke: PSY.accent });

  // Bespoke Tara's Doomed Mock Proposal Clipboard (4 flawed research claims)
  const propG = G(d.fg);
  E('rect', { x: -350, y: -182, width: 700, height: 364, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.accent, 'stroke-width': 4 }, propG);
  const pTab = chip(propG, "TARA'S MOCK PROPOSAL", { size: 22, fill: '#9333EA', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2.5 });
  tr(pTab, -350 + 24 + pTab.w / 2, -182, 1, -1.5);
  const claims = [
    ['1. HYPOTHESIS', '"Caffeine improves memory"  (0 units!)'],
    ['2. SAMPLING', 'Grab "random" people in the street'],
    ['3. CORRELATION', 'Ice-cream sales PROVE shark attacks'],
    ['4. SCALES', 'Reads 68.0 kg x 5 (true mass: 62.0 kg)'],
  ];
  const claimEls = claims.map(([tag, desc], i) => {
    const cg = G(propG); tr(cg, 0, -104 + i * 74);
    E('rect', { x: -322, y: -26, width: 644, height: 54, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: 'rgba(192,132,252,0.45)', 'stroke-width': 2 }, cg);
    E('rect', { x: -312, y: -18, width: 174, height: 38, rx: 9, fill: 'rgba(245,183,49,0.2)', stroke: PSY.gold, 'stroke-width': 2 }, cg);
    T(cg, -225, 7, tag, { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(cg, -122, 8, desc, { size: 21, weight: 700, fill: '#F8FAFC', font: FB });
    const xMark = cross(cg, 12, PSY.bad); tr(xMark, 296, 1); op(xMark, 0);
    return { cg, xMark };
  });

  const stmp = psyStamp(d.fg, 'ZERO MARKS!', '#EF4444');
  const cKerr = psyCard(d.fg, '**DR KERR AUDIT (0 / 2 MARKS):**\n• Neither IV nor DV is **operationalised**\n• Street passers-by = **opportunity sampling**\n• Bathroom scales are **6 kg off** (not valid!)', { w: 670, size: 28, stroke: PSY.bad, tab: 'EXAMINER VERDICT', tabCol: '#B91C1C', boldFill: '#FCA5A5' });
  const cStat = psyCard(d.fg, '**STAT TAKES THE WHEEL:**\n• Variables, Hypotheses, Designs & Sampling\n• Non-Experimental Methods & Correlations\n• **Reliability**, **Validity** & **Descriptive Stats**', { w: 700, size: 28, stroke: PSY.gold, tab: 'PAPER 1 + PAPER 2', tabCol: '#B45309', boldFill: '#FFE45C' });
  const cEth = psyCard(d.fg, '**THE ETHICS SHIELD (DRIP + CC):**\n• **Consent**, **Deception** & **Right to Withdraw**\n• **Protection from Harm**, **Confidentiality**\n• **Privacy** & **Complete Debriefing**', { w: 690, size: 28, stroke: PSY.teal, tab: 'ETHICS SPOTLIGHT', tabCol: '#0F766E', boldFill: '#56D69B' });
  const cHippo = psyCard(d.fg, '**CLASSIC CASE STUDY:**\nPatient **H.M.** (Milner et al., 1968) is right here too!\nTime to master your **IV** vs **DV**, Tara!', { w: 690, size: 29, stroke: '#EC4899', tab: 'HIPPO', tabCol: '#9D174D', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('tara1') - 0.05, { set: 'room', cast: { tara: { x: 205, y: 495, s: 0.96, mood: 'smug' } } })
    .shot(at('kerr1') - 0.05, { set: 'room', cast: { dr_kerr: { x: 205, y: 490, s: 0.96, mood: 'deadpan' }, tara: { x: 1030, y: 515, s: 0.82, mood: 'shock' } } })
    .shot(at('stat1') - 0.05, { conf: 'stat', cast: { stat: { x: 265, y: 435, s: 1.04, mood: 'happy' } } })
    .shot(at('ethics1') - 0.05, { conf: 'ethics', cast: { ethics: { x: 265, y: 435, s: 1.04, mood: 'smug' } } })
    .shot(at('hippo1') - 0.05, { conf: 'hippo', cast: { hippo: { x: 265, y: 435, s: 1.04, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      tara: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      dr_kerr: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      hippo: { x: 600, y: 630, s: 0.44, mood: 'smug' },
      stat: { x: 800, y: 630, s: 0.42, mood: 'happy' },
      ethics: { x: 1000, y: 630, s: 0.42, mood: 'happy' },
    } });

  d.lower('tara', at('tara1') + 0.1, 2.7);
  d.lower('dr_kerr', at('kerr1') + 0.1, 2.7);
  d.lower('stat', at('stat1') + 0.1, 2.8);
  d.lower('ethics', at('ethics1') + 0.1, 2.8);
  d.lower('hippo', at('hippo1') + 0.1, 2.8);
  d.shake(at('kerr1') + 0.12, 9);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(propG, at('tara1') + 0.08, end('tara1') + 0.2, 765, 375);
  d.pop(cKerr, at('kerr1') + 0.08, end('kerr1') + 0.2, 645, 425);
  d.pop(stmp, at('kerr1') + 0.14, end('kerr1') + 0.22, 645, 178);
  d.pop(cStat, at('stat1') + 0.08, end('stat1') + 0.2, 780, 365);
  d.pop(cEth, at('ethics1') + 0.08, end('ethics1') + 0.2, 780, 365);
  d.pop(cHippo, at('hippo1') + 0.08, end('hippo1') + 0.22, 780, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('tara1') && t < at('kerr1')) {
      const p = clamp((t - at('tara1')) / Math.max(0.1, end('tara1') - at('tara1')));
      claimEls.forEach(({ cg, xMark }, i) => {
        op(cg, P(t, at('tara1') + i * 0.9, 0.35, ease));
        op(xMark, p > 0.72 ? P(t, mid('tara1', 0.74) + i * 0.12, 0.2, pop) : 0);
      });
    }
    if (t >= at('kerr1') && t < at('stat1')) stmp.set(P(t, at('kerr1') + 0.14, 0.35, linear));
  };
});
