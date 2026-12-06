/* Scene 0: Cold open (no card). Room P2, Singapore: Tara boasts about pastel highlighting and blanks mid-list ->
   Dr Kerr stamps MEMORY MYTH! -> Hippo, Stat & Ethics confessional intervention -> CONTROL GROUP Episode 1 title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 28, fill: o.fill || 'rgba(22,16,38,0.94)', stroke: o.stroke || PSY.gold, sw: 3, color: o.color || '#FFFFFF' });
  };

  d.add('room', psyRoom(d.bg));
  d.add('title', psyTitle(d.bg, 'Episode 1: Total Recall, Zero Marks'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('tara'); d.who('dr_kerr'); d.who('hippo'); d.who('stat'); d.who('ethics');

  const cLoc = pill('Room P2 · Singapore · CIE 0266 Psychology', { stroke: PSY.accent });

  // Bespoke 12-word recall board: start & end glow, middle words fade out as Tara blanks!
  const listG = G(d.fg);
  E('rect', { x: -355, y: -170, width: 710, height: 340, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.accent, 'stroke-width': 4 }, listG);
  const lTab = chip(listG, 'TARA’S 12-WORD RECALL TEST', { size: 22, fill: '#9333EA', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2.5 });
  tr(lTab, -355 + 24 + lTab.w / 2, -170, 1, -1.5);
  const words = [
    ['1. apple', 'hit'], ['2. train', 'hit'], ['3. cloud', 'hit'], ['4. violin', 'miss'],
    ['5. pencil', 'miss'], ['6. river', 'miss'], ['7. jacket', 'miss'], ['8. mirror', 'miss'],
    ['9. lemon', 'miss'], ['10. bridge', 'miss'], ['11. candle', 'hit'], ['12. dolphin', 'hit'],
  ];
  const wordEls = words.map(([w, kind], idx) => {
    const col = idx % 4, row = Math.floor(idx / 4);
    const cx = -255 + col * 170, cy = -75 + row * 82;
    const wg = G(listG); tr(wg, cx, cy);
    const isHit = kind === 'hit';
    const box = E('rect', { x: -76, y: -26, width: 152, height: 52, rx: 12, fill: isHit ? 'rgba(86,214,155,0.2)' : 'rgba(255,107,107,0.16)', stroke: isHit ? PSY.good : PSY.bad, 'stroke-width': 2.5 }, wg);
    const txt = T(wg, 0, 8, w, { size: 21, weight: 800, anchor: 'middle', fill: isHit ? '#56D69B' : '#FCA5A5', font: FB });
    return { wg, box, txt, isHit };
  });
  T(listG, 0, 140, '3 hours of pastel highlighters... and the middle vanished!', { size: 22, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const stmp = psyStamp(d.fg, 'MEMORY MYTH!', '#EF4444');
  const cKerr = psyCard(d.fg, '**Mock Draft Errors:**\n• Dropped the **middle words**\n• Wrote **STM is unlimited** (wrong!)\n• Claimed **H.M.** forgot how to ride a bike', { w: 660, size: 28, stroke: PSY.bad, tab: 'DR KERR AUDIT', tabCol: '#B91C1C', boldFill: '#FCA5A5' });
  const cHippo = psyCard(d.fg, '**NOT A VIDEO CAMERA!**\nI consolidate **declarative** facts & events.\nThe **cerebellum** handles cycling & motor skills!', { w: 690, size: 30, stroke: '#EC4899', tab: 'HIPPO', tabCol: '#9D174D', boldFill: '#FFE45C' });
  const cStat = psyCard(d.fg, '**ROOM P2 MEMORY INTERVENTION:**\n• **Atkinson & Shiffrin** + **Murdock (1962)**\n• **Baddeley** + **Craik & Tulving (1975)**\n• **Bartlett (1932)** + **5 Forgetting Theories**', { w: 700, size: 28, stroke: PSY.gold, tab: 'STATISTICS & VALIDITY', tabCol: '#B45309', boldFill: '#FFE45C' });
  const cEth = psyCard(d.fg, '**PROTECTION FROM HARM!**\nNo removing hippocampi in Room P2!\nWe study **Milner’s** clinical case of **patient H.M.**', { w: 690, size: 29, stroke: PSY.teal, tab: 'ETHICS CHECK', tabCol: '#0F766E', boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('tara1') - 0.05, { set: 'room', cast: { tara: { x: 205, y: 495, s: 0.96, mood: 'smug' } } })
    .shot(at('kerr1') - 0.05, { set: 'room', cast: { dr_kerr: { x: 205, y: 490, s: 0.96, mood: 'deadpan' }, tara: { x: 1030, y: 515, s: 0.82, mood: 'shock' } } })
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

  d.mood('tara', mid('tara1', 0.52), 'shock');
  d.lower('tara', at('tara1') + 0.1, 2.7);
  d.lower('dr_kerr', at('kerr1') + 0.1, 2.7);
  d.lower('hippo', at('hippo1') + 0.1, 2.8);
  d.lower('stat', at('stat1') + 0.1, 2.8);
  d.lower('ethics', at('ethics1') + 0.1, 2.8);
  d.shake(at('kerr1') + 0.1, 8);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(listG, at('tara1') + 0.08, end('tara1') + 0.2, 765, 370);
  d.pop(cKerr, at('kerr1') + 0.08, end('kerr1') + 0.2, 645, 420);
  d.pop(stmp, at('kerr1') + 0.16, end('kerr1') + 0.22, 645, 178);
  d.pop(cHippo, at('hippo1') + 0.08, end('hippo1') + 0.2, 780, 365);
  d.pop(cStat, at('stat1') + 0.08, end('stat1') + 0.2, 780, 365);
  d.pop(cEth, at('ethics1') + 0.08, end('ethics1') + 0.22, 780, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('tara1') && t < at('kerr1')) {
      const fadeMid = P(t, mid('tara1', 0.48), 0.7, ease);
      wordEls.forEach(({ wg, isHit }) => op(wg, isHit ? 1 : lerp(1, 0.22, fadeMid)));
    }
    if (t >= at('kerr1') && t < at('hippo1')) stmp.set(P(t, at('kerr1') + 0.16, 0.35, linear));
  };
});
