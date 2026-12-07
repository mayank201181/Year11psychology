/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Cold open',
      words: [
        ['Ultradian cycle', 'the ~90-minute sleep-stage cycle repeating several times every night'],
        ['REM paralysis', 'muscle paralysis during REM sleep preventing sleepers from acting out dreams'],
        ['Pineal gland', 'gland muted by evening blue light instead of signalling sleep'],
        ['Protection from harm', 'ethical rule forbidding extreme human sleep-deprivation experiments in class']
      ],
      qs: [
        { q: 'Why does Dr Kerr say Tara’s cousin could NOT have been sleepwalking during REM sleep?', o: ['Brains switch completely off during REM', 'REM paralyses skeletal muscles, so sleepwalking occurs in NREM 3', 'Blue light destroys REM cycles every night', 'REM cycles happen only once every 24 hours'], a: 1, e: 'REM sleep paralyses skeletal muscles, so sleepwalking occurs in deep NREM Stage 3.' },
        { q: 'Tara uses a bright laptop in bed until midnight and struggles to sleep. Which gland did Dr Kerr say the blue light muted?', o: ['Hippocampus', 'Cerebellum', 'Pineal gland', 'Pituitary gland'], a: 2, e: 'Evening blue light inhibits the pineal gland, delaying nocturnal sleepiness.' }
      ]
    },
    stages: {
      title: 'Stages of Sleep, EEG & Ultradian Cycles',
      words: [
        ['Polysomnography (PSG)', 'objective sleep-lab recording combining EEG brainwaves, EOG eye movements, and EMG muscle tone'],
        ['NREM Stage 2', 'about 45–50% of sleep, marked by 12–14 Hz sleep spindles and K-complexes'],
        ['NREM Stage 3 (SWS)', 'deepest sleep with slow, high-amplitude delta waves (0.5–4 Hz) and Growth Hormone'],
        ['REM paradoxical sleep', 'waking-like EEG, rapid eye movements, and dreaming paired with skeletal muscle atonia'],
        ['Ultradian rhythm', 'biological cycle under 24 hours, like the ~90-minute NREM-to-REM sleep cycle'],
        ['Dement & Kleitman (1957)', 'lab study finding ~79–80% vivid dream recall in REM vs ~7–9% in NREM']
      ],
      qs: [
        { q: 'As a sleeper moves from alert wakefulness into deep NREM Stage 3 (Slow-Wave Sleep), how do EEG brainwaves change?', o: ['Frequency drops and amplitude rises into delta waves', 'Frequency rises and amplitude drops', 'Both frequency and amplitude stay identical', 'Brainwaves stop completely until REM'], a: 0, e: 'Entering NREM Stage 3 SWS, frequency slows to 0.5–4 Hz delta waves while amplitude rises.' },
        { q: 'A student sleeps continuously for 7.5 hours (450 minutes) with ~90-minute cycles and 22% REM sleep. How many full cycles and REM minutes is that?', o: ['4 cycles and 80 minutes of REM', '6 cycles and 120 minutes of REM', '5 cycles and 99 minutes of REM', '5 cycles and 150 minutes of REM'], a: 2, e: '450 ÷ 90 = 5 complete ultradian cycles, and 22% of 450 minutes = 99 minutes of REM.' }
      ]
    },
    circadian: {
      title: 'Circadian Rhythms, the SCN & Melatonin',
      words: [
        ['Circadian rhythm', 'biological cycle repeating roughly every 24 hours, such as sleep-wake and temperature'],
        ['Endogenous pacemaker', 'internal biological clock that generates rhythms even without external time cues'],
        ['Exogenous zeitgeber', 'external environmental time-giver, chiefly morning daylight, that resets the body clock'],
        ['Suprachiasmatic nucleus (SCN)', 'master pacemaker of ~20,000 hypothalamic neurons sitting above the optic chiasm'],
        ['Melatonin', 'sleep-promoting hormone secreted by the pineal gland in darkness and suppressed by blue light'],
        ['Siffre (1962) & Ralph (1990)', 'Siffre’s cave rhythm free-ran ~24.5–25 h; Ralph’s hamster SCN transplants proved pacemaker control']
      ],
      qs: [
        { q: 'Which pathway correctly traces how darkness triggers sleepiness in the circadian system?', o: ['Pineal gland → Retina → SCN → Melatonin', 'SCN → Optic chiasm → Retina → Growth Hormone', 'Blue light → Retina → Pineal gland → Melatonin', 'Retina → SCN → Pineal gland → Melatonin'], a: 3, e: 'Remember R → S → P → M: the retina detects darkness, signalling the SCN to stimulate pineal melatonin.' },
        { q: 'Why is flying eastward from London to Singapore usually harder to recover from than flying westward?', o: ['Eastward flights remove all exogenous zeitgebers permanently', 'Eastward travel forces a phase advance, compressing our ~24.5-hour endogenous clock', 'Westward travel shuts down the pineal gland for a week', 'Our free-running clock is naturally shorter than 20 hours'], a: 1, e: 'Our ~24.5–25 h clock stretches (westward phase delay) more easily than it compresses (eastward phase advance).' }
      ]
    },
    theories: {
      title: 'Restoration vs Evolutionary Theories',
      words: [
        ['Oswald’s Restoration Theory', 'SWS repairs the physical body via Growth Hormone; REM restores brain chemistry and memory'],
        ['SWS / REM rebound', 'extra recovery SWS and REM sleep seen after deprivation, as in Randy Gardner'],
        ['Robinson et al. (2018)', '7T fMRI in 18 teens: one restricted night disrupted amygdala and fronto-limbic efficiency'],
        ['Meddis’s Evolutionary Theory', 'sleep evolved for metabolic energy conservation and predator avoidance by staying hidden'],
        ['Unihemispheric SWS', 'dolphins sleep one brain half at a time while swimming, proving sleep is essential'],
        ['Horne (1988)', 'combines both views: core sleep restores the brain; optional light NREM saves energy']
      ],
      qs: [
        { q: 'In Robinson et al.’s (2018) 7T fMRI study of 18 adolescents, what happened after a single night of restricted sleep?', o: ['Bilateral amygdala efficiency rose dramatically', 'REM sleep disappeared for 11 days', 'Fronto-limbic emotional circuitry efficiency was disrupted', 'Growth Hormone doubled across the cortex'], a: 2, e: 'One restricted night disrupted bilateral amygdala and fronto-limbic emotional links, supporting Restoration Theory.' },
        { q: 'Bottlenose dolphins must swim continuously to breathe, yet evolved unihemispheric Slow-Wave Sleep instead of abandoning sleep. Which theory does this most strongly challenge?', o: ['A purely Evolutionary "stay hidden to save energy" Theory', 'Oswald’s Restoration Theory', 'Horne’s core sleep model', 'Dement & Kleitman’s REM dreaming link'], a: 0, e: 'If sleep were merely hiding quietly, dolphins would drop it; keeping unihemispheric sleep shows biological necessity.' }
      ]
    },
    disorders: {
      title: 'Insomnia, Sleepwalking & Sleep Hygiene',
      words: [
        ['Dyssomnia vs parasomnia', 'dyssomnias alter sleep amount or timing (insomnia); parasomnias intrude into sleep (sleepwalking)'],
        ['Sleep-onset insomnia', 'persistent difficulty falling asleep (> 30–45 min), linked to anxiety, caffeine, or blue light'],
        ['Sleep-maintenance insomnia', 'repeated night awakenings or waking too early, causing daytime dysfunction'],
        ['Sleepwalking (somnambulism)', 'incomplete arousal from NREM 3 delta sleep in early night, leaving morning amnesia'],
        ['Stimulus control', 'keeping bed strictly for sleep to break conditioned wakefulness (used in CBT-I)'],
        ['Sleep hygiene', 'habits supporting sleep by targeting the SCN, melatonin, adenosine, temperature, and conditioning']
      ],
      qs: [
        { q: 'During which stage and part of the night does sleepwalking (somnambulism) occur?', o: ['REM sleep in the final hour before dawn', 'NREM Stage 1 during hypnic jerks', 'Wakeful alpha waves right after drinking caffeine', 'NREM Stage 3 (delta SWS) in the first third of the night'], a: 3, e: 'Sleepwalking is an incomplete arousal from NREM Stage 3 SWS early in the night, never during REM.' },
        { q: 'Jayden revises on his laptop in bed until 11:45 pm and lies awake until 1:30 am. Moving revision to a desk and stopping screens 60–90 minutes pre-bed helps mainly by…', o: ['Triggering SWS rebound and muscle atonia', 'Restoring pineal melatonin and using stimulus control to break conditioned bed-wakefulness', 'Increasing adenosine blockade in the brainstem', 'Replacing ultradian cycles with circadian ones'], a: 1, e: 'Removing evening blue light lets melatonin rise, and studying at a desk breaks the bed-equals-awake association.' }
      ]
    },
    dreams: {
      title: 'Dream Theories & Named Dream Studies',
      words: [
        ['Manifest vs latent content', 'Freud: manifest is the recalled surface plot; latent is the hidden unconscious wish'],
        ['Dreamwork', 'Freud’s disguise mechanisms: condensation, displacement, symbolism, and secondary elaboration'],
        ['Activation-Synthesis', 'Hobson & McCarley: brainstem pons fires random REM spikes; forebrain cortex weaves a story'],
        ['Solms (2000)', 'pons-lesion patients still dreamed, while ventromedial forebrain lesions stopped dreaming despite normal REM'],
        ['Williams et al. (1992)', '12 adults, 120 blind-scored reports: dreams were twice as bizarre as waking fantasies'],
        ['Iorio et al. (2020)', '796 Italians in COVID-19 lockdown dreamed of contagion and confinement, supporting waking continuity']
      ],
      qs: [
        { q: 'In Hobson & McCarley’s (1977) Activation-Synthesis Theory, which brain region performs Activation and which performs Synthesis?', o: ['Brainstem pons activates; forebrain cortex synthesises', 'Forebrain activates; cerebellum synthesises', 'Pineal gland activates; pons synthesises', 'Hippocampus activates; amygdala synthesises'], a: 0, e: 'During REM, the brainstem pons fires random PGO activation while the forebrain cortex synthesises a story.' },
        { q: 'In Iorio et al. (2020), Italians in strict COVID-19 lockdown dreamed vividly of contagion, separation, and trapped spaces. Which psychological idea does this most directly support?', o: ['Dreams are purely random brainstem noise with no emotional link', 'Muscle atonia happens only during waking fantasies', 'The continuity hypothesis linking waking distress and trauma to dream content', 'Only laboratory EEG studies can measure dream themes'], a: 2, e: 'Lockdown dreams directly mirrored waking pandemic fears and grief, supporting the continuity hypothesis.' }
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
