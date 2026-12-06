/* Scene 6: Save yourself some marks (4 high-yield memory hooks + 6 rapid confessional CIE 0266 Examiner Traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.who('tara'); d.who('dr_kerr'); d.who('hippo'); d.who('stat'); d.who('ethics');

  const banner = psyCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nFour memory hooks + six CIE 0266 examiner traps', { w: 720, size: 31, stroke: PSY.gold, boldFill: '#FFE45C' });
  const hk1 = psyCard(d.fg, '**B.A.T.D.:** Beta → Alpha → Theta → Delta (Freq ↓ · Amp ↑)', { w: 730, size: 22, icon: 'tick', stroke: PSY.emerald, boldFill: '#56D69B' });
  const hk2 = psyCard(d.fg, '**Circa-Day (24 h)** vs **Ultra-Many (~90 min)** cycles', { w: 730, size: 22, icon: 'tick', stroke: PSY.sky, boldFill: '#7DD3FC' });
  const hk3 = psyCard(d.fg, '**R → S → P → M:** Retina → SCN → Pineal → Melatonin', { w: 730, size: 22, icon: 'tick', stroke: PSY.accent, boldFill: '#C084FC' });
  const hk4 = psyCard(d.fg, '**M = Movie / L = Locked** · **Pons = Activation / Cortex = Synthesis**', { w: 730, size: 21, icon: 'tick', stroke: PSY.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Calling the ~90-minute NREM/REM cycle “circadian”\n✓  **~90 min = ultradian** (<24 h) · Into NREM 3 delta: **freq ↓, amp ↑**'],
    ['t2', 'TRAP 2', '✗  Saying the SCN secretes melatonin or bright light triggers it\n✓  **SCN** signals the **pineal gland** to secrete melatonin in **darkness**'],
    ['t3', 'TRAP 3', '✗  Saying sleepwalking happens during REM dream enactment\n✓  REM has **muscle atonia** — sleepwalking occurs in **NREM Stage 3 (SWS)**'],
    ['t4', 'TRAP 4', '✗  Saying all sleep repairs muscles, or prey sleep longer to hide\n✓  **SWS = body/GH**, **REM = brain** · Giraffes **~1.9 h** vs lions **~15 h**'],
    ['t5', 'TRAP 5', '✗  Flipping manifest/latent, or saying the pons synthesises dreams\n✓  **Manifest** = movie · **Latent** = hidden wish · **Pons** = activation, **cortex** = synthesis'],
    ['t6', 'TRAP 6', '✗  Calling Iorio (2020) a lab EEG study, or vague hygiene advice\n✓  **Iorio (2020)** = online survey (**N = 796**) · Always link **hygiene → mechanism**!'],
  ].map(([id, tab, text]) => [id, psyCard(d.fg, text, { w: 710, size: 26, tab, tabCol: '#C62828', stroke: PSY.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { hippo: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('t1') - 0.05, { conf: 'hippo', cast: { hippo: { x: 245, y: 445, s: 1.02, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'dr_kerr', cast: { dr_kerr: { x: 245, y: 455, s: 1.02, mood: 'deadpan' } } })
    .shot(at('t3') - 0.05, { conf: 'tara', cast: { tara: { x: 245, y: 455, s: 1.02, mood: 'happy' } } })
    .shot(at('t4') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t5') - 0.05, { conf: 'hippo', cast: { hippo: { x: 245, y: 445, s: 1.02, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'ethics', cast: { ethics: { x: 245, y: 445, s: 1.02, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 765, 355);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 765, 195);
  d.pop(hk2, mid('hooks', 0.25), end('hooks') + 0.25, 765, 305);
  d.pop(hk3, mid('hooks', 0.50), end('hooks') + 0.25, 765, 415);
  d.pop(hk4, mid('hooks', 0.74), end('hooks') + 0.25, 765, 525);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 780, 380));

  return t => { d.upd(t); };
});
