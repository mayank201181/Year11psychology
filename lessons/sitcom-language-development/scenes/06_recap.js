/* Scene 6: Save yourself some marks (4 high-yield memory hooks + 6 rapid confessional CIE 0266 Examiner Traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.who('tara'); d.who('dr_kerr'); d.who('hippo'); d.who('stat'); d.who('ethics');

  const banner = psyCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nFour memory hooks + six CIE 0266 Paper 2 examiner traps', { w: 720, size: 31, stroke: PSY.gold, boldFill: '#FFE45C' });
  const hk1 = psyCard(d.fg, '**Pretty Happy Toddlers Multiply:** Pre-ling · Holo · Tele · Multi', { w: 735, size: 20, icon: 'tick', stroke: PSY.emerald, boldFill: '#56D69B' });
  const hk2 = psyCard(d.fg, '**aSSimilate** = Same Schema  ·  **aCCommodate** = Change / Create', { w: 735, size: 20, icon: 'tick', stroke: PSY.gold, boldFill: '#FFE45C' });
  const hk3 = psyCard(d.fg, '**Some Dogs Play Catch:** Semanticity · Displace · Prod · Cultural', { w: 735, size: 20, icon: 'tick', stroke: PSY.sky, boldFill: '#7DD3FC' });
  const hk4 = psyCard(d.fg, '**ExtenSion** = Semantic Size  ·  **Regularisation** = Rule (-ed / -s)', { w: 735, size: 20, icon: 'tick', stroke: PSY.accent, boldFill: '#C084FC' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Calling “goed” or “foots” overextension\n✓  **Overregularisation** = grammar rule (30+ m); **Overextension** = semantic (12–18 m)!'],
    ['t2', 'TRAP 2', '✗  Omitting the yoked control or saying mothers spoke in Goldstein et al.\n✓  Mothers were **silent**; **yoked controls** matched total smiles & touches!'],
    ['t3', 'TRAP 3', '✗  Saying teachers invented NSL or dropping <10 vs >10 yrs in Senghas\n✓  Contrast **Cohort 1 pidgin** with **young Cohort 2 (<7–10) full ISN grammar**!'],
    ['t4', 'TRAP 4', '✗  Calling Hewitt (2022) a lab experiment or flipping Piaget\n✓  Hewitt ran **4 qualitative nursery case studies**; **thought precedes language**!'],
    ['t5', 'TRAP 5', '✗  Calling Chomsky’s LAD and Bruner’s LASS rival brain regions\n✓  **LAD** = innate brain module · **LASS** = external caregiver scaffolding!'],
    ['t6', 'TRAP 6', '✗  Writing bees have “zero displacement” or Kanzi matched adult grammar\n✓  Bees show **limited spatial displacement**; Kanzi plateaued at **~2-year-old** strings!'],
  ].map(([id, tab, text]) => [id, psyCard(d.fg, text, { w: 705, size: 26, tab, tabCol: '#C62828', stroke: PSY.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { hippo: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('t1') - 0.05, { conf: 'tara', cast: { tara: { x: 245, y: 455, s: 1.02, mood: 'shock' } } })
    .shot(at('t2') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t3') - 0.05, { conf: 'dr_kerr', cast: { dr_kerr: { x: 245, y: 455, s: 1.02, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'hippo', cast: { hippo: { x: 245, y: 445, s: 1.02, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'ethics', cast: { ethics: { x: 245, y: 445, s: 1.02, mood: 'deadpan' } } })
    .shot(at('t6') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 765, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 765, 195);
  d.pop(hk2, mid('hooks', 0.20), end('hooks') + 0.25, 765, 305);
  d.pop(hk3, mid('hooks', 0.42), end('hooks') + 0.25, 765, 415);
  d.pop(hk4, mid('hooks', 0.62), end('hooks') + 0.25, 765, 525);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 780, 380));

  return t => { d.upd(t); };
});
