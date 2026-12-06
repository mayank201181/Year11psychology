/* Scene 6: Save yourself some marks (4 high-yield memory hooks + 6 rapid confessional CIE 0266 Examiner Traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.who('tara'); d.who('dr_kerr'); d.who('hippo'); d.who('stat'); d.who('ethics');

  const banner = psyCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nFour memory hooks + six CIE 0266 examiner traps', { w: 720, size: 31, stroke: PSY.gold, boldFill: '#FFE45C' });
  const hk1 = psyCard(d.fg, '**N-I-R-K-I:** Notice · Interpret · Duty · Know how · Act', { w: 725, size: 22, icon: 'tick', stroke: PSY.emerald, boldFill: '#56D69B' });
  const hk2 = psyCard(d.fg, '**“Cane 95 in 5; Drunk 50 in 109”** (Piliavin, 1969)', { w: 725, size: 22, icon: 'tick', stroke: PSY.accent, boldFill: '#C084FC' });
  const hk3 = psyCard(d.fg, '**A-R-M-M:** Attention · Retention · Motor · Motivation', { w: 725, size: 22, icon: 'tick', stroke: PSY.sky, boldFill: '#7DD3FC' });
  const hk4 = psyCard(d.fg, '**Halve Outward:** 1.0 → 0.5 → 0.25 → 0.125 (r × B > C)', { w: 725, size: 22, icon: 'tick', stroke: PSY.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Saying prosocial behaviour and altruism mean the exact same thing\n✓  **Prosocial** = any helpful act; **altruism** = purely unselfish, zero reward'],
    ['t2', 'TRAP 2', '✗  Mixing up Step 2 (pluralistic ignorance) & Step 3 (diffusion)\n✓  **Step 2** = reading calm faces in ambiguity; **Step 3** = duty split **1/n**'],
    ['t3', 'TRAP 3', '✗  Claiming Piliavin supported diffusion or is altruistic / skipping non-help cost\n✓  Piliavin **refuted** diffusion & is **egoistic** — weigh **BOTH cost axes**!'],
    ['t4', 'TRAP 4', '✗  Forgetting Piliavin’s 3 ethical breaches OR calling Rushton 100% genetic\n✓  No **consent/withdrawal/debrief**; Rushton = **42–50%** via self-report twins'],
    ['t5', 'TRAP 5', '✗  Saying personal distress drives easy-escape helping, or mixing reinforcement\n✓  **Empathic concern** hit **91%** (vs **18%** distress); **vicarious** = seeing model praised'],
    ['t6', 'TRAP 6', '✗  Calling Prot et al. (2014) a lab experiment or forgetting the mediator\n✓  **Cross-cultural + longitudinal survey**; **empathy mediates**; link **AO2 stem**!'],
  ].map(([id, tab, text]) => [id, psyCard(d.fg, text, { w: 710, size: 26, tab, tabCol: '#C62828', stroke: PSY.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { hippo: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('t1') - 0.05, { conf: 'dr_kerr', cast: { dr_kerr: { x: 245, y: 455, s: 1.02, mood: 'deadpan' } } })
    .shot(at('t2') - 0.05, { conf: 'hippo', cast: { hippo: { x: 245, y: 445, s: 1.02, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'ethics', cast: { ethics: { x: 245, y: 445, s: 1.02, mood: 'shock' } } })
    .shot(at('t5') - 0.05, { conf: 'tara', cast: { tara: { x: 245, y: 455, s: 1.02, mood: 'happy' } } })
    .shot(at('t6') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 765, 355);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 765, 195);
  d.pop(hk2, mid('hooks', 0.26), end('hooks') + 0.25, 765, 305);
  d.pop(hk3, mid('hooks', 0.52), end('hooks') + 0.25, 765, 415);
  d.pop(hk4, mid('hooks', 0.74), end('hooks') + 0.25, 765, 525);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 780, 380));

  return t => { d.upd(t); };
});
