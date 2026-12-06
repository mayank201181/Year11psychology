/* Scene 4: Ethics (DRIP + CC + Privacy & Debriefing), Reliability vs Validity (3-Dartboard Target) & GRAVE.
   Bespoke animated showpieces: (1) Ethics 6-Point Clipboard Shield (DRIP + CC);
   (2) Animated 3-Dartboard Reliability vs Validity Target + Bathroom Scales comparison! */
scene('ethics', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.add('stage', psyStageBg(d.bg));
  d.who('ethics'); d.who('tara'); d.who('stat'); d.who('dr_kerr');

  // 1. Bespoke Ethics 6-Point Clipboard Shield (DRIP + CC + Privacy)
  const ethG = G(d.fg);
  E('rect', { x: -380, y: -228, width: 760, height: 456, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.teal, 'stroke-width': 4 }, ethG);
  // Clipboard metal clasp bar at top
  E('rect', { x: -110, y: -244, width: 220, height: 30, rx: 10, fill: '#94A3B8', stroke: '#0F172A', 'stroke-width': 3 }, ethG);
  T(ethG, 0, -184, 'ETHICS 6-POINT CLIPBOARD SHIELD: DRIP + CC', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const ethItems = [
    ['D', 'DECEPTION', 'Avoid unless essential & harmless', 'drip1'],
    ['R', 'RIGHT TO WITHDRAW', 'Leave any time + withdraw data', 'drip1'],
    ['I', 'INFORMED CONSENT', 'Beforehand · <16 parent/presumptive', 'drip2'],
    ['P', 'PROTECTION FROM HARM', 'Physical & psych risk ≤ everyday', 'drip2'],
    ['C', 'CONFIDENTIALITY & PRIVACY', 'Anonymous (H.M.) · public covert', 'ccpriv'],
    ['C', 'COMPLETE DEBRIEFING', 'AFTER study — NOT informed consent', 'ccpriv'],
  ];
  const ethTiles = ethItems.map(([ltr, title, desc, cue], i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const cx = col === 0 ? -182 : 182, cy = -104 + row * 116;
    const tg = G(ethG); tr(tg, cx, cy);
    const box = E('rect', { x: -172, y: -46, width: 344, height: 92, rx: 14, fill: 'rgba(20,184,166,0.14)', stroke: PSY.teal, 'stroke-width': 2.5 }, tg);
    E('circle', { cx: -140, cy: 0, r: 21, fill: '#0F766E', stroke: '#FFE45C', 'stroke-width': 2.5 }, tg);
    T(tg, -140, 8, ltr, { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(tg, -108, -10, title, { size: 15, weight: 800, fill: '#FFFFFF' });
    T(tg, -108, 18, desc, { size: 13.5, weight: 700, fill: '#CBD5E1', font: FB });
    const tk = tick(tg, 10, PSY.good); tr(tk, 152, -26); op(tk, 0);
    return { tg, box, tk, cue };
  });

  // 2. Subway Field Study Ethics Resolution (subway)
  const cSub = psyCard(d.fg, '**RESOLVING SUBWAY COLLAPSE ETHICS:**\n• **Deception / Consent:** Seek **presumptive consent** beforehand\n• **Psychological Harm:** Keep trials brief (**under 2 minutes**)\n• **Confidentiality:** Record **anonymous tallies** only — zero names', { w: 740, size: 27, stroke: PSY.teal, tab: 'WORKED EXAMPLE', tabCol: '#0F766E', boldFill: '#56D69B' });

  // 3. Bespoke 3-Dartboard Reliability vs Validity Target + Bathroom Scales (scales + rel)
  const dartG = G(d.fg);
  E('rect', { x: -380, y: -228, width: 760, height: 456, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.gold, 'stroke-width': 4 }, dartG);
  const dTitle = T(dartG, 0, -184, 'RELIABILITY (CONSISTENCY) VS VALIDITY (ACCURACY)', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Scales banner (shown during scales)
  const scaleBanner = G(dartG); tr(scaleBanner, 0, -134);
  E('rect', { x: -348, y: -22, width: 696, height: 44, rx: 12, fill: 'rgba(245,183,49,0.2)', stroke: PSY.gold, 'stroke-width': 2.5 }, scaleBanner);
  T(scaleBanner, 0, 7, 'Scales: 68.0 kg x 5 (true: 62.0 kg) → RELIABLE ✓, NOT VALID ✗!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Reliability checks banner (shown during rel)
  const relBanner = G(dartG); tr(relBanner, 0, -134);
  E('rect', { x: -348, y: -22, width: 696, height: 44, rx: 12, fill: 'rgba(56,189,248,0.2)', stroke: PSY.sky, 'stroke-width': 2.5 }, relBanner);
  T(relBanner, 0, 7, 'Test-Retest (≥ +0.80)  ·  Inter-Observer (2+ independent raters)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  const makeBoard = (cx, title, sub, ringCol, darts, good) => {
    const bg = G(dartG); tr(bg, cx, 18);
    const hl = E('rect', { x: -116, y: -116, width: 232, height: 248, rx: 16, fill: 'rgba(255,255,255,0.04)', stroke: good ? PSY.good : ringCol, 'stroke-width': 3 }, bg);
    E('circle', { cx: 0, cy: -16, r: 74, fill: good ? 'rgba(34,197,94,0.2)' : 'rgba(239,68,68,0.18)', stroke: ringCol, 'stroke-width': 2.5 }, bg);
    E('circle', { cx: 0, cy: -16, r: 48, fill: 'rgba(255,255,255,0.9)', stroke: ringCol, 'stroke-width': 2 }, bg);
    E('circle', { cx: 0, cy: -16, r: 22, fill: good ? '#BBF7D0' : '#FECACA', stroke: ringCol, 'stroke-width': 2 }, bg);
    E('circle', { cx: 0, cy: -16, r: 6, fill: ringCol }, bg);
    const dEls = darts.map(([dx, dy]) => E('circle', { cx: dx, cy: -16 + dy, r: 6, fill: good ? '#14532D' : '#1E3A8A', stroke: '#FFE45C', 'stroke-width': 2 }, bg));
    T(bg, 0, 86, title, { size: 17.5, weight: 800, anchor: 'middle', fill: good ? '#56D69B' : '#FFFFFF' });
    T(bg, 0, 112, sub, { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return { bg, hl, dEls };
  };

  const b1 = makeBoard(-244, 'RELIABLE, NOT VALID', 'Tight cluster, off-target', PSY.bad,
    [[36, -34], [44, -28], [38, -22], [30, -26]], false);
  const b2 = makeBoard(0, 'NEITHER', 'Scattered & inaccurate', PSY.bad,
    [[-46, -28], [42, 34], [-22, 46], [34, -40]], false);
  const b3 = makeBoard(244, 'RELIABLE & VALID', 'Tight bullseye cluster!', PSY.emerald,
    [[-6, -5], [7, -4], [3, 7], [-5, 6]], true);

  T(dartG, 0, 188, 'Reliable can be invalid — an unreliable random measure can NEVER be valid!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 4. Four Types of Validity (val)
  const cVal = psySteps(d.fg, 'FOUR TYPES OF VALIDITY', [
    ['INTERNAL', 'Did **IV** truly cause **DV** (no confounds)?'],
    ['ECOLOGICAL', 'Real-world **mundane realism** of setting'],
    ['POPULATION', 'Sample matches target (not narrow **WEIRD**)'],
    ['TEMPORAL', 'Do 1960s findings still hold true today?'],
  ], { w: 750, stroke: PSY.accent });

  // 5. GRAVE Evaluation Framework (grave)
  const cGrave = psySteps(d.fg, 'EVALUATE ANY CIE 0266 STUDY WITH GRAVE', [
    ['G · GENERAL', 'Sample large & representative of target?'],
    ['R · RELIABLE', 'Standardised & replicable procedure?'],
    ['A · APPLY', 'Real-world value (schools, therapy, police)?'],
    ['V · VALIDITY', 'Internal (confounds?) & Ecological (real life?)'],
    ['E · ETHICS', 'DRIP + CC upheld & deception debriefed?'],
  ], { w: 750, stroke: PSY.gold });

  d.shot(0, { conf: 'ethics', cast: { ethics: { x: 245, y: 445, s: 1.02, mood: 'happy' } } })
    .shot(at('subway') - 0.05, { set: 'room', cast: { tara: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('scales') - 0.05, { set: 'stage', cast: { stat: { x: 195, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('rel') - 0.05, { set: 'stage', cast: { stat: { x: 195, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('val') - 0.05, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('grave') - 0.05, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(ethG, at('drip1') + 0.05, end('ccpriv') + 0.22, 775, 395);
  d.pop(cSub, at('subway') + 0.06, end('subway') + 0.2, 770, 380);
  d.pop(dartG, at('scales') + 0.05, end('rel') + 0.22, 770, 395);
  d.pop(cVal, at('val') + 0.06, end('val') + 0.2, 770, 385);
  d.pop(cGrave, at('grave') + 0.06, end('grave') + 0.24, 770, 395);

  return t => {
    d.upd(t);
    if (t >= at('drip1') && t < at('subway')) {
      ethTiles.forEach(({ tg, box, tk, cue }, i) => {
        const active = t >= at(cue) - 0.05;
        op(tg, active ? P(t, at(cue) + (i % 2) * 0.45, 0.35, pop) : 0.16);
        op(tk, active ? P(t, at(cue) + (i % 2) * 0.45 + 0.3, 0.25, pop) : 0);
        attr(box, 'stroke', active ? PSY.good : PSY.teal);
      });
    }
    if (t >= at('scales') && t < at('val')) {
      const inRel = t >= at('rel') - 0.05;
      op(scaleBanner, inRel ? 0 : 1);
      op(relBanner, inRel ? 1 : 0);
      setText(dTitle, inRel ? 'CHECKING RELIABILITY: TEST-RETEST & INTER-OBSERVER' : 'RELIABILITY (CONSISTENCY) VS VALIDITY (ACCURACY)');
      b1.dEls.forEach((el, i) => op(el, P(t, at('scales') + 0.25 + i * 0.14, 0.2, pop)));
      b2.dEls.forEach((el, i) => op(el, P(t, mid('scales', 0.42) + i * 0.12, 0.2, pop)));
      b3.dEls.forEach((el, i) => op(el, P(t, (inRel ? at('rel') : mid('scales', 0.68)) + i * 0.12, 0.2, pop)));
      attr(b1.hl, 'stroke-width', !inRel ? 5 : 2.5);
      attr(b3.hl, 'stroke-width', inRel ? 5 : 2.5);
    }
    if (t >= at('val') && t < at('grave')) {
      const p = clamp((t - at('val')) / Math.max(0.1, end('val') - at('val')));
      cVal.step(1 + p * 4.8);
    }
    if (t >= at('grave')) {
      const p = clamp((t - at('grave')) / Math.max(0.1, end('grave') - at('grave')));
      cGrave.step(1 + p * 6.0);
    }
  };
});
