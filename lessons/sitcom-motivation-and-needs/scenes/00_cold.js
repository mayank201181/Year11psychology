/* Scene 0: Cold open (no card). Room P2, Singapore: Tara boasts about skipping breakfast, bribing herself $2/sketch,
   and sticking 'Revise Psychology much harder this month!' on the board -> Dr Kerr stamps MOTIVATION MYTH! ->
   Hippo, Stat & Ethics confessional intervention -> CONTROL GROUP Episode 5 title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 28, fill: o.fill || 'rgba(22,16,38,0.94)', stroke: o.stroke || PSY.gold, sw: 3, color: o.color || '#FFFFFF' });
  };

  d.add('room', psyRoom(d.bg));
  d.add('title', psyTitle(d.bg, 'Episode 5: Paid to Quit'), (t, g) => g.set(clamp((t - at('title')) / 1.6)));

  d.who('tara'); d.who('dr_kerr'); d.who('hippo'); d.who('stat'); d.who('ethics');

  const cLoc = pill('Room P2 · Singapore · CIE 0266 Paper 2', { stroke: PSY.accent });

  // Bespoke 3-panel Tara Motivation Masterplan board: skipped breakfast, $2/sketch bribe chart (joy drops!), vague sticky note
  const planG = G(d.fg);
  E('rect', { x: -360, y: -195, width: 720, height: 390, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.accent, 'stroke-width': 4 }, planG);
  const pTab = chip(planG, 'TARA’S “MOTIVATION MASTERPLAN”', { size: 22, fill: '#9333EA', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2.5 });
  tr(pTab, -360 + 24 + pTab.w / 2, -195, 1, -1.5);

  // Panel 1: Empty breakfast bowl (left)
  const p1 = G(planG); tr(p1, -225, -28);
  E('rect', { x: -108, y: -115, width: 216, height: 220, rx: 16, fill: 'rgba(255,107,107,0.12)', stroke: PSY.bad, 'stroke-width': 3 }, p1);
  T(p1, 0, -82, '1. NO BREAKFAST', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Bowl icon
  E('path', { d: 'M-52,-12 L52,-12 Q46,42 0,46 Q-46,42 -52,-12 Z', fill: '#334155', stroke: '#CBD5E1', 'stroke-width': 3 }, p1);
  E('ellipse', { cx: 0, cy: -12, rx: 52, ry: 12, fill: '#1E293B', stroke: '#CBD5E1', 'stroke-width': 3 }, p1);
  T(p1, 0, 22, 'EMPTY', { size: 17, weight: 800, anchor: 'middle', fill: PSY.bad });
  T(p1, 0, 82, 'Skipped to save time!', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Panel 2: $2/sketch gold-star bribe chart + live joy gauge dropping (centre)
  const p2 = G(planG); tr(p2, 0, -28);
  E('rect', { x: -108, y: -115, width: 216, height: 220, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: PSY.gold, 'stroke-width': 3 }, p2);
  T(p2, 0, -82, '2. $2 / SKETCH!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  [-48, 0, 48].forEach(sx => {
    E('circle', { cx: sx, cy: -34, r: 18, fill: '#F5B731', stroke: '#713F12', 'stroke-width': 2.5 }, p2);
    T(p2, sx, -28, '★', { size: 22, weight: 800, anchor: 'middle', fill: '#713F12' });
  });
  T(p2, 0, 14, 'Drawing Joy:', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const joyMeter = meter(p2, { w: 164, h: 22, color: PSY.emerald });
  tr(joyMeter, -82, 30);
  const joyTxt = T(p2, 0, 82, 'Love it! → Meh…', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Panel 3: Vague sticky note (right)
  const p3 = G(planG); tr(p3, 225, -28);
  E('rect', { x: -108, y: -115, width: 216, height: 220, rx: 16, fill: 'rgba(254,240,138,0.15)', stroke: '#FACC15', 'stroke-width': 3 }, p3);
  T(p3, 0, -82, '3. STICKY NOTE', { size: 18, weight: 800, anchor: 'middle', fill: '#FEF08A' });
  const note = G(p3); tr(note, 0, -4, 1, -3);
  E('rect', { x: -84, y: -50, width: 168, height: 108, rx: 6, fill: '#FEF08A', stroke: '#CA8A04', 'stroke-width': 2.5 }, note);
  T(note, 0, -18, '“Revise Psychology', { size: 16, weight: 800, anchor: 'middle', fill: '#1E293B', font: FB });
  T(note, 0, 8, 'much harder', { size: 16, weight: 800, anchor: 'middle', fill: '#1E293B', font: FB });
  T(note, 0, 34, 'this month!”', { size: 16, weight: 800, anchor: 'middle', fill: '#1E293B', font: FB });
  T(p3, 0, 82, 'No metric · No date', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  T(planG, 0, 148, 'Wait… why do I suddenly hate drawing?!', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  const stmp = psyStamp(d.fg, 'MOTIVATION MYTH!', '#EF4444');
  const cKerr = psyCard(d.fg, '**Room P2 Audit:**\n• Triggered the **overjustification effect**\n• Starved Tier 1 of **Maslow’s hierarchy**\n• Wrote a vague non-**SMART** wish & mixed **need** vs **drive**', { w: 680, size: 27, stroke: PSY.bad, tab: 'DR KERR AUDIT', tabCol: '#B91C1C', boldFill: '#FCA5A5' });
  const cHippo = psyCard(d.fg, '**ROOM P2 MOTIVATION INTERVENTION:**\n• **Boniecki & Moore** + **Maslow**\n• **Deci & Ryan (SDT)** + **Hull**\n• **Merchant** + **Locke & Latham**', { w: 690, size: 28, stroke: '#EC4899', tab: 'HIPPO', tabCol: '#9D174D', boldFill: '#FFE45C' });
  const cStat = psyCard(d.fg, '**GUARD YOUR STUDY NUMBERS:**\n• **63 undergrads** (A-B-A reversal)\n• **492 Spanish footballers** (1-year longitudinal)\n• **145 adult consumers** + exact **SMART** metrics', { w: 700, size: 27, stroke: PSY.gold, tab: 'STATISTICS & VALIDITY', tabCol: '#B45309', boldFill: '#FFE45C' });
  const cEth = psyCard(d.fg, '**ETHICS & DESIGN CHECK:**\n• **Calvo et al.** never forced teens to quit sport\n• Natural longitudinal questionnaires — not a lab trap!\n• Debate: do **nostalgic ads** manipulate emotions?', { w: 700, size: 27, stroke: PSY.teal, tab: 'ETHICS CHECK', tabCol: '#0F766E', boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('tara1') - 0.05, { set: 'room', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'smug' } } })
    .shot(at('kerr1') - 0.05, { set: 'room', cast: { dr_kerr: { x: 195, y: 490, s: 0.94, mood: 'deadpan' }, tara: { x: 1045, y: 520, s: 0.78, mood: 'shock' } } })
    .shot(at('hippo1') - 0.05, { conf: 'hippo', cast: { hippo: { x: 255, y: 435, s: 1.02, mood: 'shock' } } })
    .shot(at('stat1') - 0.05, { conf: 'stat', cast: { stat: { x: 255, y: 435, s: 1.0, mood: 'happy' } } })
    .shot(at('ethics1') - 0.05, { conf: 'ethics', cast: { ethics: { x: 255, y: 435, s: 1.0, mood: 'deadpan' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      tara: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      dr_kerr: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      hippo: { x: 600, y: 630, s: 0.44, mood: 'smug' },
      stat: { x: 800, y: 630, s: 0.42, mood: 'happy' },
      ethics: { x: 1000, y: 630, s: 0.42, mood: 'deadpan' },
    } });

  d.mood('tara', mid('tara1', 0.7), 'shock');
  d.lower('tara', at('tara1') + 0.1, 2.7);
  d.lower('dr_kerr', at('kerr1') + 0.1, 2.7);
  d.lower('hippo', at('hippo1') + 0.1, 2.8);
  d.lower('stat', at('stat1') + 0.1, 2.8);
  d.lower('ethics', at('ethics1') + 0.1, 2.8);
  d.shake(at('kerr1') + 0.1, 8);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 565);
  d.pop(planG, at('tara1') + 0.08, end('tara1') + 0.2, 765, 385);
  d.pop(cKerr, at('kerr1') + 0.08, end('kerr1') + 0.2, 625, 445);
  d.pop(stmp, at('kerr1') + 0.16, end('kerr1') + 0.22, 625, 162);
  d.pop(cHippo, at('hippo1') + 0.08, end('hippo1') + 0.2, 775, 365);
  d.pop(cStat, at('stat1') + 0.08, end('stat1') + 0.2, 775, 365);
  d.pop(cEth, at('ethics1') + 0.08, end('ethics1') + 0.22, 775, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('tara1') && t < at('kerr1')) {
      const pDrop = P(t, mid('tara1', 0.35), 1.4, ease);
      joyMeter.set(lerp(0.95, 0.18, pDrop));
      op(p2, P(t, mid('tara1', 0.16), 0.35, ease));
      op(p3, P(t, mid('tara1', 0.45), 0.35, ease));
      op(joyTxt, P(t, mid('tara1', 0.65), 0.35, ease));
    }
    if (t >= at('kerr1') && t < at('hippo1')) stmp.set(P(t, at('kerr1') + 0.16, 0.35, linear));
  };
});
