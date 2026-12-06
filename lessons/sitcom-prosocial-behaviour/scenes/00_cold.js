/* Scene 0: Cold open (no card). Room P2, Singapore: Tara spills 80 flashcards while kettle steam puffs and 5 passive
   spectators freeze -> Dr Kerr stamps BYSTANDER BLUNDER! -> Hippo, Stat & Ethics confessionals -> CONTROL GROUP Ep 3. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 28, fill: o.fill || 'rgba(22,16,38,0.94)', stroke: o.stroke || PSY.gold, sw: 3, color: o.color || '#FFFFFF' });
  };

  d.add('room', psyRoom(d.bg));
  d.add('title', psyTitle(d.bg, 'Episode 3: Somebody Call Somebody!'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('tara'); d.who('dr_kerr'); d.who('hippo'); d.who('stat'); d.who('ethics');

  const cLoc = pill('Room P2 · Singapore · CIE 0266 Psychology', { stroke: PSY.accent });

  // Bespoke Room P2 Spill & Frozen Bystanders Board
  const spillG = G(d.fg);
  E('rect', { x: -365, y: -185, width: 730, height: 370, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.accent, 'stroke-width': 4 }, spillG);
  const sTab = chip(spillG, 'ROOM P2: “SOMEBODY HELP!”', { size: 22, fill: '#9333EA', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2.5 });
  tr(sTab, -365 + 24 + sTab.w / 2, -185, 1, -1.5);

  // Kettle + animated rising steam on left side of panel
  const ketG = G(spillG); tr(ketG, -245, 25);
  E('rect', { x: -48, y: -22, width: 96, height: 74, rx: 14, fill: '#475569', stroke: '#CBD5E1', 'stroke-width': 3 }, ketG);
  E('path', { d: 'M48,-8 Q72,-8 72,18 Q72,42 48,42', fill: 'none', stroke: '#CBD5E1', 'stroke-width': 6 }, ketG);
  E('polygon', { points: '-48,-8 -72,-20 -48,14', fill: '#64748B', stroke: '#CBD5E1', 'stroke-width': 2.5 }, ketG);
  T(ketG, 0, 22, 'KETTLE', { size: 15, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  const steam = heatWaves(ketG, { n: 3, h: 78, spacing: 18, color: '#CBD5E1', width: 4.5, speed: 0.7 });
  tr(steam, -18, -30);

  // Scattered pastel flashcards animated across bottom-left
  const r = rng(303);
  const cardColors = ['#FDE68A', '#DDD6FE', '#BAE6FD', '#FBCFE8', '#BBF7D0'];
  const flyers = [];
  for (let i = 0; i < 10; i++) {
    const fc = G(spillG);
    E('rect', { x: -24, y: -14, width: 48, height: 28, rx: 5, fill: cardColors[i % cardColors.length], stroke: '#1E293B', 'stroke-width': 2 }, fc);
    E('line', { x1: -15, y1: -4, x2: 15, y2: -4, stroke: '#475569', 'stroke-width': 2 }, fc);
    E('line', { x1: -15, y1: 5, x2: 8, y2: 5, stroke: '#475569', 'stroke-width': 2 }, fc);
    flyers.push({ fc, x0: -120, y0: -60, x1: -135 + (i % 5) * 48 + (r() - 0.5) * 14, y1: 68 + Math.floor(i / 5) * 38, rot: (r() - 0.5) * 44 });
  }

  // 5 passive bystander silhouettes with calm faces & "?" bubbles on right
  const crowdG = G(spillG); tr(crowdG, 170, -25);
  T(crowdG, 0, -108, '5 CALM BYSTANDERS', { size: 19, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  const qBubbles = [];
  for (let i = 0; i < 5; i++) {
    const bx = -132 + i * 66, by = (i % 2) * 16 - 10;
    const bg = G(crowdG); tr(bg, bx, by);
    E('circle', { cx: 0, cy: -22, r: 17, fill: '#334155', stroke: '#94A3B8', 'stroke-width': 2.5 }, bg);
    E('path', { d: 'M-22,28 Q-20,0 0,0 Q20,0 22,28 Z', fill: '#334155', stroke: '#94A3B8', 'stroke-width': 2.5 }, bg);
    // deadpan eyes + flat mouth
    E('circle', { cx: -6, cy: -24, r: 2.2, fill: '#CBD5E1' }, bg);
    E('circle', { cx: 6, cy: -24, r: 2.2, fill: '#CBD5E1' }, bg);
    E('line', { x1: -6, y1: -14, x2: 6, y2: -14, stroke: '#CBD5E1', 'stroke-width': 2 }, bg);
    const qb = G(bg); tr(qb, 0, -56);
    E('circle', { r: 13, fill: 'rgba(245,183,49,0.22)', stroke: PSY.gold, 'stroke-width': 2 }, qb);
    T(qb, 0, 6, '?', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    qBubbles.push(qb);
  }
  T(spillG, 0, 152, 'Tara’s 3 essay myths: Prosocial = Altruism · Crowds always freeze · 100% genetic', { size: 18, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const stmp = psyStamp(d.fg, 'BYSTANDER BLUNDER!', '#EF4444');
  const cKerr = psyCard(d.fg, '**3 CIE 0266 Examiner Traps:**\n• Equating **prosocial behaviour** with pure **altruism**\n• Claiming **crowds always freeze** (Piliavin says no!)\n• Claiming kindness is **100% genetic** (never!)', { w: 660, size: 25, stroke: PSY.bad, tab: 'DR KERR AUDIT', tabCol: '#B91C1C', boldFill: '#FCA5A5' });
  const cHippo = psyCard(d.fg, '**HELPING IS NOT AUTOMATIC!**\nBrains pass **5 cognitive decision gates**,\nstore **prosocial scripts**, and fire **empathy** circuits!', { w: 690, size: 29, stroke: '#EC4899', tab: 'HIPPO', tabCol: '#9D174D', boldFill: '#FFE45C' });
  const cStat = psyCard(d.fg, '**ROOM P2 PROSOCIAL INTERVENTION:**\n• **Darley & Latané (1968)** + **Piliavin (1969)**\n• **Levine (2001, 2005)** + **Hamilton** & **Rushton (2004)**\n• **Batson (1981)** + **Bandura**, **Hoffman** & **Prot (2014)**', { w: 710, size: 26, stroke: PSY.gold, tab: 'STATISTICS & VALIDITY', tabCol: '#B45309', boldFill: '#FFE45C' });
  const cEth = psyCard(d.fg, '**COVERT SUBWAY ETHICS ALARM!**\n• **Zero informed consent**\n• **No right to withdraw** on a moving express train\n• **Zero debriefing** for ~4,450 commuters!', { w: 690, size: 28, stroke: PSY.teal, tab: 'ETHICS CHECK', tabCol: '#0F766E', boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('tara1') - 0.05, { set: 'room', cast: { tara: { x: 205, y: 495, s: 0.96, mood: 'shock' } } })
    .shot(at('kerr1') - 0.05, { set: 'room', cast: { dr_kerr: { x: 205, y: 490, s: 0.96, mood: 'deadpan' }, tara: { x: 1030, y: 515, s: 0.82, mood: 'shock' } } })
    .shot(at('hippo1') - 0.05, { conf: 'hippo', cast: { hippo: { x: 265, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('stat1') - 0.05, { conf: 'stat', cast: { stat: { x: 265, y: 435, s: 1.02, mood: 'happy' } } })
    .shot(at('ethics1') - 0.05, { conf: 'ethics', cast: { ethics: { x: 265, y: 435, s: 1.02, mood: 'shock' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      tara: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      dr_kerr: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      hippo: { x: 600, y: 630, s: 0.44, mood: 'smug' },
      stat: { x: 800, y: 630, s: 0.42, mood: 'happy' },
      ethics: { x: 1000, y: 630, s: 0.42, mood: 'deadpan' },
    } });

  d.mood('tara', mid('tara1', 0.48), 'smug');
  d.lower('tara', at('tara1') + 0.1, 2.7);
  d.lower('dr_kerr', at('kerr1') + 0.1, 2.7);
  d.lower('hippo', at('hippo1') + 0.1, 2.8);
  d.lower('stat', at('stat1') + 0.1, 2.8);
  d.lower('ethics', at('ethics1') + 0.1, 2.8);
  d.shake(at('kerr1') + 0.1, 8);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(spillG, at('tara1') + 0.08, end('tara1') + 0.2, 765, 375);
  d.pop(cKerr, at('kerr1') + 0.08, end('kerr1') + 0.2, 645, 440);
  d.pop(stmp, at('kerr1') + 0.16, end('kerr1') + 0.22, 645, 148, 0.85);
  d.pop(cHippo, at('hippo1') + 0.08, end('hippo1') + 0.2, 780, 365);
  d.pop(cStat, at('stat1') + 0.08, end('stat1') + 0.2, 780, 365);
  d.pop(cEth, at('ethics1') + 0.08, end('ethics1') + 0.22, 780, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('tara1') && t < at('kerr1')) {
      steam.upd(t);
      const scatter = P(t, at('tara1') + 0.15, 0.85, easeOut);
      flyers.forEach(({ fc, x0, y0, x1, y1, rot }) => {
        tr(fc, lerp(x0, x1, scatter), lerp(y0, y1, scatter), 1, rot * scatter);
      });
      qBubbles.forEach((qb, i) => op(qb, P(t, mid('tara1', 0.25) + i * 0.08, 0.25, ease)));
    }
    if (t >= at('kerr1') && t < at('hippo1')) stmp.set(P(t, at('kerr1') + 0.16, 0.35, linear));
  };
});
