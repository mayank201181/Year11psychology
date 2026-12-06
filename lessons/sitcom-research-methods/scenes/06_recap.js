/* Scene 6: Save yourself some marks (3 high-yield memory hooks + 6 rapid confessional CIE 0266 Examiner Traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.who('tara'); d.who('dr_kerr'); d.who('hippo'); d.who('stat'); d.who('ethics');

  const banner = psyCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nThree memory hooks + six CIE 0266 examiner traps', { w: 720, size: 31, stroke: PSY.gold, boldFill: '#FFE45C' });
  const hk1 = psyCard(d.fg, '**GRAVE:** Generalisability · Reliability · Application · Validity · Ethics', { w: 730, size: 25, icon: 'tick', stroke: PSY.emerald, boldFill: '#56D69B' });
  const hk2 = psyCard(d.fg, '**DRIP + CC:** Deception · Right to withdraw · Informed consent · Protection + Confidentiality & Debrief', { w: 730, size: 23, icon: 'tick', stroke: PSY.teal, boldFill: '#56D69B' });
  const hk3 = psyCard(d.fg, '**B-Gaps · H-Hug · S-Scatter:** Bar gaps · Histogram hugs · Scatter co-vars', { w: 730, size: 24.5, icon: 'tick', stroke: PSY.sky, boldFill: '#7DD3FC' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Vague hypotheses ("coffee improves memory") or IV/DV in correlations\n✓  **Operationalise** exact units; use **co-variables** in correlations!'],
    ['t2', 'TRAP 2', '✗  Calling street chats "random sampling", or mixing up allocation\n✓  Passers-by = **opportunity sampling**; **random sampling** needs full register!'],
    ['t3', 'TRAP 3', '✗  Saying counterbalancing STOPS order effects in repeated measures\n✓  **ABBA counterbalancing** **balances** order effects equally across A & B!'],
    ['t4', 'TRAP 4', '✗  Saying a negative correlation means "no link", or proves causation\n✓  **Negative** = strong inverse link; **Zero** = no link; **correlation ≠ causation**!'],
    ['t5', 'TRAP 5', '✗  Confusing reliability with validity, or calling debrief "informed consent"\n✓  **Reliability** = consistency · **Validity** = accuracy · Consent BEFORE, debrief AFTER!'],
    ['t6', 'TRAP 6', '✗  Unsorted median, mean without range, or wrong bar/histogram gaps\n✓  **Sort first** · Quote **mean + range** · **B-Gaps** vs **H-Hug**!'],
  ].map(([id, tab, text]) => [id, psyCard(d.fg, text, { w: 710, size: 26, tab, tabCol: '#C62828', stroke: PSY.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { stat: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('t1') - 0.05, { conf: 'dr_kerr', cast: { dr_kerr: { x: 245, y: 455, s: 1.02, mood: 'deadpan' } } })
    .shot(at('t2') - 0.05, { conf: 'tara', cast: { tara: { x: 245, y: 455, s: 1.02, mood: 'happy' } } })
    .shot(at('t3') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { conf: 'hippo', cast: { hippo: { x: 245, y: 445, s: 1.02, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'ethics', cast: { ethics: { x: 245, y: 445, s: 1.02, mood: 'deadpan' } } })
    .shot(at('t6') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 765, 355);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 765, 195);
  d.pop(hk2, mid('hooks', 0.34), end('hooks') + 0.25, 765, 360);
  d.pop(hk3, mid('hooks', 0.68), end('hooks') + 0.25, 765, 525);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 780, 380));

  return t => { d.upd(t); };
});
