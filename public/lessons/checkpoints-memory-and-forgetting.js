/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Cold open',
      words: [
        ['Declarative memory', 'conscious facts and events consolidated by the hippocampus'],
        ['Cerebellum', 'brain region handling automatic motor skills like riding a bike'],
        ['Protection from harm', 'ethical rule forbidding researchers from damaging a volunteer’s brain'],
        ['Patient H.M.', 'Milner’s famous clinical case study of hippocampal memory loss']
      ],
      qs: [
        { q: 'Which brain region does Hippo say handles automatic motor skills like riding a bike?', o: ['Hippocampus', 'Cerebellum', 'Amygdala', 'Sensory Register'], a: 1, e: 'The cerebellum handles automatic motor skills, whereas the hippocampus consolidates declarative facts and events.' },
        { q: 'Why must psychologists study clinical cases like H.M. instead of damaging volunteers’ hippocampi in class?', o: ['Protection from harm forbids deliberately damaging brains', 'Participants forget consent forms within seconds', 'Short-Term Memory is unlimited in lab studies', 'Human memory works like a video camera in labs'], a: 0, e: 'Protection from harm forbids experimental brain lesions, so researchers rely on clinical case studies.' }
      ]
    },
    msm: {
      title: 'Multi-Store Model & Murdock (1962)',
      words: [
        ['Sensory Register', 'holds raw iconic visual and echoic sound traces under 2 seconds; attention moves them'],
        ['Short-Term Memory (STM)', 'acoustic coding, 7 ± 2 chunks capacity, lasting 18–30 seconds without rehearsal'],
        ['Long-Term Memory (LTM)', 'predominantly semantic coding, potentially unlimited capacity, lasting up to a lifetime'],
        ['Chunking', 'grouping single items into meaningful units to stretch STM’s 7 ± 2 limit'],
        ['Primacy effect', 'high recall of early list words rehearsed into LTM (Murdock, 1962)'],
        ['Recency effect', 'high recall of final list words still held in STM at recall']
      ],
      qs: [
        { q: 'In Atkinson & Shiffrin’s Multi-Store Model, what transfers information from the Sensory Register into Short-Term Memory?', o: ['Maintenance rehearsal', 'Attention', 'Displacement', 'Semantic coding'], a: 1, e: 'Attention moves traces from the Sensory Register to STM; maintenance rehearsal transfers STM to LTM.' },
        { q: 'After hearing a 20-word list, students count backwards for 30 seconds before recalling it (Glanzer & Cunitz, 1966). What happens?', o: ['Primacy vanishes while recency survives', 'Both primacy and recency rise sharply', 'Recency vanishes while primacy survives', 'Middle-list recall jumps above 80%'], a: 2, e: '30 seconds of counting empties STM, wiping out recency while early primacy words remain safe in LTM.' }
      ]
    },
    wmm: {
      title: 'Working Memory & Levels of Processing',
      words: [
        ['Central Executive', 'modality-free attentional boss directing focus and allocating tasks to slave systems'],
        ['Phonological Loop', 'verbal slave system holding about 2 seconds of speech via inner ear and voice'],
        ['Visuo-Spatial Sketchpad', 'handles visual form, colour, and spatial layout for about 3–4 objects'],
        ['Episodic Buffer', 'modality-free integrator holding about 4 chunks and linking Working Memory to LTM'],
        ['Levels of Processing', 'memory durability depends on encoding depth: structural, phonemic, or deep semantic meaning'],
        ['Craik & Tulving (1975)', 'unexpected recognition peaked at 81% semantic vs 48% phonemic and 15% structural']
      ],
      qs: [
        { q: 'In Craik & Tulving (1975), why was the final 180-word recognition test unexpected (incidental learning)?', o: ['To stop participants deliberately rehearsing shallow words', 'To measure the 2-second Phonological Loop', 'To test Morris et al.’s rhyme condition', 'To overload the Visuo-Spatial Sketchpad'], a: 0, e: 'An unexpected test ensured incidental learning so participants could not rehearse shallowly encoded words.' },
        { q: 'A driver listens to spoken detour directions while reading complex street signs. Why does this dual task fail in the Working Memory Model?', o: ['Both tasks only use the Episodic Buffer', 'Both verbal tasks compete for the Phonological Loop and Central Executive', 'Reading signs uses only the Visuo-Spatial Sketchpad', 'Listening to directions bypasses Working Memory straight into LTM'], a: 1, e: 'Reading signs and hearing spoken directions both demand the Phonological Loop, overloading it and the Central Executive.' }
      ]
    },
    schemas: {
      title: 'Reconstructive Memory & Schemas',
      words: [
        ['Schema', 'organised mental package of knowledge and cultural expectations used to rebuild memories'],
        ['Assimilation', 'changing unfamiliar details to fit existing cultural schemas, like canoes becoming boats'],
        ['Levelling', 'omitting unfamiliar or supernatural details so recalled stories grow progressively shorter'],
        ['Sharpening', 'emphasising or exaggerating familiar, emotionally striking details during recall'],
        ['Confabulation', 'unconsciously inventing plausible details to fill memory gaps without intending to lie'],
        ['Bartlett (1932)', 'War of the Ghosts study showing cultural schemas reconstruct and shorten prose recall']
      ],
      qs: [
        { q: 'In Bartlett’s (1932) War of the Ghosts study, changing "canoes" into "boats" and "hunting seals" into "fishing" illustrates…', o: ['Levelling', 'Sharpening', 'Assimilation', 'Displacement'], a: 2, e: 'Assimilation modifies unfamiliar details to fit the participant’s own cultural schema.' },
        { q: 'Arjun sees a teen calmly pocket an energy bar and walk out, yet later honestly reports the thief "sprinted out and knocked over the till". Which process explains these invented details?', o: ['Deliberate lying to police investigators', 'Confabulation guided by a robbery schema', 'Levelling of supernatural story elements', 'Acoustic decay in Short-Term Memory'], a: 1, e: 'Confabulation unconsciously fills memory gaps with schema-consistent details that feel genuinely remembered.' }
      ]
    },
    forgetting: {
      title: 'Five Explanations of Forgetting',
      words: [
        ['Trace Decay', 'physical memory trace fades over time without rehearsal, mainly in SR and STM'],
        ['Displacement', 'new items push old ones out of STM’s 7 ± 2 slots; never LTM'],
        ['Proactive interference (PI)', 'previously learned old memories disrupt recall of newly learned similar information'],
        ['Retroactive interference (RI)', 'newly learned information works backwards to disrupt recall of older similar memories'],
        ['Cue-dependent failure', 'LTM trace exists but lacks matching external context or internal state retrieval cues'],
        ['Repression', 'Freud’s unconscious ego defence pushing traumatic memories from awareness; hard to falsify']
      ],
      qs: [
        { q: 'Why can displacement NEVER explain forgetting from Long-Term Memory?', o: ['LTM uses acoustic coding so traces cannot clash', 'Displacement occurs only during deep sleep', 'LTM traces disappear immediately through trace decay', 'LTM has potentially unlimited capacity, whereas displacement requires STM’s 7 ± 2 limit'], a: 3, e: 'Displacement applies strictly to limited-capacity STM (7 ± 2 slots); LTM capacity is potentially unlimited.' },
        { q: 'Rohan revises calmly with chamomile tea in a silent bedroom, then drinks two strong espressos in an echoing exam hall and blanks out. Which two mechanisms explain this?', o: ['Trace decay and displacement', 'Context-dependent and state-dependent forgetting', 'Proactive interference and repression', 'Assimilation and sharpening'], a: 1, e: 'Changing rooms removes external context cues, while shifting from calm tea to caffeine mismatches internal state cues.' }
      ]
    },
    brain: {
      title: 'Brain Localisation & Patient H.M.',
      words: [
        ['Hippocampus', 'consolidates new declarative episodic and semantic memories from STM into the neocortex'],
        ['Amygdala & PFC', 'amygdala tags emotional memories; prefrontal cortex powers Working Memory attention'],
        ['Anterograde amnesia', 'inability to consolidate new long-term memories after brain injury'],
        ['Retrograde amnesia', 'loss of memories formed before injury, usually temporally graded and sparing childhood'],
        ['Procedural memory', 'unconscious motor skills like mirror-drawing stored in the cerebellum and basal ganglia'],
        ['Patient H.M.', 'hippocampal surgery caused anterograde declarative amnesia while sparing STM, childhood, and motor learning']
      ],
      qs: [
        { q: 'What did patient H.M.’s surviving childhood memories prove about the hippocampus?', o: ['It permanently stores every lifelong memory', 'It stores only unconscious procedural motor skills', 'It controls Short-Term Memory digit span', 'It consolidates new LTMs rather than permanently storing old ones'], a: 3, e: 'Preserved childhood memories proved the hippocampus consolidates new LTMs into the neocortex rather than storing them forever.' },
        { q: 'After hippocampal injury, Nadia cannot recall what her doctor said five minutes ago, yet she still plays Chopin waltzes accurately on the piano. Why?', o: ['Piano playing is unconscious procedural memory in her intact cerebellum and basal ganglia', 'Piano playing depends purely on her Sensory Register', 'Her amygdala took over all declarative consolidation', 'Retrograde amnesia affects spoken facts but never childhood habits'], a: 0, e: 'Like H.M.’s star mirror-drawing, procedural motor skills rely on the undamaged cerebellum and basal ganglia.' }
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
