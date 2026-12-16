// Final exam practice: the exam's task types, timed mocks, practice by part,
// and weak points from every answer. One level file (beginner.js, ...) holds the content.
(function () {
  var L, S, KEY, T = null, timer = null, uidN = 0;
  var app = document.getElementById('app');

  // ---------- helpers ----------
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pick(a, n) { return shuffle(a).slice(0, n); }
  function one(a) { return a[Math.floor(Math.random() * a.length)]; }
  function uid() { return 'i' + (++uidN); }
  function norm(t) { return String(t || '').toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z0-9' :]/g, ' ').replace(/\s+/g, ' ').trim(); }
  function pct(r, t) { return t ? Math.round(r * 100 / t) : 0; }
  function tagName(t) { return (L.tags && L.tags[t]) || t; }
  function LET(i) { return 'ABCDEFGH'[i]; }
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function $(sel) { return app.querySelector(sel); }
  function $$(sel) { return Array.prototype.slice.call(app.querySelectorAll(sel)); }
  function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }

  // ---------- audio (the browser reads the dialogues aloud) ----------
  var hasTTS = 'speechSynthesis' in window, voices = [], playing = null, keep = [];
  function getVoices() { if (hasTTS) voices = speechSynthesis.getVoices().filter(function (v) { return /^en[-_]/i.test(v.lang) || v.lang === 'en'; }); }
  if (hasTTS) { getVoices(); speechSynthesis.onvoiceschanged = getVoices; }
  function voicePair() {
    var gb = voices.filter(function (v) { return /GB/i.test(v.lang); });
    var us = voices.filter(function (v) { return /US/i.test(v.lang); });
    var all = gb.concat(us).concat(voices.filter(function (v) { return gb.indexOf(v) < 0 && us.indexOf(v) < 0; }));
    var a = all[0] || null, b = all.filter(function (v) { return v !== a; })[0] || a;
    return [a, b];
  }
  function stopAudio() { if (hasTTS) speechSynthesis.cancel(); var p = playing; playing = null; if (p && p.done) p.done(); }
  function speak(lines, done) {
    stopAudio();
    if (!hasTTS) { if (done) done(); return; }
    var vs = voicePair(), tok = { done: done }, i = 0;
    playing = tok; keep = [];
    setTimeout(next, 80);
    function next() {
      if (playing !== tok) return;
      if (i >= lines.length) { playing = null; if (done) done(); return; }
      var ln = lines[i++], who = ln[0] === 'A' ? 0 : 1;
      var u = new SpeechSynthesisUtterance(ln[1]);
      if (vs[who]) { u.voice = vs[who]; u.lang = vs[who].lang; } else u.lang = 'en-GB';
      u.rate = 0.85;
      u.pitch = vs[0] === vs[1] ? (who ? 1.3 : 0.8) : 1;
      u.onend = u.onerror = function () { setTimeout(next, 450); };
      keep.push(u);
      speechSynthesis.speak(u);
    }
  }
  function say(text, done) { speak([['A', text]], done); }

  function playBtn(id) {
    var a = T.audio[id], left = a.max - a.plays;
    var lbl = a.on ? '■ Stop' : (a.max > 50 ? '▶ Play' : (left > 0 ? '▶ Play (' + left + ' left)' : 'No plays left'));
    return '<button class="play' + (a.on ? ' on' : '') + '" data-play="' + id + '"' + (!a.on && left <= 0 ? ' disabled' : '') + '>' + lbl + '</button>';
  }
  function refreshPlay(id) { var b = $('[data-play="' + id + '"]'); if (b) b.outerHTML = playBtn(id); }
  function regAudio(id, lines) { T.audio[id] = { lines: lines, plays: 0, max: T.kind === 'mock' ? 2 : 99, on: false }; }
  function scriptHtml(id) {
    var a = T.audio[id];
    return '<div class="script" data-script="' + id + '" hidden><b>Audio script</b>' + a.lines.map(function (l) { return '<div><b>' + l[0] + ':</b> ' + esc(l[1]) + '</div>'; }).join('') + '</div>';
  }

  // ---------- building tasks ----------
  function mcq(prompt, opts, a, tag, extra, keep) {
    var order = opts.map(function (_, i) { return i; }); if (!keep) order = shuffle(order);
    var it = { id: uid(), kind: 'mcq', q: prompt, opts: order.map(function (i) { return opts[i]; }), a: order.indexOf(a), tag: tag };
    for (var k in extra || {}) it[k] = extra[k];
    return it;
  }
  // Every level file declares its parts: { key: { sec, type, name, short, instr, src, n, q, keep } }.
  function part(key) {
    if (key === 'g') return { sec: 'reading', type: 'grammar', name: 'Grammar check', short: 'Units 1–20', instr: 'Choose the correct answer.' };
    if (key === 'v') return { sec: 'reading', type: 'vocab', name: 'Vocabulary', short: 'Words from Units 1–20', instr: 'Choose the correct answer.' };
    return L.parts[key];
  }
  function partName(key) { var P = part(key); return P.name + ' · ' + P.short; }
  function block(key, opt) {
    var P = part(key), t = P.type, b = { id: uid(), key: key, type: t, instr: P.instr, items: [] }, src;
    if (t === 'dlgs-mcq' || t === 'dlgs-pic') b.items = pick(P.src, P.n || 5).map(function (x) {
      var it = mcq(x.q || P.q, x.opts, x.a, x.tag, { dlg: x.dlg }, P.keep); if (t === 'dlgs-pic') it.kind = 'pic'; regAudio(it.id, x.dlg); return it; });
    if (t === 'form') {
      src = one(P.src); b.title = src.title; b.intro = src.intro; regAudio(b.id, src.dlg); b.audio = b.id;
      b.items = src.fields.map(function (f) { return { id: uid(), kind: 'gap', q: f[0] + ': ' + f[1], accept: f[2], tag: src.tag }; });
    }
    if (t === 'match') {
      src = one(P.src); b.title = src.title; b.intro = src.instr; b.pics = src.pics; b.example = src.example; regAudio(b.id, src.dlg); b.audio = b.id;
      b.items = src.items.map(function (p) { return { id: uid(), kind: 'let', q: p[0], a: p[1], tag: src.tag, choices: Object.keys(src.pics) }; });
    }
    if (t === 'audio-tf' || t === 'audio-mcq') {
      src = one(P.src); b.title = src.title; b.intro = src.intro; regAudio(b.id, src.dlg); b.audio = b.id;
      b.items = src.qs.map(function (q) { return t === 'audio-tf' ? { id: uid(), kind: 'tf', q: q[0], a: q[1], tag: q[2] } : mcq(q.q, q.opts, q.a, q.tag, null, P.keep); });
    }
    if (t === 'text-tf' || t === 'text-gap' || t === 'text-mcq') {
      src = one(P.src); b.title = src.title; b.text = src.text;
      b.items = src.qs.map(function (q) {
        if (t === 'text-tf') return { id: uid(), kind: 'tf', q: q[0], a: q[1], tag: q[2], ng: P.ng };
        if (t === 'text-gap') return { id: uid(), kind: 'gap', q: q[0], accept: q[1], tag: q[2] || src.tag };
        return mcq(q.q, q.opts, q.a, q.tag, null, P.keep);
      });
    }
    if (t === 'signs') b.items = pick(P.src, P.n || 3).map(function (x) { return mcq(x.q || P.q || 'Choose the correct explanation.', x.opts, x.a, x.tag, { sign: x.sign }); });
    if (t === 'replies') b.items = pick(P.src, P.n || 6).map(function (x) { return mcq(x.q, x.opts, x.a, x.tag, { who: P.who }); });
    if (t === 'story-box') {
      src = one(P.src); b.title = src.title; b.pics = src.pics; b.box = shuffle(src.box); b.story = src.text;
      b.items = src.answers.map(function (a) { return { id: uid(), kind: 'gap', q: '', accept: [norm(a)], show: a, tag: src.tag, inline: true }; });
    }
    if (t === 'gapped') {
      src = one(P.src); b.title = src.title; b.gtext = src.text;
      var order = shuffle(src.sents.map(function (_, i) { return i; }));
      b.sents = order.map(function (i) { return src.sents[i]; });
      var letters = order.map(function (_, j) { return LET(j); });
      b.items = src.ans.map(function (si) { return { id: uid(), kind: 'let', q: '', a: LET(order.indexOf(si)), tag: src.tag || 'gist', choices: letters, inline: true }; });
    }
    if (t === 'cloze-mcq') {
      src = one(P.src); b.title = src.title; b.cloze = src.text;
      b.items = src.qs.map(function (q) { return mcq('', q.opts, q.a, q.tag, null, true); });
    }
    if (t === 'vocab') b.items = (opt && opt.items ? opt.items : pick(L.vocab, 12)).map(function (x) { return mcq(x.q, x.opts, x.a, x.tag); });
    if (t === 'grammar') b.items = (opt && opt.items ? opt.items : pick(L.grammar, 10)).map(function (x) { return mcq(x.q, x.opts, x.a, x.tag); });
    return b;
  }
  function newTest(kind) { T = { kind: kind, audio: {}, ans: {}, sections: [], si: 0 }; return T; }

  // ---------- rendering items ----------
  function itemHtml(it, n) {
    var h = '<div class="q" id="q-' + it.id + '">';
    if (it.kind === 'mcq' || it.kind === 'pic') {
      h += '<div><span class="qn">' + n + '</span>' + esc(it.q) + '</div>';
      if (it.dlg) h += '<div style="margin:6px 0">' + playBtn(it.id) + '</div>';
      if (it.sign) h += '<div class="sign">' + esc(it.sign).replace(/\n/g, '<br>') + '</div>';
      if (it.who) h += '<div class="mute small" style="margin-top:4px">' + it.who + ':</div>';
      if (it.kind === 'mcq') h += '<div class="opts">' + it.opts.map(function (o, i) { return '<button class="opt" data-pick="' + it.id + '" data-v="' + i + '"><span class="l">' + LET(i) + '</span>' + esc(o) + '</button>'; }).join('') + '</div>';
      else h += '<div class="pics' + (it.opts.length === 4 ? ' four' : '') + '">' + it.opts.map(function (o, i) { return '<button class="pic" data-pick="' + it.id + '" data-v="' + i + '">' + esc(o) + '<small>' + LET(i) + '</small></button>'; }).join('') + '</div>';
      if (it.dlg) h += scriptHtml(it.id);
    } else if (it.kind === 'tf') {
      h += '<div><span class="qn">' + n + '</span>' + esc(it.q) + '</div><div class="tf"><button class="opt" data-pick="' + it.id + '" data-v="1">True</button><button class="opt" data-pick="' + it.id + '" data-v="0">False</button>' + (it.ng ? '<button class="opt" data-pick="' + it.id + '" data-v="2">Not given</button>' : '') + '</div>';
    } else if (it.kind === 'gap') {
      var parts = esc(it.q).split('___');
      h += '<div><span class="qn">' + n + '</span>' + parts[0] + '<input class="gap" data-gap="' + it.id + '" autocomplete="off" autocapitalize="off" spellcheck="false">' + (parts[1] || '') + '<span class="fix" data-fix="' + it.id + '"></span></div>';
    } else if (it.kind === 'let') {
      h += '<span class="qn">' + n + '</span><b>' + esc(it.q) + '</b> = <select class="let" data-let="' + it.id + '"><option value="">?</option>' + it.choices.map(function (c) { return '<option>' + c + '</option>'; }).join('') + '</select><span class="fix" data-fix="' + it.id + '"></span>';
    }
    h += '<div class="fb small" data-fb="' + it.id + '"></div></div>';
    return h;
  }
  function blockHtml(b, start) {
    var h = '<div class="card"><h3>' + esc(b.instr) + '</h3>';
    if (b.intro) h += '<p class="mute" style="margin:0 0 8px">' + esc(b.intro) + '</p>';
    if (b.audio) h += '<div style="margin:6px 0 10px">' + playBtn(b.audio) + '</div>';
    if (b.type === 'match') {
      h += '<div class="letters">' + Object.keys(b.pics).map(function (k) { return '<div>' + b.pics[k] + '<b>' + k + '</b></div>'; }).join('') + '</div>';
      h += '<p class="small"><b>Example:</b> ' + esc(b.example[0]) + ' = ' + b.example[1] + '</p>';
    }
    if (b.title && b.type !== 'story-box') h += '<p style="margin:4px 0 8px"><b>' + esc(b.title) + '</b></p>';
    if (b.text) h += '<div class="text">' + b.text.map(function (p) { return '<p>' + (p[0] ? '<b>' + esc(p[0]) + ':</b> ' : '') + esc(p[1]) + '</p>'; }).join('') + '</div><hr style="border:0;border-top:1px solid var(--line)">';
    if (b.type === 'cloze-mcq') {
      var cz = esc(b.cloze);
      b.items.forEach(function (it, i) { cz = cz.replace('(' + (i + 1) + ')', '<b>(' + (start + i) + ') ……</b>'); });
      h += '<div class="text"><p>' + cz + '</p></div><hr style="border:0;border-top:1px solid var(--line)">';
    }
    if (b.type === 'gapped') {
      var gt = b.gtext.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
      b.items.forEach(function (it, i) {
        gt = gt.replace('(' + (i + 1) + ')', '<b>(' + (start + i) + ')</b> <select class="let" data-let="' + it.id + '"><option value="">?</option>' + it.choices.map(function (c) { return '<option>' + c + '</option>'; }).join('') + '</select><span class="fix" data-fix="' + it.id + '"></span>');
      });
      h += '<div class="text">' + gt + '</div><hr style="border:0;border-top:1px solid var(--line)"><div class="text">' + b.sents.map(function (x, i) { return '<p><b>' + LET(i) + '</b> ' + esc(x) + '</p>'; }).join('') + '</div>';
      if (b.audio) h += scriptHtml(b.audio);
      return h + '</div>';
    }
    if (b.type === 'story-box') {
      h += '<div class="big-emoji" style="font-size:30px;letter-spacing:6px">' + esc(b.pics) + '</div><div class="box">' + b.box.map(esc).join(', ') + '</div>';
      h += '<p><b>' + esc(b.title) + '</b></p><div class="text"><p style="line-height:2.3">';
      var story = esc(b.story);
      b.items.forEach(function (it, i) {
        story = story.replace('(' + (i + 1) + ')', '<b>(' + (start + i) + ')</b> <input class="gap" data-gap="' + it.id + '" autocomplete="off" autocapitalize="off" spellcheck="false"><span class="fix" data-fix="' + it.id + '"></span>');
      });
      h += story + '</p></div>';
    } else {
      h += b.items.map(function (it, i) { return itemHtml(it, start + i); }).join('');
    }
    if (b.audio) h += scriptHtml(b.audio);
    return h + '</div>';
  }

  // ---------- marking ----------
  function isRight(it) {
    var v = T.ans[it.id];
    if (v == null || v === '') return false;
    if (it.kind === 'mcq' || it.kind === 'pic') return Number(v) === it.a;
    if (it.kind === 'tf') return v === tfv(it);
    if (it.kind === 'gap') return it.accept.map(norm).indexOf(norm(v)) >= 0;
    if (it.kind === 'let') return v === it.a;
    return false;
  }
  function tfv(it) { return it.a === 'ng' ? '2' : it.a ? '1' : '0'; }
  function rightText(it) {
    if (it.kind === 'mcq' || it.kind === 'pic') return LET(it.a) + ' · ' + it.opts[it.a];
    if (it.kind === 'tf') return { '1': 'True', '0': 'False', '2': 'Not given' }[tfv(it)];
    if (it.kind === 'gap') return it.show || it.accept[0];
    if (it.kind === 'let') return it.a;
  }
  function grade(sec) {
    var r = 0, t = 0, wrong = {};
    sec.blocks.forEach(function (b) { b.items.forEach(function (it) {
      var ok = isRight(it); t++; if (ok) r++; else wrong[it.tag] = (wrong[it.tag] || 0) + 1;
      var s = S.tags[it.tag] || [0, 0]; s[0] += ok ? 1 : 0; s[1] += 1; S.tags[it.tag] = s;
    }); });
    sec.res = { r: r, t: t, wrong: wrong };
    return sec.res;
  }
  function showMarks(sec) {
    sec.blocks.forEach(function (b) { b.items.forEach(function (it) {
      var ok = isRight(it), v = T.ans[it.id];
      if (it.kind === 'mcq' || it.kind === 'pic' || it.kind === 'tf') {
        $$('[data-pick="' + it.id + '"]').forEach(function (el) {
          var mine = el.getAttribute('data-v') === String(v);
          var corr = it.kind === 'tf' ? el.getAttribute('data-v') === tfv(it) : Number(el.getAttribute('data-v')) === it.a;
          if (corr) el.classList.add('ok'); else if (mine) el.classList.add('bad');
          el.disabled = true;
        });
        if (!ok) { var fb = $('[data-fb="' + it.id + '"]'); if (fb) fb.innerHTML = '<span style="color:var(--bad)">' + (v == null ? 'No answer. ' : '') + 'Practise: ' + esc(tagName(it.tag)) + '</span>'; }
      } else {
        var el = $(it.kind === 'gap' ? '[data-gap="' + it.id + '"]' : '[data-let="' + it.id + '"]');
        if (el) { el.classList.add(ok ? 'ok' : 'bad'); el.disabled = true; }
        var fx = $('[data-fix="' + it.id + '"]'); if (fx && !ok) fx.textContent = '✓ ' + rightText(it);
      }
    }); });
    $$('[data-script]').forEach(function (el) { el.hidden = false; });
  }
  function restoreAnswers(sec) {
    sec.blocks.forEach(function (b) { b.items.forEach(function (it) {
      var v = T.ans[it.id]; if (v == null) return;
      if (it.kind === 'gap') { var g = $('[data-gap="' + it.id + '"]'); if (g) g.value = v; }
      else if (it.kind === 'let') { var s = $('[data-let="' + it.id + '"]'); if (s) s.value = v; }
      else { var o = $('[data-pick="' + it.id + '"][data-v="' + v + '"]'); if (o) o.classList.add('sel'); }
    }); });
  }

  // ---------- screens ----------
  function screen(html) { stopAudio(); stopTimer(); app.innerHTML = html; window.scrollTo(0, 0); }
  function topBar(title, right) { return '<div class="top"><span class="t">' + esc(title) + '</span>' + (right || '') + '</div>'; }

  function home() {
    T = null;
    var last = (S.log || []).filter(function (x) { return x.k === 'Mock exam'; }).slice(-1)[0];
    var h = '<h1>Final Exam Practice</h1><div class="mute">' + esc(L.name) + ' · everything you learned in Units 1–20</div>';
    h += '<div class="card"><div class="row"><label for="nm"><b>Your name</b></label><input id="nm" value="' + esc(S.name || '') + '" placeholder="Name Surname" style="flex:1;min-width:160px;border:1px solid var(--line);border-radius:10px;padding:9px 12px"></div></div>';
    h += '<div class="card"><h2>The exam</h2><div class="small">'
      + '<b>Day 1, in the app (80 min):</b> Listening ' + L.time.listening + ' min (' + count('listening') + ' questions) · Reading ' + L.time.reading + ' min (' + count('reading') + ' questions) · Writing ' + L.time.writing + ' min (' + (L.writingLabel || L.writingWords) + ' words).<br>'
      + '<b>Day 2:</b> Speaking in pairs, 3–5 minutes each.<br><b>Pass mark:</b> ' + L.pass + '%. Each part is 25%.</div>'
      + '<div style="margin-top:12px"><button class="btn big" data-go="mockintro">Start a mock exam (80 min)</button></div>'
      + (last ? '<p class="small mute" style="margin:8px 0 0">Last mock: Listening ' + last.l + ', Reading ' + last.rd + ' · ' + last.d + '</p>' : '') + '</div>';
    h += '<div class="card"><h2>Practise one part</h2><div class="grid">'
      + Object.keys(L.parts).map(function (k) { var p = partName(k).split(' · '); return '<button class="tile" data-prac="' + k + '"><b>' + p[0] + '</b><span>' + p[1] + '</span></button>'; }).join('')
      + '<button class="tile" data-go="writing"><b>Writing</b><span>' + (L.writingLabel || L.writingWords) + ' words, ' + L.writing[0].b.length + ' points</span></button>'
      + '<button class="tile" data-go="sp1"><b>Speaking 1</b><span>' + esc(L.speaking.p1name || 'Questions about you') + '</span></button>'
      + '<button class="tile" data-go="sp2"><b>Speaking 2</b><span>' + esc(L.speaking.p2name || 'Ask and answer') + '</span></button>'
      + (L.speaking.p3 ? '<button class="tile" data-go="sp3"><b>Speaking 3</b><span>' + esc(L.speaking.p3name) + '</span></button>' : '')
      + '<button class="tile" data-prac="g"><b>Grammar check</b><span>Units 1–20</span></button>'
      + (L.vocab ? '<button class="tile" data-prac="v"><b>Vocabulary</b><span>Words from Units 1–20</span></button>' : '')
      + '</div></div>';
    h += '<div class="card"><button class="btn big ghost" data-go="weak">My weak points</button></div>';
    if (!hasTTS) h += '<div class="note">This browser can\'t read the listening aloud. Open the link in Chrome or Safari.</div>';
    screen(h);
    $('#nm').addEventListener('input', function (e) { S.name = e.target.value.trim(); save(); });
  }

  function mockIntro() {
    screen(topBar('Mock exam', '<button class="btn ghost" data-go="home" style="padding:6px 12px">Back</button>')
      + '<div class="card"><h2>Like the real exam</h2><ul class="small" style="padding-left:18px;margin:0">'
      + '<li><b>Listening</b>: ' + L.time.listening + ' minutes, ' + count('listening') + ' questions. You can play each recording <b>2 times</b>.</li>'
      + '<li><b>Reading</b>: ' + L.time.reading + ' minutes, ' + count('reading') + ' questions.</li>'
      + '<li><b>Writing</b>: ' + L.time.writing + ' minutes, ' + (L.writingLabel || L.writingWords) + ' words.</li>'
      + '<li>When time ends, the part closes. You can\'t go back to a finished part.</li>'
      + '<li>At the end you see your scores, the right answers and your weak points.</li></ul>'
      + '<p class="small mute">Use headphones. Turn the sound up.</p>'
      + '<button class="btn big" data-go="mockstart">Start</button></div>');
  }

  function mockStart() {
    newTest('mock');
    T.sections = [
      { sec: 'listening', title: 'Listening', min: L.time.listening, blocks: L.mock.listening.map(function (k) { return block(k); }) },
      { sec: 'reading', title: 'Reading', min: L.time.reading, blocks: L.mock.reading.map(function (k) { return block(k); }) },
      { sec: 'writing', title: 'Writing', min: L.time.writing, w: one(L.writing) }
    ];
    T.si = 0; runSection();
  }

  function runSection() {
    var sec = T.sections[T.si];
    if (sec.sec === 'writing') return writingScreen(sec);
    var n = 1, h = topBar((T.kind === 'mock' ? 'Mock · ' : '') + sec.title, sec.min ? '<span class="timer" id="tm"></span>' : '<button class="btn ghost" data-go="home" style="padding:6px 12px">Home</button>');
    sec.blocks.forEach(function (b) { h += blockHtml(b, n); n += b.items.length; });
    h += '<div class="foot"><div class="in">' + (T.kind === 'mock' ? '<button class="btn" data-go="finish">Finish ' + sec.title.toLowerCase() + '</button>' : '<button class="btn" data-go="check">Check answers</button>') + '</div></div>';
    screen(h);
    restoreAnswers(sec);
    if (sec.min) startTimer(sec.min, function () { finishSection(true); });
  }

  function startTimer(min, onEnd) {
    var end = Date.now() + min * 60000;
    function tick() {
      var left = Math.max(0, Math.round((end - Date.now()) / 1000)), el = document.getElementById('tm');
      if (el) { el.textContent = Math.floor(left / 60) + ':' + ('0' + left % 60).slice(-2); el.classList.toggle('low', left <= 120); }
      if (left <= 0) { stopTimer(); onEnd(); }
    }
    tick(); timer = setInterval(tick, 1000);
  }

  function unanswered(sec) {
    var c = 0; sec.blocks.forEach(function (b) { b.items.forEach(function (it) { var v = T.ans[it.id]; if (v == null || v === '') c++; }); }); return c;
  }

  function finishSection(timeUp) {
    var sec = T.sections[T.si];
    if (!timeUp && sec.blocks) { var u = unanswered(sec); if (u && !confirm(u + ' question(s) have no answer. Finish anyway?')) return; }
    if (sec.blocks) grade(sec);
    save();
    if (timeUp) alert('Time is up for ' + sec.title + '.');
    T.si++;
    if (T.si < T.sections.length) runSection(); else mockResults();
  }

  function count(sec) {
    return L.mock[sec].reduce(function (n, k) { var P = L.parts[k]; if (P.n) return n + P.n; var s0 = P.src[0]; return n + (s0.qs || s0.fields || s0.items || s0.answers || s0.ans).length; }, 0);
  }
  function practice(type, opt) {
    newTest('practice');
    var b = block(type, opt);
    T.sections = [{ sec: part(type).sec, title: (opt && opt.title) || partName(type), blocks: [b] }];
    T.again = function () { practice(type, opt); };
    runSection();
  }

  function checkPractice() {
    var sec = T.sections[0];
    if (T.checked) return;
    var u = unanswered(sec); if (u && !confirm(u + ' question(s) have no answer. Check anyway?')) return;
    stopAudio();
    var r = grade(sec); T.checked = true;
    S.log = (S.log || []).concat([{ k: sec.title, r: r.r, t: r.t, d: new Date().toLocaleDateString('en-GB') }]).slice(-60); save();
    showMarks(sec);
    var p = pct(r.r, r.t);
    var foot = $('.foot .in');
    foot.innerHTML = '<div style="flex:1;font-weight:700;align-self:center">' + r.r + ' / ' + r.t + ' · <span style="color:' + (p >= L.pass ? 'var(--ok)' : 'var(--bad)') + '">' + p + '%</span></div><button class="btn ghost" data-go="home">Home</button><button class="btn" data-go="again">Try new questions</button>';
  }

  function bar(p, pass) {
    var c = p >= 80 ? '' : p >= (pass || 65) ? ' mid' : ' low';
    return '<div class="bar"><i class="' + c.trim() + '" style="width:' + p + '%"></i>' + (pass ? '<span class="pass" style="left:' + pass + '%"></span>' : '') + '</div>';
  }

  function mockResults() {
    var Ls = T.sections[0].res, Rs = T.sections[1].res, W = T.sections[2];
    var lp = pct(Ls.r, Ls.t), rp = pct(Rs.r, Rs.t), both = Math.round((lp + rp) / 2);
    var wrong = {};
    [Ls, Rs].forEach(function (x) { for (var k in x.wrong) wrong[k] = (wrong[k] || 0) + x.wrong[k]; });
    var weak = Object.keys(wrong).sort(function (a, b) { return wrong[b] - wrong[a]; }).slice(0, 4);
    var d = new Date().toLocaleDateString('en-GB');
    T.kind = 'done';
    if (!T.logged) { T.logged = true; S.log = (S.log || []).concat([{ k: 'Mock exam', l: Ls.r + '/' + Ls.t, rd: Rs.r + '/' + Rs.t, r: Ls.r + Rs.r, t: Ls.t + Rs.t, d: d }]).slice(-60); save(); }
    T.report = (S.name || 'Student') + ' · ' + L.name + ' mock exam · ' + d + '\nListening ' + Ls.r + '/' + Ls.t + ' (' + lp + '%)\nReading ' + Rs.r + '/' + Rs.t + ' (' + rp + '%)\nWriting: ' + (W.words || 0) + ' words\nWeak points: ' + (weak.map(tagName).join(', ') || 'none');
    var h = topBar('Your results', '<button class="btn ghost" data-go="home" style="padding:6px 12px">Home</button>');
    h += '<div class="card"><div class="row" style="justify-content:space-between"><div><div class="mute small">Listening + Reading</div><div class="score">' + both + '%</div></div>'
      + '<span class="pill ' + (both >= L.pass ? 'ok">Pass level' : 'bad">Not yet') + '</span></div>'
      + '<p class="small mute" style="margin:6px 0 10px">The line on each bar is the pass mark (' + L.pass + '%).</p>'
      + '<div class="row" style="justify-content:space-between"><b>Listening</b><span>' + Ls.r + ' / ' + Ls.t + ' · ' + lp + '%</span></div>' + bar(lp, L.pass)
      + '<div class="row" style="justify-content:space-between;margin-top:10px"><b>Reading</b><span>' + Rs.r + ' / ' + Rs.t + ' · ' + rp + '%</span></div>' + bar(rp, L.pass)
      + '<div class="row" style="justify-content:space-between;margin-top:10px"><b>Writing</b><span>' + (W.words || 0) + ' words · your teacher marks it</span></div>'
      + '<div class="row" style="margin-top:12px"><button class="btn ghost" data-review="0">See Listening answers</button><button class="btn ghost" data-review="1">See Reading answers</button><button class="btn ghost" data-review="2">See Writing check</button></div></div>';
    h += '<div class="card"><h2>Practise these first</h2>' + (weak.length ? weak.map(function (t) { return '<div class="wp"><div><b>' + esc(tagName(t)) + '</b><div class="small mute">' + wrong[t] + ' wrong in this mock</div></div><div></div><button class="btn" data-drill="' + esc(t) + '" style="padding:8px">Practise</button></div>'; }).join('') : '<p>No mistakes. Excellent!</p>') + '</div>';
    h += '<div class="card"><button class="btn big ghost" data-go="copy">Copy my result for the teacher</button></div>';
    screen(h);
  }

  function review(i) {
    var sec = T.sections[i];
    if (sec.sec === 'writing') return writingCheck(sec, true);
    var n = 1, h = topBar(sec.title + ' · answers', '<button class="btn ghost" data-go="results" style="padding:6px 12px">Back</button>');
    T.kind = 'review';
    sec.blocks.forEach(function (b) { b.items.forEach(function (it) { if (it.dlg) T.audio[it.id].max = 99, T.audio[it.id].plays = 0; }); if (b.audio) { T.audio[b.audio].max = 99; T.audio[b.audio].plays = 0; } });
    sec.blocks.forEach(function (b) { h += blockHtml(b, n); n += b.items.length; });
    screen(h); restoreAnswers(sec); showMarks(sec);
  }

  // ---------- writing ----------
  function minW() { return Math.round(L.writingWords * 0.9); }
  function words(t) { return (t.trim().match(/[A-Za-z0-9'’]+/g) || []).length; }
  function writingScreen(sec) {
    var w = sec.w;
    var h = topBar((T.kind === 'mock' ? 'Mock · ' : '') + 'Writing', T.kind === 'mock' ? '<span class="timer" id="tm"></span>' : '<button class="btn ghost" data-go="home" style="padding:6px 12px">Home</button>');
    h += '<div class="card"><h3>' + esc(w.t) + ' Write ' + (L.writingLabel || L.writingWords) + ' words. Say:</h3><ul style="margin:4px 0 10px;padding-left:20px">' + w.b.map(function (x) { return '<li><b>' + esc(x) + '</b></li>'; }).join('') + '</ul>'
      + '<textarea id="wtxt" placeholder="Write here...">' + esc(sec.text || '') + '</textarea><div class="row small" style="justify-content:space-between;margin-top:6px"><span id="wc"></span><span class="mute">Aim: ' + L.writingWords + '–' + Math.round(L.writingWords * 1.25) + ' words</span></div>'
      + '<div style="margin-top:10px"><b class="small">Tick what you wrote about:</b>' + w.b.map(function (x, i) { return '<label class="check"><input type="checkbox" data-bul="' + i + '"' + (sec.ticks && sec.ticks[i] ? ' checked' : '') + '> ' + esc(x) + '</label>'; }).join('') + '</div></div>';
    if (T.kind !== 'mock') h += '<div class="card small"><label>Topic: <select id="wtopic" style="max-width:100%">' + L.writing.map(function (x, i) { return '<option value="' + i + '"' + (x === w ? ' selected' : '') + '>' + esc(x.t) + '</option>'; }).join('') + '</select></label></div>';
    h += '<div class="foot"><div class="in"><button class="btn" data-go="wdone">' + (T.kind === 'mock' ? 'Finish writing' : 'Check my writing') + '</button></div></div>';
    screen(h);
    var ta = $('#wtxt'), wc = $('#wc');
    function upd() { sec.text = ta.value; var n = words(ta.value); wc.innerHTML = 'Words: <b style="color:' + (n >= minW() ? 'var(--ok)' : 'var(--ink)') + '">' + n + '</b> / ' + (L.writingLabel || L.writingWords); }
    ta.addEventListener('input', upd); upd();
    sec.ticks = sec.ticks || [];
    $$('[data-bul]').forEach(function (c) { c.addEventListener('change', function () { sec.ticks[+c.getAttribute('data-bul')] = c.checked; }); });
    var tp = $('#wtopic'); if (tp) tp.addEventListener('change', function () { sec.w = L.writing[+tp.value]; sec.text = ''; sec.ticks = []; writingScreen(sec); });
    if (T.kind === 'mock') startTimer(sec.min, function () { wDone(true); });
  }
  function wDone(timeUp) {
    var sec = T.sections[T.si];
    sec.words = words(sec.text || '');
    if (T.kind === 'mock') {
      if (!timeUp && sec.words < minW() && !confirm('You have ' + sec.words + ' words. The task asks for ' + L.writingWords + '. Finish anyway?')) return;
      return finishSection(timeUp);
    }
    writingCheck(sec, false);
  }
  function writingCheck(sec, fromResults) {
    var t = (sec.text || '').trim(), n = words(t), w = sec.w;
    var sents = t.split(/[.!?]+\s+/).filter(Boolean);
    var noCap = sents.filter(function (s) { return /^[a-z]/.test(s); }).length;
    var lowI = (t.match(/(^|[^A-Za-z'])i([^A-Za-z'])/g) || []).length;
    var endOk = /[.!?]$/.test(t);
    var ticks = sec.ticks || [];
    var checks = [
      [n >= minW(), n + ' words' + (n >= minW() ? '' : ' (write at least ' + L.writingWords + ')')],
      [w.b.every(function (_, i) { return ticks[i]; }), 'All ' + w.b.length + ' points: ' + w.b.map(function (x, i) { return (ticks[i] ? '✓ ' : '✗ ') + x; }).join(' · ')],
      [noCap === 0, noCap ? noCap + ' sentence(s) start with a small letter' : 'Sentences start with a capital letter'],
      [lowI === 0, lowI ? 'Write "I" as a capital letter (' + lowI + ' time(s))' : '"I" is always capital'],
      [endOk, endOk ? 'Ends with a full stop' : 'Finish with a full stop ( . )']
    ];
    var h = topBar('Writing check', '<button class="btn ghost" data-go="' + (fromResults ? 'results' : 'home') + '" style="padding:6px 12px">' + (fromResults ? 'Back' : 'Home') + '</button>');
    h += '<div class="card"><h3>' + esc(w.t) + '</h3><div class="script" style="white-space:pre-wrap">' + (esc(t) || '<i>No text</i>') + '</div></div>';
    h += '<div class="card"><h3>Quick check</h3>' + checks.map(function (c) { return '<div class="check"><span style="color:' + (c[0] ? 'var(--ok)' : 'var(--bad)') + ';font-weight:700">' + (c[0] ? '✓' : '✗') + '</span><span>' + esc(c[1]) + '</span></div>'; }).join('')
      + '<p class="small mute" style="margin-bottom:0">The teacher marks 5 things (0–5 each): the task (all ' + w.b.length + ' points), organisation, grammar, vocabulary, linking words (' + esc(L.writingLink || 'and, but, because, then') + '). 1–2 mistakes is a top mark. 6 or more is a low mark.</p></div>';
    h += '<div class="card"><h3>Example answer</h3><div class="script" style="white-space:pre-wrap">' + esc(w.m) + '</div><p class="small mute" style="margin-bottom:0">' + words(w.m) + ' words. Look: one sentence for each point, plus and / because.</p></div>';
    if (!fromResults) h += '<div class="foot"><div class="in"><button class="btn ghost" data-go="writing">New topic</button><button class="btn" data-go="wagain">Try again</button></div></div>';
    if (!fromResults) { S.log = (S.log || []).concat([{ k: 'Writing', r: checks.filter(function (c) { return c[0]; }).length, t: 5, d: new Date().toLocaleDateString('en-GB') }]).slice(-60); save(); }
    screen(h);
  }
  function writingPractice() { newTest('practice'); T.sections = [{ sec: 'writing', title: 'Writing', w: one(L.writing) }]; T.si = 0; writingScreen(T.sections[0]); }

  // ---------- speaking ----------
  function sp1(n) {
    newTest('practice');
    n = n || 1;
    var p = L.speaking['p' + n], first = n === 1 ? p.slice(0, 2) : [], rest = pick(n === 1 ? p.slice(2) : p, 6);
    T.sp = { n: n, qs: first.concat(rest), i: 0, show: false };
    sp1Render(false);
  }
  function sp1Render(auto) {
    var s = T.sp, q = s.qs[s.i];
    var h = topBar('Speaking ' + s.n + ' · ' + (s.i + 1) + ' of ' + s.qs.length, '<button class="btn ghost" data-go="home" style="padding:6px 12px">Home</button>');
    h += '<div class="card" style="text-align:center"><div class="big-emoji">🧑‍🏫</div><p class="mute small">The examiner asks you. Listen and answer out loud.</p>'
      + '<button class="play" data-go="sp1say">▶ Ask me</button>'
      + '<p id="sp1q" style="font-size:20px;font-weight:700;min-height:30px;margin:14px 0 6px">' + (s.show ? esc(q) : '') + '</p>'
      + (s.show ? '' : '<a class="link small" data-go="sp1show">Show the question</a>')
      + '<div style="margin-top:14px">' + bar(0) + '<div class="small mute" id="sp1t">Answer in 20 seconds</div></div></div>'
      + '<div class="card small"><b>Tips:</b> ' + (L.speaking.p1tip || 'Answer in a full sentence. Add one more thing: <i>"I get up at nine. Then I have breakfast with my family."</i>') + ' If you don\'t understand, say <i>"Sorry, can you say that again?"</i></div>'
      + '<div class="foot"><div class="in"><button class="btn" data-go="sp1next">' + (s.i < s.qs.length - 1 ? 'Next question' : 'Finish') + '</button></div></div>';
    screen(h);
    if (auto) sp1Say();
  }
  function sp1Say() {
    var s = T.sp;
    say(s.qs[s.i], function () {
      var t0 = Date.now(), el = $('.bar i'), lab = $('#sp1t');
      stopTimer();
      timer = setInterval(function () {
        var p = Math.min(100, (Date.now() - t0) / 200);
        if (el) el.style.width = p + '%';
        if (lab) lab.textContent = p >= 100 ? 'Time! Next question.' : 'Answer now...';
        if (p >= 100) stopTimer();
      }, 200);
    });
  }

  // talk task: pictures or a photo, speak for N seconds, then examiner questions
  function talk(n) {
    newTest('practice');
    var list = L.speaking['p' + n], last = T0[n];
    var pool = list.length > 1 ? list.filter(function (x) { return x !== last; }) : list;
    var task = one(pool); T0[n] = task;
    T.tk = { n: n, task: task };
    var h = topBar('Speaking ' + n + ' · ' + L.speaking['p' + n + 'name'], '<button class="btn ghost" data-go="home" style="padding:6px 12px">Home</button>');
    h += '<div class="card"><h3>' + esc(task.title) + '</h3><p style="margin:0 0 8px">' + esc(task.say) + '</p><button class="play" data-go="tksay">▶ Listen to the examiner</button>'
      + '<div class="scene">' + task.scene.map(function (x) { return '<div>' + x[0] + '<small>' + esc(x[1]) + '</small></div>'; }).join('') + '</div>'
      + '<div style="margin-top:6px">' + bar(0) + '<div class="small mute" id="tkt">Talk for about ' + fmtSec(task.time) + '</div></div>'
      + '<button class="btn" data-go="tkgo" style="margin-top:8px;width:100%">Start talking</button></div>';
    if (task.backups) h += '<div class="card small"><b>If you stop, talk about:</b><ul style="margin:4px 0 0;padding-left:20px">' + task.backups.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
    if (task.phrases) h += '<div class="card small"><b>Useful phrases</b><div>' + task.phrases.map(function (x) { return '<span class="phr">' + esc(x) + '</span>'; }).join('') + '</div></div>';
    if (task.follow) h += '<div class="card"><h3>Then the examiner asks:</h3>' + task.follow.map(function (q, i) {
      return '<div class="q"><button class="play" data-tkq="' + i + '" style="padding:6px 12px">▶ Question ' + (i + 1) + '</button> <a class="link small" data-tks="' + i + '">show</a><div id="tkq' + i + '" hidden style="margin-top:4px;font-weight:600">' + esc(q) + '</div></div>';
    }).join('') + '<p class="small mute" style="margin-bottom:0">Answer each one in 2–3 sentences. Give a reason: <i>because…</i></p></div>';
    if (task.model) h += '<div class="card"><details><summary><b>Example answer</b></summary><div class="script" style="white-space:pre-wrap;margin-top:8px">' + esc(task.model) + '</div></details></div>';
    h += '<div class="foot"><div class="in"><button class="btn ghost" data-go="home">Home</button><button class="btn" data-go="sp' + n + '">New task</button></div></div>';
    screen(h);
  }
  var T0 = {};
  function fmtSec(s) { return s >= 60 ? (s / 60) + ' minute' + (s > 60 ? 's' : '') : s + ' seconds'; }
  function tkGo() {
    var task = T.tk.task, t0 = Date.now(), el = $('.bar i'), lab = $('#tkt');
    stopTimer(); stopAudio();
    timer = setInterval(function () {
      var p = Math.min(100, (Date.now() - t0) / (task.time * 10));
      if (el) el.style.width = p + '%';
      if (lab) lab.textContent = p >= 100 ? 'Time! Now answer the examiner\'s questions.' : 'Talking... ' + Math.ceil(task.time - (Date.now() - t0) / 1000) + ' s';
      if (p >= 100) stopTimer();
    }, 250);
  }
  function sp2() {
    if (L.speaking.p2type === 'talk') return talk(2);
    newTest('practice');
    var set = one(L.speaking.p2);
    T.sp2 = { set: set, step: 1, got: {}, tries: {}, asked: 0 };
    sp2Render();
  }
  function infoTable(person, fill, rows) {
    return '<table class="tbl">' + rows.map(function (k) { var v = fill ? fill(k) : person.info[k]; return '<tr><td>' + esc(k) + '</td><td>' + v + '</td></tr>'; }).join('') + '</table>';
  }
  function sp2Render() {
    var z = T.sp2, set = z.set, rows = Object.keys(set.a.info);
    var h = topBar('Speaking 2 · ' + set.title, '<button class="btn ghost" data-go="home" style="padding:6px 12px">Home</button>');
    if (z.step === 1) {
      h += '<div class="card"><h3>Step 1: You ask.</h3><p class="small mute" style="margin-top:0">Your partner knows about <b>' + esc(set.a.who) + '</b>. Choose the right question. Then listen to the answer.</p>'
        + '<div class="big-emoji">' + set.a.pic + '</div><p style="text-align:center;margin:0"><b>' + esc(set.a.who) + '</b></p>'
        + infoTable(set.a, function (k) { return z.got[k] ? '<b style="color:var(--ok)">' + esc(set.a.info[k]) + '</b>' : '?'; }, rows) + '</div>';
      var k = rows.filter(function (r) { return !z.got[r]; })[0];
      if (k) {
        z.cur = k; z.opts = z.opts && z.opts.k === k ? z.opts : { k: k, list: shuffle(set.ask[k]) };
        h += '<div class="card"><b>' + esc(k) + ' — what do you ask?</b><div class="opts">' + z.opts.list.map(function (o) { return '<button class="opt" data-sp2="' + esc(o) + '">' + esc(o) + '</button>'; }).join('') + '</div><div class="fb small" id="sp2fb"></div></div>';
      } else {
        h += '<div class="card"><b>Good! You asked all the questions.</b> First try right: ' + rows.filter(function (r) { return !z.tries[r]; }).length + ' / ' + rows.length + '</div>';
        h += '<div class="foot"><div class="in"><button class="btn" data-go="sp2step2">Step 2: You answer</button></div></div>';
      }
    } else {
      var q = rows[z.asked];
      h += '<div class="card"><h3>Step 2: You answer.</h3><p class="small mute" style="margin-top:0">Now your partner asks you about <b>' + esc(set.b.who) + '</b>. Look at your information and answer out loud.</p>'
        + '<div class="big-emoji">' + set.b.pic + '</div>' + infoTable(set.b, null, rows) + '</div>';
      if (q) {
        h += '<div class="card" style="text-align:center"><button class="play" data-go="sp2ask">▶ Listen to the question</button><p id="sp2q" style="font-weight:700;font-size:19px;min-height:28px"></p><a class="link small" data-go="sp2show">Show the question</a></div>'
          + '<div class="foot"><div class="in"><button class="btn" data-go="sp2next">Next</button></div></div>';
      } else {
        h += '<div class="card"><b>Done!</b> In the exam, give short answers: <i>"He\'s seven." "Chocolate."</i> Then ask your partner the same questions.</div>'
          + '<div class="foot"><div class="in"><button class="btn ghost" data-go="home">Home</button><button class="btn" data-go="sp2">New pictures</button></div></div>';
      }
    }
    screen(h);
  }
  function sp2Pick(o) {
    var z = T.sp2, k = z.cur, right = z.set.ask[k][0];
    var fb = $('#sp2fb');
    if (o === right) {
      var s = S.tags.questions || [0, 0]; s[0] += z.tries[k] ? 0 : 1; s[1] += 1; S.tags.questions = s; save();
      z.got[k] = true;
      sp2Render();
      say(o, function () { setTimeout(function () { say(String(z.set.a.info[k])); }, 200); });
    } else {
      z.tries[k] = (z.tries[k] || 0) + 1;
      $$('[data-sp2]').forEach(function (b) { if (b.getAttribute('data-sp2') === o) { b.classList.add('bad'); b.disabled = true; } });
      if (fb) fb.innerHTML = '<span style="color:var(--bad)">Not quite. Look at the word order. Try again.</span>';
    }
  }

  // ---------- weak points ----------
  function weak() {
    var tags = Object.keys(S.tags || {}).filter(function (t) { return S.tags[t][1] > 0; });
    tags.sort(function (a, b) { return pct(S.tags[a][0], S.tags[a][1]) - pct(S.tags[b][0], S.tags[b][1]); });
    var h = topBar('My weak points', '<button class="btn ghost" data-go="home" style="padding:6px 12px">Home</button>');
    if (!tags.length) h += '<div class="card">No answers yet. Do a mock exam or practise a part first.</div>';
    else h += '<div class="card"><p class="small mute" style="margin-top:0">From all your answers. Red and yellow first. The line is the pass mark.</p>' + tags.map(function (t) {
      var s = S.tags[t], p = pct(s[0], s[1]);
      return '<div class="wp"><div><b>' + esc(tagName(t)) + '</b><div class="small mute">' + s[0] + ' / ' + s[1] + ' right</div></div><div>' + bar(p, L.pass) + '<div class="small" style="text-align:right">' + p + '%</div></div>'
        + (drillItems(t).length || PART[t] ? '<button class="btn' + (p >= 80 ? ' ghost' : '') + '" data-drill="' + esc(t) + '" style="padding:8px">Practise</button>' : '<span></span>') + '</div>';
    }).join('') + '</div>';
    var log = (S.log || []).slice(-10).reverse();
    if (log.length) h += '<div class="card"><h3>Recent practice</h3>' + log.map(function (x) { return '<div class="small" style="display:flex;justify-content:space-between;border-top:1px solid var(--line);padding:5px 0"><span>' + esc(x.k) + '</span><span>' + x.r + ' / ' + x.t + ' · ' + esc(x.d) + '</span></div>'; }).join('') + '</div>';
    if (tags.length) h += '<div class="card"><button class="btn ghost" data-go="reset">Clear my results</button></div>';
    screen(h);
  }
  function drillItems(tag) {
    var all = L.grammar.concat(L.vocab || []); Object.keys(L.parts).forEach(function (k) { if (L.parts[k].type === 'replies') all = all.concat(L.parts[k].src); });
    return all.filter(function (x) { return x.tag === tag; });
  }
  var PART = {};
  function drill(tag) {
    var items = drillItems(tag);
    if (!items.length) return PART[tag] ? practice(PART[tag]) : null;
    practice('g', { items: pick(items, 8), title: 'Practise: ' + tagName(tag) });
  }

  // ---------- events ----------
  app.addEventListener('click', function (e) {
    var el = e.target.closest('[data-go],[data-pick],[data-play],[data-prac],[data-review],[data-drill],[data-sp2],[data-tkq],[data-tks]');
    if (!el || el.disabled) return;
    var go = el.getAttribute('data-go');
    if (el.hasAttribute('data-pick')) {
      if (T.checked || T.kind === 'review') return;
      var id = el.getAttribute('data-pick');
      T.ans[id] = el.getAttribute('data-v');
      $$('[data-pick="' + id + '"]').forEach(function (o) { o.classList.toggle('sel', o === el); });
      return;
    }
    if (el.hasAttribute('data-play')) {
      var aid = el.getAttribute('data-play'), a = T.audio[aid];
      if (a.on) { stopAudio(); return; }
      if (a.plays >= a.max) return;
      Object.keys(T.audio).forEach(function (k) { if (T.audio[k].on) { T.audio[k].on = false; refreshPlay(k); } });
      a.plays++; a.on = true; refreshPlay(aid);
      speak(a.lines, function () { a.on = false; refreshPlay(aid); });
      return;
    }
    if (el.hasAttribute('data-prac')) return practice(el.getAttribute('data-prac'));
    if (el.hasAttribute('data-review')) return review(+el.getAttribute('data-review'));
    if (el.hasAttribute('data-drill')) return drill(el.getAttribute('data-drill'));
    if (el.hasAttribute('data-sp2')) return sp2Pick(el.getAttribute('data-sp2'));
    if (el.hasAttribute('data-tkq')) { stopTimer(); return say(T.tk.task.follow[+el.getAttribute('data-tkq')]); }
    if (el.hasAttribute('data-tks')) { var qd = $('#tkq' + el.getAttribute('data-tks')); if (qd) qd.hidden = false; el.remove(); return; }
    switch (go) {
      case 'home': if (T && T.kind === 'mock' && !confirm('Leave the mock exam? Your answers will be lost.')) return; return home();
      case 'mockintro': return mockIntro();
      case 'mockstart': return mockStart();
      case 'finish': return finishSection(false);
      case 'check': return checkPractice();
      case 'again': return T.again();
      case 'results': return mockResults();
      case 'copy': return copyReport();
      case 'writing': return writingPractice();
      case 'wdone': return wDone(false);
      case 'wagain': var w = T.sections[0]; w.text = ''; w.ticks = []; return writingScreen(w);
      case 'sp1': return sp1(1);
      case 'sp1say': return sp1Say();
      case 'sp1show': T.sp.show = true; var qe = $('#sp1q'); if (qe) qe.textContent = T.sp.qs[T.sp.i]; el.remove(); return;
      case 'sp1next': if (T.sp.i < T.sp.qs.length - 1) { T.sp.i++; T.sp.show = false; return sp1Render(true); } return home();
      case 'sp2': return sp2();
      case 'sp3': return L.speaking.p3type === 'qs' ? sp1(3) : talk(3);
      case 'tksay': stopTimer(); return say(T.tk.task.say);
      case 'tkgo': return tkGo();
      case 'sp2step2': T.sp2.step = 2; T.sp2.asked = 0; return sp2Render();
      case 'sp2ask': var z = T.sp2, k = Object.keys(z.set.b.info)[z.asked]; return say(z.set.askB[k]);
      case 'sp2show': var z2 = T.sp2, k2 = Object.keys(z2.set.b.info)[z2.asked]; $('#sp2q').textContent = z2.set.askB[k2]; return;
      case 'sp2next': T.sp2.asked++; return sp2Render();
      case 'weak': return weak();
      case 'reset': if (confirm('Clear all your results on this phone?')) { S.tags = {}; S.log = []; save(); weak(); } return;
    }
  });
  app.addEventListener('input', function (e) {
    var g = e.target.getAttribute && e.target.getAttribute('data-gap');
    if (g && T) T.ans[g] = e.target.value;
  });
  app.addEventListener('change', function (e) {
    var l = e.target.getAttribute && e.target.getAttribute('data-let');
    if (l && T) T.ans[l] = e.target.value;
  });
  window.addEventListener('beforeunload', function (e) { if (T && T.kind === 'mock') { e.preventDefault(); e.returnValue = ''; } });

  function copyReport() {
    var txt = T.report || '';
    function ok() { alert('Copied. Paste it in Telegram to your teacher.'); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, function () { prompt('Copy this:', txt); });
    else prompt('Copy this:', txt);
  }

  window.startApp = function () {
    if (L) return;
    L = window.LEVEL;
    PART = L.drillPart || {};
    document.title = 'Final Exam Practice · ' + L.name;
    KEY = 'examprep-' + L.id;
    S = load(); S.tags = S.tags || {}; S.log = S.log || [];
    home();
  };
  if (window.__lvReady) window.startApp();
})();
