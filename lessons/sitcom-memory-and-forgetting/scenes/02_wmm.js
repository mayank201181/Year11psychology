/* Scene 2: Working Memory Model (Baddeley & Hitch, 1974; Baddeley, 2000) & Levels of Processing (Craik & Tulving, 1975).
   Bespoke animated showpieces: (1) Interactive 4-component Working Memory Workspace showing live dual-task routing for
   Mei's Orchard Road drive (smooth green split vs red PL + CE OVERLOAD!); (2) Animated Craik & Tulving (1975) Bar Chart
   rising to 15% Structural, 48% Phonemic, 81% Semantic ('Yes' trials). */
scene('wmm', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.add('stage', psyStageBg(d.bg));
  d.who('dr_kerr'); d.who('hippo'); d.who('tara'); d.who('stat');

  // 1. Bespoke Animated Working Memory Workspace
  const wmG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.violet, 'stroke-width': 4 }, wmG);
  T(wmG, 0, -184, 'WORKING MEMORY MODEL (BADDELEY & HITCH, 1974 / 2000)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const wmBox = (cx, cy, w, h, title, sub, stroke, fill) => {
    const g = G(wmG); tr(g, cx, cy);
    const hl = E('rect', { x: -w / 2 - 5, y: -h / 2 - 5, width: w + 10, height: h + 10, rx: 16, fill: 'none', stroke: '#FFE45C', 'stroke-width': 5, opacity: 0 }, g);
    const r = E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 12, fill, stroke, 'stroke-width': 3 }, g);
    T(g, 0, -8, title, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 20, sub, { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    g.hl = hl; g.box = r;
    return g;
  };
  const bCE = wmBox(0, -112, 350, 70, 'CENTRAL EXECUTIVE', 'Modality-free attentional boss · Limited', PSY.violet, 'rgba(167,139,250,0.2)');
  const bPL = wmBox(-238, 16, 224, 90, 'PHONOLOGICAL LOOP', 'Inner ear + voice (~2 s)', PSY.sky, 'rgba(56,189,248,0.18)');
  const bEB = wmBox(0, 16, 212, 90, 'EPISODIC BUFFER', 'Integrates ~4 chunks (2000)', PSY.gold, 'rgba(245,183,49,0.18)');
  const bVS = wmBox(238, 16, 224, 90, 'VISUO-SPATIAL', 'Visual cache + scribe (3–4)', PSY.emerald, 'rgba(34,197,94,0.18)');
  const bLTM = wmBox(0, 138, 460, 52, 'LONG-TERM MEMORY (LTM)', 'Semantic · Episodic · Visual Knowledge', '#94A3B8', 'rgba(148,163,184,0.16)');

  // Connectors
  [[-95, -77, -238, -29], [0, -77, 0, -29], [95, -77, 238, -29]].forEach(([x1, y1, x2, y2]) => {
    E('line', { x1, y1, x2, y2, stroke: PSY.violet, 'stroke-width': 3.5 }, wmG);
  });
  [[-238, 61, -130, 112], [0, 61, 0, 112], [238, 61, 130, 112]].forEach(([x1, y1, x2, y2]) => {
    E('line', { x1, y1, x2, y2, stroke: '#94A3B8', 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, wmG);
  });

  // Orchard Road dual-task status strip at bottom
  const dualOk = chip(wmG, '✓  Map (VSS) + Hands-Free Chat (PL) = SMOOTH PARALLEL', { size: 16, fill: 'rgba(34,197,94,0.22)', stroke: PSY.good, sw: 2.5, color: '#56D69B' });
  tr(dualOk, 0, 198);
  const dualBad = chip(wmG, '✗  Detour Signs + Spoken Directions = PL & CE OVERLOAD!', { size: 16, fill: 'rgba(255,107,107,0.24)', stroke: PSY.bad, sw: 2.5, color: '#FCA5A5' });
  tr(dualBad, 0, 198);
  const redFlashPL = E('rect', { x: -355, y: -34, width: 234, height: 100, rx: 16, fill: 'none', stroke: '#FF5555', 'stroke-width': 7, opacity: 0 }, wmG);
  const redFlashCE = E('rect', { x: -180, y: -152, width: 360, height: 80, rx: 16, fill: 'none', stroke: '#FF5555', 'stroke-width': 7, opacity: 0 }, wmG);

  // 2. WMM Evidence card
  const cWmmEv = psyCard(d.fg, '**WMM EVIDENCE & CRITIQUE:**\n• **Articulatory suppression** (“the, the, the”) blocks PL rehearsal\n• **Word-length effect:** short words beat long words (~2 s loop)\n• **Patient K.F.:** damaged verbal STM, intact visual STM\n• **Limit:** Central Executive is vague (“a homunculus”)', { w: 720, size: 26, stroke: PSY.gold, tab: 'EVALUATE WMM', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 3. Levels of Processing ladder
  const cLop = psySteps(d.fg, 'LEVELS OF PROCESSING (CRAIK & LOCKHART, 1972)', [
    ['S · SEE', '**Structural:** font appearance & capital letters'],
    ['P · SOUND', '**Phonemic:** acoustic sound or rhyme'],
    ['S · SENSE', '**Semantic:** meaning via **elaborative rehearsal**'],
  ], { w: 745, stroke: PSY.emerald });

  // 4. Craik & Tulving (1975) Procedure card
  const cCtProc = psyCard(d.fg, '**COMPULSORY STUDY — CRAIK & TULVING (1975)**\n• **24 students** · **60 words** flashed **200 ms** on tachistoscope\n• Yes/No orienting question: **font case**, **rhyme**, or **sentence fit**\n• **Incidental learning** → unexpected **recognition test** (60 / **180 words**)', { w: 730, size: 27, stroke: PSY.sky, tab: 'NAMED STUDY', tabCol: '#0369A1', boldFill: '#FFE45C' });

  // 5. Bespoke Animated Craik & Tulving (1975) Recognition Bar Chart
  const barG = G(d.fg);
  E('rect', { x: -370, y: -220, width: 740, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.emerald, 'stroke-width': 4 }, barG);
  T(barG, 0, -176, 'CRAIK & TULVING (1975): RECOGNITION (“YES” TRIALS)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -275, y1: 112, x2: 295, y2: 112, stroke: '#94A3B8', 'stroke-width': 3 }, barG);
  E('line', { x1: -275, y1: 112, x2: -275, y2: -135, stroke: '#94A3B8', 'stroke-width': 3 }, barG);
  T(barG, -290, -118, '80%', { size: 18, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  T(barG, -290, -8, '40%', { size: 18, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  T(barG, -290, 108, '0%', { size: 18, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });

  const bars = [
    { x: -165, pct: 15, maxH: 44, col: '#94A3B8', name: 'STRUCTURAL', sub: 'Font case (See)', avg: 'Avg 17%' },
    { x: 10, pct: 48, maxH: 142, col: PSY.sky, name: 'PHONEMIC', sub: 'Rhyme (Pronounce)', avg: 'Avg 37%' },
    { x: 185, pct: 81, maxH: 240, col: PSY.emerald, name: 'SEMANTIC', sub: 'Sentence (Sense)', avg: 'Avg 65%' },
  ].map(b => {
    const rect = E('rect', { x: b.x - 52, y: 112, width: 104, height: 0, rx: 10, fill: b.col }, barG);
    const val = T(barG, b.x, 100, b.pct + '%', { size: 30, weight: 800, anchor: 'middle', fill: b.col });
    T(barG, b.x, 144, b.name, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(barG, b.x, 168, b.sub, { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return Object.assign(b, { rect, val });
  });
  T(barG, 0, 200, 'Overall Yes + No average:  17% Structural  ·  37% Phonemic  ·  65% Semantic', { size: 17, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 6. Craik & Tulving Evaluation
  const cCtEval = psyCompare(d.fg, {
    title: 'STRENGTHS (LEVELS)',
    col: PSY.good,
    body: '• High **internal validity** (200 ms tachistoscope, incidental test)\n• Huge **educational value**: active self-quizzing beats highlighting',
  }, {
    title: 'LIMITATIONS',
    col: PSY.bad,
    body: '• **Circularity** of “depth” (assumed deep only because recall was high)\n• **Morris et al. (1977):** rhyme beat semantic on a rhyme test (**transfer-appropriate processing**)',
  }, { w: 750 });

  d.shot(0, { set: 'stage', cast: { dr_kerr: { x: 195, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('slaves') - 0.05, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('dual') - 0.05, { set: 'stage', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('wmmev') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'neutral' } } })
    .shot(at('lop') - 0.05, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ctproc') - 0.05, { set: 'room', cast: { hippo: { x: 205, y: 470, s: 0.95, mood: 'neutral' } } })
    .shot(at('ctres') - 0.05, { set: 'stage', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('cteval') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'deadpan' } } });

  d.mood('tara', mid('dual', 0.52), 'shock');

  d.pop(wmG, at('wmm1') + 0.06, end('dual') + 0.22, 765, 390);
  d.pop(cWmmEv, at('wmmev') + 0.08, end('wmmev') + 0.2, 775, 380);
  d.pop(cLop, at('lop') + 0.08, end('lop') + 0.2, 765, 380);
  d.pop(cCtProc, at('ctproc') + 0.08, end('ctproc') + 0.2, 765, 375);
  d.pop(barG, at('ctres') + 0.06, end('ctres') + 0.22, 765, 390);
  d.pop(cCtEval, at('cteval') + 0.08, end('cteval') + 0.22, 775, 385);

  return t => {
    d.upd(t);
    if (t >= at('wmm1') && t < at('wmmev')) {
      const inW1 = t < at('slaves'), inSl = t >= at('slaves') && t < at('dual'), inDu = t >= at('dual');
      op(bCE.hl, inW1 ? 0.65 + 0.35 * wave(t, 1.0) : 0);
      const slP = inSl ? clamp((t - at('slaves')) / Math.max(0.1, end('slaves') - at('slaves'))) : -1;
      op(bPL.hl, inSl && slP < 0.38 ? 0.85 : (inDu && t < mid('dual', 0.5) ? 0.85 : 0));
      op(bVS.hl, inSl && slP >= 0.38 && slP < 0.72 ? 0.85 : (inDu && t < mid('dual', 0.5) ? 0.85 : 0));
      op(bEB.hl, inSl && slP >= 0.72 ? 0.85 : 0);
      const overload = inDu && t >= mid('dual', 0.5);
      op(dualOk, inDu && !overload ? P(t, at('dual') + 0.12, 0.3, ease) : 0);
      op(dualBad, overload ? P(t, mid('dual', 0.5), 0.25, ease) : 0);
      const pulse = 0.4 + 0.6 * wave(t, 0.55);
      op(redFlashPL, overload ? pulse : 0);
      op(redFlashCE, overload ? pulse : 0);
    }
    if (t >= at('lop') && t < at('ctproc')) {
      const p = clamp((t - at('lop')) / Math.max(0.1, end('lop') - at('lop')));
      cLop.step(1 + p * 2.5);
    }
    if (t >= at('ctres') && t < at('cteval')) {
      bars.forEach((b, idx) => {
        const p = P(t, at('ctres') + 0.15 + idx * 0.45, 0.7, easeOut);
        const h = b.maxH * p;
        attr(b.rect, 'y', 112 - h);
        attr(b.rect, 'height', h);
        attr(b.val, 'y', 100 - h);
        op(b.val, clamp(p * 2));
      });
    }
  };
});
