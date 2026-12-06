/* Scene 0: Cold open (no card). Room P2, Singapore: Tara boasts about 7:30 pm iced coffee,
   midnight laptop revision and REM sleepwalking -> Dr Kerr stamps SLEEP MYTH! ->
   Hippo, Stat & Ethics confessional intervention -> CONTROL GROUP Episode 2 title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 28, fill: o.fill || 'rgba(22,16,38,0.94)', stroke: o.stroke || PSY.gold, sw: 3, color: o.color || '#FFFFFF' });
  };

  d.add('room', psyRoom(d.bg));
  d.add('title', psyTitle(d.bg, 'Episode 2: Snooze Control'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('tara'); d.who('dr_kerr'); d.who('hippo'); d.who('stat'); d.who('ethics');

  const cLoc = pill('Room P2 · Singapore · CIE 0266 Psychology', { stroke: PSY.accent });

  // Bespoke Tara's Sleep-Myth Dashboard: 4 sleep-disaster tiles that flash red!
  const dashG = G(d.fg);
  E('rect', { x: -355, y: -185, width: 710, height: 370, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.accent, 'stroke-width': 4 }, dashG);
  const dTab = chip(dashG, 'TARA’S LATE-NIGHT LOG', { size: 22, fill: '#9333EA', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2.5 });
  tr(dTab, -355 + 24 + dTab.w / 2, -185, 1, -1.5);

  const tiles = [
    [-170, -68, '7:30 PM ICED COFFEE', 'Caffeine blocks adenosine ~5–6 h', PSY.gold],
    [170, -68, '11:45 PM LAPTOP IN BED', 'Blue light suppresses melatonin', PSY.sky],
    [-170, 58, '“CIRCADIAN 90-MIN?”', 'MYTH! 90-min cycle is ULTRADIAN', PSY.bad],
    [170, 58, '“REM SLEEPWALKING?”', 'MYTH! REM has muscle atonia!', PSY.bad],
  ].map(([cx, cy, head, sub, col]) => {
    const tg = G(dashG); tr(tg, cx, cy);
    const box = E('rect', { x: -158, y: -46, width: 316, height: 92, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: col, 'stroke-width': 3 }, tg);
    T(tg, 0, -10, head, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(tg, 0, 22, sub, { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return { tg, box, col };
  });
  T(dashG, 0, 148, 'Midnight screen glare + three CIE 0266 myths in one breath!', { size: 20, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const stmp = psyStamp(d.fg, 'SLEEP MYTH!', '#EF4444');
  const cKerr = psyCard(d.fg, '**Room P2 Sleep Audit:**\n• 90-min cycle = **ultradian** (not circadian)\n• REM has **muscle atonia** → sleepwalking = **NREM 3**\n• Blue light silenced your **pineal gland**!', { w: 675, size: 27, stroke: PSY.bad, tab: 'DR KERR AUDIT', tabCol: '#B91C1C', boldFill: '#FCA5A5' });
  const cHippo = psyCard(d.fg, '**NOT SWITCHING OFF!**\nBrains cycle through **EEG stages**, repair cells,\nconsolidate memory & dream (**Freud** vs **Hobson**)!', { w: 700, size: 28, stroke: '#EC4899', tab: 'HIPPO', tabCol: '#9D174D', boldFill: '#FFE45C' });
  const cStat = psyCard(d.fg, '**SLEEP-LAB EVIDENCE ROSTER:**\n• **Dement & Kleitman (1957)** + **Siffre (1962)**\n• **Oswald** vs **Meddis** + **Robinson (2018)**\n• **Williams (1992)** + **Iorio (2020)**', { w: 700, size: 27, stroke: PSY.gold, tab: 'STATISTICS & VALIDITY', tabCol: '#B45309', boldFill: '#FFE45C' });
  const cEth = psyCard(d.fg, '**PROTECTION FROM HARM!**\nNo 264-hour sleep deprivation in Room P2!\nWe evaluate real **clinical & 7T fMRI** evidence.', { w: 690, size: 28, stroke: PSY.teal, tab: 'ETHICS CHECK', tabCol: '#0F766E', boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('tara1') - 0.05, { set: 'room', cast: { tara: { x: 205, y: 495, s: 0.96, mood: 'smug' } } })
    .shot(at('kerr1') - 0.05, { set: 'room', cast: { dr_kerr: { x: 205, y: 490, s: 0.96, mood: 'deadpan' }, tara: { x: 1045, y: 520, s: 0.8, mood: 'shock' } } })
    .shot(at('hippo1') - 0.05, { conf: 'hippo', cast: { hippo: { x: 265, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('stat1') - 0.05, { conf: 'stat', cast: { stat: { x: 265, y: 435, s: 1.02, mood: 'happy' } } })
    .shot(at('ethics1') - 0.05, { conf: 'ethics', cast: { ethics: { x: 265, y: 435, s: 1.02, mood: 'deadpan' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      tara: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      dr_kerr: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      hippo: { x: 600, y: 630, s: 0.44, mood: 'smug' },
      stat: { x: 800, y: 630, s: 0.42, mood: 'happy' },
      ethics: { x: 1000, y: 630, s: 0.42, mood: 'deadpan' },
    } });

  d.mood('tara', mid('tara1', 0.6), 'deadpan');
  d.lower('tara', at('tara1') + 0.1, 2.7);
  d.lower('dr_kerr', at('kerr1') + 0.1, 2.7);
  d.lower('hippo', at('hippo1') + 0.1, 2.8);
  d.lower('stat', at('stat1') + 0.1, 2.8);
  d.lower('ethics', at('ethics1') + 0.1, 2.8);
  d.shake(at('kerr1') + 0.1, 8);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(dashG, at('tara1') + 0.08, end('tara1') + 0.2, 765, 380);
  d.pop(cKerr, at('kerr1') + 0.08, end('kerr1') + 0.2, 645, 415);
  d.pop(stmp, at('kerr1') + 0.16, end('kerr1') + 0.22, 645, 200);
  d.pop(cHippo, at('hippo1') + 0.08, end('hippo1') + 0.2, 780, 365);
  d.pop(cStat, at('stat1') + 0.08, end('stat1') + 0.2, 780, 365);
  d.pop(cEth, at('ethics1') + 0.08, end('ethics1') + 0.22, 780, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('tara1') && t < at('kerr1')) {
      const p = clamp((t - at('tara1')) / Math.max(0.1, end('tara1') - at('tara1')));
      tiles.forEach(({ tg }, i) => op(tg, clamp((p * 4 - i * 0.7) * 2.5)));
    }
    if (t >= at('kerr1') && t < at('hippo1')) stmp.set(P(t, at('kerr1') + 0.16, 0.35, linear));
  };
});
