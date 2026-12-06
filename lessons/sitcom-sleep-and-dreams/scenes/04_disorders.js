/* Scene 4: Sleep Disorders (Insomnia & Sleepwalking/Somnambulism) + Evidence-Based Sleep Hygiene (Jayden stem).
   Bespoke animated showpieces: (1) 8-Hour Night Timeline locating Sleep-Onset Insomnia, Sleep-Maintenance Insomnia,
   and NREM Stage 3 Somnambulism with slammed red NEVER IN REM! stamp; (2) 5 Pillars of Sleep Hygiene Dashboard
   mapping every action to its biological/psychological mechanism (SCN, melatonin, adenosine, thermal drop, CBT-I). */
scene('disorders', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.add('stage', psyStageBg(d.bg));
  d.who('dr_kerr'); d.who('tara'); d.who('hippo'); d.who('ethics');

  // 1. Dyssomnias vs Parasomnias + Insomnia definition
  const cIns1 = psyCard(d.fg, '**DYSSOMNIAS vs PARASOMNIAS**\n• **Dyssomnias:** Abnormal amount, quality, or timing (**insomnia**)\n• **Parasomnias:** Unusual motor/autonomic behaviours (**sleepwalking**)\n• **Insomnia:** Persistent trouble initiating or maintaining sleep despite opportunity, causing **daytime dysfunction** (chronic: **≥ 3 nights/wk for ≥ 3 months**).', { w: 730, size: 24, stroke: PSY.bad, tab: 'CLINICAL DEFINITIONS', tabCol: '#B91C1C', boldFill: '#FFE45C' });

  // 2. Bespoke Animated Night Timeline of Sleep Disorders
  const disG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.accent, 'stroke-width': 4 }, disG);
  T(disG, 0, -182, 'WHERE SLEEP DISORDERS STRIKE ACROSS THE NIGHT', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const makeBand = (y, head, sub, col, fill) => {
    const bg = G(disG); tr(bg, 0, y);
    const hl = E('rect', { x: -346, y: -48, width: 692, height: 96, rx: 16, fill: 'none', stroke: '#FFE45C', 'stroke-width': 5, opacity: 0 }, bg);
    E('rect', { x: -340, y: -42, width: 680, height: 84, rx: 12, fill, stroke: col, 'stroke-width': 3 }, bg);
    T(bg, -320, -8, head, { size: 19, weight: 800, fill: col });
    T(bg, -320, 22, sub, { size: 16, weight: 700, fill: '#F8FAFC', font: FB });
    bg.hl = hl;
    return bg;
  };
  const bOnset = makeBand(-114, 'SLEEP-ONSET INSOMNIA  (HOURS 0–1.5 · >30–45 MIN)', 'Driven by cognitive hyperarousal (anxiety), caffeine, or blue light', PSY.bad, 'rgba(255,107,107,0.16)');
  const bMaint = makeBand(-18,  'SLEEP-MAINTENANCE INSOMNIA  (HOURS 2–6)', 'Night / early awakenings (pain, apnoea, alcohol rebound) · Primary vs Secondary', PSY.gold, 'rgba(245,183,49,0.16)');
  const bWalk  = makeBand(78,   'SLEEPWALKING / SOMNAMBULISM  (FIRST 1/3 NIGHT)', 'Incomplete arousal from NREM Stage 3 (Delta SWS) + complete morning amnesia', PSY.emerald, 'rgba(34,197,94,0.16)');

  const stmpRem = psyStamp(d.fg, 'NEVER IN REM — MUSCLE ATONIA!', '#EF4444');

  // 3. Sleepwalking Causes & Ethics steps
  const cWalk2 = psySteps(d.fg, 'SLEEPWALKING: CAUSES, GENETICS & SAFETY', [
    ['SAFETY', 'Gently guide back — waking causes **sleep inertia**, not heart attack'],
    ['AGE', 'Much commoner in **children (~10–15%)** than **adults (~1–4%)**'],
    ['GENETICS', '**~5× MZ vs DZ** concordance (**45%** 1 parent, **60%** both)'],
    ['TRIGGERS', 'Prior **sleep deprivation (SWS rebound)**, stress, or fever'],
  ], { w: 745, stroke: PSY.teal });

  // 4. Jayden Case Stem Card
  const cJay = psyCard(d.fg, '**CIE 0266 APPLICATION STEM — JAYDEN (AGE 16)**\n• **7:30 pm:** Drinks an iced coffee\n• **11:45 pm:** Revises on his laptop sitting on his bed\n• **1:30 am:** Still staring at the ceiling (**sleep-onset insomnia**)\n• **Sunday:** Sleeps in until 11:30 am → **Rule:** Pair EVERY tip with its **mechanism**!', { w: 730, size: 24, stroke: PSY.gold, tab: 'EXAM APPLICATION', tabCol: '#B45309', boldFill: '#FFE45C' });

  // 5. Bespoke 5 Pillars of Evidence-Based Sleep Hygiene Dashboard
  const hygG = G(d.fg);
  E('rect', { x: -375, y: -232, width: 750, height: 464, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.sky, 'stroke-width': 4 }, hygG);
  T(hygG, 0, -190, '5 PILLARS OF EVIDENCE-BASED SLEEP HYGIENE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const pillars = [
    ['1. FIXED WAKE TIME', 'Even Sundays → entrains hypothalamic **SCN**', PSY.gold],
    ['2. NO SCREENS 60–90 M', 'Stops retinal inhibition → **pineal melatonin** rises', PSY.violet],
    ['3. NO CAFFEINE 6+ H', '~5 h half-life unblocks **adenosine**; no alcohol', PSY.bad],
    ['4. COOL (~18 °C) DARK', 'Aids core temp drop & cuts exogenous light/noise', PSY.sky],
    ['5. STIMULUS CONTROL', 'Bed = sleep only (desk study, **CBT-I**) → conditioning', PSY.emerald],
  ].map(([head, mech, col], i) => {
    const pg = G(hygG); tr(pg, 0, -124 + i * 74);
    const hl = E('rect', { x: -348, y: -32, width: 696, height: 64, rx: 14, fill: 'rgba(255,228,92,0.1)', stroke: '#FFE45C', 'stroke-width': 3.5, opacity: 0 }, pg);
    E('rect', { x: -344, y: -28, width: 688, height: 56, rx: 12, fill: 'rgba(30,41,59,0.9)', stroke: col, 'stroke-width': 2.5 }, pg);
    E('rect', { x: -334, y: -19, width: 204, height: 38, rx: 8, fill: 'rgba(15,23,42,0.85)', stroke: col, 'stroke-width': 1.8 }, pg);
    T(pg, -232, 6, head, { size: 15, weight: 800, anchor: 'middle', fill: col });
    T(pg, -116, 6, mech, { size: 16, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
    pg.hl = hl;
    return pg;
  });

  d.shot(0, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('insom2') - 0.05, { set: 'stage', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'neutral' } } })
    .shot(at('walk1') - 0.05, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.96, mood: 'annoyed' } } })
    .shot(at('walk2') - 0.05, { conf: 'ethics', cast: { ethics: { x: 245, y: 445, s: 1.02, mood: 'happy' } } })
    .shot(at('hyg1') - 0.05, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('hyg2') - 0.05, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('hyg3') - 0.05, { set: 'stage', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'happy' } } });

  d.shake(mid('walk1', 0.35), 7);

  d.pop(cIns1, at('insom1') + 0.06, end('insom1') + 0.2, 765, 375);
  d.pop(disG, at('insom2') + 0.05, end('walk1') + 0.22, 765, 390);
  d.pop(stmpRem, mid('walk1', 0.35), end('walk1') + 0.22, 765, 568, 0.56);
  d.pop(cWalk2, at('walk2') + 0.08, end('walk2') + 0.2, 775, 385);
  d.pop(cJay, at('hyg1') + 0.08, end('hyg1') + 0.2, 765, 375);
  d.pop(hygG, at('hyg2') + 0.05, end('hyg3') + 0.22, 765, 392);

  return t => {
    d.upd(t);
    if (t >= at('insom2') && t < at('walk2')) {
      const inIns = t < at('walk1'), pulse = 0.65 + 0.35 * wave(t, 1.0);
      op(bOnset.hl, inIns && t < mid('insom2', 0.45) ? pulse : 0);
      op(bMaint.hl, inIns && t >= mid('insom2', 0.45) ? pulse : 0);
      op(bWalk.hl, !inIns ? pulse : 0);
      if (!inIns) stmpRem.set(P(t, mid('walk1', 0.35), 0.35, linear));
    }
    if (t >= at('walk2') && t < at('hyg1')) {
      const p = clamp((t - at('walk2')) / Math.max(0.1, end('walk2') - at('walk2')));
      cWalk2.step(1 + p * 3.6);
    }
    if (t >= at('hyg2')) {
      const in2 = t < at('hyg3');
      const pulse = 0.65 + 0.35 * wave(t, 0.95);
      pillars.forEach((pg, i) => {
        if (in2) {
          const p2 = clamp((t - at('hyg2')) / Math.max(0.1, end('hyg2') - at('hyg2')));
          op(pg, i < 3 ? clamp((p2 * 3 - i * 0.65) * 3) : 0.26);
          op(pg.hl, i < 3 && Math.floor(p2 * 3) === i ? pulse : 0);
        } else {
          const p3 = clamp((t - at('hyg3')) / Math.max(0.1, end('hyg3') - at('hyg3')));
          op(pg, i < 3 ? 0.55 : clamp((p3 * 2.2 - (i - 3) * 0.65) * 3));
          op(pg.hl, (i === 3 && p3 < 0.45) || (i === 4 && p3 >= 0.45) ? pulse : 0);
        }
      });
    }
  };
});
