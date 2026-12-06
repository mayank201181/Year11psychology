/* Scene 6: Save yourself some marks (4 high-yield memory hooks + 6 rapid confessional CIE 0266 Examiner Traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.who('tara'); d.who('dr_kerr'); d.who('hippo'); d.who('stat'); d.who('ethics');

  const banner = psyCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nFour memory hooks + six CIE 0266 examiner traps', { w: 720, size: 31, stroke: PSY.gold, boldFill: '#FFE45C' });
  const hk1 = psyCard(d.fg, '**Please Stop Leaving Every Saturday:** P · S · L · E · S', { w: 730, size: 23, icon: 'tick', stroke: PSY.gold, boldFill: '#FFE45C' });
  const hk2 = psyCard(d.fg, '**ARC of Intrinsic Fire:** Autonomy · Relatedness · Competence', { w: 730, size: 22, icon: 'tick', stroke: PSY.emerald, boldFill: '#56D69B' });
  const hk3 = psyCard(d.fg, '**I-N-D-B-R:** Imbalance → Need → Drive → Behaviour → Reduction', { w: 730, size: 21, icon: 'tick', stroke: PSY.sky, boldFill: '#7DD3FC' });
  const hk4 = psyCard(d.fg, '**SMART:** Specific · Measurable · Achievable · Realistic · Timed', { w: 730, size: 21, icon: 'tick', stroke: PSY.accent, boldFill: '#C084FC' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Saying ALL extrinsic rewards cause overjustification\n✓  Only **expected, tangible** prizes on enjoyed tasks do — sincere **verbal praise** boosts intrinsic drive!'],
    ['t2', 'TRAP 2', '✗  Calling autonomy “working alone”, swapping Belonging/Esteem, or calling Self-Act. a D-need\n✓  **Autonomy** = choice; **Belonging (3)** before **Esteem (4)**; Tier 5 = **Growth B-need**!'],
    ['t3', 'TRAP 3', '✗  Claiming Boniecki & Moore (2003) permanently cured low participation\n✓  **Phase A2** reverted straight to baseline — short-term operant control, not permanent change!'],
    ['t4', 'TRAP 4', '✗  Treating Hull’s need and drive as identical, or calling money a primary drive\n✓  **Need** = bodily deficit · **Drive** = tension · **Money** = learned **secondary** drive!'],
    ['t5', 'TRAP 5', '✗  Calling Calvo et al. (2010) a low-ecological-validity lab experiment forcing dropout\n✓  Real youth football leagues (**longitudinal**, non-experimental) — critique **androcentric** sample!'],
    ['t6', 'TRAP 6', '✗  Confusing Merchant (2013) with subliminal ads, or dropping M/T in SMART goals\n✓  **Nostalgic print ads** (no control ad); check all **5 SMART letters** + link to **named character**!'],
  ].map(([id, tab, text]) => [id, psyCard(d.fg, text, { w: 710, size: 26, tab, tabCol: '#C62828', stroke: PSY.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_kerr: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { hippo: { x: 200, y: 470, s: 0.95, mood: 'smug' } } })
    .shot(at('t1') - 0.05, { conf: 'tara', cast: { tara: { x: 245, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('t2') - 0.05, { conf: 'hippo', cast: { hippo: { x: 245, y: 445, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'dr_kerr', cast: { dr_kerr: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t5') - 0.05, { conf: 'ethics', cast: { ethics: { x: 245, y: 445, s: 1.0, mood: 'happy' } } })
    .shot(at('t6') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 765, 355);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 765, 190);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.25, 765, 305);
  d.pop(hk3, mid('hooks', 0.40), end('hooks') + 0.25, 765, 420);
  d.pop(hk4, mid('hooks', 0.58), end('hooks') + 0.25, 765, 535);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 780, 385));

  return t => { d.upd(t); };
});
