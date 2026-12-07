/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Cold open',
      words: [
        ['Overregularisation', 'applying regular grammar endings like -ed or -s to irregular words ("goed", "foots")'],
        ['Live speech vs passive TV', 'toddlers need interactive live human conversation rather than passive cartoons to master language'],
        ['Cognitive schemas', 'mental templates children build through exploration before mapping concepts onto words'],
        ['Protection from harm', 'ethical rule forbidding researchers from isolating infants to test language deprivation']
      ],
      qs: [
        { q: 'When two-and-a-half-year-old Leo switches from saying "Daddy went" to "Daddy goed", what does Dr Kerr say this actually shows?', o: ['Semantic overextension caused by watching cartoons', 'Language regression from copying bad adult speech', 'Grammatical overregularisation — a leap forward showing rule extraction', 'Complete breakdown of the Language Acquisition Device'], a: 2, e: '"Goed" is grammatical overregularisation: Leo extracted the regular past-tense -ed rule rather than merely imitating.' },
        { q: 'Why do language psychologists study natural cases like Genie or emerging sign communities instead of isolating infants in a lab?', o: ['Protection from harm ethically forbids isolating human infants', 'Laboratory microphones cannot record early babbling', 'Infants acquire full grammar from TV cartoons anyway', 'Deprivation studies take longer than 36 months'], a: 0, e: 'Protection from harm strictly forbids experimental deprivation, so researchers rely on natural clinical or community cases.' }
      ]
    },
    stages: {
      title: 'Stages of Early Language Acquisition',
      words: [
        ['Pre-linguistic stage (0–12 m)', 'progresses from crying and cooing to canonical ("bababa") and variegated ("bamido") babbling'],
        ['Holophrastic stage (12–18 m)', 'single words express whole sentences supported by gesture and tone ("Juice!")'],
        ['Overextension vs underextension', 'semantic errors: applying a word too broadly versus restricting it to one item'],
        ['Telegraphic speech (24–30 m)', 'keeps content words in correct order while omitting functors like "the" and "is"'],
        ['Multi-word stage (30+ m)', 'rapid growth in grammar, questions, inflections, and U-shaped overregularisation ("goed", "foots")'],
        ['Berko’s Wug Test (1958)', 'children pluralised novel "wug" to "wugs", proving productive morphological rules over imitation']
      ],
      qs: [
        { q: 'In Jean Berko Gleason’s (1958) "Wug" Test, over 76% of preschoolers and 97% of first-graders pluralised a brand-new "wug" into "wugs". What did this prove?', o: ['Children repeat only plural words they heard adults say', 'Children apply unconscious, productive morphological rules rather than pure imitation', 'Preschoolers cannot tell nouns apart from verbs', 'Telegraphic speech drops all plural suffixes until age seven'], a: 1, e: 'Because children had never heard "wugs" before, adding the voiced -s rule proved productive grammar extraction.' },
        { q: '15-month-old Maya calls ONLY her own blue sippy cup "cup" (ignoring mugs), while 26-month-old Noah says "Doggy eat biscuit garden." Identify Maya’s error and Noah’s stage.', o: ['Overextension and Pre-linguistic stage', 'Overregularisation and Multi-word stage', 'Underextension and Holophrastic stage', 'Underextension and Telegraphic stage'], a: 3, e: 'Restricting "cup" to one item is underextension; Noah’s content-word sentence dropping functors is telegraphic speech.' }
      ]
    },
    chomsky: {
      title: 'Chomsky’s Nativist Theory & the LAD',
      words: [
        ['Language Acquisition Device (LAD)', 'Chomsky’s innate biological brain module extracting grammar rules from incoming speech or signs'],
        ['Universal Grammar', 'shared deep structural principles across all human languages, including phrases and recursion'],
        ['Poverty of the Stimulus', 'argument that messy adult speech lacks enough grammar correction to explain rapid syntax mastery'],
        ['Sensitive / Critical Period', 'Lenneberg (1967): childhood neuroplasticity window (strongest under 7–10 years) for full grammar mastery'],
        ['Senghas (1995) NSL study', 'young Cohort 2 deaf children (<10) turned Cohort 1 pidgin into full spatial grammar'],
        ['Genie & Jim critiques', 'Genie’s grammar deficit was confounded by abuse; Jim showed TV fails without live speech']
      ],
      qs: [
        { q: 'In Senghas’s (1995) Nicaraguan Sign Language study, which group spontaneously created full ISN spatial verb grammar that nobody taught them?', o: ['Young Cohort 2 deaf children entering before age 7–10', 'Spanish-speaking adult teachers teaching lip-reading', 'Deaf signers entering the school after age 10', 'Hearing parents using homesigns at home'], a: 0, e: 'Cohort 1 built a rough pidgin, and young Cohort 2 children (<7–10 yrs) transformed it into full ISN grammar.' },
        { q: 'Why do psychologists urge caution when using the case study of Genie (rescued at age 13½) as pure proof of Lenneberg’s Critical Period?', o: ['Genie spoke fluent recursive sentences within one week of rescue', 'Genie received rich sign language before age seven', 'Severe emotional abuse and malnutrition confound the effect of late language exposure', 'Chomsky claimed Universal Grammar applies only to sign languages'], a: 2, e: 'Extreme trauma, abuse, and malnutrition confound age deprivation, making it hard to isolate pure sensitive-period effects.' }
      ]
    },
    learning: {
      title: 'Learning & Behaviourist Theory',
      words: [
        ['Operant positive reinforcement', 'Skinner (1957): rewarding vocalisations with milk or smiles increases future word use'],
        ['Shaping', 'reinforcing successive approximations toward an adult word, from "muh" to "mih" to "milk"'],
        ['Social Learning & imitation', 'Bandura: copying home vocabulary, regional accent, and polite routines via modelling and vicarious reward'],
        ['Goldstein, King & West (2003)', 'contingent silent smiling and touching shifted 8–10-month babies toward mature canonical syllables'],
        ['Yoked non-contingent control', 'paired schedule giving equal total maternal smiles at random times, ruling out general warmth'],
        ['Brown & Hanlon (1970)', 'found parents praise factual truth rather than correcting grammar, challenging pure behaviourism']
      ],
      qs: [
        { q: 'In Goldstein, King & West (2003), why were mothers strictly forbidden from speaking while smiling and touching their babbling 8–10-month-olds?', o: ['So infants would fall asleep during the baseline phase', 'Because 8-month-olds cannot perceive consonant sounds', 'To give the yoked control group fewer total smiles', 'To eliminate vocal imitation and isolate silent social positive reinforcement'], a: 3, e: 'Banning speech blocked vocal imitation so only contingent social positive reinforcement could explain mature babbling.' },
        { q: 'A parent says "That’s right!" when a toddler says "Mama isn’t boy, he a girl." How does this Brown & Hanlon (1970) finding challenge Skinner’s theory?', o: ['It proves toddlers acquire accents purely from television', 'It shows parents reinforce factual truth rather than grammar, yet children still master syntax', 'It shows shaping works faster on irregular verbs than on nouns', 'It proves contingent smiling reduces infant vocalisations'], a: 1, e: 'Parents rarely reinforce or correct grammar directly, yet children still converge on accurate syntax.' }
      ]
    },
    cognitive: {
      title: 'Piaget’s Schemas & Bruner’s LASS',
      words: [
        ['Object permanence', 'Piagetian sensorimotor milestone (~8–12 m) knowing hidden objects exist, unlocking words like "All gone!"'],
        ['Assimilation vs accommodation', 'fitting new items into the same schema versus modifying or creating a new schema'],
        ['Hewitt (2022)', 'four naturalistic nursery case studies linking toddlers’ action schemas to accommodating new words'],
        ['Williams syndrome & Vygotsky', 'challenges to strict Piaget: fluent syntax despite low IQ, and language shaping inner speech'],
        ['Bruner’s LASS', 'external caregiver scaffolding and turn-taking formats (peek-a-boo, books) partnering with the LAD'],
        ['Child-Directed Speech (CDS)', 'melodic caregiver speech and recasting; common, though rare among Kaluli families in Papua New Guinea']
      ],
      qs: [
        { q: 'Which research method did Hewitt (2022) use to study children’s schemas and language, and what is a key limitation?', o: ['Four naturalistic qualitative nursery case studies; n = 4 limits generalisability and risks subjectivity', 'A yoked-control laboratory experiment with 30 infants; low ecological validity', 'A cross-cultural video study of 400 deaf signers in Nicaragua; no interviews', 'An MRI study of Williams syndrome teenagers; high cost'], a: 0, e: 'Hewitt ran four qualitative nursery case studies (ages 1 y 11 m to 3 y 9 m), offering rich depth but low generalisability.' },
        { q: '16-month-old Hana calls a squirrel "Pip!" like her pet rabbit, then creates a separate "squirrel" category after watching it climb trees. Which two Piagetian processes happened?', o: ['Accommodation, then object permanence', 'Scaffolding, then recasting', 'Assimilation, then accommodation', 'Underextension, then telegraphic speech'], a: 2, e: 'Fitting the squirrel into her rabbit schema is assimilation; building a new squirrel schema after disequilibrium is accommodation.' }
      ]
    },
    animals: {
      title: 'Animal Communication vs Human Language',
      words: [
        ['Semanticity', 'Hockett feature: specific symbols reliably stand for specific meanings, objects, or actions'],
        ['Displacement', 'communicating about things absent in space or time, including past, future, and imaginary worlds'],
        ['Productivity', 'combining finite symbols via recursive grammar to create infinite brand-new sentences'],
        ['Cultural transmission', 'passing a specific language socially across generations through learning rather than innate DNA'],
        ['von Frisch’s waggle dance', 'bee dance angle encodes direction and duration encodes distance; limited displacement, zero productivity'],
        ['Washoe, Nim & Kanzi', 'apes learned hundreds of signs or lexigrams, yet plateaued at ~2-year-old instrumental strings']
      ],
      qs: [
        { q: 'In Karl von Frisch’s (1967) honeybee waggle dance research, what does the dance show — and what happens when nectar is hoisted straight up a radio mast?', o: ['Zero displacement; bees invent a brand-new vertical dance immediately', 'Semanticity and limited spatial displacement; bees fail because they lack productivity and a sign for "up"', 'Full cultural transmission; older bees teach younger bees new directional grammar', 'Infinite recursive syntax; bees warn hives about last week’s predators'], a: 1, e: 'Honeybees show semanticity and limited horizontal spatial displacement, but have no productive code for "up" and dance innately.' },
        { q: 'Bonobo Kanzi presses three lexigrams asking for a hidden banana, while a 4-year-old asks, "What if dinosaurs rode buses to Mars tomorrow?" Which two Hockett features highlight the human leap?', o: ['Arbitrariness and semanticity only', 'Vocal babbling and operant shaping', 'Innate DNA encoding and zero cultural transmission', 'Hypothetical/temporal displacement and open-ended recursive productivity'], a: 3, e: 'The child combines extinct past, future, and imaginary worlds (full displacement) using novel recursive syntax (productivity).' }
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
