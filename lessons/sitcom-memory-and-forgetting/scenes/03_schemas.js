/* Scene 3: Reconstructive Memory & Schemas (Bartlett, 1932; Brewer & Treyens, 1981; Loftus & Palmer, 1974).
   Bespoke animated showpieces: (1) Bartlett Reconstructive Schema Engine morphing Original Fragments + Cultural Schema
   through a spinning ACTIVE REBUILD hub into the 4 C.L.A.S. distortion tiles; (2) Loftus & Palmer (1974) speed-estimate
   bar comparison ("contacted" 31.8 mph vs "smashed" 40.8 mph + 2x broken glass). */
scene('schemas', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.add('stage', psyStageBg(d.bg));
  d.who('tara'); d.who('hippo'); d.who('dr_kerr'); d.who('stat');

  // 1. Brewer & Treyens (1981) office schema hook
  const cOffice = psyCard(d.fg, '**BREWER & TREYENS (1981): THE BOOKLESS OFFICE**\n• Participants waited inside a headteacher’s office containing **ZERO books**.\n• **30%** confidently “remembered” seeing books — filled in by their **office schema**!', { w: 710, size: 28, stroke: PSY.accent, tab: 'OFFICE SCHEMA', tabCol: '#7E22CE', boldFill: '#FFE45C' });

  // 2. Bespoke Animated Bartlett (1932) Reconstructive Schema Engine
  const engG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.accent, 'stroke-width': 4 }, engG);
  T(engG, 0, -184, 'BARTLETT (1932): RECONSTRUCTIVE MEMORY ENGINE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left inputs: Original Fragments + Existing Cultural Schema
  const boxIn = (y, title, l1, l2, stroke, fill) => {
    const g = G(engG); tr(g, -245, y);
    E('rect', { x: -108, y: -56, width: 216, height: 112, rx: 14, fill, stroke, 'stroke-width': 3 }, g);
    T(g, 0, -24, title, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 8, l1, { size: 16, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
    T(g, 0, 34, l2, { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return g;
  };
  boxIn(-72, 'ORIGINAL FRAGMENTS', 'Canoes · Seals · Ghosts', '330 words (partial trace)', PSY.sky, 'rgba(56,189,248,0.16)');
  boxIn(82, 'CULTURAL SCHEMA', 'Boats · Fishing · Logic', 'Past expectations & scripts', PSY.violet, 'rgba(167,139,250,0.18)');

  arrow(engG, -134, -58, -74, -14, { color: PSY.sky, width: 4, head: 12 });
  arrow(engG, -134, 68, -74, 22, { color: PSY.violet, width: 4, head: 12 });

  // Centre spinning hub: ACTIVE REBUILD
  const hubRing = E('circle', { cx: -32, cy: 4, r: 46, fill: 'rgba(245,183,49,0.2)', stroke: PSY.gold, 'stroke-width': 4, 'stroke-dasharray': '12 7' }, engG);
  T(engG, -32, -2, 'ACTIVE', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(engG, -32, 18, 'REBUILD', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  arrow(engG, 18, 4, 64, 4, { color: PSY.gold, width: 4.5, head: 13 });

  // Right output: 4 C.L.A.S. distortion tiles
  const clasTiles = [
    ['C · CONFABULATION', 'Honestly invent gap-fillers (NOT lying)', '#F472B6'],
    ['L · LEVELLING', 'Drop ghosts: ~330 → ~180 words', PSY.sky],
    ['A · ASSIMILATION', 'Canoes → boats · Seals → fishing', PSY.emerald],
    ['S · SHARPENING', 'Exaggerate familiar dramatic details', PSY.gold],
  ].map(([head, sub, col], i) => {
    const g = G(engG); tr(g, 212, -110 + i * 78);
    E('rect', { x: -144, y: -32, width: 288, height: 64, rx: 12, fill: 'rgba(30,41,59,0.95)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, -130, -6, head, { size: 17, weight: 800, fill: col });
    T(g, -130, 18, sub, { size: 14.5, weight: 700, fill: '#F8FAFC', font: FB });
    return g;
  });

  // 3. War of the Ghosts procedure card
  const cGhosts = psyCard(d.fg, '**CLASSIC STUDY — BARTLETT (1932): THE WAR OF THE GHOSTS**\n• **20 British university participants** read a Native American folk tale twice\n• **Serial reproduction:** passed down a chain (like Telephone)\n• **Repeated reproduction:** same person after **15 min, weeks, months, years**', { w: 730, size: 26, stroke: PSY.sky, tab: 'NAMED STUDY', tabCol: '#0369A1', boldFill: '#FFE45C' });

  // 4. Bespoke Animated Loftus & Palmer (1974) EWT Speed Comparison
  const ewtG = G(d.fg);
  E('rect', { x: -360, y: -200, width: 720, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.rose, 'stroke-width': 4 }, ewtG);
  T(ewtG, 0, -154, 'EYEWITNESS TESTIMONY: LOFTUS & PALMER (1974)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ewtG, 0, -120, 'Leading verb changed both estimated speed AND false broken glass recall!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const makeSpeedBar = (y, label, mph, maxW, col) => {
    T(ewtG, -310, y - 14, label, { size: 22, weight: 800, fill: '#FFFFFF' });
    E('rect', { x: -310, y: y, width: 520, height: 42, rx: 10, fill: 'rgba(255,255,255,0.08)', stroke: '#475569', 'stroke-width': 2 }, ewtG);
    const bar = E('rect', { x: -310, y: y, width: 0, height: 42, rx: 10, fill: col }, ewtG);
    const val = T(ewtG, 228, y + 30, mph, { size: 26, weight: 800, fill: col });
    return { bar, val, maxW };
  };
  const sLow = makeSpeedBar(-54, 'Verb:  “CONTACTED”', '31.8 mph', 340, PSY.sky);
  const sHigh = makeSpeedBar(46, 'Verb:  “SMASHED”', '40.8 mph', 450, PSY.bad);
  const glassBadge = chip(ewtG, '“Smashed” DOUBLED false recall of broken glass!', { size: 20, fill: 'rgba(255,107,107,0.22)', stroke: PSY.bad, sw: 2.5, color: '#FCA5A5' });
  tr(glassBadge, 0, 148);

  // 5. Arjun worked example card
  const cArjun = psyCard(d.fg, '**EXAM APPLICATION — ARJUN’S WITNESS STATEMENT**\n• **Real event:** Teen in green hoodie calmly pockets energy bar & walks out\n• **1 week later:** “A **hooded thief** **sprinted** out and **knocked over the till**!”\n• **Confabulation / Assimilation** (sprinting, till) + **Sharpening** (hooded thief)', { w: 730, size: 26, stroke: PSY.gold, tab: 'WORKED EXAMPLE', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 6. Bartlett Evaluation
  const cEval = psyCompare(d.fg, {
    title: 'STRENGTHS (BARTLETT)',
    col: PSY.good,
    body: '• High **ecological validity** (rich meaningful stories & realistic delays)\n• Huge real-world value for police **Cognitive Interviews**',
  }, {
    title: 'LIMITATIONS',
    col: PSY.bad,
    body: '• Low **internal validity** & weak controls\n• Loose instructions & varied recall intervals\n• Qualitative scoring without blind raters risks **investigator bias**',
  }, { w: 750 });

  d.shot(0, { conf: 'tara', cast: { tara: { x: 250, y: 455, s: 1.02, mood: 'shock' } } })
    .shot(at('bart') - 0.05, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('ghosts') - 0.05, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('clas') - 0.05, { set: 'stage', cast: { dr_kerr: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('ewt') - 0.05, { set: 'stage', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'shock' } } })
    .shot(at('arjun') - 0.05, { set: 'room', cast: { hippo: { x: 205, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('sceval') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'deadpan' } } });

  d.pop(cOffice, at('office') + 0.06, end('office') + 0.2, 775, 375);
  d.pop(engG, at('bart') + 0.06, end('bart') + 0.2, 765, 390);
  d.pop(cGhosts, at('ghosts') + 0.08, end('ghosts') + 0.2, 765, 375);
  // Bring engG back for clas beat via its own timeline handling below
  d.pop(ewtG, at('ewt') + 0.08, end('ewt') + 0.2, 765, 385);
  d.pop(cArjun, at('arjun') + 0.08, end('arjun') + 0.2, 765, 380);
  d.pop(cEval, at('sceval') + 0.08, end('sceval') + 0.22, 775, 385);

  return t => {
    d.upd(t);
    // Keep engG visible during BOTH 'bart' and 'clas'
    if (t >= at('clas') - 0.02 && t <= end('clas') + 0.25) {
      psyOut(engG, t, at('clas'), end('clas') + 0.2, 765, 390);
    }
    if ((t >= at('bart') && t < at('ghosts')) || (t >= at('clas') && t < at('ewt'))) {
      hubRing.setAttribute('transform', `rotate(${((t * 36) % 360).toFixed(1)} -32 4)`);
      const inClas = t >= at('clas');
      const p = inClas ? clamp((t - at('clas')) / Math.max(0.1, end('clas') - at('clas'))) : 0;
      clasTiles.forEach((tile, i) => {
        op(tile, inClas ? clamp((p - i * 0.22) * 5) : 0.25);
      });
    }
    if (t >= at('ewt') && t < at('arjun')) {
      const p1 = P(t, at('ewt') + 0.2, 0.7, easeOut);
      const p2 = P(t, mid('ewt', 0.35), 0.7, easeOut);
      attr(sLow.bar, 'width', sLow.maxW * p1);
      attr(sHigh.bar, 'width', sHigh.maxW * p2);
      op(sLow.val, clamp(p1 * 2));
      op(sHigh.val, clamp(p2 * 2));
      op(glassBadge, P(t, mid('ewt', 0.65), 0.35, ease));
    }
  };
});
