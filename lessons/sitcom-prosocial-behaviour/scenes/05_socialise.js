/* Scene 5: Parental Socialisation (Eisenberg 2006, Hoffman 2000, Whiting & Whiting 1975) & Prosocial Media
   (General Learning Model & Prot et al., 2014).
   Bespoke animated showpieces: (1) Hoffman 3-Style Parenting Panel; (2) Whiting & Whiting Six Cultures Bars;
   (3) Prot et al. (2014) Study 2 3-Wave Singapore Longitudinal Mediation Flow (3,034 youths, 2 years)! */
scene('socialise', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.add('stage', psyStageBg(d.bg));
  d.who('dr_kerr'); d.who('tara'); d.who('hippo'); d.who('stat'); d.who('ethics');

  // 1. Parental Warmth & Secure Attachment card (Eisenberg et al., 2006)
  const cWarmth = psyCard(d.fg, '**PARENTAL WARMTH & SECURE ATTACHMENT (EISENBERG ET AL., 2006)**\n• Warm, sensitive caregivers teach **emotional self-regulation**\n• Regulated children respond to suffering with other-focused **empathic concern** instead of overwhelming **personal distress**!', { w: 740, size: 26, stroke: PSY.emerald, tab: 'FAMILY FOUNDATION', tabCol: '#15803D', boldFill: '#56D69B' });

  // 2. Bespoke Showpiece 1: Hoffman (1970; 2000) 3-Style Discipline Panel
  const hofG = G(d.fg);
  E('rect', { x: -375, y: -220, width: 750, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.accent, 'stroke-width': 4 }, hofG);
  T(hofG, 0, -176, 'HOFFMAN (2000): DISCIPLINE & INTERNALISED EMPATHY', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hofG, 0, -142, 'Canteen scenario: 7-year-old laughs at a classmate who tripped with his tray', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const hCols = [
    { cx: -242, stroke: PSY.emerald, fill: 'rgba(34,197,94,0.18)',  tag: 'INDUCTIVE ✓', l1: '“How hurt would', l2: 'he feel right now?”', out: 'Perspective-taking', res: 'Internalised care' },
    { cx: 0,    stroke: PSY.bad,     fill: 'rgba(239,68,68,0.18)', tag: 'POWER ASSERTION ✗', l1: '“Stop or NO iPad', l2: 'for a whole week!”', out: 'Fear of punishment', res: 'Only when watched' },
    { cx: 242,  stroke: PSY.gold,    fill: 'rgba(245,183,49,0.18)', tag: 'LOVE WITHDRAWAL ✗', l1: 'Cold silence &', l2: 'refusing affection', out: 'High child anxiety', res: 'Weak empathy' },
  ];
  const hEls = hCols.map(c => {
    const cg = G(hofG); tr(cg, c.cx, 12);
    const hl = E('rect', { x: -114, y: -124, width: 228, height: 248, rx: 16, fill: 'none', stroke: '#FFE45C', 'stroke-width': 5, opacity: 0 }, cg);
    E('rect', { x: -108, y: -118, width: 216, height: 236, rx: 14, fill: c.fill, stroke: c.stroke, 'stroke-width': 3 }, cg);
    T(cg, 0, -82, c.tag, { size: 17, weight: 800, anchor: 'middle', fill: c.stroke });
    T(cg, 0, -34, c.l1, { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(cg, 0, -10, c.l2, { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    E('line', { x1: -76, y1: 16, x2: 76, y2: 16, stroke: c.stroke, 'stroke-width': 2, opacity: 0.6 }, cg);
    T(cg, 0, 52, c.out, { size: 16, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
    T(cg, 0, 84, c.res, { size: 16, weight: 800, anchor: 'middle', fill: c.stroke, font: FB });
    return { cg, hl };
  });
  T(hofG, 0, 184, 'Inductive reasoning builds an internal moral compass that works even unwatched!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3. Bespoke Panel: Preach & Practise + Whiting & Whiting (1975) Six Cultures Bars
  const cultG = G(d.fg);
  E('rect', { x: -375, y: -220, width: 750, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.sky, 'stroke-width': 4 }, cultG);
  T(cultG, 0, -176, 'MODELLING & WHITING & WHITING (1975) SIX CULTURES', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cultG, 0, -140, 'Clary & Miller (1986): Lasting volunteers had parents who PREACHED & PRACTISED!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  const sixData = [
    ['Kenya (rural)', 100, PSY.emerald],
    ['Mexico (rural)', 73, '#34D399'],
    ['Philippines', 63, PSY.sky],
    ['US Orchard Town', 8, PSY.bad],
  ];
  const sixBars = sixData.map(([name, pct, col], i) => {
    const y = -82 + i * 56;
    T(cultG, -158, y + 6, name, { size: 17, weight: 800, anchor: 'end', fill: '#F8FAFC', font: FB });
    const b = E('rect', { x: -144, y: y - 16, width: 0, height: 32, rx: 8, fill: col }, cultG);
    const v = T(cultG, -132 + pct * 2.75, y + 7, `${pct}% above median`, { size: 15.5, weight: 800, fill: col, font: FB });
    return { b, v, w: Math.max(12, pct * 2.75) };
  });
  T(cultG, 0, 178, 'Children assigned sibling-care & family chores scored far higher on altruism!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 4. General Learning Model card
  const cGlm = psyCard(d.fg, '**PROSOCIAL MEDIA — GENERAL LEARNING MODEL (BUCKLEY & ANDERSON)**\n• Cooperative/rescue video games, Sesame Street, & prosocial song lyrics (**Greitemeyer, 2009**) rehearse **prosocial cognitive scripts** & boost empathy\n• Why games hit harder than passive TV: players **actively enact** helping and get **immediate positive reinforcement**!', { w: 745, size: 24, stroke: PSY.accent, tab: 'MEDIA PSYCHOLOGY', tabCol: '#7E22CE', boldFill: '#FFE45C' });

  // 5. Prot et al. (2014) Study 1 Card
  const cProt1 = psyCard(d.fg, '**CORE STUDY — PROT ET AL. (2014): STUDY 1 (CROSS-CULTURAL)**\n• **Sample:** **2,202 youths** across **7 countries** (**Australia, China, Croatia, Germany, Japan, Romania, USA**)\n• **Finding:** Habitual prosocial video games, TV & movies positively correlated with **trait empathy** and **helping** universally (violent media correlated negatively)', { w: 745, size: 24, stroke: PSY.sky, tab: '7 COUNTRIES · N = 2,202', tabCol: '#0369A1', boldFill: '#FFE45C' });

  // 6. Bespoke Showpiece 2: Prot et al. (2014) Study 2 Longitudinal Mediation Flow (Singapore)
  const protG = G(d.fg);
  E('rect', { x: -375, y: -225, width: 750, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: PSY.gold, 'stroke-width': 4 }, protG);
  T(protG, 0, -182, 'PROT ET AL. (2014) STUDY 2: SINGAPORE LONGITUDINAL PATH', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(protG, 0, -148, '3,034 Singaporean school children & adolescents  ·  3 Waves across 2 Years', { size: 18, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });

  const makeWaveBox = (cx, wTag, head, sub, stroke, fill) => {
    const wg = G(protG); tr(wg, cx, -12);
    const hl = E('rect', { x: -102, y: -84, width: 204, height: 168, rx: 18, fill: 'none', stroke: '#FFE45C', 'stroke-width': 5, opacity: 0 }, wg);
    E('rect', { x: -96, y: -78, width: 192, height: 156, rx: 14, fill, stroke, 'stroke-width': 3.5 }, wg);
    T(wg, 0, -44, wTag, { size: 16, weight: 800, anchor: 'middle', fill: stroke });
    T(wg, 0, -4, head, { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(wg, 0, 34, sub, { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return { wg, hl };
  };
  const w1 = makeWaveBox(-242, 'WAVE 1', 'Prosocial Games', 'Cooperative / rescue', PSY.violet, 'rgba(167,139,250,0.2)');
  const w2 = makeWaveBox(0,    'WAVE 2 (MEDIATOR)', 'TRAIT EMPATHY', 'Perspective-taking', PSY.gold, 'rgba(245,183,49,0.22)');
  const w3 = makeWaveBox(242,  'WAVE 3 (2 YRS)', 'PROSOCIAL HELP', 'Sustained kindness', PSY.emerald, 'rgba(34,197,94,0.22)');

  const ar12 = arrow(protG, -144, -12, -98, -12, { color: PSY.gold, width: 5, head: 14 });
  const ar23 = arrow(protG, 98, -12, 144, -12, { color: PSY.emerald, width: 5, head: 14 });
  const pulseDot = E('circle', { r: 9, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2.5 }, protG);

  const ctrlBox = G(protG); tr(ctrlBox, 0, 146);
  E('rect', { x: -340, y: -38, width: 680, height: 76, rx: 14, fill: 'rgba(30,41,59,0.94)', stroke: PSY.sky, 'stroke-width': 2.5 }, ctrlBox);
  T(ctrlBox, 0, -6, 'Statistically controlled for Wave 1 baseline helping, gender, violent gaming & parenting!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ctrlBox, 0, 22, 'Exam Key: ALWAYS name TRAIT EMPATHY as the psychological mediator!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 7. Prot et al. Evaluation compare card
  const cProtEval = psyCompare(d.fg, {
    title: 'STRENGTHS (PROT 2014)',
    col: PSY.good,
    body: '• Refutes pure **selection / reverse causation** via 2-year baseline control\n• Huge **cross-cultural validity** (2,202 in 7 nations + 3,034 in Singapore)',
  }, {
    title: 'LIMITATIONS',
    col: PSY.bad,
    body: '• Still a **non-experimental longitudinal survey** (no random allocation)\n• Relies on **self-report scales** (social desirability & third variables possible)',
  }, { w: 750 });

  // 8. Real-world school synthesis card
  const cReal = psyCard(d.fg, '**EVIDENCE-BASED SCHOOL PROGRAMME**\n• **Restorative circles** (Hoffman’s inductive reasoning instead of punitive detentions)\n• **Cooperative empathy games** (Prot et al.’s General Learning Model)\n• **Active bystander training** (point & assign to shatter Latané & Darley’s Steps 2–3!)', { w: 740, size: 25, stroke: PSY.teal, tab: 'REAL-WORLD IMPACT', tabCol: '#0F766E', boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hoffman') - 0.05, { set: 'stage', cast: { tara: { x: 195, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('practice') - 0.05, { set: 'stage', cast: { hippo: { x: 195, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('glm') - 0.05, { set: 'room', cast: { hippo: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('prot1') - 0.05, { set: 'room', cast: { stat: { x: 205, y: 465, s: 0.96, mood: 'neutral' } } })
    .shot(at('prot2') - 0.05, { set: 'stage', cast: { stat: { x: 195, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('proteval') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'deadpan' } } })
    .shot(at('realworld') - 0.05, { conf: 'ethics', cast: { ethics: { x: 245, y: 445, s: 1.0, mood: 'happy' } } });

  d.pop(cWarmth, at('warmth') + 0.06, end('warmth') + 0.2, 765, 375);
  d.pop(hofG, at('hoffman') + 0.06, end('hoffman') + 0.22, 765, 390);
  d.pop(cultG, at('practice') + 0.06, end('practice') + 0.22, 765, 390);
  d.pop(cGlm, at('glm') + 0.06, end('glm') + 0.2, 765, 375);
  d.pop(cProt1, at('prot1') + 0.06, end('prot1') + 0.2, 765, 375);
  d.pop(protG, at('prot2') + 0.06, end('prot2') + 0.22, 765, 390);
  d.pop(cProtEval, at('proteval') + 0.08, end('proteval') + 0.22, 775, 385);
  d.pop(cReal, at('realworld') + 0.08, end('realworld') + 0.22, 775, 380);

  return t => {
    d.upd(t);
    if (t >= at('hoffman') && t < at('practice')) {
      const p = clamp((t - at('hoffman')) / Math.max(0.1, end('hoffman') - at('hoffman')));
      const pulse = 0.65 + 0.35 * wave(t, 0.9);
      const act = p < 0.45 ? 0 : p < 0.78 ? 1 : 2;
      hEls.forEach(({ hl }, i) => op(hl, i === act ? pulse : 0));
    }
    if (t >= at('practice') && t < at('glm')) {
      sixBars.forEach(({ b, v, w }, i) => {
        const bp = P(t, at('practice') + 0.12 + i * 0.3, 0.58, easeOut);
        attr(b, 'width', w * bp);
        op(v, bp);
      });
    }
    if (t >= at('prot2') && t < at('proteval')) {
      const p = clamp((t - at('prot2')) / Math.max(0.1, end('prot2') - at('prot2')));
      const pulse = 0.65 + 0.35 * wave(t, 0.9);
      op(w1.hl, p < 0.32 ? pulse : 0);
      op(w2.hl, p >= 0.32 && p < 0.66 ? pulse : 0);
      op(w3.hl, p >= 0.66 ? pulse : 0);
      ar12.set(P(t, mid('prot2', 0.22), 0.55, ease));
      ar23.set(P(t, mid('prot2', 0.52), 0.55, ease));
      op(ctrlBox, P(t, mid('prot2', 0.65), 0.35, ease));
      const u = (t * 0.55) % 1;
      tr(pulseDot, lerp(-242, 242, u), -12);
    }
  };
});
