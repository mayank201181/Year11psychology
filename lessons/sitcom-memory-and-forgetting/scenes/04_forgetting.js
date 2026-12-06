/* Scene 4: Five Explanations of Forgetting (Availability vs Accessibility, Trace Decay, Displacement,
   Proactive vs Retroactive Interference, Cue-Dependent Retrieval Failure, Motivated Forgetting / Repression).
   Bespoke animated showpieces: (1) 7-slot STM Displacement queue; (2) Opposing PI vs RI animated arrow diagram;
   (3) Godden & Baddeley (1975) Diver Context-Dependent Retrieval Matrix. */
scene('forgetting', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.add('stage', psyStageBg(d.bg));
  d.who('dr_kerr'); d.who('hippo'); d.who('tara'); d.who('stat'); d.who('ethics');

  // 1. Availability vs Accessibility (Tulving & Pearlstone, 1966)
  const cAvail = psyCompare(d.fg, {
    title: 'AVAILABILITY PROBLEM',
    col: PSY.bad,
    body: '• Memory trace has **genuinely vanished**\n• Mechanisms: **Trace Decay** & **Displacement** (STM)\n• Cannot be recovered even with cues',
  }, {
    title: 'ACCESSIBILITY PROBLEM',
    col: PSY.sky,
    body: '• Memory trace **still exists in LTM**\n• Mechanisms: **Cue-Dependent Failure** & **Repression**\n• Matching cue unlocks recall!',
  }, { w: 750 });

  // 2. Explanation 1: Trace Decay
  const cDecay = psyCard(d.fg, '**1. TRACE DECAY  (Sensory Register & Unrehearsed STM)**\n• Physical memory trace (**engram**) fades over time without rehearsal (**Peterson & Peterson, 1959**)\n• Weak in LTM: **Jenkins & Dallenbach (1924)** showed **sleep slows forgetting** over identical time!', { w: 730, size: 26, stroke: PSY.accent, tab: 'EXPLANATION 1', tabCol: '#7E22CE', boldFill: '#FFE45C' });

  // 3. Bespoke Animated 7-Slot STM Displacement Queue
  const dispG = G(d.fg);
  E('rect', { x: -370, y: -200, width: 740, height: 400, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.gold, 'stroke-width': 4 }, dispG);
  T(dispG, 0, -154, '2. DISPLACEMENT — STM ONLY (7 ± 2 SLOTS)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dispG, 0, -118, 'Waugh & Norman (1965): incoming items push older unrehearsed items out!', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 7 STM slot frames (shifted slightly right to give a clean left exit runway for #1!)
  for (let i = 0; i < 7; i++) {
    E('rect', { x: -242 + i * 78, y: -58, width: 68, height: 84, rx: 10, fill: 'rgba(245,183,49,0.12)', stroke: PSY.gold, 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, dispG);
  }
  const slotItems = [];
  for (let i = 0; i < 8; i++) {
    const g = G(dispG);
    const isNew = i === 7, isOut = i === 0;
    E('rect', { x: -30, y: -36, width: 60, height: 72, rx: 9, fill: isNew ? PSY.sky : isOut ? PSY.bad : '#334155', stroke: '#FFFFFF', 'stroke-width': 2 }, g);
    T(g, 0, 8, isNew ? 'NEW' : '#' + (i + 1), { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    slotItems.push({ g, i, isNew, isOut });
  }
  const outLabel = T(dispG, -286, 84, 'PUSHED OUT!', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const neverLtm = chip(dispG, '✗  NEVER LTM — LTM capacity is potentially unlimited!', { size: 20, fill: 'rgba(255,107,107,0.22)', stroke: PSY.bad, sw: 2.5, color: '#FCA5A5' });
  tr(neverLtm, 0, 146);

  // 4. Bespoke Animated Proactive vs Retroactive Interference Dual-Arrow Diagram
  const intG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.rose, 'stroke-width': 4 }, intG);
  T(intG, 0, -182, '3. INTERFERENCE IN LTM (STRONGEST WHEN SIMILAR)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top lane: Proactive Interference (PI)
  E('rect', { x: -340, y: -148, width: 680, height: 150, rx: 16, fill: 'rgba(239,68,68,0.14)', stroke: PSY.bad, 'stroke-width': 3 }, intG);
  T(intG, 0, -118, 'PROACTIVE INTERFERENCE (PI):  PAST BLOCKS PRESENT', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('rect', { x: -312, y: -96, width: 196, height: 74, rx: 12, fill: '#1E293B', stroke: PSY.bad, 'stroke-width': 2.5 }, intG);
  T(intG, -214, -64, 'OLD INFO', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(intG, -214, -38, 'Old Wi-Fi password', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: 116, y: -96, width: 196, height: 74, rx: 12, fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, intG);
  T(intG, 214, -64, 'NEW RECALL', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(intG, 214, -38, 'New router (blocked!)', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const aPI = arrow(intG, -108, -59, 108, -59, { color: PSY.bad, width: 6, head: 16 });
  T(intG, 0, -76, 'OLD BLOCKS NEW →', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Bottom lane: Retroactive Interference (RI)
  E('rect', { x: -340, y: 26, width: 680, height: 150, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: PSY.gold, 'stroke-width': 3 }, intG);
  T(intG, 0, 56, 'RETROACTIVE INTERFERENCE (RI):  RECENT BLOCKS OLD', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -312, y: 78, width: 196, height: 74, rx: 12, fill: '#1E293B', stroke: '#94A3B8', 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, intG);
  T(intG, -214, 110, 'OLD RECALL', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(intG, -214, 136, 'Old password (lost!)', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: 116, y: 78, width: 196, height: 74, rx: 12, fill: '#1E293B', stroke: PSY.gold, 'stroke-width': 2.5 }, intG);
  T(intG, 214, 110, 'NEW INFO', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(intG, 214, 136, 'New Wi-Fi password', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const aRI = arrow(intG, 108, 115, -108, 115, { color: PSY.gold, width: 6, head: 16 });
  T(intG, 0, 98, '← NEW BLOCKS OLD', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(intG, 0, 204, 'Exam tip: underline WHICH memory failed (New fails = PI · Old fails = RI)', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 5. Interference Studies (McGeoch & McDonald, Baddeley & Hitch)
  const cIntEv = psyCard(d.fg, '**INTERFERENCE EVIDENCE:**\n• **McGeoch & McDonald (1931):** Worst retroactive interference occurred when intervening word lists were **synonyms** (high similarity).\n• **Baddeley & Hitch (1977):** Real **rugby players’** forgetting of earlier opponents depended on **intervening games played**, not mere calendar time!', { w: 730, size: 26, stroke: PSY.gold, tab: 'REAL-WORLD EVIDENCE', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 6. Bespoke Animated Godden & Baddeley (1975) Diver Context Matrix
  const cueG = G(d.fg);
  E('rect', { x: -370, y: -210, width: 740, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.sky, 'stroke-width': 4 }, cueG);
  T(cueG, 0, -166, '4. CUE-DEPENDENT FAILURE: GODDEN & BADDELEY (1975)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cueG, 0, -132, 'Tulving’s Encoding Specificity Principle — external context cues!', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const makeBox = (cx, title, sub, stat, stroke, fill, col) => {
    const g = G(cueG); tr(g, cx, 10);
    E('rect', { x: -162, y: -112, width: 324, height: 224, rx: 16, fill, stroke, 'stroke-width': 3.5 }, g);
    T(g, 0, -64, title, { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, -30, sub, { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(g, 0, 38, stat, { size: 32, weight: 800, anchor: 'middle', fill: col });
    return g;
  };
  const bMatch = makeBox(-176, 'MATCHED CONTEXT', 'Land→Land  or  Wet→Wet', '~40% HIGHER', PSY.good, 'rgba(34,197,94,0.16)', '#56D69B');
  const bMiss = makeBox(176, 'MISMATCHED CONTEXT', 'Land→Wet  or  Wet→Land', 'RETRIEVAL FAIL', PSY.bad, 'rgba(255,107,107,0.16)', '#FCA5A5');
  T(cueG, 0, 168, 'Trace is AVAILABLE in LTM — but temporarily INACCESSIBLE without cues!', { size: 18, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });

  // 7. State-Dependent + Rohan Worked Example
  const cState = psyCard(d.fg, '**STATE-DEPENDENT CUES (Carter & Cassaday, 1998):**\nInternal mood, tiredness, or drugs.\n• **Rohan:** Revised calmly with **chamomile tea** in a **silent bedroom** → sat exam on **two espressos** in an **echoing hall**.\n• Result: BOTH **context-dependent** AND **state-dependent** mismatch!', { w: 730, size: 26, stroke: PSY.sky, tab: 'WORKED EXAMPLE', tabCol: '#0284C7', boldFill: '#FFE45C' });

  // 8. Explanation 5: Repression (Ethics confessional)
  const cRep = psyCard(d.fg, '**5. MOTIVATED FORGETTING — REPRESSION (FREUD)**\n• **Unconscious** ego defence pushes painful trauma out of awareness (≠ deliberate conscious **suppression**).\n• Backed by clinical cases (**Williams, 1994**), but **low falsifiability**: unethical to traumatise lab volunteers!', { w: 720, size: 26, stroke: PSY.teal, tab: 'ETHICS & FALSIFIABILITY', tabCol: '#0F766E', boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('decay') - 0.05, { set: 'room', cast: { hippo: { x: 205, y: 470, s: 0.95, mood: 'neutral' } } })
    .shot(at('disp') - 0.05, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.96, mood: 'annoyed' } } })
    .shot(at('interf') - 0.05, { set: 'stage', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('intev') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'happy' } } })
    .shot(at('cues') - 0.05, { set: 'stage', cast: { dr_kerr: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('state') - 0.05, { set: 'room', cast: { tara: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('repress') - 0.05, { conf: 'ethics', cast: { ethics: { x: 245, y: 445, s: 1.02, mood: 'deadpan' } } });

  d.pop(cAvail, at('avail') + 0.06, end('avail') + 0.2, 765, 380);
  d.pop(cDecay, at('decay') + 0.08, end('decay') + 0.2, 765, 375);
  d.pop(dispG, at('disp') + 0.06, end('disp') + 0.22, 765, 385);
  d.pop(intG, at('interf') + 0.06, end('interf') + 0.22, 765, 390);
  d.pop(cIntEv, at('intev') + 0.08, end('intev') + 0.2, 775, 380);
  d.pop(cueG, at('cues') + 0.06, end('cues') + 0.22, 765, 385);
  d.pop(cState, at('state') + 0.08, end('state') + 0.2, 765, 380);
  d.pop(cRep, at('repress') + 0.08, end('repress') + 0.22, 775, 380);

  return t => {
    d.upd(t);
    if (t >= at('disp') && t < at('interf')) {
      const shift = P(t, mid('disp', 0.2), 1.1, ease);
      slotItems.forEach(({ g, i, isNew, isOut }) => {
        const baseX = -208 + i * 78;
        const x = baseX - shift * 78;
        const y = isOut ? -16 + shift * 40 : -16;
        tr(g, x, y, 1, isOut ? -shift * 20 : 0);
        op(g, isOut ? lerp(1, 0.45, shift) : isNew ? clamp(shift * 2.5) : 1);
      });
      op(outLabel, P(t, mid('disp', 0.35), 0.3, linear));
      op(neverLtm, P(t, mid('disp', 0.55), 0.35, ease));
    }
    if (t >= at('interf') && t < at('intev')) {
      aPI.set(P(t, mid('interf', 0.15), 0.7, ease));
      aRI.set(P(t, mid('interf', 0.55), 0.7, ease));
    }
    if (t >= at('cues') && t < at('state')) {
      op(bMatch, P(t, at('cues') + 0.15, 0.4, ease));
      op(bMiss, P(t, mid('cues', 0.45), 0.4, ease));
    }
  };
});
