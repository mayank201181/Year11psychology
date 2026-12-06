/* Scene 5: Brain Structures in Memory & Amnesia + Compulsory Case Study Patient H.M. (Milner et al., 1968).
   Hippo's signature chapter! Bespoke animated showpieces: (1) Medial Brain Localisation Diagram highlighting
   Hippocampus, Cerebellum & Basal Ganglia, Amygdala, and Prefrontal Cortex; (2) Retrograde vs Anterograde Amnesia
   Timeline (R-Before / A-After); (3) H.M. Star Mirror-Drawing Error Curve (Day 1 -> Day 3) dropping cleanly! */
scene('brain', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.add('stage', psyStageBg(d.bg));
  d.who('hippo'); d.who('dr_kerr'); d.who('tara'); d.who('stat'); d.who('ethics');

  // 1. Bespoke Animated Medial Brain Localisation Diagram
  const brG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: '#EC4899', 'stroke-width': 4 }, brG);
  T(brG, 0, -182, 'BRAIN LOCALISATION OF MEMORY', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left half: Medial brain silhouette (centered at x=-175, y=24, scaled cleanly for margin)
  const brainArt = G(brG); tr(brainArt, -175, 24, 0.9);
  E('path', { d: 'M-150,48 C-170,-42 -102,-130 16,-132 C128,-134 195,-72 186,18 C182,66 140,92 98,92 L32,92 L8,148 L-28,148 L-20,88 C-92,92 -138,80 -150,48 Z', fill: 'rgba(148,163,184,0.2)', stroke: '#CBD5E1', 'stroke-width': 4 }, brainArt);

  // 4 highlightable regions
  const regPFC = G(brainArt);
  const hlPFC = E('ellipse', { cx: -92, cy: -28, rx: 50, ry: 38, fill: 'none', stroke: '#FFE45C', 'stroke-width': 5, opacity: 0 }, regPFC);
  E('ellipse', { cx: -92, cy: -28, rx: 44, ry: 32, fill: 'rgba(56,189,248,0.34)', stroke: PSY.sky, 'stroke-width': 3 }, regPFC);
  T(regPFC, -92, -23, 'PFC', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const regAmyg = G(brainArt);
  const hlAmyg = E('circle', { cx: -8, cy: 26, r: 24, fill: 'none', stroke: '#FFE45C', 'stroke-width': 5, opacity: 0 }, regAmyg);
  E('circle', { cx: -8, cy: 26, r: 19, fill: 'rgba(255,107,107,0.42)', stroke: PSY.bad, 'stroke-width': 3 }, regAmyg);
  T(regAmyg, -8, 31, 'Am', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const regHippo = G(brainArt);
  const hlHippo = E('path', { d: 'M14,22 C44,-2 90,14 82,46 C72,68 26,60 14,38 Z', fill: 'none', stroke: '#FFE45C', 'stroke-width': 7, opacity: 0 }, regHippo);
  E('path', { d: 'M14,22 C44,-2 90,14 82,46 C72,68 26,60 14,38 Z', fill: 'rgba(236,72,153,0.55)', stroke: '#F472B6', 'stroke-width': 3.5 }, regHippo);
  T(regHippo, 26, 74, 'Hippocampus', { size: 16, weight: 800, anchor: 'middle', fill: '#F9A8D4' });
  // Consolidation arrow up to neocortex
  const consArr = arrow(brainArt, 48, 8, 22, -88, { color: '#FFE45C', width: 3.5, head: 11, bend: -28 });
  T(brainArt, -8, -96, 'Neocortex', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const regCereb = G(brainArt);
  const hlCereb = E('ellipse', { cx: 122, cy: 102, rx: 56, ry: 34, fill: 'none', stroke: '#FFE45C', 'stroke-width': 5, opacity: 0 }, regCereb);
  E('ellipse', { cx: 122, cy: 102, rx: 50, ry: 28, fill: 'rgba(34,197,94,0.34)', stroke: PSY.emerald, 'stroke-width': 3 }, regCereb);
  T(regCereb, 122, 108, 'Cerebellum', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Right half: Legend cards
  const legRows = [
    ['HIPPOCAMPUS', 'Consolidates declarative LTM', '#F472B6'],
    ['CEREBELLUM + BG', 'Procedural motor skills', PSY.emerald],
    ['AMYGDALA', 'Emotional salience & fear', PSY.bad],
    ['PREFRONTAL (PFC)', 'Working Memory & CE', PSY.sky],
  ].map(([head, sub, col], i) => {
    const g = G(brG); tr(g, 206, -104 + i * 82);
    E('rect', { x: -146, y: -32, width: 292, height: 64, rx: 12, fill: 'rgba(30,41,59,0.95)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, -132, -6, head, { size: 17, weight: 800, fill: col });
    T(g, -132, 18, sub, { size: 15, weight: 700, fill: '#F8FAFC', font: FB });
    return g;
  });

  // 2. Bespoke Animated Amnesia Timeline (R-Before / A-After)
  const amnG = G(d.fg);
  E('rect', { x: -370, y: -200, width: 740, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.accent, 'stroke-width': 4 }, amnG);
  T(amnG, 0, -154, 'TWO TYPES OF AMNESIA  (R-BEFORE / A-AFTER)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -320, y1: 12, x2: 320, y2: 12, stroke: '#94A3B8', 'stroke-width': 4 }, amnG);
  E('line', { x1: 0, y1: -85, x2: 0, y2: 105, stroke: PSY.bad, 'stroke-width': 6 }, amnG);
  const injChip = chip(amnG, 'INJURY / SURGERY', { size: 18, fill: '#B91C1C', stroke: '#FFFFFF', sw: 2, color: '#FFFFFF' });
  tr(injChip, 0, -106);

  const aRetr = arrow(amnG, -14, -18, -305, -18, { color: PSY.violet, width: 6, head: 16 });
  T(amnG, -165, -42, '← RETROGRADE (BEFORE)', { size: 20, weight: 800, anchor: 'middle', fill: PSY.violet });
  T(amnG, -165, 48, 'Loss of past memories', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(amnG, -165, 76, '(Temporally graded: childhood survives)', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const aAnt = arrow(amnG, 14, -18, 305, -18, { color: PSY.sky, width: 6, head: 16 });
  T(amnG, 165, -42, 'ANTEROGRADE (AFTER) →', { size: 20, weight: 800, anchor: 'middle', fill: PSY.sky });
  T(amnG, 165, 48, 'Cannot consolidate NEW LTM', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(amnG, 165, 76, '(Undistracted STM ~18–30 s intact)', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(amnG, 0, 152, 'Mnemonic:  R-Before (Retro = backwards)  ·  A-After (Antero = forwards)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 3. Patient H.M. Background + Triangulation cards
  const cHmBg = psyCard(d.fg, '**COMPULSORY CASE STUDY — PATIENT H.M. (HENRY MOLAISON)**\n• **Scoville & Milner (1957)** · **Milner et al. (1968)**\n• **1953 (age 27):** Bilateral medial temporal surgery removed **~8 cm** — **two-thirds of both hippocampi** + parts of amygdala — to relieve severe **epileptic seizures**.', { w: 730, size: 26, stroke: '#EC4899', tab: 'NAMED CASE STUDY', tabCol: '#9D174D', boldFill: '#FFE45C' });

  const cHmMeth = psySteps(d.fg, '50+ YEARS: METHODOLOGICAL TRIANGULATION', [
    ['TESTS', '**IQ tests** & undistracted **digit-span** STM'],
    ['LAB TASK', '**Milner (1962)** star **mirror-drawing** task'],
    ['INTERVIEWS', 'Cognitive **interviews** & longitudinal observations'],
    ['BRAIN SCANS', 'Structural **MRI scans** & post-mortem **histology**'],
  ], { w: 740, stroke: PSY.gold });

  // 4. H.M. Dissociation compare card
  const cHmRes1 = psyCompare(d.fg, {
    title: 'INTACT IN H.M.',
    col: PSY.good,
    body: '• **IQ rose (104 → 118)** as seizures declined\n• Undistracted **STM** normal\n• Distant **childhood memories** survived (neocortex!)',
  }, {
    title: 'LOST IN H.M.',
    col: PSY.bad,
    body: '• Permanent **anterograde declarative amnesia** (no new episodic/semantic LTM)\n• Graded **retrograde loss** (**~1–2 yrs** pre-surgery, later up to ~11 yrs)',
  }, { w: 750 });

  // 5. Bespoke Animated H.M. Mirror-Drawing Error Curve (Day 1 -> Day 3)
  const mirG = G(d.fg);
  E('rect', { x: -370, y: -215, width: 740, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.emerald, 'stroke-width': 4 }, mirG);
  T(mirG, 0, -172, 'MILNER (1962): H.M. STAR MIRROR-DRAWING CURVE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Axes & animated descending curve
  E('line', { x1: -300, y1: 112, x2: 115, y2: 112, stroke: '#94A3B8', 'stroke-width': 3 }, mirG);
  E('line', { x1: -300, y1: 112, x2: -300, y2: -120, stroke: '#94A3B8', 'stroke-width': 3 }, mirG);
  T(mirG, -312, -104, 'High', { size: 16, weight: 700, anchor: 'end', fill: '#FCA5A5', font: FB });
  T(mirG, -312, 108, '0', { size: 16, weight: 700, anchor: 'end', fill: '#56D69B', font: FB });
  T(mirG, -245, 142, 'Day 1', { size: 18, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(mirG, -95, 142, 'Day 2', { size: 18, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(mirG, 55, 142, 'Day 3', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(mirG, -92, -124, 'Tracing Errors Drop Steeply!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  const mPts = [[-275, -96], [-210, -45], [-145, 8], [-75, 48], [5, 76], [85, 94]];
  const mPath = E('path', { d: openPath(mPts), fill: 'none', stroke: PSY.emerald, 'stroke-width': 6, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, mirG);
  const mDots = mPts.map(([x, y]) => E('circle', { cx: x, cy: y, r: 7, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, mirG));

  // Right: Double 5-pointed star mirror puzzle illustration
  const starG = G(mirG); tr(starG, 240, -14);
  E('rect', { x: -102, y: -110, width: 204, height: 220, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: PSY.gold, 'stroke-width': 2.5 }, starG);
  let outerStar = '', innerStar = '';
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5;
    const ro = i % 2 === 0 ? 74 : 34, ri = i % 2 === 0 ? 54 : 24;
    outerStar += (i ? 'L' : 'M') + (Math.cos(a) * ro).toFixed(1) + ',' + (Math.sin(a) * ro - 10).toFixed(1);
    innerStar += (i ? 'L' : 'M') + (Math.cos(a) * ri).toFixed(1) + ',' + (Math.sin(a) * ri - 10).toFixed(1);
  }
  E('path', { d: outerStar + 'Z', fill: 'none', stroke: '#94A3B8', 'stroke-width': 2.5 }, starG);
  E('path', { d: innerStar + 'Z', fill: 'none', stroke: '#94A3B8', 'stroke-width': 2.5 }, starG);
  const traceStar = E('path', { d: outerStar + 'Z', fill: 'none', stroke: PSY.emerald, 'stroke-width': 4, transform: 'scale(0.86)', pathLength: 1, 'stroke-dasharray': '1 1' }, starG);
  T(starG, 0, 88, 'Cerebellum intact!', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });

  T(mirG, 0, 184, 'Intact procedural motor LTM — despite ZERO episodic recall of ever practising!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 6. H.M. Evaluation (Ethics & Stat)
  const cHmEval = psyCompare(d.fg, {
    title: 'STRENGTHS (H.M. CASE)',
    col: PSY.good,
    body: '• **Ethical necessity:** protection from harm forbids experimental brain lesions\n• **MRI-verified** longitudinal proof that **STM ≠ LTM** & **declarative ≠ procedural**',
  }, {
    title: 'LIMITATIONS',
    col: PSY.bad,
    body: '• **n = 1** with chronic epilepsy & drugs → low **population generalisability**\n• Surgical lesion extended beyond pure hippocampus\n• Risk of **researcher bias**',
  }, { w: 750 });

  d.shot(0, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.98, mood: 'smug' } } })
    .shot(at('other3') - 0.05, { set: 'stage', cast: { dr_kerr: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('amnesia') - 0.05, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.96, mood: 'neutral' } } })
    .shot(at('hmbg') - 0.05, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('hmmeth') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'happy' } } })
    .shot(at('hmres1') - 0.05, { conf: 'hippo', cast: { hippo: { x: 245, y: 445, s: 1.02, mood: 'smug' } } })
    .shot(at('hmres2') - 0.05, { set: 'stage', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hmeval') - 0.05, { conf: 'ethics', cast: { ethics: { x: 245, y: 445, s: 1.02, mood: 'deadpan' } } });

  d.pop(brG, at('local') + 0.06, end('other3') + 0.22, 765, 390);
  d.pop(amnG, at('amnesia') + 0.06, end('amnesia') + 0.22, 765, 385);
  d.pop(cHmBg, at('hmbg') + 0.08, end('hmbg') + 0.2, 765, 375);
  d.pop(cHmMeth, at('hmmeth') + 0.08, end('hmmeth') + 0.2, 775, 385);
  d.pop(cHmRes1, at('hmres1') + 0.08, end('hmres1') + 0.2, 775, 385);
  d.pop(mirG, at('hmres2') + 0.06, end('hmres2') + 0.22, 765, 390);
  d.pop(cHmEval, at('hmeval') + 0.08, end('hmeval') + 0.22, 775, 385);

  return t => {
    d.upd(t);
    if (t >= at('local') && t < at('amnesia')) {
      const inLoc = t < at('other3');
      const p3 = inLoc ? -1 : clamp((t - at('other3')) / Math.max(0.1, end('other3') - at('other3')));
      const pulse = 0.65 + 0.35 * wave(t, 0.9);
      op(hlHippo, inLoc ? pulse : 0);
      consArr.set(inLoc ? P(t, mid('local', 0.35), 0.7, ease) : 1);
      op(hlCereb, !inLoc && p3 < 0.38 ? pulse : 0);
      op(hlAmyg, !inLoc && p3 >= 0.38 && p3 < 0.7 ? pulse : 0);
      op(hlPFC, !inLoc && p3 >= 0.7 ? pulse : 0);
      legRows.forEach((row, idx) => {
        if (idx === 0) op(row, 1);
        else op(row, inLoc ? 0.32 : (idx === 1 ? P(t, at('other3') + 0.05, 0.3, linear) : idx === 2 ? P(t, mid('other3', 0.35), 0.3, linear) : P(t, mid('other3', 0.68), 0.3, linear)));
      });
    }
    if (t >= at('amnesia') && t < at('hmbg')) {
      aRetr.set(P(t, mid('amnesia', 0.15), 0.65, ease));
      aAnt.set(P(t, mid('amnesia', 0.55), 0.65, ease));
    }
    if (t >= at('hmmeth') && t < at('hmres1')) {
      const p = clamp((t - at('hmmeth')) / Math.max(0.1, end('hmmeth') - at('hmmeth')));
      cHmMeth.step(1 + p * 3.5);
    }
    if (t >= at('hmres2') && t < at('hmeval')) {
      const drawP = P(t, at('hmres2') + 0.15, 1.8, ease);
      mPath.setAttribute('stroke-dashoffset', (1 - drawP).toFixed(4));
      traceStar.setAttribute('stroke-dashoffset', (1 - drawP).toFixed(4));
      mDots.forEach((dot, i) => op(dot, clamp((drawP - i * 0.15) * 6)));
    }
  };
});
