/* Scene 5: Data Types, Descriptive Statistics (Mean, Median, Mode, Range — strictly from guide.ts!),
   Percentages/Ratios & Graphs (Bar Chart vs Histogram vs Scattergraph).
   Bespoke animated showpieces: (1) Mean vs Median Outlier Dot-Plot (1,980 ms sneeze!);
   (2) Side-by-Side Bar Chart (Equal GAPS) vs Histogram (HUGGING Touching Bars). */
scene('data', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.add('stage', psyStageBg(d.bg));
  d.who('dr_kerr'); d.who('stat'); d.who('tara');

  // 1. Quantitative vs Qualitative & Primary vs Secondary Compare (types)
  const cTypes = psyCompare(d.fg, {
    title: 'QUANTITATIVE & PRIMARY',
    col: PSY.sky,
    body: '• **Quantitative:** numerical, objective, easy to graph — yet **reductionist**\n• **Primary:** collected first-hand for this aim (tailored, slower)',
  }, {
    title: 'QUALITATIVE & SECONDARY',
    col: PSY.accent,
    body: '• **Qualitative:** words, rich depth — coded via **content analysis**\n• **Secondary:** pre-existing archives or **meta-analysis**',
  }, { w: 750 });

  // 2. Bespoke Animated Mean vs Median Outlier Dot-Plot (outlier + med)
  const outG = G(d.fg);
  E('rect', { x: -380, y: -228, width: 760, height: 456, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.gold, 'stroke-width': 4 }, outG);
  T(outG, 0, -184, 'OUTLIER IMPACT: REACTION TIMES (N = 7, ms)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(outG, 0, -144, 'Scores:  310 · 315 · 320 · 320 · 325 · 330 · 1,980 ms', { size: 20, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Horizontal scale line: 0 ms -> x=-310, 2100 ms -> x=+310 (scale = 620/2100 = 0.2952 px/ms)
  const xOf = ms => -310 + (ms / 2100) * 620;
  E('line', { x1: -315, y1: 18, x2: 325, y2: 18, stroke: '#94A3B8', 'stroke-width': 4 }, outG);
  [0, 500, 1000, 1500, 2000].forEach(v => {
    const xv = xOf(v);
    E('line', { x1: xv, y1: 10, x2: xv, y2: 28, stroke: '#94A3B8', 'stroke-width': 2.5 }, outG);
    T(outG, xv, 52, String(v), { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  });
  T(outG, 320, 52, 'ms', { size: 16, weight: 700, fill: '#94A3B8', font: FB });

  // 6 tight cluster dots (staggered slightly vertically so both 320s are clearly visible)
  const clusterPts = [[310, -8], [315, -24], [320, -40], [320, -56], [325, -24], [330, -8]];
  const cDots = clusterPts.map(([ms, dy]) => E('circle', { cx: xOf(ms), cy: dy, r: 8, fill: PSY.sky, stroke: '#FFFFFF', 'stroke-width': 2 }, outG));
  const outDot = G(outG);
  E('circle', { cx: 0, cy: 0, r: 12, fill: PSY.bad, stroke: '#FFE45C', 'stroke-width': 3 }, outDot);
  T(outDot, 0, -22, '1,980 ms (Sneeze!)', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Red MEAN pointer sliding from 320 ms -> 557.1 ms (box offset cleanly right & high so zero overlap with blue cluster!)
  const meanPtr = G(outG);
  E('polygon', { points: '0,-10 -10,-30 10,-30', fill: PSY.bad }, meanPtr);
  E('line', { x1: 0, y1: -30, x2: 52, y2: -62, stroke: PSY.bad, 'stroke-width': 3 }, meanPtr);
  E('rect', { x: -32, y: -116, width: 224, height: 56, rx: 12, fill: 'rgba(239,68,68,0.28)', stroke: PSY.bad, 'stroke-width': 3 }, meanPtr);
  T(meanPtr, 80, -90, 'MEAN = 557.1 ms', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(meanPtr, 80, -68, '3,900 ÷ 7 (Skewed!)', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Green MEDIAN anchor locked at 320 ms (below axis)
  const medPtr = G(outG); tr(medPtr, xOf(320), 66);
  E('polygon', { points: '0,-38 -12,-16 12,-16', fill: PSY.emerald }, medPtr);
  E('rect', { x: -116, y: -12, width: 232, height: 56, rx: 12, fill: 'rgba(34,197,94,0.26)', stroke: PSY.emerald, 'stroke-width': 3 }, medPtr);
  T(medPtr, 0, 14, 'MEDIAN = 320 ms', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(medPtr, 0, 36, '4th ordered score ✓', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const medBanner = G(outG); tr(medBanner, 0, 182);
  E('rect', { x: -340, y: -22, width: 680, height: 44, rx: 12, fill: 'rgba(34,197,94,0.2)', stroke: PSY.emerald, 'stroke-width': 2.5 }, medBanner);
  T(medBanner, 0, 7, 'EXTREME OUTLIER PRESENT → ALWAYS CHOOSE MEDIAN OVER MEAN!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3. Even-Sized Worked Example Steps (worked1 + worked2)
  const cWorked = psySteps(d.fg, 'EVEN DATASET (N = 8):  9, 5, 12, 8, 9, 15, 6, 12', [
    ['SORT FIRST', '**5, 6, 8, 9, 9, 12, 12, 15** (low → high)'],
    ['MEAN', 'Sum **76 ÷ 8 = 9.5**  (uses every score)'],
    ['MEDIAN', 'Halfway between 4th & 5th: **(9 + 9) ÷ 2 = 9**'],
    ['MODE & RNG', '**Bimodal: 9 & 12**  ·  Range: **15 − 5 = 10**'],
  ], { w: 750, stroke: PSY.gold });

  // 4. Mean + Range Spread Compare (spread)
  const cSpread = psyCompare(d.fg, {
    title: 'METHOD A: CONSISTENT',
    col: PSY.good,
    body: '• **Mean = 70%**\n• Scores: **66% – 74%** (Range = **8**)\n• Smaller range = **tighter consistency** across all learners!',
  }, {
    title: 'METHOD B: POLARISING',
    col: PSY.bad,
    body: '• **Mean = 70%** (identical!)\n• Scores: **20% – 100%** (Range = **80**)\n• Always interpret **BOTH** average AND **range**!',
  }, { w: 750 });

  // 5. Percentages & Ratios Card (ratio)
  const cRatio = psyCard(d.fg, '**CIE 0266 EXAM MATHS:**\n• **Percentage:** (part ÷ total) × 100\n• **% Change:** ((new − original) ÷ **original**) × 100\n• **Ratio** (exact order, ÷ HCF): **24 helpers : 16 non-helpers = 3 : 2**', { w: 740, size: 27, stroke: PSY.accent, tab: 'PERCENTAGES & RATIOS', tabCol: '#7E22CE', boldFill: '#FFE45C' });

  // 6. Bespoke Side-by-Side Bar Chart (GAPS) vs Histogram (HUGGING) (graphs)
  const grG = G(d.fg);
  E('rect', { x: -380, y: -228, width: 760, height: 456, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.sky, 'stroke-width': 4 }, grG);
  T(grG, 0, -184, 'CHOOSING GRAPHS: B-GAPS · H-HUG · S-SCATTER', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Bar Chart (with GAPS!)
  const barG = G(grG); tr(barG, -185, 8);
  E('rect', { x: -170, y: -154, width: 340, height: 276, rx: 16, fill: 'rgba(56,189,248,0.08)', stroke: PSY.sky, 'stroke-width': 2.5 }, barG);
  T(barG, 0, -124, 'BAR CHART (Discrete)', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('line', { x1: -134, y1: 60, x2: 142, y2: 60, stroke: '#CBD5E1', 'stroke-width': 3 }, barG);
  E('line', { x1: -134, y1: 60, x2: -134, y2: -94, stroke: '#CBD5E1', 'stroke-width': 3 }, barG);
  const barData = [[-108, 118, 'Silence'], [-26, 74, 'Lyrics'], [56, 98, 'Classical']];
  const barRects = barData.map(([x, h, lbl]) => {
    const r = E('rect', { x, y: 60 - h, width: 52, height: h, fill: '#38BDF8', stroke: '#0369A1', 'stroke-width': 2 }, barG);
    T(barG, x + 26, 82, lbl, { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return { r, h };
  });
  T(barG, 0, 108, '✓ Equal GAPS between bars!', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right: Histogram (NO GAPS — bars HUG!)
  const histG = G(grG); tr(histG, 185, 8);
  E('rect', { x: -170, y: -154, width: 340, height: 276, rx: 16, fill: 'rgba(245,183,49,0.08)', stroke: PSY.gold, 'stroke-width': 2.5 }, histG);
  T(histG, 0, -124, 'HISTOGRAM (Continuous)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -134, y1: 60, x2: 142, y2: 60, stroke: '#CBD5E1', 'stroke-width': 3 }, histG);
  E('line', { x1: -134, y1: 60, x2: -134, y2: -94, stroke: '#CBD5E1', 'stroke-width': 3 }, histG);
  const histData = [[-122, 64], [-60, 126], [2, 98], [64, 44]];
  const histRects = histData.map(([x, h]) => E('rect', { x, y: 60 - h, width: 62, height: h, fill: '#F59E0B', stroke: '#B45309', 'stroke-width': 2 }, histG));
  ['200', '300', '400', '500', '600'].forEach((lbl, i) => T(histG, -122 + i * 62, 82, lbl, { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB }));
  T(histG, 0, 108, '✓ Touching bars — NO gaps!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Scattergraph footer bar
  const scatFoot = G(grG); tr(scatFoot, 0, 180);
  E('rect', { x: -348, y: -22, width: 696, height: 44, rx: 12, fill: 'rgba(192,132,252,0.2)', stroke: PSY.accent, 'stroke-width': 2.5 }, scatFoot);
  T(scatFoot, 0, 7, 'SCATTERGRAPH: 2 co-variables · 1 dot per person · Line of best fit!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#E9D5FF', font: FB });

  d.shot(0, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('outlier') - 0.05, { set: 'stage', cast: { stat: { x: 195, y: 465, s: 0.96, mood: 'shock' } } })
    .shot(at('med') - 0.05, { set: 'stage', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('worked1') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'happy' } } })
    .shot(at('spread') - 0.05, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('ratio') - 0.05, { set: 'room', cast: { tara: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('graphs') - 0.05, { set: 'stage', cast: { stat: { x: 195, y: 465, s: 0.96, mood: 'smug' } } });

  d.shake(mid('outlier', 0.42), 7);

  d.pop(cTypes, at('types') + 0.06, end('types') + 0.2, 770, 385);
  d.pop(outG, at('outlier') + 0.05, end('med') + 0.22, 770, 395);
  d.pop(cWorked, at('worked1') + 0.06, end('worked2') + 0.22, 775, 385);
  d.pop(cSpread, at('spread') + 0.06, end('spread') + 0.2, 770, 385);
  d.pop(cRatio, at('ratio') + 0.06, end('ratio') + 0.2, 770, 380);
  d.pop(grG, at('graphs') + 0.05, end('graphs') + 0.24, 770, 395);

  return t => {
    d.upd(t);
    if (t >= at('outlier') && t < at('worked1')) {
      cDots.forEach((dot, i) => op(dot, P(t, at('outlier') + 0.1 + i * 0.14, 0.25, pop)));
      const snz = P(t, mid('outlier', 0.36), 0.55, easeOut);
      op(outDot, clamp(snz * 2.5));
      tr(outDot, lerp(xOf(330), xOf(1980), snz), -8);
      const meanSlide = P(t, mid('outlier', 0.58), 0.75, ease);
      op(meanPtr, P(t, mid('outlier', 0.52), 0.3, pop));
      tr(meanPtr, lerp(xOf(320), xOf(557.1), meanSlide), 18);
      const medOn = P(t, at('med') + 0.12, 0.45, pop);
      op(medPtr, medOn);
      op(medBanner, P(t, mid('med', 0.45), 0.35, ease));
    }
    if (t >= at('worked1') && t < at('spread')) {
      const sVal = t < mid('worked1', 0.58) ? 1 : (t < at('worked2') ? 2 : (t < mid('worked2', 0.45) ? 3 : 4));
      cWorked.step(sVal);
    }
    if (t >= at('graphs')) {
      const bP = P(t, at('graphs') + 0.15, 0.7, easeOut);
      barRects.forEach(({ r, h }) => { attr(r, 'y', 60 - h * bP); attr(r, 'height', h * bP); });
      const hP = P(t, mid('graphs', 0.38), 0.7, easeOut);
      histRects.forEach((r, i) => { const hh = histData[i][1] * hP; attr(r, 'y', 60 - hh); attr(r, 'height', hh); });
      op(scatFoot, P(t, mid('graphs', 0.54), 0.35, ease));
    }
  };
});
