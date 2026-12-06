/* Scene 5: Locke & Latham (1990) Cognitive Goal-Setting Theory, SMART Framework, Process vs Outcome Goals,
   100 m Sprinter Worked Upgrade & Multi-Theory Applications.
   Bespoke animated showpiece: 5-Pillar SMART Engine (S · M · A · R · T) lighting up sequentially and feeding
   into a glowing Feedback & Commitment base bar! */
scene('goals', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.add('stage', psyStageBg(d.bg));
  d.who('dr_kerr'); d.who('hippo'); d.who('tara'); d.who('stat');

  // 1. Locke & Latham (1990): Student A vs Student B Compare
  const cLocke = psyCompare(d.fg, {
    title: 'STUDENT A (VAGUE)',
    col: PSY.bad,
    body: '• “Revise Psychology much harder this month!”\n• Vague **“do your best”** wishes invite self-deception\n• Almost any effort counts as “trying”!',
  }, {
    title: 'STUDENT B (SMART)',
    col: PSY.good,
    body: '• Two timed **15-mark Paper 2** sections every **Tue & Thu 4:30 pm** for **4 weeks**\n• Scoring **≥ 80%** + feedback & commitment\n• Completes **3× more** revision!',
  }, { w: 750 });

  // 2. Bespoke Animated 5-Pillar SMART Engine (Locke & Latham, 1990)
  const smG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.accent, 'stroke-width': 4 }, smG);
  T(smG, 0, -182, 'LOCKE & LATHAM (1990): THE SMART ENGINE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const specs = [
    ['S', 'Specific', 'Exact action', 'No vagueness', 'rgba(56,189,248,0.2)', '#38BDF8', '#7DD3FC'],
    ['M', 'Measurable', 'Quantified %', 'or number', 'rgba(34,197,94,0.2)', '#22C55E', '#86EFAC'],
    ['A', 'Achievable', 'Optimal stretch', '(SDT competence)', 'rgba(250,204,21,0.22)', '#FACC15', '#FEF08A'],
    ['R', 'Realistic', 'Relevant & valued', '(SDT autonomy)', 'rgba(244,114,182,0.2)', '#EC4899', '#F9A8D4'],
    ['T', 'Time-bound', 'Clear deadline', 'or schedule', 'rgba(167,139,250,0.22)', '#A78BFA', '#DDD6FE'],
  ];
  const pillars = specs.map(([let_, name, l1, l2, fill, stroke, col], i) => {
    const cx = -280 + i * 140;
    const pg = G(smG); tr(pg, cx, -32);
    const hl = E('rect', { x: -68, y: -116, width: 136, height: 224, rx: 16, fill: 'none', stroke: '#FFE45C', 'stroke-width': 5, opacity: 0 }, pg);
    E('rect', { x: -62, y: -110, width: 124, height: 212, rx: 14, fill, stroke, 'stroke-width': 3 }, pg);
    E('circle', { cx: 0, cy: -62, r: 26, fill: stroke }, pg);
    T(pg, 0, -52, let_, { size: 30, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(pg, 0, -2, name, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(pg, 0, 32, l1, { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    T(pg, 0, 56, l2, { size: 13, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    pg.hl = hl;
    return pg;
  });

  const baseBar = G(smG); tr(baseBar, 0, 148);
  E('rect', { x: -340, y: -44, width: 680, height: 88, rx: 16, fill: 'rgba(192,132,252,0.2)', stroke: PSY.gold, 'stroke-width': 3 }, baseBar);
  T(baseBar, 0, -8, '+ TIMELY FEEDBACK & SELF-CHOSEN COMMITMENT', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(baseBar, 0, 22, 'Directs Attention · Boosts Effort · Sustains Mastery Persistence', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 3. Outcome Goals vs Process / Mastery Goals Compare
  const cProc = psyCompare(d.fg, {
    title: 'OUTCOME GOALS',
    col: PSY.bad,
    body: '• “Win the championship” / “Top the cohort”\n• Depends on **opponents** outside your control\n• Spikes anxiety past the **Yerkes-Dodson** peak!',
  }, {
    title: 'PROCESS / MASTERY GOALS',
    col: PSY.good,
    body: '• **30 free-throws daily** for **3 weeks**, aiming for **24/30**\n• 100% controllable effort & strategy\n• Builds **SDT competence** & intrinsic persistence!',
  }, { w: 750 });

  // 4. Worked Example: 100 m Sprinter SMART Upgrade
  const cSprint = psySteps(d.fg, 'SMART UPGRADE: 100 m SPRINTER (PB 13.4 s)', [
    ['VAGUE', '“Get faster at 100 m sometime soon”'],
    ['MISSING', 'No **Measurable** target · No **Time-bound** date'],
    ['S · M · A', 'Cut **13.4 s → 13.0 s or under** (**0.4 s** drop)'],
    ['R · T', 'Inter-school track · **8 wks**, 2× block starts/wk'],
  ], { w: 740, stroke: PSY.emerald });

  // 5. Multi-Theory Applications Card (Education, Workplace, Sport + Duolingo)
  const cApps = psySteps(d.fg, 'MULTI-THEORY CIE INTERVENTION MATRIX', [
    ['EDUCATION', '**SMART** + mastery praise (tokens: dull drills)'],
    ['WORKPLACE', '**Maslow** safety + **SDT** autonomy + SMART'],
    ['SPORT', 'Autonomy coaching (**Calvo**) + process SMART'],
    ['APPS', '**Duolingo** XP tokens — streak anxiety risk!'],
  ], { w: 740, stroke: PSY.sky });

  // 6. Goal-Setting Evaluation Compare
  const cEval = psyCompare(d.fg, {
    title: 'STRENGTHS (LOCKE & LATHAM)',
    col: PSY.good,
    body: '• **Highly replicable** across school, work & sport\n• Operationalises progress cleanly\n• Empowers self-regulation when co-authored',
  }, {
    title: 'LIMITATIONS',
    col: PSY.bad,
    body: '• Externally imposed **quotas** thwart **autonomy**\n• **Tunnel vision** ignores unmeasured teamwork/ethics\n• Unrealistic targets spark panic & dropout',
  }, { w: 750 });

  d.shot(0, { set: 'room', cast: { dr_kerr: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('smart') - 0.05, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('process') - 0.05, { set: 'room', cast: { stat: { x: 195, y: 465, s: 0.95, mood: 'neutral' } } })
    .shot(at('sprint') - 0.05, { set: 'room', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('apps') - 0.05, { set: 'room', cast: { dr_kerr: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('geval') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'deadpan' } } });

  d.pop(cLocke, at('locke') + 0.06, end('locke') + 0.2, 765, 385);
  d.pop(smG, at('smart') + 0.06, end('smart') + 0.22, 765, 390);
  d.pop(cProc, at('process') + 0.06, end('process') + 0.2, 765, 385);
  d.pop(cSprint, at('sprint') + 0.06, end('sprint') + 0.2, 765, 385);
  d.pop(cApps, at('apps') + 0.06, end('apps') + 0.2, 765, 385);
  d.pop(cEval, at('geval') + 0.06, end('geval') + 0.22, 775, 385);

  return t => {
    d.upd(t);
    if (t >= at('smart') && t < at('process')) {
      const p = clamp((t - at('smart')) / Math.max(0.1, end('smart') - at('smart')));
      const pulse = 0.6 + 0.4 * wave(t, 0.8);
      pillars.forEach((pg, i) => {
        op(pg, P(t, at('smart') + i * 0.25, 0.35, ease));
        const active = p >= i * 0.19 && p < (i + 1) * 0.19 + 0.05;
        op(pg.hl, active ? pulse : 0);
      });
      op(baseBar, P(t, mid('smart', 0.45), 0.4, ease));
    }
    if (t >= at('sprint') && t < at('apps')) {
      const p = clamp((t - at('sprint')) / Math.max(0.1, end('sprint') - at('sprint')));
      cSprint.step(1 + p * 4.5);
    }
    if (t >= at('apps') && t < at('geval')) {
      const p = clamp((t - at('apps')) / Math.max(0.1, end('apps') - at('apps')));
      cApps.step(1 + p * 4.5);
    }
  };
});
