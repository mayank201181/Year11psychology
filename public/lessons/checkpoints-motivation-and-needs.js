/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Cold open',
      words: [
        ['Overjustification effect', 'when expected external bribes lower intrinsic enjoyment of a hobby you loved'],
        ['Maslow’s Tier 1', 'basic physiological survival needs like food and sleep at the pyramid base'],
        ['Need vs drive', 'a need is a bodily deficit; a drive is the tension pushing action'],
        ['SMART goal', 'a specific, measurable, achievable, realistic, time-bound target beating vague wishes']
      ],
      qs: [
        { q: 'Which psychological effect explains why paying herself two dollars per sketch made Tara stop enjoying drawing?', o: ['The bystander effect', 'The overjustification effect', 'Cognitive reinterpretation', 'Perceptual defence'], a: 1, e: 'Expected cash bribes for an already-enjoyed hobby trigger the overjustification effect, undermining intrinsic joy.' },
        { q: 'Why did Dr Kerr reject Tara’s sticky note saying "Revise Psychology much harder this month!"?', o: ['It relies only on biological primary drives', 'It forces teenagers to drop out of sport unethically', 'It lacks specific, measurable SMART targets, making it a vague wish', 'It skips straight to Tier 5 self-actualisation'], a: 2, e: 'Vague wishes lack specific, measurable SMART criteria and are outperformed by concrete goals.' }
      ]
    },
    tokens: {
      title: 'Intrinsic, Extrinsic & Tokens',
      words: [
        ['Intrinsic vs extrinsic', 'intrinsic drive comes from internal enjoyment; extrinsic drive seeks rewards or avoids penalties'],
        ['Token economy', 'operant system awarding immediate secondary-reinforcer tokens exchanged later for backup reinforcers'],
        ['Boniecki & Moore (2003)', '63 undergrads, A-B-A reversal: extra-credit tokens doubled participation, reverting in Phase A2'],
        ['Overjustification effect', 'expected tangible rewards for enjoyed tasks shift attribution outward, reducing later intrinsic interest'],
        ['Informational verbal praise', 'sincere effort-focused praise that builds competence and enhances intrinsic motivation'],
        ['Extinction (Phase A2)', 'participation returning to baseline once tokens stop, exposing short-term reward dependency']
      ],
      qs: [
        { q: 'In Boniecki & Moore’s (2003) A-B-A reversal study with 63 undergraduates, what happened during Phase A2 when extra-credit tokens stopped?', o: ['Participation reverted straight back to baseline levels', 'Participation tripled permanently through intrinsic curiosity', 'Students refused to attend the final three lectures', 'Response latency dropped even further below Phase B'], a: 0, e: 'Removing tokens in Phase A2 returned participation to baseline, showing operant control rather than permanent intrinsic change.' },
        { q: 'A keen reader reads 8 books at baseline, 12 while paid $2 vouchers, and only 5 after vouchers end. What percentage drop below baseline occurred, and why?', o: ['25% drop due to simple fatigue', '58.3% drop due to backup reinforcers', '37.5% drop due to the overjustification effect', '64% drop due to verbal praise'], a: 2, e: '(8 − 5) ÷ 8 × 100 = 37.5% below baseline because expected tangible vouchers crowded out pre-existing intrinsic interest.' }
      ]
    },
    maslow: {
      title: 'Maslow’s Hierarchy of Needs',
      words: [
        ['Physiological & safety needs', 'Maslow Tiers 1–2: biological survival basics (food, sleep) and shelter, routines, job security'],
        ['Love & belonging vs esteem', 'Tier 3 friendship and acceptance always precedes Tier 4 mastery and external respect'],
        ['Self-actualisation', 'Tier 5 apex: realising full unique potential through creativity, growth, and peak experiences'],
        ['Deficiency vs growth needs', 'D-needs (Tiers 1–4) fade once met; the Tier 5 B-need intensifies with engagement'],
        ['Tay & Diener (2011)', 'survey of 60,865 people across 123 countries showing human needs operate in parallel'],
        ['Cultural ethnocentrism', 'critique that individual self-actualisation reflects Western bias; collectivist cultures emphasise belonging (Nevis, 1983)']
      ],
      qs: [
        { q: 'How does Maslow’s Tier 5 (Self-Actualisation) differ from Tiers 1 to 4 (Deficiency D-needs)?', o: ['Tiers 1–4 intensify once satisfied, whereas Tier 5 switches off', 'Tier 5 must be satisfied before physiological survival needs', 'Only Deficiency needs exist in Western individualist societies', 'Tier 5 is a Growth (B) need that intensifies when pursued, whereas D-needs fade once met'], a: 3, e: 'Deficiency needs (Tiers 1–4) subside once met, whereas Tier 5 self-actualisation is a Growth B-need that strengthens.' },
        { q: 'Tariq has a well-paid job and a safe apartment, yet feels lonely in a new city and turns down a creative leadership project. How does Maslow explain this?', o: ['Tiers 1–2 are met, but an unmet Tier 3 Love & Belonging deficit blocks Tier 5 Self-Actualisation', 'His Tier 4 Esteem need prevents him from eating regularly', 'He has already reached peak experiences and needs no friends', 'Safety needs are Growth B-needs that stop creativity'], a: 0, e: 'With Tiers 1–2 satisfied, Tariq’s unmet Tier 3 belonging deficit takes priority before Tier 5 self-actualisation.' }
      ]
    },
    sdt: {
      title: 'Self-Determination Theory & Calvo',
      words: [
        ['Amotivation', 'complete lack of intention or motivation to act, sitting at SDT’s lowest end'],
        ['Autonomy', 'feeling volitional choice and personal ownership over actions — never simply working alone'],
        ['Competence', 'feeling effective and increasingly skilled while tackling optimally challenging tasks'],
        ['Relatedness', 'feeling warmly connected, valued, and cared for within a supportive group'],
        ['Calvo et al. (2010)', '1-year study of 492 Spanish male footballers: lower autonomy and relatedness predicted dropout'],
        ['Androcentric sample bias', 'Calvo et al. studied only Spanish teenage boys, limiting generalisability to female athletes']
      ],
      qs: [
        { q: 'In Calvo et al.’s (2010) 1-year longitudinal study of 492 teenage male footballers, which SDT factors predicted dropping out?', o: ['High autonomy and low competence only', 'Low autonomy, low relatedness, and high amotivation — competence did NOT predict persistence', 'High intrinsic motivation and strong relatedness', 'Only low competence and lack of cash prizes'], a: 1, e: 'Dropouts showed lower autonomy and relatedness plus higher amotivation and external regulation; competence did not predict persistence.' },
        { q: 'Mei quits the school orchestra despite top violin grades because the conductor chooses every piece without asking and nobody talks to her. Which SDT profile fits Mei?', o: ['Autonomy met; competence and relatedness thwarted', 'Relatedness met; autonomy and competence thwarted', 'All three SDT needs thwarted equally', 'Competence met; autonomy and relatedness thwarted'], a: 3, e: 'Top grades satisfy competence, while zero repertoire choice and social isolation thwart autonomy and relatedness.' }
      ]
    },
    drives: {
      title: 'Drive-Reduction, Arousal & Nostalgia',
      words: [
        ['Homeostasis', 'body’s regulation of stable internal balance, such as 37 °C temperature and hydration'],
        ['Drive-Reduction Theory', 'Hull’s push model: Imbalance → Need → Drive → Behaviour → Drive Reduction'],
        ['Primary vs secondary drives', 'primary drives are innate survival urges (thirst); secondary drives are learned (money, grades)'],
        ['Incentive Theory', 'pull model where valued external stimuli like bakery aroma motivate action without deficit'],
        ['Yerkes-Dodson Law', 'inverted-U curve showing performance peaks at moderate optimal arousal, dropping in boredom or panic'],
        ['Merchant et al. (2013)', '145 adults rated nostalgic print ads: personal nostalgia predicted warmer brand attitudes and buying intent']
      ],
      qs: [
        { q: 'In Merchant et al. (2013, Study 3) with 145 adult consumers, what design was used and what did personal nostalgia predict?', o: ['A correlational survey with no control ad; higher nostalgia predicted warmer attitudes and purchase intentions', 'A subliminal lab experiment comparing flashing words against a neutral advert', 'A 12-month longitudinal trial tracking real supermarket receipts', 'A field experiment proving negative emotions boosted brand attitudes'], a: 0, e: 'Merchant et al. ran a correlational questionnaire with no control ad, linking personal nostalgia to warmer attitudes and purchase intentions.' },
        { q: 'Rohan works overtime for cash bonuses and then goes bungee jumping on Sunday. How do these two actions relate to Hull’s Drive-Reduction Theory?', o: ['Cash is a primary drive, and bungee jumping lowers physiological arousal', 'Both actions prove organisms always aim for zero bodily arousal', 'Cash is a learned secondary drive, while bungee jumping deliberately raises arousal and challenges Hull', 'Neither action involves biological or psychological motivation'], a: 2, e: 'Money is a learned secondary drive, while thrill-seeking deliberately increases arousal, contradicting pure drive-reduction.' }
      ]
    },
    goals: {
      title: 'SMART Goals & Real-World Motivation',
      words: [
        ['Locke & Latham (1990)', 'specific, challenging goals with feedback and commitment outperform vague "do your best" wishes'],
        ['SMART goals', 'targets that are Specific, Measurable, Achievable, Realistic or Relevant, and Time-bound'],
        ['Process vs outcome goals', 'process goals target controllable actions; outcome goals depend on opponents and spike anxiety'],
        ['Feedback & commitment', 'tracking objective progress and freely endorsing goals sustain effort and self-regulation'],
        ['Quota tunnel vision', 'risk when rigid, externally imposed numeric targets thwart autonomy and narrow focus unhealthily']
      ],
      qs: [
        { q: 'Why do controllable process goals (like 30 free-throws daily aiming for 24/30) often beat pure outcome goals (like "Win the championship")?', o: ['Outcome goals never involve measurable results or deadlines', 'Process goals eliminate all need for effort or feedback', 'Process goals ignore SDT competence completely', 'Outcome goals depend on opponents and can push anxiety past the Yerkes-Dodson peak'], a: 3, e: 'Outcome goals hinge on uncontrollable rivals and raise anxiety, whereas controllable process goals build steady competence.' },
        { q: 'An athlete with a 13.4 s personal best says, "I want to get faster at the 100 m sprint sometime soon." Which TWO SMART letters are most clearly missing?', o: ['Specific and Achievable', 'Measurable and Time-bound', 'Relevant and Specific', 'Achievable and Realistic'], a: 1, e: '"Get faster" lacks a Measurable target time (e.g. 13.0 s), and "sometime soon" lacks a Time-bound deadline.' }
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
