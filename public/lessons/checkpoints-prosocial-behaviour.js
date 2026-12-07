/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Cold open',
      words: [
        ['Prosocial vs altruism', 'prosocial behaviour covers any helpful act; altruism is strictly unselfish helping'],
        ['Prosocial scripts', 'stored mental guides for helpful actions activated during social situations'],
        ['Informed consent', 'participants agreeing voluntarily after knowing a study’s aims and risks'],
        ['Debriefing', 'explaining a study’s true purpose and checking wellbeing after participation']
      ],
      qs: [
        { q: 'Which three ethical issues did Ethics flag in Piliavin’s undercover subway trials?', o: ['No deception, low control, and small sample', 'No informed consent, no right to withdraw, and no debriefing', 'Excessive payment, physical pain, and demand characteristics', 'Long questionnaires, observer bias, and student sampling'], a: 1, e: 'Unsuspecting commuters on Piliavin’s moving express train had no informed consent, withdrawal, or debriefing.' },
        { q: 'Why did nobody move in Room P2 when Tara shouted "Somebody help!" at calm faces?', o: ['Helping is 100% genetic and absent in classrooms', 'Prosocial scripts only activate outdoors', 'Calling vaguely to a calm crowd leaves ambiguity and divided responsibility', 'Dr Kerr banned students from picking up flashcards'], a: 2, e: 'Vague cries into a calm crowd leave ambiguity and shared duty instead of assigning responsibility to one helper.' }
      ]
    },
    bystander: {
      title: 'Bystander Apathy & 5-Step Model',
      words: [
        ['Prosocial behaviour', 'any voluntary act intended to benefit others, regardless of the helper’s motive'],
        ['Altruism', 'purely unselfish helping at personal cost with zero expected reward'],
        ['Bystander effect', 'individuals intervene less often and more slowly when passive others are present'],
        ['Pluralistic ignorance', 'Step 2 barrier: reading others’ calm faces to decide an ambiguous event is safe'],
        ['Diffusion of responsibility', 'Step 3 barrier: dividing duty across witnesses so each feels only 1/n responsible'],
        ['Darley & Latané (1968)', 'intercom seizure study: helping dropped from 85% alone to 62% and 31% in groups']
      ],
      qs: [
        { q: 'In Darley & Latané’s (1968) intercom seizure study, what did non-helpers’ sweaty palms and trembling hands reveal?', o: ['They felt anxious moral conflict rather than cold indifference', 'They experienced zero physiological arousal inside the cubicles', 'They realised immediately that the seizure tape was fake', 'They feared failing their psychology seminar'], a: 0, e: 'Sweaty palms and trembling proved non-helpers felt intense moral conflict rather than callous apathy.' },
        { q: 'Five bystanders witness an emergency together. If responsibility diffuses equally across all five, what duty does each feel — and how can a victim break that barrier?', o: ['50% each; stay quiet to avoid audience inhibition', '25% each; shout "Somebody please help!" louder', '20% each; point directly at one specific person to call emergency services', '10% each; wait for another bystander to look alarmed'], a: 2, e: '100% ÷ 5 = 20% each; pointing directly at one named individual assigns 100% responsibility and breaks diffusion.' }
      ]
    },
    costreward: {
      title: 'Cost-Reward, Piliavin & Levine',
      words: [
        ['Arousal–Cost–Reward Model', 'egoistic model: bystanders reduce unpleasant emergency arousal by weighing helping vs non-helping costs'],
        ['Cognitive reinterpretation', 'reducing guilt without helping by deciding the victim does not need or deserve help'],
        ['Piliavin et al. (1969)', 'subway field study: 95% helped cane victim (5 s) vs 50% drunk (109 s)'],
        ['Time pressure', 'Darley & Batson (1973): hurried students helped only 10% vs 63% when unhurried'],
        ['Simpatía & city helping', 'Levine (2001): warm simpatía cities helped most; high-GDP cities like NYC and Singapore trailed'],
        ['Levine et al. (2005)', 'in-group shirt got 92% help; priming shared football identity raised rival Liverpool to 70%']
      ],
      qs: [
        { q: 'What did Piliavin et al. (1969) find about diffusion of responsibility on the New York subway?', o: ['Larger crowds froze completely on every express journey', 'Diffusion occurred only when the victim carried a cane', 'Commuters never intervened before 109 seconds had passed', 'Zero diffusion occurred — larger groups helped the cane victim even faster'], a: 3, e: 'Piliavin refuted diffusion in clear face-to-face subway collapses: larger groups helped the cane victim faster.' },
        { q: 'In Levine et al. (2005), how did researchers raise Manchester United fans’ helping of an injured jogger in a rival Liverpool shirt from 30% to 70%?', o: ['By paying participants before they walked across campus', 'By priming a broader shared superordinate identity as "football fans"', 'By giving the jogger a black cane instead of a twisted ankle', 'By removing all other pedestrians from the pathway'], a: 1, e: 'Widening the in-group boundary to "football fans" brought the rival Liverpool jogger into "us".' }
      ]
    },
    evolution: {
      title: 'Kin Selection & Twin Studies',
      words: [
        ['Inclusive fitness', 'gene survival through both personal offspring and aiding genetic relatives who share alleles'],
        ['Hamilton’s Rule (r × B > C)', 'kin selection favours helping when relatedness times recipient benefit exceeds helper cost'],
        ['Reciprocal altruism', 'Trivers (1971): helping non-kin evolves via returned future favours and cheater-detection'],
        ['Oxytocin & dopamine', 'oxytocin promotes trust and bonding; dopamine rewards helping with a helper’s high'],
        ['Rushton (2004)', '322 twin pairs on Social Responsibility: 42% genes, 23% shared family, 35% unique environment'],
        ['Biological reductionism', 'criticism that genetic models cannot easily explain one-off anonymous sacrifices for strangers']
      ],
      qs: [
        { q: 'In Rushton’s (2004) twin study of 322 pairs on the Social Responsibility Questionnaire, how was variance split?', o: ['42% genetic, 23% shared family, and 35% unique environment', '100% genetic and 0% environmental', '10% genetic and 90% shared family environment', '75% shared family and 25% genetic'], a: 0, e: 'Rushton (2004) attributed 42% of variance to genes, 23% to shared family, and 35% to unique environment.' },
        { q: 'A rescue carries a survival cost of C = 0.30 and gives a relative a benefit of B = 1.00. Under Hamilton’s Rule (r × B > C), for whom is the rescue favoured?', o: ['One first cousin (r = 0.125), because 0.125 exceeds 0.30', 'An unrelated stranger (r = 0), through kin selection alone', 'Neither relative, because cost C must always equal zero', 'A full sibling (r = 0.50), because 0.50 × 1.00 = 0.50 > 0.30'], a: 3, e: 'For a full sibling, r × B = 0.50 > 0.30 (favoured); for one first cousin, 0.125 < 0.30 (not favoured).' }
      ]
    },
    empathy: {
      title: 'Empathy-Altruism & Social Learning',
      words: [
        ['Empathic concern', 'other-focused compassion driving genuinely altruistic helping even when escape is easy'],
        ['Personal distress', 'self-focused anxiety driving egoistic escape when leaving a suffering victim is easy'],
        ['Negative-State Relief', 'Cialdini’s counter-claim that high-empathy helping is still egoistic repair of personal sadness'],
        ['Social Learning (A-R-M-M)', 'Bandura’s four mediational processes: Attention, Retention, Motor Reproduction, and Motivation'],
        ['Vicarious reinforcement', 'increased helping after watching a role model get praised or rewarded for helping'],
        ['Reciprocity & Social Responsibility', 'norms to repay those who helped us and aid blameless dependent people']
      ],
      qs: [
        { q: 'In Batson et al.’s (1981) "Elaine" shock study, what happened in the Easy Escape condition?', o: ['Both high-empathy and low-empathy groups dropped below 20%', 'Low-empathy participants helped more than high-empathy participants', 'Low-empathy helping plunged to 18%, while high-empathy helping stayed at 91%', 'Only participants given a monetary bonus took Elaine’s shocks'], a: 2, e: 'Low-empathy observers fled in easy escape (18%), whereas high-empathy observers stayed to help (91%).' },
        { q: 'A child watches an older pupil get warmly praised for sharing lunch with a new classmate, and shares her own snacks the next day. Which mechanism is shown?', o: ['Vicarious reinforcement', 'Direct punishment', 'Kin selection', 'Cognitive reinterpretation'], a: 0, e: 'Watching a role model get rewarded for helping motivates imitation through vicarious reinforcement.' }
      ]
    },
    socialise: {
      title: 'Parenting & Prosocial Media',
      words: [
        ['Inductive reasoning discipline', 'Hoffman (2000): explaining how actions affect others’ feelings to build internalised empathy'],
        ['Power assertion & love withdrawal', 'threats bring only watched compliance; cold love withdrawal breeds anxiety, not empathy'],
        ['Parental modelling', 'sustained helping grows when caregivers practise kindness themselves, not merely preach it'],
        ['General Learning Model', 'predicts prosocial games, shows, and lyrics rehearse prosocial scripts and reinforce helping'],
        ['Prot et al. (2014) Study 1', 'survey of 2,202 youths in 7 countries linking prosocial media to empathy and helping'],
        ['Prot et al. (2014) Study 2', '2-year 3-wave Singapore study (3,034 youths): trait empathy mediated gaming to later helping']
      ],
      qs: [
        { q: 'In Hoffman’s (2000) research on parenting, which discipline style builds perspective-taking and lasting internalised empathy?', o: ['Power assertion through threats and losing devices', 'Cold love withdrawal until the child apologises', 'Ignoring peer conflicts so children self-regulate alone', 'Inductive reasoning explaining how actions affect another person’s feelings'], a: 3, e: 'Inductive reasoning highlights victims’ feelings, building perspective-taking and internalised empathy.' },
        { q: 'A critic claims Prot et al. (2014) only proves already-kind youths pick kinder games. How does Study 2 (3,034 Singaporean youths) respond — and what limit remains?', o: ['It controlled Wave 1 baseline over 2 years, but remains a non-experimental self-report survey', 'It randomly allocated games in a lab, proving 100% causation', 'It surveyed only adult gamers in Europe to prevent selection effects', 'It found violent games raised trait empathy more than cooperative games'], a: 0, e: 'Controlling Wave 1 baseline across 3 waves refutes pure reverse causation, though lacking random allocation leaves possible third variables.' }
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
