/* Scene 5: Dream Theories (Freud 1900 vs Hobson & McCarley 1977 + Solms 2000) & Compulsory Studies
   Williams et al. (1992) and Iorio, Sommantico & Parrello (2020).
   Bespoke animated showpieces: (1) Freud Wish-Fulfilment Iceberg (Latent -> Dreamwork -> Manifest) vs
   Hobson & McCarley Brainstem Pons -> Forebrain Cortex Synthesis; (2) Williams 2x Bizarreness Ratio Chart;
   (3) Iorio et al. (2020) COVID-19 Lockdown Dream Themes & Continuity Panel (N = 796). */
scene('dreams', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.add('stage', psyStageBg(d.bg));
  d.who('dr_kerr'); d.who('hippo'); d.who('tara'); d.who('stat'); d.who('ethics');

  // 1. Bespoke Freud Iceberg vs Hobson & McCarley Pons-to-Cortex Diagram
  const thG = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.accent, 'stroke-width': 4 }, thG);
  const thTitle = T(thG, 0, -188, 'FREUD (1900) VS HOBSON & McCARLEY (1977)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left panel: Freud Iceberg (Manifest above waterline, Latent below)
  const frG = G(thG); tr(frG, -178, 12);
  const hlFr = E('rect', { x: -172, y: -170, width: 344, height: 344, rx: 18, fill: 'none', stroke: '#FFE45C', 'stroke-width': 5, opacity: 0 }, frG);
  E('rect', { x: -166, y: -164, width: 332, height: 332, rx: 14, fill: 'rgba(167,139,250,0.14)', stroke: PSY.violet, 'stroke-width': 3 }, frG);
  T(frG, 0, -132, 'FREUD (1900): WISH-FULFILMENT', { size: 17, weight: 800, anchor: 'middle', fill: '#C084FC' });
  T(frG, 0, -108, '“The royal road to the unconscious”', { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  // Iceberg silhouette + waterline
  E('polygon', { points: '0,-86 68,-12 -68,-12', fill: 'rgba(224,242,254,0.32)', stroke: '#7DD3FC', 'stroke-width': 2.5 }, frG);
  E('line', { x1: -145, y1: -12, x2: 145, y2: -12, stroke: PSY.sky, 'stroke-width': 2.5, 'stroke-dasharray': '8 5' }, frG);
  E('polygon', { points: '-68,-12 68,-12 108,118 -108,118', fill: 'rgba(139,92,246,0.3)', stroke: PSY.violet, 'stroke-width': 2.5 }, frG);
  T(frG, 0, -48, 'MANIFEST', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(frG, 0, -26, '(M = Movie plot)', { size: 13, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  const aDw = arrow(frG, 0, 56, 0, 8, { color: '#FFE45C', width: 4, head: 11 });
  T(frG, 0, 74, 'LATENT CONTENT', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(frG, 0, 98, '(L = Locked id wish)', { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(frG, 0, 146, 'Disguised via Dreamwork to protect sleep', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right panel: Hobson & McCarley Activation-Synthesis
  const hmG = G(thG); tr(hmG, 178, 12);
  const hlHm = E('rect', { x: -172, y: -170, width: 344, height: 344, rx: 18, fill: 'none', stroke: '#FFE45C', 'stroke-width': 5, opacity: 0 }, hmG);
  E('rect', { x: -166, y: -164, width: 332, height: 332, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: PSY.sky, 'stroke-width': 3 }, hmG);
  T(hmG, 0, -132, 'HOBSON & McCARLEY (1977)', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(hmG, 0, -108, 'Activation-Synthesis (Neurobiology)', { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Forebrain Synthesis box (top)
  E('rect', { x: -136, y: -86, width: 272, height: 74, rx: 12, fill: 'rgba(30,41,59,0.95)', stroke: PSY.emerald, 'stroke-width': 2.5 }, hmG);
  T(hmG, 0, -56, '2. FOREBRAIN CORTEX', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(hmG, 0, -30, 'Synthesis: weaves best-fit story', { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  const aPgo = arrow(hmG, 0, 40, 0, -10, { color: PSY.gold, width: 4.5, head: 13 });
  T(hmG, 72, 22, 'PGO waves ↑', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pgoDot = E('circle', { r: 7, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2 }, hmG);

  // Brainstem Pons Activation box (bottom)
  E('rect', { x: -136, y: 42, width: 272, height: 74, rx: 12, fill: 'rgba(30,41,59,0.95)', stroke: PSY.gold, 'stroke-width': 2.5 }, hmG);
  T(hmG, 0, 72, '1. PONS (BRAINSTEM)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hmG, 0, 98, 'Activation: random REM firing + atonia', { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(hmG, 0, 146, 'Bottom-up REM bursts → bizarre narrative!', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 2. Freud Dreamwork Steps + Critique
  const cDw = psySteps(d.fg, 'FREUD’S 4 DREAMWORK TOOLS & CRITIQUE', [
    ['CONDENSE', 'Compress multiple ideas or people into **one figure**'],
    ['DISPLACE', 'Shift taboo emotion onto a **trivial detail**'],
    ['SYMBOLISE', 'Turn abstract impulses into **concrete visual objects**'],
    ['LIMITS', '**Unfalsifiable** (“resistance”), **Dora/Wolf Man** bias, trauma'],
  ], { w: 745, stroke: PSY.violet });

  // 3. Mei Violin Audition Stem Comparison
  const cMei = psyCompare(d.fg, {
    title: 'FREUD ON MEI’S DREAM',
    col: PSY.violet,
    body: '• Spaghetti bow & frozen legs = **manifest** storyline\n• **Dreamwork** (symbolism/displacement) hides a **latent** wish to escape her audition',
  }, {
    title: 'ACTIVATION-SYNTHESIS',
    col: PSY.sky,
    body: '• **Pons** fires random REM spikes while **muscle atonia** paralyses her legs\n• **Forebrain** stitches signals + violin memories into frozen onstage plot',
  }, { w: 745 });

  // 4. Solms (2000) Evaluation Card
  const cSolms = psyCard(d.fg, '**EVALUATING ACTIVATION-SYNTHESIS**\n• **Strength:** Objectively testable via **EEG, PET scans** & explains running-in-treacle motor atonia.\n• **Limit — Biologically Reductionist:** **Solms (2000)** found patients with **brainstem pons lesions still dreamed**, whereas **ventromedial forebrain** motivational lesions **abolished dreaming** despite normal REM!', { w: 730, size: 24, stroke: PSY.gold, tab: 'SOLMS (2000) CHALLENGE', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 5. Williams et al. (1992) Procedure + Bespoke 2x Bizarreness Ratio Chart
  const cWilProc = psyCard(d.fg, '**COMPULSORY STUDY — WILLIAMS ET AL. (1992)**\n• **Sample:** **12 Harvard Extension biopsychology students** (**2M, 10F**, aged **23–45**)\n• **Procedure:** Home logs yielding **120 reports** (**60 dream / 60 waking-fantasy pairs**)\n• **Scoring:** **Blind independent judges** scored **discontinuities, incongruities & uncertainties**', { w: 730, size: 24, stroke: PSY.sky, tab: 'COMPULSORY DREAM STUDY', tabCol: '#0369A1', boldFill: '#FFE45C' });

  const wilG = G(d.fg);
  E('rect', { x: -370, y: -220, width: 740, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.gold, 'stroke-width': 4 }, wilG);
  T(wilG, 0, -176, 'WILLIAMS ET AL. (1992): BIZARRENESS RATIO (120 REPORTS)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -260, y1: 68, x2: 260, y2: 68, stroke: '#94A3B8', 'stroke-width': 3 }, wilG);

  const bDream = E('rect', { x: -190, y: 68, width: 150, height: 0, rx: 10, fill: PSY.rose, stroke: '#FBCFE8', 'stroke-width': 3 }, wilG);
  const tDream = T(wilG, -115, -124, '2× MORE BIZARRE', { size: 22, weight: 800, anchor: 'middle', fill: '#F9A8D4' });
  T(wilG, -115, 98, '60 Night Dreams', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const bFant = E('rect', { x: 40, y: 68, width: 150, height: 0, rx: 10, fill: PSY.sky, stroke: '#BAE6FD', 'stroke-width': 3 }, wilG);
  const tFant = T(wilG, 115, -36, '1× Baseline', { size: 21, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(wilG, 115, 98, '60 Waking Fantasies', { size: 19, weight: 800, anchor: 'middle', fill: '#CBD5E1' });

  E('rect', { x: -344, y: 122, width: 688, height: 76, rx: 12, fill: 'rgba(30,41,59,0.9)', stroke: '#475569', 'stroke-width': 2 }, wilG);
  T(wilG, 0, 152, '✓ Supports Activation-Synthesis · Blind inter-rater reliability & naturalistic home logs', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(wilG, 0, 180, '✗ Tiny biased sample (N = 12, 10F/2M Harvard students) + retrospective recall limits', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 6. Iorio et al. (2020) Procedure + Bespoke Lockdown Themes & Continuity Panel
  const cIorProc = psyCard(d.fg, '**COMPULSORY STUDY — IORIO, SOMMANTICO & PARRELLO (2020)**\n• **Context:** Italy’s strict Spring 2020 **COVID-19 lockdown**\n• **Sample:** **796 Italian adults & university students**\n• **Method:** **Online self-report survey** + **Most Recent Dream** (quantitative + qualitative clusters)', { w: 730, size: 24, stroke: PSY.teal, tab: 'COMPULSORY CONTEMPORARY STUDY', tabCol: '#0F766E', boldFill: '#FFE45C' });

  const iorG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.teal, 'stroke-width': 4 }, iorG);
  T(iorG, 0, -182, 'IORIO ET AL. (2020): PANDEMIC LOCKDOWN DREAMS (N = 796)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(iorG, 0, -142, 'Women & COVID-exposed → ↑ Recall · ↑ Sensory Vividness · ↑ Negative Emotion', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  const themes = [
    [-172, -56, 'TRAPPED SPACES', 'Dangerous confinement', PSY.bad],
    [172,  -56, 'CONTAGION / ILLNESS', 'Direct pandemic fears', PSY.gold],
    [-172,  46, 'SEPARATION', 'Cut off from loved ones', PSY.violet],
    [172,   46, 'MOURNING & GRIEF', 'Trauma continuity', PSY.sky],
  ].map(([cx, cy, head, sub, col]) => {
    const tg = G(iorG); tr(tg, cx, cy);
    E('rect', { x: -158, y: -38, width: 316, height: 76, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: col, 'stroke-width': 3 }, tg);
    T(tg, 0, -6, head, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(tg, 0, 22, sub, { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return tg;
  });

  E('rect', { x: -346, y: 110, width: 692, height: 92, rx: 12, fill: 'rgba(30,41,59,0.9)', stroke: '#475569', 'stroke-width': 2 }, iorG);
  T(iorG, 0, 140, '✓ Supports Waking Continuity · Large N = 796, mixed methods & high ecological validity', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(iorG, 0, 172, '✗ Retrospective waking self-report distortion + female Italian student sampling bias', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  d.shot(0, { set: 'stage', cast: { dr_kerr: { x: 195, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('freud2') - 0.05, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('hobson1') - 0.05, { set: 'stage', cast: { dr_kerr: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('mei') - 0.05, { set: 'stage', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('solms') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'deadpan' } } })
    .shot(at('wilproc') - 0.05, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('wilres') - 0.05, { set: 'stage', cast: { stat: { x: 195, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('iorproc') - 0.05, { set: 'room', cast: { ethics: { x: 205, y: 470, s: 0.95, mood: 'neutral' } } })
    .shot(at('iorres') - 0.05, { set: 'stage', cast: { ethics: { x: 195, y: 465, s: 0.96, mood: 'happy' } } });

  op(thG, 0);
  d.pop(cDw, at('freud2') + 0.06, end('freud2') + 0.2, 765, 385);
  d.pop(cMei, at('mei') + 0.08, end('mei') + 0.2, 765, 385);
  d.pop(cSolms, at('solms') + 0.08, end('solms') + 0.2, 775, 385);
  d.pop(cWilProc, at('wilproc') + 0.08, end('wilproc') + 0.2, 765, 375);
  d.pop(wilG, at('wilres') + 0.06, end('wilres') + 0.22, 765, 390);
  d.pop(cIorProc, at('iorproc') + 0.08, end('iorproc') + 0.2, 765, 375);
  d.pop(iorG, at('iorres') + 0.06, end('iorres') + 0.22, 765, 390);

  return t => {
    d.upd(t);
    if (t >= at('freud1') + 0.03 && t <= end('freud1') + 0.52) {
      psyOut(thG, t, at('freud1') + 0.05, end('freud1') + 0.22, 765, 392);
      const pulse = 0.65 + 0.35 * wave(t, 1.0);
      op(hlFr, pulse); op(hlHm, 0);
      op(frG, 1); op(hmG, 0.34);
      aDw.set(P(t, mid('freud1', 0.32), 0.7, ease));
      setText(thTitle, 'FREUD (1900): PSYCHOANALYTIC WISH-FULFILMENT');
    } else if (t >= at('hobson1') + 0.03 && t <= end('hobson1') + 0.52) {
      psyOut(thG, t, at('hobson1') + 0.05, end('hobson1') + 0.22, 765, 392);
      const pulse = 0.65 + 0.35 * wave(t, 1.0);
      op(hlFr, 0); op(hlHm, pulse);
      op(frG, 0.34); op(hmG, 1);
      aPgo.set(P(t, at('hobson1') + 0.2, 0.7, ease));
      tr(pgoDot, 0, lerp(40, -14, (t * 0.9) % 1));
      setText(thTitle, 'HOBSON & McCARLEY (1977): ACTIVATION-SYNTHESIS');
    } else {
      op(thG, 0);
    }
    if (t >= at('freud2') && t < at('hobson1')) {
      const p = clamp((t - at('freud2')) / Math.max(0.1, end('freud2') - at('freud2')));
      cDw.step(1 + p * 3.6);
    }
    if (t >= at('wilres') && t < at('iorproc')) {
      const pD = P(t, at('wilres') + 0.12, 0.85, easeOut);
      const pF = P(t, mid('wilres', 0.24), 0.75, easeOut);
      const hD = 176 * pD, hF = 88 * pF;
      attr(bDream, 'y', 68 - hD); attr(bDream, 'height', hD);
      attr(bFant, 'y', 68 - hF); attr(bFant, 'height', hF);
      op(tDream, pD); op(tFant, pF);
    }
    if (t >= at('iorres')) {
      const p = clamp((t - at('iorres')) / Math.max(0.1, end('iorres') - at('iorres')));
      themes.forEach((tg, i) => op(tg, clamp((p * 4.5 - i * 0.55) * 2.5)));
    }
  };
});
