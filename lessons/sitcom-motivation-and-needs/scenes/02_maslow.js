/* Scene 2: Maslow's Hierarchy of Needs (1943).
   Bespoke animated showpiece: 5-tier humanistic pyramid building bottom-to-top (Physiological -> Safety ->
   Love & Belonging -> Esteem -> Self-Actualisation) with animated D-Needs vs B-Need side brackets AND live
   overlay of Tariq's city-move worked example (Tiers 1-2 met ✓, Tier 3 unmet ✗ blocking Tier 5!). */
scene('maslow', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.add('stage', psyStageBg(d.bg));
  d.who('dr_kerr'); d.who('hippo'); d.who('tara'); d.who('stat'); d.who('ethics');

  // 1. Bespoke Animated 5-Tier Maslow Pyramid
  const pyrG = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.gold, 'stroke-width': 4 }, pyrG);
  const pyrTitle = T(pyrG, 0, -188, 'MASLOW’S HIERARCHY OF NEEDS (1943)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pyrSub = T(pyrG, 0, -158, 'Mnemonic: Please Stop Leaving Every Saturday', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Pyramid sits centred at x = -100 inside pyrG so right-side D-Need / B-Need brackets & Tariq badges have generous room!
  const px = -100;
  const tierSpec = [
    { id: 1, y0: 96, y1: 158, wTop: 404, wBot: 486, fill: 'rgba(34,197,94,0.26)', stroke: '#22C55E', txt: '1. PHYSIOLOGICAL', sub: 'Food · water · oxygen · sleep · homeostasis', tCol: '#86EFAC' },
    { id: 2, y0: 30, y1: 92, wTop: 322, wBot: 400, fill: 'rgba(56,189,248,0.24)', stroke: '#38BDF8', txt: '2. SAFETY', sub: 'Shelter · routines · job security · protection', tCol: '#7DD3FC' },
    { id: 3, y0: -36, y1: 26, wTop: 242, wBot: 318, fill: 'rgba(244,114,182,0.25)', stroke: '#EC4899', txt: '3. LOVE & BELONGING', sub: 'Family · friends · acceptance', tCol: '#F9A8D4' },
    { id: 4, y0: -102, y1: -40, wTop: 164, wBot: 238, fill: 'rgba(167,139,250,0.26)', stroke: '#A78BFA', txt: '4. ESTEEM', sub: 'Mastery · status · respect', tCol: '#DDD6FE' },
    { id: 5, y0: -146, y1: -106, wTop: 22, wBot: 160, fill: 'rgba(250,204,21,0.3)', stroke: '#FACC15', txt: '5. SELF-ACT.', sub: '', tCol: '#FEF08A' },
  ];

  const tiers = tierSpec.map(ts => {
    const tg = G(pyrG);
    const pts = `${px - ts.wTop / 2},${ts.y0} ${px + ts.wTop / 2},${ts.y0} ${px + ts.wBot / 2},${ts.y1} ${px - ts.wBot / 2},${ts.y1}`;
    const poly = E('polygon', { points: pts, fill: ts.fill, stroke: ts.stroke, 'stroke-width': 3 }, tg);
    const hl = E('polygon', { points: pts, fill: 'none', stroke: '#FFFFFF', 'stroke-width': 5, opacity: 0 }, tg);
    if (ts.id === 5) {
      T(tg, px, -114, '5. SELF-ACT.', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FEF08A' });
    } else {
      T(tg, px, (ts.y0 + ts.y1) / 2 - 4, ts.txt, { size: 18.5, weight: 800, anchor: 'middle', fill: ts.tCol });
      T(tg, px, (ts.y0 + ts.y1) / 2 + 19, ts.sub, { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    }
    tg.hl = hl;
    tg.poly = poly;
    return tg;
  });

  // Right-side brackets: Growth B-Need (Tier 5) vs Deficiency D-Needs (Tiers 1-4)
  const bBracket = G(pyrG);
  E('path', { d: 'M152,-142 L168,-142 L168,-106 L152,-106', fill: 'none', stroke: '#FACC15', 'stroke-width': 3 }, bBracket);
  T(bBracket, 180, -126, 'GROWTH (B-NEED)', { size: 16, weight: 800, fill: '#FEF08A' });
  T(bBracket, 180, -104, 'Intensifies as pursued', { size: 14, weight: 700, fill: '#E2E8F0', font: FB });

  const dBracket = G(pyrG);
  E('path', { d: 'M152,-98 L168,-98 L168,156 L152,156', fill: 'none', stroke: '#94A3B8', 'stroke-width': 3 }, dBracket);
  T(dBracket, 180, 10, 'DEFICIENCY', { size: 17, weight: 800, fill: '#E2E8F0' });
  T(dBracket, 180, 34, '(D-NEEDS 1–4)', { size: 16, weight: 800, fill: '#94A3B8' });
  T(dBracket, 180, 58, 'Fade once satisfied', { size: 14, weight: 700, fill: '#CBD5E1', font: FB });

  // Tariq live overlay badges on the pyramid
  const tariqG = G(pyrG);
  const tOk1 = chip(tariqG, '✓ Met: Salary', { size: 16, fill: 'rgba(34,197,94,0.28)', stroke: PSY.emerald, sw: 2.5, color: '#86EFAC' });
  tr(tOk1, 250, 126);
  const tOk2 = chip(tariqG, '✓ Met: Safe Flat', { size: 16, fill: 'rgba(56,189,248,0.28)', stroke: PSY.sky, sw: 2.5, color: '#7DD3FC' });
  tr(tOk2, 250, 62);
  const tBlock = chip(tariqG, '✗ UNMET: Lonely!', { size: 16, fill: 'rgba(239,68,68,0.32)', stroke: '#EF4444', sw: 3, color: '#FCA5A5' });
  tr(tBlock, 250, -4);
  const tTop = chip(tariqG, 'BLOCKED: Project', { size: 15.5, fill: 'rgba(250,204,21,0.2)', stroke: '#FACC15', sw: 2.5, color: '#FEF08A' });
  tr(tTop, 250, -124);

  const pyrFoot = T(pyrG, 0, 198, 'Holistic humanistic view: survival & security take priority over higher growth', { size: 17, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. Real-World Strengths Card
  const cStr = psyCard(d.fg, '**PRACTICAL HUMANISTIC STRENGTHS**\n• Inspired **school breakfast clubs** (Tier 1 Physiological)\n• Pastoral safeguarding & anti-bullying (**Tier 2 Safety**)\n• Factory machine guards, fire exits & permanent contracts (**Tier 2**)', { w: 720, size: 26, icon: 'tick', stroke: PSY.emerald, tab: 'REAL-WORLD IMPACT', tabCol: '#15803D', boldFill: '#56D69B' });

  // 3. Critique 1: Non-Sequential Exceptions & Tay & Diener (2011)
  const cCrit1 = psyCard(d.fg, '**CRITIQUE 1: NON-SEQUENTIAL EXCEPTIONS**\n• Impoverished artists (**Van Gogh**), hunger strikers (**Gandhi**), & mountaineers pursue higher tiers despite lower deficits!\n• **Tay & Diener (2011)**: **60,865 people across 123 countries** — universal needs operate **in parallel**, not strict lockstep!', { w: 720, size: 26, stroke: PSY.gold, tab: 'EMPIRICAL CRITIQUE', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 4. Critique 2: Cultural Bias & Falsifiability
  const cCrit2 = psyCompare(d.fg, {
    title: 'CULTURAL BIAS',
    col: PSY.bad,
    body: '• Individual **self-actualisation** at apex reflects Western **individualism**\n• **Nevis (1983)**: in collectivist China, **social belonging & duty** anchor base & peak',
  }, {
    title: 'HARD TO FALSIFY',
    col: PSY.accent,
    body: '• **Self-actualisation** & **peak experiences** are subjective & vague\n• Very hard to measure or **falsify** in controlled experiments',
  }, { w: 750 });

  d.shot(0, { set: 'stage', cast: { dr_kerr: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('tiers12') - 0.05, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('tier5') - 0.05, { set: 'stage', cast: { dr_kerr: { x: 195, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('tariq') - 0.05, { set: 'stage', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('strength') - 0.05, { set: 'room', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('crit1') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'deadpan' } } })
    .shot(at('crit2') - 0.05, { conf: 'ethics', cast: { ethics: { x: 245, y: 445, s: 1.0, mood: 'deadpan' } } });

  d.pop(pyrG, at('intro') + 0.06, end('tariq') + 0.22, 765, 392);
  d.pop(cStr, at('strength') + 0.06, end('strength') + 0.2, 765, 380);
  d.pop(cCrit1, at('crit1') + 0.06, end('crit1') + 0.2, 775, 385);
  d.pop(cCrit2, at('crit2') + 0.06, end('crit2') + 0.22, 775, 385);

  return t => {
    d.upd(t);
    if (t >= at('intro') && t < at('strength')) {
      const inIntro = t < at('tiers12');
      const in12 = t >= at('tiers12') && t < at('tiers34');
      const in34 = t >= at('tiers34') && t < at('tier5');
      const in5 = t >= at('tier5') && t < at('tariq');
      const inTariq = t >= at('tariq');

      // Build tiers sequentially
      op(tiers[0], P(t, at('intro') + 0.15, 0.35, ease));
      op(tiers[1], P(t, at('intro') + 0.35, 0.35, ease));
      op(tiers[2], P(t, at('intro') + 0.55, 0.35, ease));
      op(tiers[3], P(t, at('intro') + 0.75, 0.35, ease));
      op(tiers[4], P(t, at('intro') + 0.95, 0.35, ease));

      const pulse = 0.55 + 0.45 * wave(t, 1.0);
      op(tiers[0].hl, in12 && t < mid('tiers12', 0.5) ? pulse : 0);
      op(tiers[1].hl, in12 && t >= mid('tiers12', 0.5) ? pulse : 0);
      op(tiers[2].hl, (in34 && t < mid('tiers34', 0.48)) || inTariq ? pulse : 0);
      op(tiers[3].hl, in34 && t >= mid('tiers34', 0.48) ? pulse : 0);
      op(tiers[4].hl, in5 ? pulse : 0);

      // Show brackets during tier5, swap to Tariq overlay during tariq!
      op(bBracket, in5 ? P(t, mid('tier5', 0.3), 0.35, ease) : 0);
      op(dBracket, in5 ? P(t, mid('tier5', 0.3), 0.35, ease) : 0);
      op(tariqG, inTariq ? P(t, at('tariq') + 0.12, 0.35, ease) : 0);

      if (inTariq) {
        setText(pyrTitle, 'WORKED EXAMPLE: TARIQ IN A NEW CITY');
        setText(pyrSub, 'Tiers 1–2 satisfied, but Tier 3 Belonging blocks Tier 5!');
        setText(pyrFoot, 'Exam rule: name BOTH met lower tiers AND the exact unmet tier!');
      } else if (in5) {
        setText(pyrTitle, 'DEFICIENCY (D-NEEDS) vs GROWTH (B-NEED)');
        setText(pyrSub, 'D-Needs 1–4 subside once met · B-Need 5 strengthens when pursued');
        setText(pyrFoot, 'Tier 5 Self-Actualisation: creativity, moral purpose & peak experiences');
      } else if (!inIntro) {
        setText(pyrTitle, 'MASLOW’S HIERARCHY OF NEEDS (1943)');
        setText(pyrSub, 'Mnemonic: Please Stop Leaving Every Saturday');
        setText(pyrFoot, 'Remember: Tier 3 Love & Belonging ALWAYS precedes Tier 4 Esteem!');
      }
    }
  };
});
