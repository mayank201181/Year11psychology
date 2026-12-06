/* Scene 6: Save yourself some marks (4 high-yield memory hooks + 6 rapid confessional CIE 0266 Examiner Traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = psyDirector(S);

  d.add('room', psyRoom(d.bg));
  d.who('tara'); d.who('dr_kerr'); d.who('hippo'); d.who('stat'); d.who('ethics');

  const banner = psyCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nFour memory hooks + six CIE 0266 Paper 2 traps', { w: 720, size: 31, stroke: PSY.gold, boldFill: '#FFE45C' });
  const hk1 = psyCard(d.fg, '**L-R-O-H-T:** Linear persp. · Relative size · Occlusion · Height · Texture', { w: 730, size: 23, icon: 'tick', stroke: PSY.emerald, boldFill: '#56D69B' });
  const hk2 = psyCard(d.fg, '**F-P-S-C-C:** Figure–Ground · Proximity · Similarity · Continuity · Closure', { w: 730, size: 23, icon: 'tick', stroke: PSY.accent, boldFill: '#C084FC' });
  const hk3 = psyCard(d.fg, '**GiBson** = Bottom-up (Babies on Cliff)  ·  **GreGory** = Guessing Top-Down', { w: 730, size: 23, icon: 'tick', stroke: PSY.sky, boldFill: '#7DD3FC' });
  const hk4 = psyCard(d.fg, '**M-E-E-C:** Motivation · Emotion · Expectation · Culture (Perceptual Set)', { w: 730, size: 23, icon: 'tick', stroke: PSY.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Defining sensation as “feelings” or perception as “opinion”\n✓  **Sensation** = retinal transduction · **Perception** = cortical interpretation'],
    ['t2', 'TRAP 2', '✗  Calling linear perspective or occlusion binocular depth cues\n✓  Those work with **1 eye** on 2D photos — ONLY **disparity & convergence** are binocular!'],
    ['t3', 'TRAP 3', '✗  Reversing Müller-Lyer fins or calling it an ambiguous figure\n✓  **Outward fins (>—<)** look **longer** — and it is a **geometric distortion**!'],
    ['t4', 'TRAP 4', '✗  Quoting Gibson & Walk as “3 of 36” or calling 6–14 m babies newborns\n✓  **3 of 27 crawlers (11%)** — strongest innateness proof = **day-old chicks (0%)**!'],
    ['t5', 'TRAP 5', '✗  Saying hungry students in Gilchrist & Nesberg set slides dimmer\n✓  Hunger made meal slides look vivid → they turned the dial **BRIGHTER**!'],
    ['t6', 'TRAP 6', '✗  Claiming Bremner et al. (2016) proved genetic eye differences\n✓  Cite **3–6-year-olds** (no illusion in both) + **urban Namibians (Opuwo)**!'],
  ].map(([id, tab, text]) => [id, psyCard(d.fg, text, { w: 700, size: 26, tab, tabCol: '#C62828', stroke: PSY.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_kerr: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { hippo: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('t1') - 0.05, { conf: 'dr_kerr', cast: { dr_kerr: { x: 245, y: 455, s: 1.02, mood: 'deadpan' } } })
    .shot(at('t2') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t3') - 0.05, { conf: 'tara', cast: { tara: { x: 245, y: 455, s: 1.02, mood: 'happy' } } })
    .shot(at('t4') - 0.05, { conf: 'stat', cast: { stat: { x: 245, y: 445, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'hippo', cast: { hippo: { x: 245, y: 445, s: 1.02, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'ethics', cast: { ethics: { x: 245, y: 445, s: 1.02, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 765, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 765, 165);
  d.pop(hk2, mid('hooks', 0.26), end('hooks') + 0.25, 765, 290);
  d.pop(hk3, mid('hooks', 0.52), end('hooks') + 0.25, 765, 415);
  d.pop(hk4, mid('hooks', 0.76), end('hooks') + 0.25, 765, 540);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 780, 380));

  return t => { d.upd(t); };
});
