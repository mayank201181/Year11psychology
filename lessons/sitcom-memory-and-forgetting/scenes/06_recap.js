/* Scene 6: Save yourself some marks (3 high-yield memory hooks + 6 rapid confessional CIE 0266 Examiner Traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.who('tara'); d.who('dr_kerr'); d.who('hippo'); d.who('stat'); d.who('ethics');

  const banner = psyCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nThree memory hooks + six CIE 0266 examiner traps', { w: 720, size: 31, stroke: PSY.gold, boldFill: '#FFE45C' });
  const hk1 = psyCard(d.fg, '**S → P → S:** See Structural · Pronounce Phonemic · Sense Semantic', { w: 720, size: 26, icon: 'tick', stroke: PSY.emerald, boldFill: '#56D69B' });
  const hk2 = psyCard(d.fg, '**C.L.A.S.:** Confabulation · Levelling · Assimilation · Sharpening', { w: 720, size: 26, icon: 'tick', stroke: PSY.accent, boldFill: '#C084FC' });
  const hk3 = psyCard(d.fg, '**R-Before / A-After** (Amnesia)  ·  **Past → Present** PI  ·  **Recent → Old** RI', { w: 720, size: 25, icon: 'tick', stroke: PSY.sky, boldFill: '#7DD3FC' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Saying rehearsal moves info from Sensory Register to STM\n✓  **Attention** moves SR → STM (7 ± 2, 18–30 s); **rehearsal** moves STM → LTM'],
    ['t2', 'TRAP 2', '✗  Blaming displacement for forgetting in Long-Term Memory\n✓  **Displacement** applies ONLY to **STM (7 ± 2)** — LTM is unlimited!'],
    ['t3', 'TRAP 3', '✗  Reversing PI & RI, or mixing up primacy and recency\n✓  **Primacy** = early words in LTM · **Recency** = final words still in STM'],
    ['t4', 'TRAP 4', '✗  Calling confabulation lying, or mixing repression with suppression\n✓  **Confabulation** is honest & unconscious; **repression** is unconscious'],
    ['t5', 'TRAP 5', '✗  Saying the hippocampus stores memories forever, or H.M. lost everything\n✓  Hippocampus **consolidates** declarative LTM — H.M. kept STM & **procedural** skills'],
    ['t6', 'TRAP 6', '✗  Calling Murdock or Craik & Tulving “unethical”\n✓  Cite **low mundane realism / ecological validity** + **apply to named character**!'],
  ].map(([id, tab, text]) => [id, psyCard(d.fg, text, { w: 700, size: 27, tab, tabCol: '#C62828', stroke: PSY.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { hippo: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('t1') - 0.05, { conf: 'hippo', cast: { hippo: { x: 245, y: 445, s: 1.02, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t3') - 0.05, { conf: 'tara', cast: { tara: { x: 245, y: 455, s: 1.02, mood: 'happy' } } })
    .shot(at('t4') - 0.05, { conf: 'dr_kerr', cast: { dr_kerr: { x: 245, y: 455, s: 1.02, mood: 'deadpan' } } })
    .shot(at('t5') - 0.05, { conf: 'hippo', cast: { hippo: { x: 245, y: 445, s: 1.02, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'ethics', cast: { ethics: { x: 245, y: 445, s: 1.02, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 765, 355);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 765, 205);
  d.pop(hk2, mid('hooks', 0.34), end('hooks') + 0.25, 765, 360);
  d.pop(hk3, mid('hooks', 0.68), end('hooks') + 0.25, 765, 515);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 780, 380));

  return t => { d.upd(t); };
});
