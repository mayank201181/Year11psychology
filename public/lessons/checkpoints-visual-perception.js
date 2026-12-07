/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Cold open',
      words: [
        ['Sensation', 'raw light detection by the eye before the brain interprets meaning'],
        ['Perception', 'active 3D construction of visual meaning by the visual cortex'],
        ['Binocular cues', 'close-range depth cues requiring both eyes, lost when shutting one eye'],
        ['Schemas', 'stored mental knowledge used by the brain to help construct visual perception']
      ],
      qs: [
        { q: 'Why did Tara miss when dropping a pen cap onto Dr Kerr’s pen 40 cm away with one eye shut?', o: ['Shutting one eye switched off retinal rods and cones', 'Shutting one eye eliminated close-range binocular depth cues', 'Her blind spot completely blocked the entire classroom', 'Closing an eye deletes all stored visual schemas'], a: 1, e: 'Dropping a cap 40 cm away relies heavily on binocular depth cues, which vanish when one eye closes.' },
        { q: 'Why does Dr Kerr say your eye is NOT simply a 4K video camera?', o: ['The retina receives a flat, upside-down image with a blind spot that the cortex reconstructs', 'Human eyes can only process flat 2D pictures and never 3D objects', 'The retina transduces sound waves rather than light waves', 'Visual perception bypasses the visual cortex entirely'], a: 0, e: 'Eyes handle flat, inverted sensation; the visual cortex actively constructs 3D perception.' }
      ]
    },
    depth: {
      title: 'Sensation, Depth Cues & Constancy',
      words: [
        ['Sensation vs perception', 'sensation is retinal transduction of light; perception is active cortical organisation and interpretation'],
        ['Monocular depth cues', 'one-eye pictorial cues: linear perspective, relative size, occlusion, height in plane, texture gradient'],
        ['Retinal disparity', 'binocular cue comparing views from eyes ~6.3 cm apart; larger difference signals closer objects'],
        ['Convergence', 'binocular cue using inward extraocular muscle tension to judge close objects under 6–10 m'],
        ['Size constancy', 'perceiving stable real size even when greater distance shrinks the retinal image'],
        ['Shape & colour constancy', 'seeing a swinging door as rectangular and an apple as red despite lighting changes']
      ],
      qs: [
        { q: 'Which pair lists the ONLY two binocular depth cues?', o: ['Linear perspective and occlusion', 'Relative size and texture gradient', 'Retinal disparity and convergence', 'Height in plane and size constancy'], a: 2, e: 'Only retinal disparity and convergence require both eyes; all five L-R-O-H-T cues work with one eye.' },
        { q: 'A friend walks from 3 m to 12 m away, shrinking her retinal image from 4.8 mm to 1.2 mm, yet she still looks normal height. Which mechanism explains this?', o: ['Shape constancy', 'Size constancy scaling her smaller retinal image by depth cues', 'Colour constancy across corridor lighting', 'Monocular occlusion hiding her feet'], a: 1, e: 'Size constancy multiplies her 4× smaller retinal image by depth cues showing she is 4× further away.' }
      ]
    },
    gestalt: {
      title: 'Gestalt Laws & Visual Illusions',
      words: [
        ['Gestalt & Prägnanz', 'innate grouping rules organising visual parts into the simplest coherent whole form'],
        ['Figure–ground & proximity', 'separating focal object from background (Rubin’s Vase) and grouping spatially close elements'],
        ['Similarity, continuity & closure', 'grouping matching features, preferring smooth paths, and filling gaps like the Kanizsa Triangle'],
        ['Ambiguous figures & fictions', 'one image flipping between two views (Necker Cube) or inventing contours (Kanizsa)'],
        ['Müller-Lyer & Ponzo', 'distortions where outward fins or the upper bar between converging rails look longer'],
        ['Ebbinghaus illusion', 'central circle surrounded by tiny circles looks larger than one inside giant circles']
      ],
      qs: [
        { q: 'In the Müller-Lyer illusion (1889), which of two equal shafts looks longer — and what does cognitive impenetrability mean?', o: ['Inward arrowheads look longer; measuring turns the illusion off', 'Both shafts look equal as soon as you learn Gestalt laws', 'The shafts flip orientation back and forth like a Necker Cube', 'Outward feather fins look longer; even a ruler cannot switch the illusion off'], a: 3, e: 'Outward feather fins (>—<) look longer than inward arrowheads (<—>), and conscious measurement cannot disable it.' },
        { q: 'A scoreboard shows dashed LED digits with small gaps, with blue Home stats clustered left and yellow Away stats clustered right. Which three Gestalt laws help spectators read it?', o: ['Closure, proximity, and similarity', 'Retinal disparity, convergence, and continuity', 'Figure–ground, Ebbinghaus, and Ponzo', 'Optic flow, closure, and colour constancy'], a: 0, e: 'Closure fills dashed LED gaps, proximity groups left/right clusters, and similarity groups blue vs yellow colours.' }
      ]
    },
    gibson: {
      title: 'Gibson’s Direct Theory & Visual Cliff',
      words: [
        ['Gibson’s Direct Theory', 'bottom-up, nativist model: moving light in the optic array specifies 3D layout without schemas'],
        ['Optic flow', 'radial streaming of surface textures from the focus of expansion showing heading and speed'],
        ['Motion parallax', 'nearby objects zip across the retina rapidly while distant scenery shifts slowly during movement'],
        ['Affordances', 'direct action possibilities offered by surfaces, such as a cliff edge affording falling'],
        ['Gibson & Walk (1960)', 'Visual Cliff: 27/27 crawled shallow vs 3/27 (11%) deep; day-old chicks showed 0% deep'],
        ['Campos et al. (1970)', '2-month-old babies’ heart rates slowed on deep glass, separating depth perception from learned fear']
      ],
      qs: [
        { q: 'In Gibson & Walk’s (1960) Visual Cliff study, 27 of 36 infants crawled off the centre board and 3 crossed the deep side. What percentage of mobile crawlers refused the deep side?', o: ['67% (24 ÷ 36)', '75% (27 ÷ 36)', '89% (24 ÷ 27)', '92% (33 ÷ 36)'], a: 2, e: 'Nine infants never moved off the board, so divide by 27 crawlers: 24 ÷ 27 × 100 ≈ 89% refused.' },
        { q: 'Why did Gibson & Walk test one-day-old chicks and goat kids alongside 6–14-month-old human infants?', o: ['Human infants could not detect checkerboard textures at 1.2 m', 'Chicks rely heavily on learned top-down schemas from birth', 'To test whether safety glass felt colder than wood', '6–14-month babies already had months of visual learning, whereas day-old animals lacked fall experience'], a: 3, e: 'Day-old chicks and goat kids showed 0% deep crossings before any fall learning, supporting innate depth avoidance.' }
      ]
    },
    gregory: {
      title: 'Gregory’s Theory & Haber & Levin',
      words: [
        ['Gregory’s Constructivist Theory', 'top-down, nurture model: brains use stored schemas to test perceptual hypotheses on patchy input'],
        ['Perceptual hypothesis', 'the brain’s educated best guess about what caused ambiguous retinal data, like convex faces'],
        ['Misplaced size-constancy scaling', 'applying 3D depth scaling wrongly to flat 2D illusions like Müller-Lyer and Ponzo'],
        ['Haber & Levin (2001)', 'outdoors up to 100 m, familiar invariant objects beat variant and unfamiliar shapes'],
        ['Invariant vs variant objects', 'invariant items keep one standard size (basketball); variant items differ in size (trees)'],
        ['Neisser’s Perceptual Cycle', 'synthesises Gibson’s bottom-up flow in clear motion with Gregory’s top-down schemas in vague scenes']
      ],
      qs: [
        { q: 'How does Gregory’s Constructivist Theory explain why the upper bar in the 2D Ponzo illusion looks longer than the identical lower bar?', o: ['Misplaced size-constancy scaling enlarges the bar framed as further away by converging lines', 'Innate optic flow pushes the lower bar backward', 'Retinal disparity is stronger near the top of a flat sheet', 'Retinal cones stretch horizontal bars near the horizon'], a: 0, e: 'Converging lines mimic 3D linear perspective, so misplaced size-constancy scaling scales the "distant" upper bar up.' },
        { q: 'In Haber & Levin (2001), students judged a basketball outdoors far more accurately than an unfamiliar cardboard shape, and equally accurately from memory. What does this support?', o: ['Gibson’s claim that memory schemas never guide perception', 'That binocular convergence works accurately up to 100 metres', 'Gregory’s top-down theory that familiar standard-size schemas drive size perception', 'That unfamiliar cardboard shapes always look smaller than trees'], a: 2, e: 'High accuracy for familiar invariant-sized objects—even from memory—supports top-down size schemas.' }
      ]
    },
    set: {
      title: 'Perceptual Set & Bremner (2016)',
      words: [
        ['Perceptual set', 'top-down readiness acting as selector and interpreter, shaped by Motivation, Emotion, Expectation, and Culture'],
        ['Bruner & Minturn (1955)', 'expectation set: letter priming made 92% see B; number priming made 83% see 13'],
        ['Gilchrist & Nesberg (1952)', 'motivation set: students fasting 20 hours set meal slides brighter than fed controls'],
        ['McGinnies (1949)', 'emotion set: slower taboo-word naming with earlier GSR spikes (perceptual defence or embarrassment)'],
        ['Carpentered-World Hypothesis', 'Segall (1966): urban 90-degree corners increase Müller-Lyer illusions compared with round rural huts'],
        ['Bremner et al. (2016)', 'rural Himba resisted Ebbinghaus across ages; 3–6-year-olds matched and urban Opuwo fell in between']
      ],
      qs: [
        { q: 'In Gilchrist & Nesberg (1952), how did students fasting for 20 hours adjust the brightness of meal slides compared with fed controls?', o: ['They set slides dimmer because fasting slowed retinal cones', 'They matched the exact original brightness at every session', 'They refused to view food slides due to perceptual defence', 'They set slides brighter because hunger made food appear more vivid'], a: 3, e: 'Food-deprived students perceived food pictures as more vivid and turned the dial brighter than fed controls.' },
        { q: 'Which TWO findings in Bremner et al. (2016) refute the claim that UK and Himba people have genetically different eyes?', o: ['Only adult males were tested and both groups scored identically', '3–6-year-olds in both cultures showed no illusion, and urban Namibians in Opuwo showed stronger illusions than rural Himba', 'Both cultures fasted for 20 hours and saw letters instead of numbers', 'UK children resisted Ebbinghaus while rural Himba showed strong global illusions'], a: 1, e: 'Equal accuracy at ages 3–6 and stronger illusions in urban Opuwo prove visual environment, not genetics, drives the gap.' }
      ]
    }
  };

  var audioEl = null;
  var origPlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { if (this instanceof HTMLAudioElement) audioEl = this; return origPlay.apply(this, arguments); };

  /* Spoken recap: browser text-to-speech (no downloads). Unlock it on the first tap, for iPad/iPhone. */
  var SYN = window.speechSynthesis || null, voice = null, unlocked = false;
  function pickVoice(lang) {
    if (!SYN) return null;
    var vs = SYN.getVoices() || [];
    if (lang && !/^en/i.test(lang)) {
      var exact = new RegExp('^' + lang.replace(/[-_]/g, '[-_]'), 'i');
      for (var a = 0; a < vs.length; a++) if (exact.test(vs[a].lang)) return vs[a];
      if (/^zh/i.test(lang)) {
        for (var b = 0; b < vs.length; b++) if (/^zh[-_](CN|SG|Hans)/i.test(vs[b].lang)) return vs[b];
        for (var b2 = 0; b2 < vs.length; b2++) if (/^zh[-_]TW/i.test(vs[b2].lang)) return vs[b2];
      }
      var base = new RegExp('^' + lang.split(/[-_]/)[0] + '(?:[-_]|$)', 'i');
      for (var c = 0; c < vs.length; c++) if (base.test(vs[c].lang)) return vs[c];
      return null;
    }
    var pref = ['Daniel', 'Serena', 'Kate', 'Google UK English Female', 'Google UK English Male', 'Microsoft Sonia', 'Microsoft Libby', 'Microsoft Ryan'];
    for (var i = 0; i < pref.length; i++) for (var j = 0; j < vs.length; j++) if (vs[j].name.indexOf(pref[i]) === 0) return vs[j];
    for (var k = 0; k < vs.length; k++) if (/^en[-_]GB/i.test(vs[k].lang)) return vs[k];
    for (var m = 0; m < vs.length; m++) if (/^en/i.test(vs[m].lang)) return vs[m];
    return null;
  }
  function refreshVoice() { voice = pickVoice(); }
  if (SYN) { refreshVoice(); try { SYN.addEventListener('voiceschanged', refreshVoice); } catch (e) { /* old Safari */ } }
  document.addEventListener('click', function () {
    if (!SYN || unlocked) return; unlocked = true;
    try { var u = new SpeechSynthesisUtterance(' '); u.volume = 0; SYN.speak(u); } catch (e) { /* ignore */ }
  }, true);
  function sayable(s, lang) {
    var t = String(s);
    if (lang && /^zh/i.test(lang)) {
      if (/[\u4e00-\u9fff]/.test(t)) t = t.replace(/[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+(?:['’][A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+)*/g, ' ');
      return t.replace(/[“”"()（）]/g, '').replace(/[\/—–]+/g, '，').replace(/(\s*，\s*)+/g, '，').replace(/^，|，$/g, '').replace(/\s+/g, ' ').trim();
    }
    if (lang && !/^en/i.test(lang)) {
      return t.replace(/\s*\/\s*/g, ', ').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
    }
    return t.replace(/CO₂/g, 'carbon dioxide').replace(/O₂/g, 'oxygen').replace(/H₂O/g, 'water')
      .replace(/→/g, ' to ').replace(/~/g, 'about ').replace(/°C/g, ' degrees Celsius').replace(/°/g, ' degrees')
      .replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/=/g, ' equals ').replace(/\s\/\s/g, ' or ')
      .replace(/(\w)\/(\w)/g, '$1 or $2').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
  }
  function speak(text, done, lang) {
    if (!SYN) { setTimeout(done, 3500); return; }
    var v = lang ? pickVoice(lang) : (voice || pickVoice());
    if (lang && !/^en/i.test(lang) && !v) { setTimeout(done, 900); return; }
    var clean = sayable(text, lang);
    if (!clean) { setTimeout(done, 400); return; }
    var finished = false, fin = function () { if (finished) return; finished = true; clearTimeout(guard); done(); };
    var u = new SpeechSynthesisUtterance(clean);
    if (v) u.voice = v; u.lang = v ? v.lang : (lang || 'en-GB'); u.rate = 0.95;
    u.onend = fin; u.onerror = fin;
    var guard = setTimeout(fin, 2500 + clean.length * 90);   // never get stuck if the browser drops the event
    try { SYN.cancel(); SYN.speak(u); } catch (e) { fin(); }
  }

  function start() {
    var tlEl = document.getElementById('timeline'), player = document.getElementById('player');
    if (!tlEl || !player) return;
    var TL = JSON.parse(tlEl.textContent), ends = [];
    TL.chapters.forEach(function (c) { if (CP[c.id]) ends.push({ id: c.id, end: c.lines[c.lines.length - 1].end }); });
    var shown = {}, last = -1, open = false, runId = 0;
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

    var css = document.createElement('style');
    css.textContent = '#cp-ov{position:absolute;inset:0;z-index:50;background:rgba(15,23,42,.95);color:#fff;overflow:auto;padding:16px;font-family:"Atkinson Hyperlegible Next",system-ui,sans-serif}' +
      '#cp-ov .cp-in{max-width:640px;margin:0 auto}#cp-ov h3{margin:0 0 4px;font-size:20px}#cp-ov .cp-sub{opacity:.85;font-size:14px;margin:0 0 10px}' +
      '#cp-ov .cp-words{display:grid;gap:8px;margin:0 0 12px;padding:0;list-style:none}' +
      '#cp-ov .cp-words li{background:rgba(255,255,255,.08);border-radius:12px;padding:9px 12px;font-size:16px;opacity:0;transform:translateY(6px);transition:opacity .35s,transform .35s,background .35s}' +
      '#cp-ov .cp-words li.on{opacity:1;transform:none}#cp-ov .cp-words li.now{background:rgba(251,191,36,.22);box-shadow:0 0 0 2px #fbbf24 inset}' +
      '#cp-ov .cp-words b{color:#fde68a;font-size:18px}#cp-ov .cp-qs[hidden]{display:none}' +
      '#cp-ov .cp-q{background:rgba(255,255,255,.06);border-radius:12px;padding:10px;margin:0 0 10px}#cp-ov .cp-q p{margin:0 0 8px;font-weight:700}' +
      '#cp-ov .cp-o{display:block;width:100%;text-align:left;margin:5px 0;padding:9px 12px;min-height:44px;border-radius:10px;border:2px solid rgba(255,255,255,.25);background:transparent;color:#fff;font:600 15px inherit;cursor:pointer}' +
      '#cp-ov .cp-o.ok{border-color:#22c55e;background:rgba(34,197,94,.2)}#cp-ov .cp-o.no{border-color:#ef4444;background:rgba(239,68,68,.2)}#cp-ov .cp-e{font-size:14px;margin:6px 0 0}' +
      '#cp-ov .cp-go{display:inline-block;margin-top:6px;padding:11px 18px;min-height:44px;border-radius:999px;border:0;background:#fbbf24;color:#111;font:800 16px inherit;cursor:pointer}' +
      '#cp-ov .cp-sec{margin:0 0 10px 0;padding:8px 14px;min-height:40px;border-radius:999px;border:2px solid rgba(255,255,255,.35);background:transparent;color:#fff;font:700 14px inherit;cursor:pointer}' +
      '#cp-ov .cp-skip{margin-left:10px;background:transparent;border:0;color:#cbd5e1;text-decoration:underline;cursor:pointer;font-size:14px}';
    document.head.appendChild(css);
    if (getComputedStyle(player).position === 'static') player.style.position = 'relative';

    function show(id) {
      var c = CP[id]; if (!c) return;
      open = true; shown[id] = true; var tok0 = ++runId;
      var btn = document.getElementById('btn-play');
      if (audioEl && !audioEl.paused && btn) btn.click(); else if (audioEl && !audioEl.paused) audioEl.pause();
      var h = '<div class="cp-in"><h3>⏸ Key words: ' + esc(c.title) + '</h3><p class="cp-sub">Listen and read: each new word, then what it means.</p><ul class="cp-words">' +
        c.words.map(function (w, wi) { return '<li data-wi="' + wi + '"><b>' + esc(w[0]) + '</b>: ' + esc(w[1]) + '</li>'; }).join('') + '</ul>' +
        '<button type="button" class="cp-sec" data-act="replay" hidden>🔊 Hear the words again</button> <button type="button" class="cp-sec" data-act="skipread">⏭ Skip to the questions</button>' +
        '<div class="cp-qs" hidden><p class="cp-sub">Quick check</p>' +
        c.qs.map(function (q, qi) { return '<div class="cp-q" data-qi="' + qi + '"><p>' + (qi + 1) + '. ' + esc(q.q) + '</p>' +
          q.o.map(function (o, oi) { return '<button type="button" class="cp-o" data-oi="' + oi + '">' + esc(o) + '</button>'; }).join('') + '<p class="cp-e" hidden></p></div>'; }).join('') +
        '<button type="button" class="cp-go">▶ Continue the episode</button><button type="button" class="cp-skip">Skip</button></div></div>';
      var ov = document.createElement('div'); ov.id = 'cp-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Key words and quick check'); ov.innerHTML = h;
      player.appendChild(ov);
      var items = ov.querySelectorAll('.cp-words li'), qs = ov.querySelector('.cp-qs'),
          replayBtn = ov.querySelector('[data-act="replay"]'), skipBtn = ov.querySelector('[data-act="skipread"]');

      function revealQs() {
        items.forEach(function (li) { li.classList.add('on'); li.classList.remove('now'); });
        qs.hidden = false; replayBtn.hidden = false; skipBtn.hidden = true;
      }
      function readFrom(k, then, tok) {
        if (tok !== runId || !document.getElementById('cp-ov')) return;
        if (k >= items.length) { then(); return; }
        items.forEach(function (li) { li.classList.remove('now'); });
        var li = items[k]; li.classList.add('on', 'now');
        try { li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* ignore */ }
        var w = c.words[k];
        var next = function () { setTimeout(function () { readFrom(k + 1, then, tok); }, 350); };
        if (w[2] && SYN) {
          speak(w[0], function () {
            if (tok !== runId || !document.getElementById('cp-ov')) return;
            setTimeout(function () {
              if (tok !== runId || !document.getElementById('cp-ov')) return;
              speak(w[1] + '.', next);
            }, 220);
          }, w[2]);
        } else {
          speak(w[0] + '. ' + w[1] + '.', next);
        }
      }
      setTimeout(function () { readFrom(0, revealQs, tok0); }, 400);

      ov.addEventListener('click', function (e) {
        var act = e.target.closest('[data-act]');
        if (act && act.dataset.act === 'skipread') { runId++; if (SYN) SYN.cancel(); revealQs(); return; }
        if (act && act.dataset.act === 'replay') { if (SYN) SYN.cancel(); var t2 = ++runId; readFrom(0, function () { items.forEach(function (li) { li.classList.remove('now'); }); }, t2); return; }
        var o = e.target.closest('.cp-o');
        if (o) {
          var box = o.closest('.cp-q'); if (box.dataset.done) return; box.dataset.done = '1';
          var q = c.qs[+box.dataset.qi], oi = +o.dataset.oi;
          box.querySelectorAll('.cp-o').forEach(function (b, i) { if (i === q.a) b.classList.add('ok'); else if (i === oi) b.classList.add('no'); b.disabled = true; });
          var ex = box.querySelector('.cp-e'); ex.hidden = false; ex.textContent = (oi === q.a ? '✅ Correct! ' : '❌ Not quite. ') + q.e;
          return;
        }
        if (e.target.closest('.cp-go') || e.target.closest('.cp-skip')) {
          runId++; if (SYN) SYN.cancel();
          ov.remove(); open = false;
          var btn2 = document.getElementById('btn-play');
          if (btn2) btn2.click(); else if (audioEl) audioEl.play();
        }
      });
    }

    setInterval(function () {
      if (!audioEl || open) return;
      var t = audioEl.currentTime;
      if (!audioEl.paused && last >= 0 && t > last && t - last < 1.5) {
        for (var k = 0; k < ends.length; k++) {
          var x = ends[k];
          if (!shown[x.id] && last < x.end && t >= x.end) { show(x.id); break; }
        }
      }
      last = t;
    }, 150);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
