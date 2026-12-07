/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Cold open',
      words: [
        ['Operationalisation', 'defining variables in exact measurable units so a study can be replicated'],
        ['Opportunity sampling', 'recruiting whoever happens to be nearby and willing, such as street passers-by'],
        ['Case study', 'an in-depth investigation of one rare individual, such as patient H.M.'],
        ['Ethics guidelines', 'rules covering consent, deception, withdrawal, protection from harm, confidentiality, privacy, and debriefing']
      ],
      qs: [
        { q: 'Why did Dr Kerr award Tara’s hypothesis ("caffeine improves memory") zero out of two marks?', o: ['Caffeine cannot be tested ethically in experiments', 'Neither caffeine nor memory was operationalised into measurable units', 'Memory must always be measured qualitatively', 'Hypotheses should never mention two variables together'], a: 1, e: 'Full-mark hypotheses operationalise both the Independent Variable and Dependent Variable in concrete, measurable units.' },
        { q: 'Tara says she will grab "random street passers-by" for her coffee study. Which sampling technique is that actually?', o: ['Random sampling', 'Stratified sampling', 'Systematic sampling', 'Opportunity sampling'], a: 3, e: 'Approaching whoever is nearby and available on the street is opportunity sampling, never random sampling.' }
      ]
    },
    variables: {
      title: 'Variables, Hypotheses & Controls',
      words: [
        ['IV vs DV', 'the Independent Variable is manipulated by the researcher; the Dependent Variable is measured'],
        ['Directional vs non-directional', 'directional predicts which condition scores higher; non-directional predicts only a difference'],
        ['Null hypothesis', 'predicts no significant difference between conditions, with any difference due to chance'],
        ['Extraneous vs confounding', 'extraneous variables could affect the DV; confounding variables vary systematically with the IV'],
        ['Demand characteristics & investigator effects', 'participants guessing the aim versus unconscious researcher cues biasing results'],
        ['Single-blind vs double-blind', 'single-blind hides conditions from participants; double-blind hides them from both participants and experimenter']
      ],
      qs: [
        { q: 'When does an extraneous variable become a confounding variable?', o: ['When it varies systematically with the IV, ruining internal validity', 'When the researcher applies standardisation across all rooms', 'When a double-blind procedure hides conditions from participants', 'When a directional hypothesis replaces a null hypothesis'], a: 0, e: 'An extraneous variable becomes confounding when it varies systematically with the IV, obscuring what caused the DV.' },
        { q: 'Neither the volunteers nor the researcher handing out coded cups knows who got 150 mg caffeine versus placebo. What control is this, and which two biases does it block?', o: ['Standardisation; blocks fatigue and practice', 'Single-blind; blocks investigator effects only', 'Double-blind; blocks both demand characteristics and investigator effects', 'Randomisation; blocks participant IQ differences'], a: 2, e: 'A double-blind procedure keeps both participants and experimenter unaware, curbing demand characteristics and investigator effects.' }
      ]
    },
    experiments: {
      title: 'Experiments, Designs & Sampling',
      words: [
        ['Lab, field & natural experiments', 'lab maximises control; field manipulates IV naturally; natural uses pre-existing IVs without random allocation'],
        ['Independent vs repeated measures', 'different people per condition (participant variables) versus same people in both (order effects)'],
        ['ABBA counterbalancing', 'half do A then B and half B then A, balancing order effects equally'],
        ['Matched pairs design', 'pre-testing and pairing similar participants, assigning one to each condition without order effects'],
        ['Random sampling vs allocation', 'random sampling recruits from the target population; random allocation splits recruited participants into conditions'],
        ['Stratified sampling', 'matching target-population subgroup proportions, then selecting randomly inside each stratum']
      ],
      qs: [
        { q: 'In a repeated measures experiment, what does ABBA counterbalancing actually do to order effects like fatigue or practice?', o: ['It completely stops participants from getting tired or practised', 'It removes participant variables by recruiting twice as many people', 'It replaces random sampling with opportunity sampling', 'It balances order effects equally across both conditions so neither gains an unfair edge'], a: 3, e: 'Participants still experience practice or fatigue, but ABBA distributes order effects evenly across both conditions.' },
        { q: 'A college has 240 Arts students and 160 Science students (400 total). For a stratified sample of 50 students, how should the Science students be selected?', o: ['Grab the first 25 Science students walking out of the canteen', 'Calculate 160 ÷ 400 × 50 = 20 Science students, then randomly select 20 from the Science register', 'Recruit 20 Science volunteers from a corridor poster', 'Pick every 10th name regardless of subject studied'], a: 1, e: 'Science is 40% of 400 (160 ÷ 400), so 40% of 50 = 20 Science students randomly selected from that stratum.' }
      ]
    },
    nonexp: {
      title: 'Non-Experimental Methods & Correlations',
      words: [
        ['Closed vs open questions', 'closed items (Yes/No, Likert scales) give quantitative data; open items give rich qualitative depth'],
        ['Social desirability & acquiescence', 'self-report biases where respondents lie to look good or agree with every statement'],
        ['Behavioural categories', 'operationalised, observable actions like hitting or snatching a toy instead of vague traits'],
        ['Event vs time sampling', 'event sampling counts every occurrence; time sampling records behaviour at fixed time intervals'],
        ['Correlation & co-variables', 'measures strength and direction between two continuous co-variables on a scattergraph — never IV/DV'],
        ['Third-variable & directionality', 'reasons correlation never proves causation, like hot weather driving ice-cream sales and shark attacks']
      ],
      qs: [
        { q: 'On a scattergraph, as nightly screen time rises, total hours of sleep fall in a tight downward cluster. What does this show?', o: ['A negative correlation (strong inverse link), which still cannot prove causation', 'Zero correlation because the points slope downwards', 'Proof that screens directly cause insomnia with no third variables', 'An independent variable directly manipulating a dependent variable'], a: 0, e: 'A tight downward slope is a strong negative correlation between co-variables — neither "no link" nor proof of cause.' },
        { q: 'A student plans a playground observation with a tally box labelled "being aggressive". Why is this flawed, and how should it be fixed?', o: ['It uses closed questions; switch to an unstructured interview', 'It is vague and subjective; replace it with observable behavioural categories like hitting or snatching toys', 'It creates a third-variable problem; plot a scattergraph instead', 'It uses event sampling; switch to a single longitudinal case study'], a: 1, e: 'Operationalised, observable behavioural categories eliminate guesswork and strengthen inter-observer reliability.' }
      ]
    },
    ethics: {
      title: 'Ethics, Reliability & Validity',
      words: [
        ['DRIP ethics', 'Deception, Right to withdraw (including data), Informed consent (parental if <16), Protection from harm'],
        ['Confidentiality, privacy & debrief', 'keep identities anonymous, observe covertly only in public, and debrief afterwards without replacing consent'],
        ['Reliability vs validity', 'reliability means consistency across repeats; validity means accuracy in measuring the true construct'],
        ['Test-retest & inter-observer', 'reliability checks: retesting the same people (+0.80+) or correlating two independent observers’ tallies'],
        ['Internal vs ecological validity', 'internal checks whether the IV truly caused the DV; ecological checks real-world realism'],
        ['GRAVE evaluation', 'study checklist: Generalisability, Reliability, Application, Validity (internal and ecological), and Ethics']
      ],
      qs: [
        { q: 'Why does Ethics warn that giving participants a full debrief at the end of a study NEVER counts as informed consent?', o: ['Debriefing applies only to children under 16 years old', 'Debriefing happens after participation to mitigate harm, whereas consent must be given beforehand', 'Debriefing removes confidentiality and publishes real names', 'Debriefing guarantees test-retest reliability above +0.80'], a: 1, e: 'Informed consent must come before participation; debriefing comes afterwards to reveal deception and restore wellbeing.' },
        { q: 'Tara’s bathroom scales read 68.0 kg five times in a row when her true mass is 62.0 kg. How should a psychologist classify these scales?', o: ['Valid, because they are close to 60 kg, yet unreliable', 'Both reliable and valid because all five readings matched', 'Neither reliable nor valid due to participant variables', 'Reliable (consistent across repeats), but NOT valid (inaccurate by 6 kg)'], a: 3, e: 'Identical repeated readings show high reliability, while sitting 6 kg off true mass shows low validity.' }
      ]
    },
    data: {
      title: 'Data, Descriptive Stats & Graphs',
      words: [
        ['Quantitative vs qualitative', 'numerical objective scores (reductionist) versus descriptive words (rich depth, coded via content analysis)'],
        ['Primary vs secondary data', 'first-hand data collected for your aim versus pre-existing records or meta-analyses'],
        ['Mean vs median', 'mean uses all scores but is skewed by outliers; median resists outliers once sorted'],
        ['Mode & range', 'mode is the most frequent category or score; range (highest minus lowest) measures spread'],
        ['Bar chart vs histogram', 'bar charts leave gaps for discrete categories; histograms have touching bars for continuous intervals'],
        ['Scattergraph', 'graph plotting each participant’s pair of correlation co-variables with a line of best fit']
      ],
      qs: [
        { q: 'Which graph rule matches CIE 0266 mark schemes for discrete categories versus continuous intervals like 200–299 ms?', o: ['Bar charts leave equal gaps between discrete categories; histograms have touching bars with no gaps', 'Histograms leave gaps between categories; bar charts have touching bars', 'Both bar charts and histograms connect points dot-to-dot', 'Scattergraphs display discrete categories with gaps'], a: 0, e: 'Remember B-Gaps · H-Hug · S-Scatter: bar charts leave gaps for discrete categories, while histogram bars touch.' },
        { q: 'Seven reaction times (ms) are 310, 315, 320, 320, 325, 330, and 1,980 after one person dropped the mouse. Which average fits best, and what is its value?', o: ['Mean = 557.1 ms, because it includes the sneeze outlier', 'Range = 1,670 ms, because it shows typical reaction speed', 'Median = 320 ms, because it resists the 1,980 ms outlier', 'Mode = 1,980 ms, because it is the largest value'], a: 2, e: 'The 1,980 ms outlier drags the mean to 557.1 ms (above 6 of 7 people), whereas the median stays at 320 ms.' }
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
