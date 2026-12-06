/* Scene 3: Biological & Evolutionary Explanations (Hamilton 1964 Kin Selection, Trivers 1971 Reciprocal Altruism,
   Rushton 2004 & Rushton et al. 1986 Twin Studies).
   Bespoke animated showpieces: (1) Hamilton's Relatedness Ladder (1.0 -> 0.5 -> 0.25 -> 0.125 -> 0) + Swimmer Rule Calculator;
   (2) Split Rushton (2004) Variance Bar (42% / 23% / 35%) + Rushton et al. (1986) MZ vs DZ Twin Correlations! */
scene('evolution', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.add('stage', psyStageBg(d.bg));
  d.who('tara'); d.who('dr_kerr'); d.who('stat'); d.who('hippo'); d.who('ethics');

  // 1. Darwin's Alarm-Call Puzzle card
  const cDarw = psyCard(d.fg, '**DARWIN’S EVOLUTIONARY PUZZLE**\n• A prairie dog barks an alarm call at a diving hawk — drawing the predator to **itself**!\n• If alarm calls save **4 full siblings** (each **50%** shared alleles): **4 × 0.5 = 2.0** gene copies survive — **twice** its own body!', { w: 730, size: 26, stroke: PSY.gold, tab: 'DISCOVERY PUZZLE', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 2. Bespoke Showpiece 1: Hamilton's Relatedness Ladder & Swimmer Rule Calculator
  const hamG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.sky, 'stroke-width': 4 }, hamG);
  T(hamG, 0, -182, 'KIN SELECTION & HAMILTON’S RULE (1964):  r × B > C', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Halving relatedness ladder
  const rels = [
    ['MZ Twin', 1.0, '1.00 (100%)', '#38BDF8'],
    ['Sibling / Parent', 0.5, '0.50 (50%)', '#60A5FA'],
    ['Aunt / Grandp.', 0.25, '0.25 (25%)', '#818CF8'],
    ['First Cousin', 0.125, '0.125 (12.5%)', '#C084FC'],
    ['Stranger', 0.0, '0.00 (0%)', '#64748B'],
  ];
  const relBars = rels.map(([lbl, val, txt, col], i) => {
    const y = -112 + i * 52;
    T(hamG, -226, y + 6, lbl, { size: 15, weight: 800, anchor: 'end', fill: '#E2E8F0', font: FB });
    const bar = E('rect', { x: -214, y: y - 13, width: 0, height: 26, rx: 6, fill: col }, hamG);
    const vTxt = T(hamG, -206 + Math.max(8, val * 124), y + 6, txt, { size: 14, weight: 800, fill: col, font: FB });
    return { bar, vTxt, w: Math.max(6, val * 124) };
  });

  // Right: Worked Swimmer Rescue Calculator (C = 0.30, B = 1.00)
  const calcG = G(hamG); tr(calcG, 210, -10);
  E('rect', { x: -144, y: -124, width: 288, height: 248, rx: 14, fill: 'rgba(30,41,59,0.95)', stroke: PSY.gold, 'stroke-width': 2.5 }, calcG);
  T(calcG, 0, -90, 'SWIMMER RESCUE TEST', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(calcG, 0, -64, 'Cost C = 0.30  ·  Benefit B = 1.00', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const cSib = G(calcG); tr(cSib, 0, -10);
  E('rect', { x: -128, y: -32, width: 256, height: 64, rx: 10, fill: 'rgba(34,197,94,0.2)', stroke: PSY.emerald, 'stroke-width': 2 }, cSib);
  T(cSib, 0, -6, 'Full Sibling (r = 0.50)', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(cSib, 0, 18, '0.50 × 1.00 = 0.50 > 0.30  ✓', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const cCou = G(calcG); tr(cCou, 0, 74);
  E('rect', { x: -128, y: -32, width: 256, height: 64, rx: 10, fill: 'rgba(239,68,68,0.2)', stroke: PSY.bad, 'stroke-width': 2 }, cCou);
  T(cCou, 0, -6, '1 First Cousin (r = 0.125)', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(cCou, 0, 18, '0.125 < 0.30 ✗  (Needs 3: 0.375)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  T(hamG, 0, 182, 'Inclusive fitness = Direct fitness (own offspring) + Indirect fitness (shared kin alleles)', { size: 17, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 3. Empirical Kin Support card
  const cKinEv = psySteps(d.fg, 'EMPIRICAL SUPPORT FOR KIN SELECTION', [
    ['BURNSTEIN', '**1994:** House fire saved **0.5** kin over **0.125**'],
    ['MADSEN', '**2007:** Wall-sit longest for **0.5 > 0.25 > 0.125**'],
  ], { w: 745, stroke: PSY.emerald });

  // 4. Reciprocal Altruism & Brain Chemistry steps
  const cRecip = psySteps(d.fg, 'HELPING STRANGERS (r = 0) & NEUROBIOLOGY', [
    ['TRIVERS', '**Reciprocal Altruism (1971):** Swapping favours'],
    ['CHEATERS', '**Cheater-detection:** Gratitude vs outrage'],
    ['OXYTOCIN', 'Boosts **trust**, **bonding**, and in-group empathy'],
    ['DOPAMINE', 'Reward circuits spark a **“helper’s high”**'],
  ], { w: 745, stroke: PSY.accent });

  // 5. Rushton (2004) Procedure card
  const cRush04 = psyCard(d.fg, '**COMPULSORY STUDY — RUSHTON (2004) TWIN STUDY**\n• **Sample:** **322 adult twin pairs** — **174 MZ** (identical, 100% shared genes) & **148 DZ** (fraternal, ~50% shared genes)\n• **Measure:** **22-item Social Responsibility Questionnaire** assessing prosocial attitudes and civic duty', { w: 740, size: 25, stroke: PSY.rose, tab: 'COMPULSORY TWIN STUDY', tabCol: '#BE123C', boldFill: '#FFE45C' });

  // 6. Bespoke Showpiece 2: Split Rushton (2004) Variance + Rushton et al. (1986) MZ vs DZ Correlations
  const rushG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.gold, 'stroke-width': 4 }, rushG);
  T(rushG, 0, -182, 'RUSHTON TWIN STUDIES: GENES + ENVIRONMENT (NEVER 100%!)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left half: Rushton (2004) 322 pairs stacked variance bar
  T(rushG, -190, -136, 'Rushton (2004) · 322 Pairs', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const r2004 = [
    ['42% Genetic', 42, PSY.emerald],
    ['23% Shared Family', 23, PSY.sky],
    ['35% Unique Env.', 35, PSY.violet],
  ];
  const stackBars = [];
  let sy = -105;
  r2004.forEach(([lbl, pct, col]) => {
    const h = pct * 2.15;
    const rect = E('rect', { x: -310, y: sy, width: 240, height: 0, rx: 8, fill: col, opacity: 0.9 }, rushG);
    const txt = T(rushG, -190, sy + h / 2 + 6, lbl, { size: 17, weight: 800, anchor: 'middle', fill: '#0F172A' });
    stackBars.push({ rect, txt, h });
    sy += h + 6;
  });

  E('line', { x1: -20, y1: -145, x2: -20, y2: 145, stroke: '#475569', 'stroke-width': 2.5, 'stroke-dasharray': '6 6' }, rushG);

  // Right half: Rushton et al. (1986) 573 pairs MZ vs DZ correlations
  T(rushG, 175, -136, 'Rushton et al. (1986) · 573 Pairs', { size: 18, weight: 800, anchor: 'middle', fill: '#F9A8D4' });
  E('line', { x1: 15, y1: 100, x2: 340, y2: 100, stroke: '#94A3B8', 'stroke-width': 2.5 }, rushG);
  const corrData = [
    { x: 60,  r: 0.53, col: PSY.emerald, l1: '0.53', l2: 'MZ Alt.' },
    { x: 132, r: 0.25, col: '#86EFAC',   l1: '0.25', l2: 'DZ Alt.' },
    { x: 222, r: 0.54, col: PSY.violet,  l1: '0.54', l2: 'MZ Emp.' },
    { x: 294, r: 0.20, col: '#DDD6FE',   l1: '0.20', l2: 'DZ Emp.' },
  ];
  const corrBars = corrData.map(c => {
    const h = c.r * 310;
    const b = E('rect', { x: c.x - 26, y: 100, width: 52, height: 0, rx: 6, fill: c.col }, rushG);
    const vt = T(rushG, c.x, 100 - h - 10, c.l1, { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(rushG, c.x, 126, c.l2, { size: 14, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return { b, vt, h };
  });
  T(rushG, 0, 184, 'MZ correlations ~2× DZ → ~42–50% genetic heritability + huge non-shared environment!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 7. Biological Evaluation compare card
  const cBioEval = psyCompare(d.fg, {
    title: 'STRENGTHS (BIOLOGY)',
    col: PSY.good,
    body: '• Explains cross-cultural kinship universals\n• Backed by quantitative **twin data** & **oxytocin / dopamine** neurobiology',
  }, {
    title: 'LIMITATIONS',
    col: PSY.bad,
    body: '• **Biological reductionism** (cannot explain anonymous kidney donation to strangers)\n• **Self-report social desirability bias**\n• **Equal environments assumption** (MZ twins treated alike)',
  }, { w: 750 });

  d.shot(0, { set: 'room', cast: { tara: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('kin') - 0.05, { set: 'stage', cast: { dr_kerr: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('kinev') - 0.05, { set: 'room', cast: { stat: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('recip') - 0.05, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('rush04') - 0.05, { set: 'room', cast: { stat: { x: 205, y: 465, s: 0.96, mood: 'neutral' } } })
    .shot(at('rushbars') - 0.05, { set: 'stage', cast: { stat: { x: 195, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('bioeval') - 0.05, { conf: 'ethics', cast: { ethics: { x: 245, y: 445, s: 1.0, mood: 'deadpan' } } });

  d.pop(cDarw, at('darwin') + 0.06, end('darwin') + 0.2, 765, 375);
  d.pop(hamG, at('kin') + 0.06, end('kin') + 0.22, 765, 390);
  d.pop(cKinEv, at('kinev') + 0.06, end('kinev') + 0.2, 765, 375);
  d.pop(cRecip, at('recip') + 0.06, end('recip') + 0.2, 765, 385);
  d.pop(cRush04, at('rush04') + 0.06, end('rush04') + 0.2, 765, 375);
  d.pop(rushG, at('rushbars') + 0.06, end('rushbars') + 0.22, 765, 390);
  d.pop(cBioEval, at('bioeval') + 0.08, end('bioeval') + 0.22, 775, 385);

  return t => {
    d.upd(t);
    if (t >= at('kin') && t < at('kinev')) {
      relBars.forEach(({ bar, vTxt, w }, i) => {
        const bp = P(t, at('kin') + 0.15 + i * 0.35, 0.55, easeOut);
        attr(bar, 'width', w * bp);
        op(vTxt, bp);
      });
      op(cSib, P(t, mid('kin', 0.52), 0.35, ease));
      op(cCou, P(t, mid('kin', 0.72), 0.35, ease));
    }
    if (t >= at('kinev') && t < at('recip')) {
      const p = clamp((t - at('kinev')) / Math.max(0.1, end('kinev') - at('kinev')));
      cKinEv.step(1 + p * 1.5);
    }
    if (t >= at('recip') && t < at('rush04')) {
      const p = clamp((t - at('recip')) / Math.max(0.1, end('recip') - at('recip')));
      cRecip.step(1 + p * 3.5);
    }
    if (t >= at('rushbars') && t < at('bioeval')) {
      stackBars.forEach(({ rect, txt, h }, i) => {
        const bp = P(t, at('rushbars') + 0.1 + i * 0.3, 0.55, easeOut);
        attr(rect, 'height', h * bp);
        op(txt, bp);
      });
      corrBars.forEach(({ b, vt, h }, i) => {
        const bp = P(t, mid('rushbars', 0.42) + i * 0.2, 0.55, easeOut);
        attr(b, 'y', 100 - h * bp); attr(b, 'height', h * bp); op(vt, bp);
      });
    }
  };
});
