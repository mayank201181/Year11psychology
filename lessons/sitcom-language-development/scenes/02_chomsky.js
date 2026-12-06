/* Scene 2: Chomsky's Nativist Theory & the LAD + Compulsory Study Senghas (1995) Nicaraguan Sign Language.
   Bespoke animated showpieces: (1) Chomsky Innate LAD Machine (Poverty of Stimulus -> Universal Grammar switches +
   Sensitive Period neuroplasticity gauge + Genie case); (2) Senghas (1995) Cohort 1 Pidgin vs Young Cohort 2 (<7-10)
   full ISN spatial grammar vs Late (>10) bar comparison! */
scene('chomsky', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.add('stage', psyStageBg(d.bg));
  d.who('dr_kerr'); d.who('hippo'); d.who('ethics'); d.who('tara'); d.who('stat');

  // 1. Bespoke Chomsky LAD Machine Panel (nativist + poverty)
  const ladG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.sky, 'stroke-width': 4 }, ladG);
  T(ladG, 0, -182, 'CHOMSKY (1959): NATIVIST THEORY & THE LAD', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Impoverished Input
  const inBox = G(ladG); tr(inBox, -248, -28);
  E('rect', { x: -98, y: -88, width: 196, height: 176, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: PSY.gold, 'stroke-width': 3 }, inBox);
  T(inBox, 0, -54, 'MESSY INPUT', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(inBox, 0, -18, 'Slips & fragments', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(inBox, 0, 12, '“um— wait—”', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(inBox, 0, 48, '≈0 grammar fixes', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Centre: Glowing LAD Module
  const modBox = G(ladG); tr(modBox, 0, -28);
  const ladGlow = E('rect', { x: -108, y: -98, width: 216, height: 196, rx: 18, fill: 'none', stroke: '#38BDF8', 'stroke-width': 6, opacity: 0.7 }, modBox);
  E('rect', { x: -100, y: -90, width: 200, height: 180, rx: 16, fill: 'rgba(56,189,248,0.2)', stroke: PSY.sky, 'stroke-width': 3.5 }, modBox);
  T(modBox, 0, -56, 'INNATE LAD', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(modBox, 0, -26, 'Universal Grammar', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  // 3 parameter switches
  const swDots = [-48, 0, 48].map((sx, idx) => {
    E('rect', { x: sx - 16, y: 2, width: 32, height: 52, rx: 10, fill: '#0F172A', stroke: '#7DD3FC', 'stroke-width': 2 }, modBox);
    const dot = E('circle', { cx: sx, cy: 18, r: 9, fill: '#56D69B' }, modBox);
    return { dot, sx, idx };
  });
  T(modBox, 0, 74, 'NP · VP · Recursion', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Right: Fluent Grammar Output
  const outBox = G(ladG); tr(outBox, 248, -28);
  E('rect', { x: -98, y: -88, width: 196, height: 176, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: PSY.good, 'stroke-width': 3 }, outBox);
  T(outBox, 0, -54, 'FULL SYNTAX', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(outBox, 0, -14, 'Infinite novel', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(outBox, 0, 14, 'grammatical', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(outBox, 0, 42, 'sentences!', { size: 17, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  const a1 = arrow(ladG, -148, -28, -104, -28, { color: PSY.gold, width: 4.5, head: 13 });
  const a2 = arrow(ladG, 104, -28, 148, -28, { color: PSY.good, width: 4.5, head: 13 });
  const sigDot = E('circle', { r: 8, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2.5 }, ladG);

  // Bottom Poverty of Stimulus banner
  const povBar = G(ladG); tr(povBar, 0, 148);
  E('rect', { x: -342, y: -50, width: 684, height: 100, rx: 16, fill: 'rgba(192,132,252,0.16)', stroke: PSY.accent, 'stroke-width': 2.5 }, povBar);
  T(povBar, 0, -14, 'POVERTY OF THE STIMULUS ARGUMENT', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(povBar, 0, 22, 'Messy adult speech lacks grammar fixes — syntax must be pre-wired!', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 2. Sensitive Period + Genie Card (period)
  const perG = G(d.fg);
  E('rect', { x: -365, y: -210, width: 730, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.teal, 'stroke-width': 4 }, perG);
  T(perG, 0, -166, 'SENSITIVE PERIOD (LENNEBERG, 1967) & GENIE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Plasticity curve bar
  E('rect', { x: -315, y: -120, width: 340, height: 54, rx: 12, fill: 'rgba(86,214,155,0.25)', stroke: PSY.good, 'stroke-width': 3 }, perG);
  T(perG, -145, -86, '0 – 7/10 yrs: PEAK PLASTICITY', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('rect', { x: 35, y: -120, width: 280, height: 54, rx: 12, fill: 'rgba(255,107,107,0.18)', stroke: PSY.bad, 'stroke-width': 3 }, perG);
  T(perG, 175, -86, 'Puberty+: Gradual Decline', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(perG, 0, -34, 'Psychologists prefer “Sensitive Period” (gradual decline, not overnight shut-off)', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Genie box
  E('rect', { x: -338, y: -6, width: 676, height: 186, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: PSY.gold, 'stroke-width': 2.5 }, perG);
  T(perG, -318, 32, '**Genie (Curtiss, 1977)** — rescued from isolation at **age 13½**', { size: 19, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(perG, -318, 72, '✓  Learned hundreds of words (“Applesauce buy store”)', { size: 18, weight: 700, fill: '#56D69B', font: FB });
  T(perG, -318, 108, '✗  Never mastered full grammar (auxiliaries, WH-questions)', { size: 18, weight: 700, fill: '#FCA5A5', font: FB });
  T(perG, -318, 148, '⚠  **Confounds:** severe abuse & malnutrition limit pure age proof!', { size: 17.5, weight: 700, fill: '#FFE45C', boldFill: '#FFE45C', font: FB });

  // 3. Senghas (1995) Background Card
  const cSenBg = psyCard(d.fg, '**COMPULSORY STUDY — SENGHAS (1995)**\n(and Senghas & Coppola, 2001)\n• **1977 Managua school:** united **~50** deaf pupils (soon **400+**)\n• Only simple **homesigns** beforehand; Spanish lip-reading failed\n• Pupils invented a sign language on **playgrounds & buses**!', { w: 720, size: 26, stroke: PSY.accent, tab: 'NICARAGUAN SIGN LANGUAGE', tabCol: '#7E22CE', boldFill: '#FFE45C' });

  // 4. Senghas Method Steps
  const cSenMeth = psySteps(d.fg, 'SENGHAS (1995): QUASI-EXPERIMENTAL DESIGN', [
    ['COHORTS', '**Cohort 1** (late 70s) vs **Cohort 2** (mid-80s+)'],
    ['ENTRY AGE', '**Early (<7)** · **Middle (7–10)** · **Late (>10)**'],
    ['TASK', 'Retell a **2-minute cartoon** to a deaf peer'],
    ['CODING', 'Video-scored for **spatial verb grammar**'],
  ], { w: 740, stroke: PSY.gold });

  // 5. Bespoke Senghas Results Bar & Cohort Visual
  const senResG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.emerald, 'stroke-width': 4 }, senResG);
  T(senResG, 0, -182, 'SENGHAS (1995): COHORT & SENSITIVE-PERIOD RESULTS', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const makeRow = (y, badge, desc, pct, col) => {
    const rg = G(senResG); tr(rg, 0, y);
    E('rect', { x: -345, y: -42, width: 690, height: 84, rx: 14, fill: 'rgba(30,41,59,0.88)', stroke: col, 'stroke-width': 2.5 }, rg);
    T(rg, -322, -8, badge, { size: 19, weight: 800, fill: col });
    T(rg, -322, 24, desc, { size: 17, weight: 700, fill: '#E2E8F0', font: FB });
    const m = meter(rg, { w: 182, h: 24, color: col });
    tr(m, 142, -12);
    return { rg, m, pct };
  };
  const rC1 = makeRow(-96, 'COHORT 1 (Homesigners)', 'Pooled gestures → rough PIDGIN (limited grammar)', 0.42, PSY.gold);
  const rC2 = makeRow(8,   'YOUNG COHORT 2 (<7–10 yrs)', 'Created FULL ISN spatial verb grammar!', 0.96, PSY.emerald);
  const rLt = makeRow(112, 'LATE ENTRANTS (>10 yrs)', 'Incomplete grammar despite equal signing years', 0.34, PSY.bad);

  T(senResG, 0, 192, 'Supports BOTH Innate LAD (invented syntax) & Sensitive Period (<10 yrs)!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 6. Evaluation Compare Card
  const cEval = psyCompare(d.fg, {
    title: 'STRENGTHS (CHOMSKY & NSL)',
    col: PSY.good,
    body: '• Explains universal stages & **overregularisation**\n• **Senghas (1995)** caught grammar being created live!\n• Guides early newborn hearing screening (**<7 yrs**)',
  }, {
    title: 'LIMITATIONS',
    col: PSY.bad,
    body: '• **LAD** is a theoretical **“black box”** (no single MRI spot)\n• Underestimates social talk: **Bard & Sachs’s “Jim”** (TV/radio only) failed until live speech!',
  }, { w: 750 });

  d.shot(0, { set: 'stage', cast: { dr_kerr: { x: 195, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('poverty') - 0.05, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('period') - 0.05, { conf: 'ethics', cast: { ethics: { x: 240, y: 445, s: 0.98, mood: 'deadpan' } } })
    .shot(at('senbg') - 0.05, { set: 'room', cast: { tara: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('senmeth') - 0.05, { conf: 'stat', cast: { stat: { x: 240, y: 445, s: 0.98, mood: 'happy' } } })
    .shot(at('senres') - 0.05, { set: 'stage', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('seneval') - 0.05, { set: 'room', cast: { dr_kerr: { x: 200, y: 495, s: 0.94, mood: 'neutral' } } });

  d.pop(ladG, at('nativist') + 0.06, end('poverty') + 0.2, 765, 390);
  d.pop(perG, at('period') + 0.06, end('period') + 0.2, 775, 390);
  d.pop(cSenBg, at('senbg') + 0.06, end('senbg') + 0.2, 765, 375);
  d.pop(cSenMeth, at('senmeth') + 0.06, end('senmeth') + 0.2, 775, 385);
  d.pop(senResG, at('senres') + 0.06, end('senres') + 0.22, 765, 390);
  d.pop(cEval, at('seneval') + 0.06, end('seneval') + 0.22, 765, 385);

  return t => {
    d.upd(t);
    if (t >= at('nativist') && t < at('period')) {
      op(ladGlow, 0.4 + 0.45 * wave(t, 1.2));
      a1.set(P(t, at('nativist') + 0.2, 0.6, ease));
      a2.set(P(t, mid('nativist', 0.45), 0.6, ease));
      swDots.forEach(({ dot, idx }) => {
        const up = Math.sin(t * 2.2 + idx * 1.6) > 0;
        attr(dot, 'cy', up ? 16 : 40);
      });
      const u = (t * 0.55) % 1;
      tr(sigDot, lerp(-148, 148, u), -28);
      op(povBar, P(t, at('poverty') + 0.05, 0.4, ease));
    }
    if (t >= at('senmeth') && t < at('senres')) {
      const p = clamp((t - at('senmeth')) / Math.max(0.1, end('senmeth') - at('senmeth')));
      cSenMeth.step(1 + p * 3.5);
    }
    if (t >= at('senres') && t < at('seneval')) {
      rC1.m.set(rC1.pct * P(t, at('senres') + 0.12, 0.7, ease));
      rC2.m.set(rC2.pct * P(t, mid('senres', 0.25), 0.8, ease));
      rLt.m.set(rLt.pct * P(t, mid('senres', 0.62), 0.7, ease));
    }
  };
});
