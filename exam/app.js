// Final exam practice: the exam's task types, timed mocks, practice by part,
// and weak points from every answer. One level file (beginner.js, ...) holds the content.
(function () {
  var ic = window.ic;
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
  function tagName(t) {
    var m = /^u(\d+)([gv])$/.exec(t);
    if (m) { var u = unitById(+m[1]); return 'Unit ' + m[1] + (m[2] === 'g' ? ' grammar: ' : ' words: ') + (u ? (m[2] === 'g' ? u.g : u.v) : ''); }
    m = /^w(\d+)-(\d+)$/.exec(t); if (m) return 'Words from Units ' + m[1] + '–' + m[2];
    return (L.tags && L.tags[t]) || t;
  }
  function unitById(n) { return (L.units || []).filter(function (u) { return u.u === n; })[0]; }
  var UI = {};
  function unitItems(n) {
    if (UI[n]) return UI[n];
    var u = unitById(n); if (!u) return [];
    return (UI[n] = u.q.trim().split('\n').map(function (l) { var x = l.split('|'); return { q: x[1], opts: x.slice(2), a: 0, tag: 'u' + n + x[0] }; }));
  }
  function allUnitItems() { return (L.units || []).reduce(function (a, u) { return a.concat(unitItems(u.u)); }, []); }
  // what kind of weak point a tag is: g = grammar, v = words, s = exam skill, p = writing/speaking marks
  var SKILL = ['detail', 'gist', 'numbers', 'signs', 'not given', 'story'], VOCT = ['vocab', 'places', 'food', 'time', 'spelling', 'replies'];
  function tagKind(t) {
    if (/^(Writing|Speaking): /.test(t)) return 'p';
    if (/^w\d|^u\d+v$/.test(t) || VOCT.indexOf(t) >= 0) return 'v';
    if (SKILL.indexOf(t) >= 0) return 's';
    return 'g';
  }
  function tagUnits(t) { var m = /^u(\d+)[gv]$/.exec(t); if (m) return [+m[1]]; m = /^w(\d+)-(\d+)$/.exec(t); return m ? [+m[1], +m[2]] : []; }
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
  var IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  function stopAudio() {
    // only stop when something is playing: on iPhone, stopping right before speaking can silence the new speech
    if (hasTTS && (speechSynthesis.speaking || speechSynthesis.pending)) speechSynthesis.cancel();
    var p = playing; playing = null; if (p && p.done) p.done();
  }
  function ttsWarn(on) {
    var n = document.getElementById('ttswarn');
    if (!on) { if (n) n.remove(); return; }
    if (n) return;
    n = document.createElement('div'); n.id = 'ttswarn'; n.className = 'note noi18n'; n.style.cssText = 'position:fixed;left:10px;right:10px;bottom:76px;z-index:9';
    n.innerHTML = ic('mute') + ' ' + tx({ en: 'Your phone did not play the voice. ' + (IOS ? 'Flip the silent switch on the side of the iPhone off, turn the volume up and tap Play again.' : 'Turn the volume up and tap Play again.') + ' If it still does not work, open the link in another browser (Chrome).',
      uz: "Telefoningiz ovozni o'ynatmadi. " + (IOS ? "iPhone yon tomonidagi ovozsiz rejim tugmasini o'chiring, ovozni baland qiling va Play'ni yana bosing." : "Ovozni baland qiling va Play'ni yana bosing.") + " Baribir ishlamasa, havolani boshqa brauzerda (Chrome) oching.",
      ru: 'Телефон не воспроизвёл голос. ' + (IOS ? 'Выключите беззвучный режим переключателем сбоку iPhone, прибавьте громкость и снова нажмите Play.' : 'Прибавьте громкость и снова нажмите Play.') + ' Если не помогло, откройте ссылку в другом браузере (Chrome).' })
      + ' <a class="link" onclick="this.parentNode.remove()">OK</a>';
    document.body.appendChild(n);
  }
  function speak(lines, done) {
    stopAudio();
    if (!hasTTS) { if (done) done(); return; }
    if (!voices.length) getVoices();
    try { speechSynthesis.resume(); } catch (e) {}
    var vs = voicePair(), tok = { done: done }, i = 0;
    playing = tok; keep = [];
    next();
    function next() {
      if (playing !== tok) return;
      if (i >= lines.length) { playing = null; if (done) done(); return; }
      var ln = lines[i++], who = ln[0] === 'A' ? 0 : 1;
      var u = new SpeechSynthesisUtterance(ln[1]);
      // iPhone lists voices that are not downloaded and then plays nothing: there, only the language is set
      if (!IOS && vs[who]) { u.voice = vs[who]; u.lang = vs[who].lang; } else u.lang = 'en-GB';
      u.rate = IOS ? 0.9 : 0.85;
      u.pitch = IOS || vs[0] === vs[1] ? (who ? 1.3 : 0.85) : 1;
      var started = false, first = i === 1;
      u.onstart = function () { started = true; ttsWarn(false); };
      u.onend = function () { started = true; setTimeout(next, 450); };
      u.onerror = function (e) { if (first && !started && e && /interrupted|canceled/.test(e.error)) return; started = true; setTimeout(next, 450); };
      keep.push(u);
      speechSynthesis.speak(u);
      if (first) {
        // some phones drop a line spoken right after stopping: try it once more, then tell the student
        setTimeout(function () { if (!started && playing === tok && !speechSynthesis.speaking) { keep.push(u); speechSynthesis.speak(u); } }, 700);
        setTimeout(function () { if (!started && playing === tok) ttsWarn(true); }, 2500);
      }
    }
  }
  function say(text, done) { speak([['A', text]], done); }

  function playBtn(id) {
    var a = T.audio[id], left = a.max - a.plays;
    var lbl = a.on ? ic('stop') + ' Stop' : (a.max > 50 ? ic('play') + ' Play' : (left > 0 ? ic('play') + ' Play (' + left + ' left)' : 'No plays left'));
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
  // Full practice tests of one skill, in order: the school's sample, then the extra tests (tg.js), then imported packs.
  function fullTests(sec) {
    var out = sec === 'listening' && L.real ? ['real'] : [];
    tgt().forEach(function (t, i) { if ((t.sec || 'listening') === sec) out.push('tg:' + i); });
    PACKT.forEach(function (t, i) { if ((t.sec || 'listening') === sec) out.push('pack:' + i); });
    return out;
  }
  function testNo(key, sec) { return fullTests(sec).indexOf(key) + 1; }
  function testSrc(key) { return key === 'real' ? L.real[0] : /^tg:/.test(key) ? tgt()[+key.slice(3)] : PACKT[+key.slice(5)]; }
  function testShort(key) { var t = testSrc(key), sec = key === 'real' ? 'listening' : t.sec || 'listening', n = t.sections.reduce(function (a, x) { return a + x.items.length; }, 0);
    return (sec === 'listening' ? 'real audio, ' : '') + n + ' questions'; }
  function part(key) {
    if (key === 'g') return { sec: 'reading', type: 'grammar', name: 'Grammar check', short: 'Units 1–20', instr: 'Choose the correct answer.' };
    if (key === 'real') return { sec: 'listening', type: 'real', name: 'Listening test ' + (testNo('real', 'listening') || 1), short: 'real audio', instr: 'Real recorded audio, like the exam. It plays straight through and every recording is said twice.' };
    if (/^tg:/.test(key)) { var tt = tgt()[+key.slice(3)]; var ts = tt.sec || 'listening'; return { sec: ts, type: 'real', name: (ts === 'reading' ? 'Reading' : 'Listening') + ' test ' + testNo(key, ts), short: ts === 'reading' ? 'full test' : 'real audio', instr: '' }; }
    if (/^pack:/.test(key)) { var pk = PACKT[+key.slice(5)], ps = pk.sec || 'listening'; return { sec: ps, type: 'real', name: (ps === 'reading' ? 'Reading' : 'Listening') + ' test ' + testNo(key, ps), short: ps === 'reading' ? 'full test' : 'real audio', instr: '' }; }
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
    if (t === 'real') {
      src = key === 'real' ? L.real[0] : /^tg:/.test(key) ? tgt()[+key.slice(3)] : PACKT[+key.slice(5)]; b.real = src; b.heads = {};
      src.sections.forEach(function (sc) {
        b.heads[b.items.length] = sc;
        sc.items.forEach(function (x) {
          if (x.accept) b.items.push({ id: uid(), kind: 'gap', q: x.q, accept: x.accept, tag: x.tag });
          else if (x.tf != null) b.items.push({ id: uid(), kind: 'tf', q: x.q, a: x.tf, tag: x.tag });
          else if (x.img || x.n) b.items.push(mcq(x.q, 'ABCDEFGH'.slice(0, x.n || 4).split('').map(function (l) { return x.n > 4 || x.let ? l : 'Picture ' + l; }), x.a, x.tag, { img: x.img, abcd: 1 }, true));
          else b.items.push(mcq(x.q, x.opts, x.a, x.tag, null, true));
        });
      });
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
      if (it.img) h += '<img class="strip" src="' + it.img + '" alt="">';
      if (it.sign) h += '<div class="sign">' + esc(it.sign).replace(/\n/g, '<br>') + '</div>';
      if (it.who) h += '<div class="mute small" style="margin-top:4px">' + it.who + ':</div>';
      if (it.abcd) h += '<div class="abcd">' + it.opts.map(function (o, i) { return '<button class="opt" data-pick="' + it.id + '" data-v="' + i + '"><span class="l">' + LET(i) + '</span></button>'; }).join('') + '</div>';
      else if (it.kind === 'mcq') h += '<div class="opts">' + it.opts.map(function (o, i) { return '<button class="opt" data-pick="' + it.id + '" data-v="' + i + '"><span class="l">' + LET(i) + '</span>' + esc(o) + '</button>'; }).join('') + '</div>';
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
    if (b.text) h += '<div class="pass">' + '<div class="pbar noi18n"><span>' + ic('book') + ' ' + tx({ en: 'Text', uz: 'Matn', ru: 'Текст' }) + '</span><button class="pbtn" data-go="psize">' + tx({ en: 'Bigger', uz: 'Kattaroq', ru: 'Больше' }) + '</button></div>' + '<div class="pin"><div class="text">' + b.text.map(function (p) { return '<p>' + (p[0] ? '<b>' + esc(p[0]) + ':</b> ' : '') + esc(p[1]) + '</p>'; }).join('') + '</div></div></div>';
    if (b.type === 'cloze-mcq') {
      var cz = esc(b.cloze);
      b.items.forEach(function (it, i) { cz = cz.replace('(' + (i + 1) + ')', '<b>(' + (start + i) + ') ……</b>'); });
      h += '<div class="pass">' + '<div class="pbar noi18n"><span>' + ic('book') + ' ' + tx({ en: 'Text', uz: 'Matn', ru: 'Текст' }) + '</span><button class="pbtn" data-go="psize">' + tx({ en: 'Bigger', uz: 'Kattaroq', ru: 'Больше' }) + '</button></div>' + '<div class="pin"><div class="text"><p>' + cz + '</p></div></div></div>';
    }
    if (b.type === 'gapped') {
      var gt = b.gtext.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
      b.items.forEach(function (it, i) {
        gt = gt.replace('(' + (i + 1) + ')', '<b>(' + (start + i) + ')</b> <select class="let" data-let="' + it.id + '"><option value="">?</option>' + it.choices.map(function (c) { return '<option>' + c + '</option>'; }).join('') + '</select><span class="fix" data-fix="' + it.id + '"></span>');
      });
      h += '<div class="pass">' + '<div class="pbar noi18n"><span>' + ic('book') + ' ' + tx({ en: 'Text', uz: 'Matn', ru: 'Текст' }) + '</span><button class="pbtn" data-go="psize">' + tx({ en: 'Bigger', uz: 'Kattaroq', ru: 'Больше' }) + '</button></div>' + '<div class="pin"><div class="text">' + b.sents.map(function (x, i) { return '<p><b>' + LET(i) + '</b> ' + esc(x) + '</p>'; }).join('') + '</div></div></div><div class="text">' + gt + '</div>';
      if (b.audio) h += scriptHtml(b.audio);
      return h + '</div>';
    }
    if (b.type === 'real') {
      var R = b.real, mock = T.kind === 'mock';
      var PG = (window.PAPER_PAGES || {})[R.paper], shown = {};
      if (R.paper && !PG) h += '<a class="btn ghost" style="display:block;text-align:center;text-decoration:none;margin:0 0 8px" href="' + esc(R.paper) + '" target="_blank" rel="noopener">' + ic('file') + '' + tx({ en: 'Open the question paper', uz: 'Savollar varag\'ini ochish', ru: 'Открыть задания' }) + (R.paperNote ? ' (' + esc(R.paperNote) + ')' : '') + ' ' + ic('ext') + '</a>';
      if (R.tgAudio) h += '<a class="btn" style="display:block;text-align:center;text-decoration:none;margin:0 0 8px" href="' + esc(R.tgAudio) + '" target="_blank" rel="noopener">' + ic('play') + '' + tx({ en: 'Play the audio in Telegram', uz: 'Audioni Telegramda tinglash', ru: 'Слушать аудио в Telegram' }) + ' ' + ic('ext') + '</a>';
      if (R.file) h += '<audio id="realau" controls preload="metadata" src="' + R.file + '" style="width:100%"' + (mock ? ' controlslist="nodownload noplaybackrate"' : '') + '></audio>'
        + (mock ? '<p class="small mute" style="margin:4px 0 10px">Press play once and don\'t stop it, like in the exam.</p>'
          : !(R.marks && R.marks.length) ? '<p class="small mute" style="margin:4px 0 10px">Use the bar to go back and listen again.</p>' : '<div class="row small" style="gap:6px;margin:6px 0 10px"><span>Go to:</span>' + R.marks.map(function (m) { return '<button class="chip" data-seek="' + m[1] + '">' + esc(m[0]) + '</button>'; }).join('') + '</div>');
      var k = 0;
      R.sections.forEach(function (sc) {
        var pn = (sc.instr.match(/^Parts? (\d+)/) || [])[1], pp = PG && pn && !shown[pn] && (sc.items.length || sc.key) ? PG.parts[pn] || [] : [];
        if (pn) shown[pn] = 1;
        h += (pp.length ? '<div class="rpart">' : '') + '<p style="margin:14px 0 6px"><b>' + esc(sc.instr) + '</b></p>'
          + (pp.length ? '<div class="pass">' + '<div class="pbar noi18n"><span>' + ic('book') + ' ' + tx({ en: 'Text', uz: 'Matn', ru: 'Текст' }) + '</span><button class="pbtn" data-go="psize">' + tx({ en: 'Bigger', uz: 'Kattaroq', ru: 'Больше' }) + '</button></div>' + '<div class="pin">' + pp.map(function (n) { return '<div class="ppg"><img loading="lazy" data-zoom src="' + PG.dir + n + '.jpg" alt="Question paper, page ' + n + '"></div>'; }).join('') + '</div></div>'
            + '<p class="ppn noi18n">' + tx({ en: 'Tap a page to zoom in. Answer below.', uz: "Kattalashtirish uchun sahifani bosing. Javoblar pastda.", ru: 'Нажмите на страницу, чтобы увеличить. Ответы ниже.' }) + '</p>' : '')
          + (sc.title ? '<p style="margin:0 0 6px"><b>' + esc(sc.title) + '</b></p>' : '')
          + (sc.tg ? '<a class="btn" style="display:block;text-align:center;text-decoration:none;margin:4px 0 6px" href="' + esc(sc.tg) + '" target="_blank" rel="noopener">' + ic('play') + '' + tx({ en: 'Play the audio in Telegram', uz: 'Audioni Telegramda tinglash', ru: 'Слушать аудио в Telegram' }) + ' ' + ic('ext') + '</a>' : '')
          + (sc.paper ? '<a class="btn ghost" style="display:block;text-align:center;text-decoration:none;margin:0 0 8px" href="' + esc(sc.paper) + '" target="_blank" rel="noopener">' + ic('file') + '' + tx({ en: 'Open the questions in Telegram', uz: 'Savollarni Telegramda ochish', ru: 'Открыть задания в Telegram' }) + ' ' + ic('ext') + '</a>' : '')
          + (sc.audio ? '<audio controls preload="metadata" src="' + sc.audio + '" style="width:100%;margin:4px 0 8px"></audio>' : '')
          + (sc.img ? '<img class="strip" src="' + sc.img + '" alt="">' : '') + (sc.imgs ? sc.imgs.map(function (x) { return '<img class="strip" style="max-width:100%" src="' + x + '" alt="">'; }).join('') : '')
          + (sc.example ? '<p class="small mute" style="margin:0 0 4px">' + esc(sc.example) + '</p>' : '');
        sc.items.forEach(function () { h += itemHtml(b.items[k], start + k); k++; });
        if (pp.length) h += '</div>';
        if (sc.key || sc.keyImg) h += '<details class="card" style="margin:8px 0"><summary><b>Answers (check yourself)</b></summary>' + (sc.key ? '<p class="small">' + esc(sc.key) + '</p>' : '') + (sc.keyImg ? '<img class="strip" style="max-width:100%" src="' + sc.keyImg + '" alt="">' : '') + '</details>';
      });
      return h + '</div>';
    }
    if (b.type === 'story-box') {
      h += '<div class="pass">' + '<div class="pbar noi18n"><span>' + ic('book') + ' ' + tx({ en: 'Text', uz: 'Matn', ru: 'Текст' }) + '</span><button class="pbtn" data-go="psize">' + tx({ en: 'Bigger', uz: 'Kattaroq', ru: 'Больше' }) + '</button></div>' + '<div class="pin"><div class="big-emoji" style="font-size:30px;letter-spacing:6px">' + esc(b.pics) + '</div><div class="box">' + b.box.map(esc).join(', ') + '</div></div></div>';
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
  // the score only, without saving anything (for checking again after fixing answers)
  function tally(sec) { var r = 0, t = 0; sec.blocks.forEach(function (b) { b.items.forEach(function (it) { t++; if (isRight(it)) r++; }); }); return { r: r, t: t }; }
  function grade(sec) {
    var r = 0, t = 0, wrong = {};
    sec.blocks.forEach(function (b) { b.items.forEach(function (it) {
      var ok = isRight(it); t++; if (ok) r++; else wrong[it.tag] = (wrong[it.tag] || 0) + 1;
      mistNote(b, it, ok);
      var s = S.tags[it.tag] || [0, 0]; s[0] += ok ? 1 : 0; s[1] += 1; S.tags[it.tag] = s;
    }); });
    sec.res = { r: r, t: t, wrong: wrong };
    return sec.res;
  }
  // The mistake bank: grammar, word and reply questions answered wrong come back in "Fix your mistakes"
  // until they are answered right.
  function mistNote(b, it, ok) {
    if (['grammar', 'vocab', 'replies'].indexOf(b.type) < 0 || it.kind !== 'mcq' || !it.q) return;
    var M = S.mist = S.mist || [], i = -1;
    M.forEach(function (x, j) { if (x.q === it.q) i = j; });
    if (ok) { if (i >= 0) M.splice(i, 1); return; }
    if (i < 0) { M.push({ q: it.q, opts: it.opts.slice(), a: it.a, tag: it.tag }); if (M.length > 40) M.shift(); }
  }
  // soft: practice after Check: mark each answer right or wrong, show no answers, leave the wrong ones open to fix
  function clearMarks(id) {
    $$('[data-pick="' + id + '"]').forEach(function (el) { el.classList.remove('ok', 'bad'); });
    var el = $('[data-gap="' + id + '"]') || $('[data-let="' + id + '"]'); if (el) el.classList.remove('ok', 'bad');
    var fb = $('[data-fb="' + id + '"]'); if (fb) fb.innerHTML = '';
  }
  function softMarks(sec) {
    sec.blocks.forEach(function (b) { b.items.forEach(function (it) {
      var ok = isRight(it), v = T.ans[it.id]; clearMarks(it.id);
      if (it.kind === 'mcq' || it.kind === 'pic' || it.kind === 'tf') {
        $$('[data-pick="' + it.id + '"]').forEach(function (el) {
          if (el.getAttribute('data-v') === String(v)) el.classList.add(ok ? 'ok' : 'bad');
          el.disabled = ok;
        });
      } else {
        var el = $(it.kind === 'gap' ? '[data-gap="' + it.id + '"]' : '[data-let="' + it.id + '"]');
        if (el) { if (v != null && v !== '') el.classList.add(ok ? 'ok' : 'bad'); el.disabled = ok; }
      }
      if (!ok) { var fb = $('[data-fb="' + it.id + '"]'); if (fb) fb.innerHTML = '<span style="color:var(--bad)">' + (v == null || v === '' ? tx({ en: 'No answer.', uz: "Javob yo'q.", ru: 'Нет ответа.' }) : tx({ en: 'Not right. Try again.', uz: "Noto'g'ri. Yana urinib ko'ring.", ru: 'Неверно. Попробуйте ещё.' })) + '</span>'; }
    }); });
  }
  function showMarks(sec) {
    sec.blocks.forEach(function (b) { b.items.forEach(function (it) {
      var ok = isRight(it), v = T.ans[it.id]; clearMarks(it.id);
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
  function screen(html) { $$('audio').forEach(function (a) { a.pause(); }); stopAudio(); stopTimer(); app.innerHTML = html; document.body.classList.toggle('home', html.indexOf('class="hero"') > -1); window.scrollTo(0, 0); var tb = $('.top'); document.documentElement.style.setProperty('--topH', (tb ? tb.offsetHeight : 0) + 'px'); }
  function topBar(title, right) { return '<div class="top"><span class="t">' + esc(title) + '</span>' + (right || '') + '</div>'; }

  function allpOpen() { try { return localStorage.getItem('examprep-allp') === '1'; } catch (e) { return false; } }
  function home() {
    T = null;
    var last = (S.log || []).filter(function (x) { return x.k === 'Mock exam'; }).slice(-1)[0];
    var h = (window.langChips ? langChips() : '') + '<h1 class="hero">Final Exam Practice</h1><div class="row" style="justify-content:space-between"><span class="mute">' + esc(L.name) + ' · Units 1–20</span><a class="link small" data-go="level">Change level</a></div>';
    h += coachCard();
    var nameCard = '<div class="card"><div class="row"><label for="nm"><b>Your name</b></label><input id="nm" value="' + esc(S.name || '') + '" placeholder="Name Surname" style="flex:1;min-width:160px;border:1px solid var(--line);border-radius:10px;padding:9px 12px"></div></div>';
    if (!S.name) h += nameCard;
    h += '<details class="allp"' + (allpOpen() ? ' open' : '') + '><summary>' + ic('grid') + ' ' + tx({ en: 'All practice', uz: "Barcha mashqlar", ru: 'Все задания' }) + '</summary>' + (S.name ? nameCard : '');
    h += datesCard();
    h += '<div class="card"><h2>The exam</h2><div class="small">'
      + '<b>Day 1, in the app (80 min):</b> Listening ' + L.time.listening + ' min (' + count('listening') + ' questions) · Reading ' + L.time.reading + ' min (' + count('reading') + ' questions) · Writing ' + L.time.writing + ' min (' + (L.writingLabel || L.writingWords) + ' words).<br>'
      + '<b>Day 2:</b> Speaking in pairs, 3–5 minutes each.<br><b>Pass mark:</b> ' + L.pass + '%. Each part is 25%.</div>'
      + '<div style="margin-top:12px"><button class="btn big" data-go="mockintro">Start a mock exam (80 min)</button><button class="btn big ghost" data-go="info" style="margin-top:8px">' + ic('info') + ' ' + tx({ en: 'Exam info: format, marks, questions', uz: "Imtihon haqida: format, baholash, savollar", ru: 'Об экзамене: формат, оценки, вопросы' }) + '</button></div>'
      + (last ? '<p class="small mute" style="margin:8px 0 0">Last mock (' + last.d + '): Listening ' + last.l + ', Reading ' + last.rd + (last.w != null ? ', Writing ' + last.w + '%' : '') + (last.fin != null ? ', Speaking ' + last.s + '% · <b>Final ' + last.fin + '%</b>' : '') + '</p>' : '') + '</div>';
    // Practice, grouped by skill: full tests first, then one exam part at a time.
    function tile(attr, b, sp) { return '<button class="tile" ' + attr + '><b>' + b + '</b><span>' + sp + '</span></button>'; }
    function parts(sec) { return Object.keys(L.parts).filter(function (k) { return L.parts[k].sec === sec; }).map(function (k) { var P = L.parts[k]; return tile('data-prac="' + k + '"', esc(P.name.replace(/^(Listening|Reading) /, 'Part ')), esc(P.short)); }).join(''); }
    function skill(icon, sec, title) {
      var ft = fullTests(sec), pt = parts(sec);
      return '<div class="card sk sk-' + sec + '"><h2><span class="ico">' + icon + '</span> ' + title + '</h2>'
        + (ft.length ? '<p class="small mute noi18n" style="margin:0 0 6px">' + tx({ en: 'Full tests', uz: "To'liq testlar", ru: 'Полные тесты' }) + '</p><div class="grid">' + ft.map(function (k) { return tile('data-prac="' + k + '"', tx({ en: 'Test ', uz: 'Test ', ru: 'Тест ' }) + testNo(k, sec), esc(testShort(k))); }).join('') + '</div>' : '')
        + (pt ? '<p class="small mute noi18n" style="margin:12px 0 6px">' + tx({ en: 'One part at a time', uz: "Bir vaqtda bitta qism", ru: 'По одной части' }) + '</p><div class="grid">' + pt + '</div>' : '') + '</div>';
    }
    h += skill(ic('headphones'), 'listening', 'Listening') + skill(ic('book'), 'reading', 'Reading');
    // Writing and speaking: one button per topic or task, so students see everything there is.
    function short(t, n) { t = String(t).replace(/\s+/g, ' '); return t.length > n ? t.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : t; }
    function many(go, list, label) { return list.map(function (x, i) { return tile('data-go="' + go + '" data-i="' + i + '"', label + ' ' + (i + 1), esc(short(x.title || x.t, 70))); }).join(''); }
    h += '<div class="card sk sk-writing"><h2><span class="ico">' + ic('pen') + '</span> Writing</h2><p class="small mute" style="margin:0 0 6px">' + (L.writingLabel || L.writingWords) + ' words</p><div class="grid">' + many('writing', L.writing, 'Topic') + '</div></div>';
    var SP = L.speaking;
    h += '<div class="card sk sk-speaking"><h2><span class="ico">' + ic('mic') + '</span> Speaking</h2>'
      + '<div class="grid" style="margin-bottom:12px">' + tile('data-go="spfull"', tx({ en: 'Full speaking test', uz: "To'liq gapirish testi", ru: 'Полный тест' }), tx({ en: 'All ' + spParts().length + ' parts with the AI examiner', uz: 'AI bilan barcha ' + spParts().length + ' qism', ru: 'Все ' + spParts().length + ' части с ИИ' })) + '</div>'
      + '<p class="small mute" style="margin:0 0 6px">Speaking 1 · ' + esc(SP.p1name || 'Questions about you') + '</p><div class="grid">' + tile('data-go="sp1"', 'Speaking 1', SP.p1.length + ' questions') + '</div>'
      + '<p class="small mute" style="margin:12px 0 6px">Speaking 2 · ' + esc(SP.p2name || 'Ask and answer') + '</p><div class="grid">' + many('sp2', SP.p2, 'Task') + '</div>'
      + (SP.p3 ? '<p class="small mute" style="margin:12px 0 6px">Speaking 3 · ' + esc(SP.p3name) + '</p><div class="grid">' + (SP.p3type === 'qs' ? tile('data-go="sp3"', 'Speaking 3', SP.p3.length + ' questions') : many('sp3', SP.p3, 'Task')) + '</div>' : '')
      + '</div>';
    h += '<div class="card sk sk-grammar"><h2><span class="ico">' + ic('type') + '</span> Grammar and vocabulary</h2><div class="grid">' + tile('data-prac="g"', 'Grammar check', 'Units 1–20')
      + (L.vocab ? tile('data-prac="v"', 'Vocabulary', 'Words from Units 1–20') : '') + '</div></div>';
    if (L.units) h += '<div class="card sk sk-units"><h2><span class="ico">' + ic('trophy') + '</span> Unit tests</h2><p class="small mute" style="margin-top:0">Grammar and words from every unit of your book. Green = passed, red = practise again.</p><div class="ugrid">'
      + L.units.map(function (u) { var r = (S.units || {})[u.u]; return '<button class="ub' + (!r ? '' : r.p >= L.pass ? ' ok' : ' bad') + '" data-unit="' + u.u + '" title="' + esc(u.t) + '"><b>' + u.u + '</b><span>' + (r ? r.p + '%' : '–') + '</span></button>'; }).join('') + '</div></div>';
    h += '<div class="card"><button class="btn big" data-go="ready">Am I ready for the exam?</button><button class="btn big ghost" data-go="weak" style="margin-top:8px">My weak points</button></div>';
    h += '</details>';
    h += '<div class="card"><button class="btn ghost" data-go="hardrefresh" style="width:100%">' + ic('refresh') + ' ' + tx({ en: 'Update the app', uz: "Ilovani yangilash", ru: 'Обновить приложение' }) + '</button>'
      + '<p class="small mute" style="margin:6px 0 0">' + tx({ en: 'Tap this when your teacher says the app was updated. Your results stay saved.', uz: "O'qituvchingiz ilova yangilanganini aytsa, shu tugmani bosing. Natijalaringiz saqlanib qoladi.", ru: 'Нажмите, когда учитель скажет, что приложение обновилось. Ваши результаты сохранятся.' }) + '</p></div>';
    screen(h);
    if (window.checkUpdate) window.checkUpdate(function (isNew) {
      if (!isNew || !document.body.classList.contains('home')) return;
      app.insertAdjacentHTML('afterbegin', '<button class="btn big" data-go="hardrefresh" style="width:100%;margin-bottom:10px">' + ic('bell') + ' ' + tx({ en: 'New update available. Tap to update.', uz: "Yangilanish bor. Yangilash uchun bosing.", ru: 'Есть обновление. Нажмите, чтобы обновить.' }) + '</button>');
    });
    // "All practice" stays open or closed as the student left it, also when the page redraws
    var ap = $('details.allp'); if (ap) ap.addEventListener('toggle', function () { try { localStorage.setItem('examprep-allp', ap.open ? '1' : ''); } catch (e) { } });
    $('#nm').addEventListener('input', function (e) { S.name = e.target.value.trim(); save(); });
    var pin = $('#packin'); if (pin) pin.addEventListener('change', function () { packImport(pin.files); });
    $$('[data-grp]').forEach(function (sel) { sel.addEventListener('change', function () {
      var g = myGroup(); g[sel.getAttribute('data-grp')] = sel.value;
      try { localStorage.setItem('examprep-group', JSON.stringify(g)); } catch (e) {}
      var y = window.scrollY; home(); window.scrollTo(0, y);
    }); });
  }

  // ---------- my exam dates ----------
  function myGroup() { try { return JSON.parse(localStorage.getItem('examprep-group')) || {}; } catch (e) { return {}; } }
  var LVN = { beginner: 'Beginner', elementary: 'Elementary', 'pre-intermediate': 'Pre-Intermediate', intermediate: 'Intermediate' };
  var WD = { en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    uz: ['yakshanba', 'dushanba', 'seshanba', 'chorshanba', 'payshanba', 'juma', 'shanba'],
    ru: ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'] };
  var MON = { en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    uz: ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'],
    ru: ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'] };
  function dayFmt(iso) {
    var p = iso.split('-'), d = new Date(+p[0], +p[1] - 1, +p[2]), l = window.UI_LANG || 'en';
    return d.getDate() + ' ' + MON[l][d.getMonth()] + ', ' + WD[l][d.getDay()];
  }
  function daysLeft(iso) {
    var p = iso.split('-'), t = new Date(), a = new Date(t.getFullYear(), t.getMonth(), t.getDate()), b = new Date(+p[0], +p[1] - 1, +p[2]);
    return Math.round((b - a) / 864e5);
  }
  function leftTxt(n) {
    if (n < 0) return tx({ en: 'finished', uz: "o'tib ketdi", ru: 'прошёл' });
    if (n === 0) return tx({ en: 'today!', uz: 'bugun!', ru: 'сегодня!' });
    if (n === 1) return tx({ en: 'tomorrow', uz: 'ertaga', ru: 'завтра' });
    return tx({ en: 'in ' + n + ' days', uz: n + ' kundan keyin', ru: 'через ' + n + ' ' + (n % 10 === 1 && n % 100 !== 11 ? 'день' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? 'дня' : 'дней') });
  }
  function datesCard() {
    var SC = window.SCHEDULE || [], g = myGroup();
    var times = SC.filter(function (x) { return !g.days || x.days === g.days; }).map(function (x) { return x.time; })
      .filter(function (t, i, a) { return a.indexOf(t) === i; }).sort();
    function opt(v, lab, cur) { return '<option value="' + v + '"' + (v === cur ? ' selected' : '') + '>' + lab + '</option>'; }
    var h = '<div class="card noi18n" id="dates"><h2>' + ic('calendar') + ' ' + tx({ en: 'My exam dates', uz: 'Imtihon sanalarim', ru: 'Мои даты экзамена' }) + '</h2>'
      + '<div class="row small">'
      + '<select data-grp="days" class="gsel">' + opt('', tx({ en: 'My lesson days…', uz: 'Dars kunlarim…', ru: 'Дни занятий…' }), g.days || '')
      + opt('odd', tx({ en: 'Odd days: Mon, Wed, Fri', uz: 'Toq kunlar: Du, Chor, Ju', ru: 'Нечётные: Пн, Ср, Пт' }), g.days)
      + opt('even', tx({ en: 'Even days: Tue, Thu, Sat', uz: 'Juft kunlar: Se, Pay, Sha', ru: 'Чётные: Вт, Чт, Сб' }), g.days) + '</select>'
      + '<select data-grp="time" class="gsel">' + opt('', tx({ en: 'Lesson starts at…', uz: 'Dars boshlanadi…', ru: 'Начало урока…' }), g.time || '')
      + times.map(function (t) { return opt(t, t, g.time); }).join('') + '</select></div>';
    var m = SC.filter(function (x) { return x.days === g.days && x.time === g.time; })[0];
    if (g.days && g.time && !m) h += '<p class="small" style="margin:10px 0 0">' + tx({ en: 'No exam found for this group. Ask your teacher.', uz: "Bu guruh uchun imtihon topilmadi. O'qituvchingizdan so'rang.", ru: 'Экзамен для этой группы не найден. Спросите учителя.' }) + '</p>';
    if (m) {
      var n1 = daysLeft(m.final), n2 = daysLeft(m.speaking);
      h += '<div class="small" style="margin-top:10px">' + tx({ en: 'Group', uz: 'Guruh', ru: 'Группа' }) + ' <b>#' + m.group + '</b> · ' + LVN[m.level] + '</div>'
        + '<div class="rchk"><span class="ic">' + ic('file') + '</span><div><b>' + tx({ en: 'Day 1: Listening, Reading, Writing', uz: "1-kun: Tinglash, O'qish, Yozish", ru: 'День 1: Аудирование, Чтение, Письмо' }) + '</b><br>' + dayFmt(m.final) + ' · <b>' + leftTxt(n1) + '</b></div></div>'
        + '<div class="rchk"><span class="ic">' + ic('mic') + '</span><div><b>' + tx({ en: 'Day 2: Speaking', uz: '2-kun: Gapirish', ru: 'День 2: Говорение' }) + '</b><br>' + dayFmt(m.speaking) + ' · <b>' + leftTxt(n2) + '</b></div></div>';
      if (m.level !== L.id) h += '<div class="note">' + tx({ en: 'This group is ' + LVN[m.level] + ', but the app is set to ' + L.name + '. Check your days and time, or change the level.', uz: 'Bu guruh ' + LVN[m.level] + ', lekin ilovada ' + L.name + ' tanlangan. Kun va vaqtni tekshiring yoki darajani almashtiring.', ru: 'Эта группа — ' + LVN[m.level] + ', а в приложении выбран ' + L.name + '. Проверьте дни и время или смените уровень.' }) + '</div>';
      else if (n1 >= 0) h += '<p class="small mute" style="margin:8px 0 0">' + tx({ en: 'Dates from the school schedule. If your teacher says a different date, trust your teacher.', uz: "Sanalar maktab jadvalidan olingan. O'qituvchingiz boshqa sana aytsa, o'qituvchingizga ishoning.", ru: 'Даты из расписания школы. Если учитель называет другую дату, верьте учителю.' }) + '</p>';
    }
    return h + '</div>';
  }

  // ---------- exam info ----------
  function examInfo() {
    var I = window.EXAM_INFO, lv = I.levels[L.id];
    function sec(title, rows) { return '<h3>' + title + '</h3><table class="itab">' + rows.map(function (r) { return '<tr><td>' + r[0] + '</td><td>' + tx(r[1]) + '</td></tr>'; }).join('') + '</table>'; }
    var q = tx({ en: 'questions', uz: 'ta savol', ru: 'вопросов' }), mn = tx({ en: 'min', uz: 'daqiqa', ru: 'мин' });
    var h = topBar(tx({ en: 'Exam info', uz: 'Imtihon haqida', ru: 'Об экзамене' }), '<button class="btn ghost" data-go="home" style="padding:6px 12px">' + tx({ en: 'Home', uz: 'Bosh sahifa', ru: 'Главная' }) + '</button>');
    h += '<div class="noi18n">';
    h += '<div class="card"><h2>' + L.name + '</h2><p class="small mute" style="margin-top:0">' + tx(lv.based) + '</p>'
      + sec(tx({ en: 'Listening', uz: 'Tinglash', ru: 'Аудирование' }) + ' · ' + L.time.listening + ' ' + mn + ' · ' + count('listening') + ' ' + q, lv.listening)
      + sec(tx({ en: 'Reading', uz: "O'qish", ru: 'Чтение' }) + ' · ' + L.time.reading + ' ' + mn + ' · ' + count('reading') + ' ' + q, lv.reading)
      + '<h3>' + tx({ en: 'Writing', uz: 'Yozish', ru: 'Письмо' }) + ' · ' + L.time.writing + ' ' + mn + ' · ' + (L.writingLabel || L.writingWords) + ' ' + tx({ en: 'words', uz: "so'z", ru: 'слов' }) + '</h3>'
      + '<p class="small" style="margin:0">' + tx({ en: 'Task types: ', uz: 'Topshiriq turlari: ', ru: 'Типы заданий: ' }) + lv.writing.map(tx).join(', ') + '.</p>'
      + '<p class="small mute">' + tx(I.wcrit) + '</p>'
      + '<h3>' + tx({ en: 'Speaking (Day 2, in pairs)', uz: 'Gapirish (2-kun, juftlikda)', ru: 'Говорение (день 2, в парах)' }) + '</h3>'
      + lv.speaking.map(function (s) { return '<p class="small" style="margin:6px 0"><b>' + tx(s[0]) + '</b><br>' + tx(s[1]) + '</p>'; }).join('')
      + '<p class="small mute">' + tx(I.scrit) + '</p></div>';
    h += '<div class="card"><h2>' + tx({ en: 'Questions students ask', uz: "Talabalar beradigan savollar", ru: 'Частые вопросы' }) + '</h2>'
      + I.faq.map(function (f) { return '<details class="faq"><summary>' + tx(f[0]) + '</summary><p class="small">' + tx(f[1]) + '</p></details>'; }).join('') + '</div>';
    h += '<div class="card"><p class="small" style="margin:0">' + tx({ en: 'Still have a question? Ask your teacher.', uz: "Yana savolingiz bormi? O'qituvchingizdan so'rang.", ru: 'Остались вопросы? Спросите учителя.' }) + '</p></div></div>';
    screen(h);
  }

  function mockIntro() {
    screen(topBar('Mock exam', '<button class="btn ghost" data-go="home" style="padding:6px 12px">Back</button>')
      + '<div class="card"><h2>Like the real exam</h2><ul class="small" style="padding-left:18px;margin:0">'
      + (L.real ? '<li><b>Listening</b>: ' + L.time.listening + ' minutes, ' + L.real[0].sections.reduce(function (n, x) { return n + x.items.length; }, 0) + ' questions, with <b>real exam audio</b>. It plays straight through and you hear each recording <b>2 times</b>.</li>'
        : '<li><b>Listening</b>: ' + L.time.listening + ' minutes, ' + count('listening') + ' questions. You can play each recording <b>2 times</b>.</li>')
      + '<li><b>Reading</b>: ' + L.time.reading + ' minutes, ' + count('reading') + ' questions.</li>'
      + '<li><b>Writing</b>: ' + L.time.writing + ' minutes, ' + (L.writingLabel || L.writingWords) + ' words.</li>'
      + '<li>When time ends, the part closes. You can\'t go back to a finished part.</li>'
      + '<li>Then you mark your writing with the exam criteria (5 marks, 0–5 each).</li>'
      + '<li class="noi18n">' + tx({ en: '<b>Day 2, Speaking</b>: all ' + (L.speaking.p3 ? 3 : 2) + ' parts with an AI examiner in voice mode. Paste its marks at the end (3 marks, 0–5 each).', uz: '<b>2-kun, Gapirish</b>: barcha ' + (L.speaking.p3 ? 3 : 2) + " qism AI imtihon oluvchi bilan ovozli rejimda. Oxirida uning baholarini qo'ying (3 ta baho, har biri 0–5).", ru: '<b>День 2, Говорение</b>: все ' + (L.speaking.p3 ? 3 : 2) + ' части с ИИ-экзаменатором в голосовом режиме. В конце вставьте его оценки (3 оценки, 0–5 каждая).' }) + '</li>'
      + '<li>At the end: your score for all 4 parts (25% each), the right answers and your weak points.</li></ul>'
      + '<p class="small mute">Use headphones. Turn the sound up.</p>'
      + '<button class="btn big" data-go="mockstart">Start</button></div>');
  }

  function mockStart(real) {
    newTest('mock'); real = !!L.real; // the mock always uses the real exam audio when the level has it
    T.sections = [
      { sec: 'listening', title: 'Listening', min: L.time.listening, blocks: real ? [block('real')] : L.mock.listening.map(function (k) { return block(k); }) },
      { sec: 'reading', title: 'Reading', min: L.time.reading, blocks: L.mock.reading.map(function (k) { return block(k); }) },
      { sec: 'writing', title: 'Writing', min: L.time.writing, w: one(L.writing) }
    ];
    T.si = 0; runSection();
  }

  function runSection() {
    var sec = T.sections[T.si];
    if (sec.sec === 'writing') return writingScreen(sec);
    var nq = sec.blocks.reduce(function (a, b) { return a + b.items.length; }, 0);
    var n = 1, h = topBar((T.kind === 'mock' ? 'Mock · ' : '') + sec.title, sec.min ? '<span class="timer" id="tm"></span>' : '<span style="display:flex;align-items:center;gap:6px;flex-shrink:0">' + tmBtn(paceMin(sec.sec === 'listening' ? 'listening' : 'reading', nq)) + homeBtn() + '</span>');
    sec.blocks.forEach(function (b) { h += blockHtml(b, n); n += b.items.length; });
    h += '<div class="foot"><div class="in">' + (T.kind === 'mock' ? '<button class="btn" data-go="finish">Finish ' + sec.title.toLowerCase() + '</button>' : '<button class="btn" data-go="check">Check answers</button>') + '</div></div>';
    screen(h);
    restoreAnswers(sec);
    if (sec.min) startTimer(sec.min, function () { finishSection(true); });
    else if (tmOn()) tmStart();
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

  // Optional timer for practice: off by default; the student's choice is remembered.
  // The time follows the exam's pace (minutes per question), so a part gets its share of the exam time.
  function tmOn() { try { return localStorage.getItem('examprep-timer') === '1'; } catch (e) { return false; } }
  function tmSet(v) { try { localStorage.setItem('examprep-timer', v ? '1' : '0'); } catch (e) {} }
  function paceMin(sec, n) { var all = sec === 'writing' ? 1 : count(sec) || n; return Math.max(1, Math.round(n * L.time[sec] / all)); }
  function tmBtn(min) { T.tmMin = min; return '<button class="btn ghost" data-go="tmr" style="padding:6px 10px" title="Timer">' + ic('timer') + '<span id="tm">' + min + ' min</span></button>'; }
  function tmStart() {
    stopTimer(); T.tmUp = false;
    startTimer(T.tmMin, function () { T.tmUp = true; var el = document.getElementById('tm'); if (el) el.textContent = '0:00'; alert(tx({ en: 'Time is up! Finish now, or keep going if you need to.', uz: "Vaqt tugadi! Hozir tugating yoki kerak bo'lsa davom eting.", ru: 'Время вышло! Закончите сейчас или продолжайте, если нужно.' })); });
    var el = document.getElementById('tm'); if (el) el.parentNode.classList.add('tmon');
  }
  function tmToggle() {
    if (timer) { stopTimer(); tmSet(false); var el = document.getElementById('tm'); if (el) { el.textContent = T.tmMin + ' min'; el.parentNode.classList.remove('tmon'); } return; }
    tmSet(true); tmStart();
  }
  function homeBtn() { return '<button class="btn ghost" data-go="home" style="padding:6px 12px">Home</button>'; }
  // A short burst of confetti when a practice is passed.
  function confetti() {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var box = document.createElement('div'); box.className = 'confetti';
    var C = ['#DC2626', '#EA580C', '#F59E0B', '#FACC15', '#10B981', '#0EA5E9'];
    for (var i = 0; i < 90; i++) { var d = document.createElement('i'); d.style.left = Math.random() * 100 + 'vw'; d.style.background = C[i % C.length];
      d.style.animationDelay = Math.random() * 0.6 + 's'; d.style.animationDuration = 1.8 + Math.random() * 1.4 + 's'; d.style.transform = 'rotate(' + Math.random() * 360 + 'deg)'; box.appendChild(d); }
    document.body.appendChild(box); setTimeout(function () { box.remove(); }, 4000);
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
    if (sec === 'listening' && L.real) return L.real[0].sections.reduce(function (n, x) { return n + x.items.length; }, 0);
    return L.mock[sec].reduce(function (n, k) { var P = L.parts[k]; if (P.n) return n + P.n; var s0 = P.src[0]; return n + (s0.qs || s0.fields || s0.items || s0.answers || s0.ans).length; }, 0);
  }
  function practice(type, opt) {
    newTest('practice');
    var b = block(type, opt);
    T.sections = [{ sec: part(type).sec, title: (opt && opt.title) || partName(type), blocks: [b] }];
    T.ckey = (opt && opt.ckey) || 'part:' + type;
    T.again = function () { practice(type, opt); };
    runSection();
  }

  function checkPractice() {
    var sec = T.sections[0];
    if (T.checked) return;
    var u = unanswered(sec); if (u && !confirm(u + ' question(s) have no answer. Check anyway?')) return;
    stopAudio();
    var r = grade(sec); T.checked = true; stopTimer();
    if (r.t && pct(r.r, r.t) >= L.pass) setTimeout(confetti, 150);
    if (T.unit) { S.units = S.units || {}; var uo = S.units[T.unit] || { n: 0, best: 0 }, up = pct(r.r, r.t); S.units[T.unit] = { p: up, best: Math.max(uo.best || 0, up), n: (uo.n || 0) + 1, d: new Date().toLocaleDateString('en-GB') }; }
    S.log = (S.log || []).concat([{ k: sec.title, r: r.r, t: r.t, d: new Date().toLocaleDateString('en-GB') }]).slice(-60); save();
    var p = pct(r.r, r.t);
    coachDone(T.ckey, p, r.t - r.r);
    T.first = r;
    if (r.r === r.t) { T.revealed = true; showMarks(sec); } else softMarks(sec);
    practiceFoot(r);
  }
  // after Check: fix the wrong answers and check again (the first score is the one saved), or see the answers
  function practiceFoot(now) {
    var f = T.first, p = pct(f.r, f.t), foot = $('.foot .in');
    var score = '<div style="flex:1;align-self:center;line-height:1.25"><b>' + f.r + ' / ' + f.t + ' · <span style="color:' + (p >= L.pass ? 'var(--ok)' : 'var(--bad)') + '">' + p + '%</span></b>'
      + (now !== f ? '<div class="small">' + tx({ en: 'Now', uz: 'Hozir', ru: 'Сейчас' }) + ': ' + now.r + ' / ' + now.t + '</div>' : '')
      + (!T.revealed ? '<a class="link small" data-go="reveal">' + tx({ en: 'Show answers', uz: "Javoblarni ko'rsatish", ru: 'Показать ответы' }) + '</a>' : '') + '</div>';
    foot.innerHTML = score + (!T.revealed && now.r < now.t ? '<button class="btn ghost" data-go="recheck">' + tx({ en: 'Check again', uz: 'Yana tekshirish', ru: 'Проверить снова' }) + '</button>' : '')
      + '<button class="btn ghost" data-go="again" title="Again" style="padding:10px 14px">' + ic('again') + '</button>' + nextBtn();
  }
  function recheck() {
    var sec = T.sections[0], r = tally(sec);
    if (r.r === r.t) { T.revealed = true; showMarks(sec); setTimeout(confetti, 150); } else softMarks(sec);
    practiceFoot(r);
  }
  function reveal() { var sec = T.sections[0]; T.revealed = true; showMarks(sec); practiceFoot(tally(sec)); }

  function bar(p, pass) {
    var c = p >= 80 ? '' : p >= (pass || 65) ? ' mid' : ' low';
    return '<div class="bar"><i class="' + c.trim() + '" style="width:' + p + '%"></i>' + (pass ? '<span class="pass" style="left:' + pass + '%"></span>' : '') + '</div>';
  }

  function mockResults() {
    var Ls = T.sections[0].res, Rs = T.sections[1].res, W = T.sections[2];
    if (!W.marked) return writingCheck(W, 'mock');
    var lp = pct(Ls.r, Ls.t), rp = pct(Rs.r, Rs.t), wt = markTotal(WCRIT, W.marks), wp = wt.p, sp = T.speak;
    var parts = [lp, rp, wp].concat(sp != null ? [sp] : []);
    var total = Math.round(parts.reduce(function (a, b) { return a + b; }, 0) / parts.length);
    var wrong = {};
    [Ls, Rs].forEach(function (x) { for (var k in x.wrong) wrong[k] = (wrong[k] || 0) + x.wrong[k]; });
    WCRIT.forEach(function (c) { if (W.marks[c[0]] <= 3) wrong['Writing: ' + c[1]] = 5 - W.marks[c[0]]; });
    if (T.speakMarks) SCRIT.forEach(function (c) { if (T.speakMarks[c[0]] <= 3) wrong['Speaking: ' + c[1]] = 5 - T.speakMarks[c[0]]; });
    var weakT = Object.keys(wrong).sort(function (a, b) { return wrong[b] - wrong[a]; }).slice(0, 5);
    var d = new Date().toLocaleDateString('en-GB');
    T.kind = 'done';
    if (!T.logged) coachDone('mock', total, { listening: lp, reading: rp, writing: wp });
    if (!T.logged) { T.logged = { k: 'Mock exam', l: Ls.r + '/' + Ls.t, rd: Rs.r + '/' + Rs.t, w: wp, r: Ls.r + Rs.r, t: Ls.t + Rs.t, d: d }; S.log = (S.log || []).concat([T.logged]).slice(-60); }
    T.logged.s = sp; T.logged.fin = sp != null ? total : null; save();
    T.report = (S.name || 'Student') + ' · ' + L.name + ' mock exam · ' + d
      + '\nListening ' + Ls.r + '/' + Ls.t + ' (' + lp + '%)\nReading ' + Rs.r + '/' + Rs.t + ' (' + rp + '%)'
      + '\nWriting (self-marked) ' + wt.s + '/25 (' + wp + '%), ' + (W.words || 0) + ' words'
      + (sp != null ? '\nSpeaking (self-marked) ' + sp + '%' : '\nSpeaking: not done')
      + '\n' + (sp != null ? 'Final estimate: ' : 'Estimate without speaking: ') + total + '% (pass ' + L.pass + '%)'
      + '\nWeak points: ' + (weakT.map(tagName).join(', ') || 'none') + '\n\nMy writing:\n' + (W.text || '');
    function row(name, txt, p, mt) { return '<div class="row" style="justify-content:space-between;margin-top:' + (mt || 10) + 'px"><b>' + name + '</b><span>' + txt + '</span></div>' + bar(p, L.pass); }
    var h = topBar('Your results', '<button class="btn ghost" data-go="home" style="padding:6px 12px">Home</button>');
    h += '<div class="card"><div class="row" style="justify-content:space-between"><div><div class="mute small">' + (sp != null ? 'Final estimate (all 4 parts)' : 'Estimate so far (3 of 4 parts)') + '</div><div class="score">' + total + '%</div></div>'
      + '<span class="pill ' + (total >= L.pass ? 'ok">Pass level' : 'bad">Not yet') + '</span></div>'
      + '<p class="small mute" style="margin:6px 0 4px">Each part is 25%. Pass mark: ' + L.pass + '% (the line on each bar). Writing and speaking are your own marks; the teacher gives the real ones.</p>'
      + row('Listening', Ls.r + ' / ' + Ls.t + ' · ' + lp + '%', lp, 6)
      + row('Reading', Rs.r + ' / ' + Rs.t + ' · ' + rp + '%', rp)
      + row('Writing', wt.s + ' / 25 · ' + wp + '%', wp)
      + (sp != null ? row('Speaking', SCRIT.reduce(function (a, c) { return a + T.speakMarks[c[0]]; }, 0) + ' / 15 · ' + sp + '%', sp)
        : '<div class="row" style="justify-content:space-between;margin-top:10px"><b>Speaking</b><span class="mute">not done yet</span></div><button class="btn big" data-go="spmock" style="margin-top:8px">Day 2: do the speaking test</button>')
      + '<div class="row" style="margin-top:12px"><button class="btn ghost" data-review="0">Listening answers</button><button class="btn ghost" data-review="1">Reading answers</button><button class="btn ghost" data-review="2">My writing</button></div></div>';
    h += coachCard();
    h += '<div class="card"><h2>Practise these first</h2>' + (weakT.length ? weakT.map(function (t) { return '<div class="wp"><div><b>' + esc(tagName(t)) + '</b><div class="small mute">' + (/^(Writing|Speaking): /.test(t) ? 'low mark' : wrong[t] + ' wrong in this mock') + '</div></div><div></div><button class="btn" data-drill="' + esc(t) + '" style="padding:8px">Practise</button></div>'; }).join('') : '<p>No mistakes. Excellent!</p>') + '</div>';
    h += '<div class="card"><button class="btn big ghost" data-go="copy">Copy my result for the teacher</button></div>';
    screen(h);
  }

  function review(i) {
    var sec = T.sections[i];
    if (sec.sec === 'writing') return writingCheck(sec, 'results');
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
    var h = topBar((T.kind === 'mock' ? 'Mock · ' : '') + 'Writing', T.kind === 'mock' ? '<span class="timer" id="tm"></span>' : '<span style="display:flex;align-items:center;gap:6px;flex-shrink:0">' + tmBtn(L.time.writing) + homeBtn() + '</span>');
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
    var tp = $('#wtopic'); if (tp) tp.addEventListener('change', function () { sec.w = L.writing[+tp.value]; sec.text = ''; sec.ticks = []; sec.marks = null; sec.saved = false; writingScreen(sec); });
    if (T.kind === 'mock') startTimer(sec.min, function () { wDone(true); });
    else if (tmOn()) tmStart();
  }
  function wDone(timeUp) {
    var sec = T.sections[T.si];
    sec.words = words(sec.text || '');
    if (T.kind === 'mock') {
      if (!timeUp && sec.words < minW() && !confirm('You have ' + sec.words + ' words. The task asks for ' + L.writingWords + '. Finish anyway?')) return;
      return finishSection(timeUp);
    }
    writingCheck(sec);
  }
  function writingCheck(sec, mode) {
    // mode: undefined = practice, 'results' = from mock results, 'mock' = right after the mock
    var t = (sec.text || '').trim(), n = words(t), w = sec.w, sug = wSuggest(sec);
    T.wsec = sec; T.wmode = mode;
    if (!sec.marks) { sec.marks = {}; ['task', 'org', 'voc', 'link'].forEach(function (k) { sec.marks[k] = sug[k]; }); if (!n) sec.marks.gram = 0; }
    var right = mode === 'results' ? '<button class="btn ghost" data-go="results" style="padding:6px 12px">Back</button>' : mode === 'mock' ? '' : '<button class="btn ghost" data-go="home" style="padding:6px 12px">Home</button>';
    var h = topBar(mode === 'mock' ? 'Mock · Mark your writing' : 'Writing check', right);
    h += '<div class="card"><h3>' + esc(w.t) + '</h3><div class="script" style="white-space:pre-wrap">' + (esc(t) || '<i>No text</i>') + '</div>'
      + '<p class="small mute" style="margin:6px 0 0">' + n + ' words (task: ' + (L.writingLabel || L.writingWords) + ') · linking words found: ' + (sug.lk && sug.lk.length ? esc(sug.lk.join(', ')) : 'none') + '</p></div>';
    if (n) h += aiCard('w', ic('ai') + ' Get it marked by AI', ['Tap Gemini below. It copies a prompt with the task, the exam marks and your text.', 'Paste it and send.'].concat(lowLevel() ? ['Gemini asks: Uzbek or Russian? Answer it.'] : []).concat(['Read your feedback. Then copy the AI\'s whole answer and paste it below.']), writingPrompt(sec), true, true);
    h += '<div class="card"><h3>Example answer</h3><div class="script" style="white-space:pre-wrap">' + esc(w.m) + '</div><p class="small mute" style="margin-bottom:0">' + words(w.m) + ' words. Compare it with yours: every point, details, linking words.</p></div>';
    h += '<div class="card"><h3>Mark it like the teacher</h3><p class="small mute" style="margin-top:0">The exam gives 0–5 for each of these 5 things. The app suggests some marks. Use the AI\'s marks, or count your grammar mistakes yourself.</p>'
      + '<div id="wcrit">' + critHtml(WCRIT, sec.marks, sug, 'w') + '</div><p id="wtot" style="margin:10px 0 0">' + totHtml(WCRIT, sec.marks) + '</p>'
      + '</div>';
    if (mode === 'mock') h += '<div class="foot"><div class="in"><button class="btn" data-go="wmarked">See my results</button></div></div>';
    else if (!mode) h += '<div class="foot"><div class="in"><button class="btn ghost" data-go="wagain" title="Again" style="padding:10px 14px">' + ic('again') + '</button><button class="btn" data-go="wsave">' + tx({ en: 'Save · Next', uz: 'Saqlash · Keyingi', ru: 'Сохранить · Дальше' }) + ' ' + ic('next') + '</button></div></div>';
    screen(h);
  }
  function writingPractice(pick) { newTest('practice'); T.ckey = 'write'; T.sections = [{ sec: 'writing', title: 'Writing', w: pick != null ? L.writing[pick] : one(L.writing) }]; T.si = 0; writingScreen(T.sections[0]); }

  // ---------- speaking ----------
  // Speaking is practised with an AI examiner in voice mode. The app shows the task and gives the prompt.
  function spHead(n, name) { return topBar('Speaking ' + n + (name ? ' · ' + name : ''), SQ ? '' : '<button class="btn ghost" data-go="home" style="padding:6px 12px">Home</button>'); }
  function sp1(n) {
    newTest('practice');
    n = n || 1; T.ckey = 'sp:' + n;
    var p = L.speaking['p' + n], first = n === 1 ? p.slice(0, 2) : [], qs = first.concat(pick(n === 1 ? p.slice(2) : p, 6));
    var h = spHead(n, L.speaking['p' + n + 'name'] || 'Questions about you');
    h += spAiQs(n, qs);
    h += '<div class="card small"><b>Tips:</b> ' + (L.speaking.p1tip || 'Answer in a full sentence. Add one more thing: <i>"I get up at nine. Then I have breakfast with my family."</i>') + ' If you don\'t understand, say <i>"Sorry, can you say that again?"</i></div>';
    h += '<div class="card"><details><summary class="noi18n"><b>' + tx({ en: 'The questions the AI will ask', uz: "AI beradigan savollar", ru: 'Вопросы, которые задаст ИИ' }) + '</b></summary><ol class="small" style="margin:8px 0 0;padding-left:20px">' + qs.map(function (q) { return '<li>' + esc(q) + '</li>'; }).join('') + '</ol></details></div>';
    h += spFoot('<button class="btn ghost" data-go="sp' + n + '">New questions</button>');
    screen(h);
  }

  // the full speaking test: every part in one AI session, with each part's pictures or cards on the screen
  function infoCards(set) {
    var rows = Object.keys(set.a.info);
    return '<div class="card"><h3>Step 1: You ask.</h3><p class="small mute" style="margin-top:0">The AI knows about <b>' + esc(set.a.who) + '</b>. Ask it the questions and remember the answers.</p>'
      + '<div class="big-emoji">' + set.a.pic + '</div>' + infoTable(set.a, function () { return '?'; }, rows) + '</div>'
      + '<div class="card"><h3>Step 2: You answer.</h3><p class="small mute" style="margin-top:0">The AI asks you about <b>' + esc(set.b.who) + '</b>. Answer from this card.</p>'
      + '<div class="big-emoji">' + set.b.pic + '</div>' + infoTable(set.b, null, Object.keys(set.b.info)) + '</div>';
  }
  function talkCard(task) {
    return '<div class="card"><h3>' + esc(task.title) + '</h3><p style="margin:0 0 8px">' + esc(task.say) + '</p>'
      + '<div class="scene">' + task.scene.map(function (x) { return '<div>' + x[0] + '<small>' + esc(x[1]) + '</small></div>'; }).join('') + '</div>'
      + (task.phrases ? '<div class="small" style="margin-top:8px">' + task.phrases.map(function (x) { return '<span class="phr">' + esc(x) + '</span>'; }).join('') + '</div>' : '') + '</div>';
  }
  function qsCard(qs) { return '<div class="card"><ol class="small" style="margin:0;padding-left:20px">' + qs.map(function (q) { return '<li>' + esc(q) + '</li>'; }).join('') + '</ol></div>'; }
  function spFull() {
    newTest('practice'); T.ckey = 'sp:1'; T.full = true;
    var SP = L.speaking, p1 = SP.p1, q1 = p1.slice(0, 2).concat(pick(p1.slice(2), 4));
    var parts = [{ n: 1, name: SP.p1name || 'Questions about you', body: bodyQs(q1), html: '<details class="card"><summary><b>' + tx({ en: 'The questions', uz: 'Savollar', ru: 'Вопросы' }) + '</b></summary>' + qsCard(q1).replace(/^<div class="card">|<\/div>$/g, '') + '</details>' }];
    if (SP.p2type === 'talk') { var t2 = one(SP.p2); parts.push({ n: 2, name: SP.p2name || t2.title, body: bodyTalk(t2), html: talkCard(t2) }); }
    else { var s2 = one(SP.p2); parts.push({ n: 2, name: SP.p2name || s2.title, body: bodyInfo(s2, true), html: infoCards(s2) }); }
    if (SP.p3) {
      if (SP.p3type === 'qs') { var q3 = pick(SP.p3, 5); parts.push({ n: 3, name: SP.p3name, body: bodyQs(q3), html: qsCard(q3) }); }
      else { var t3 = one(SP.p3); parts.push({ n: 3, name: SP.p3name || t3.title, body: bodyTalk(t3), html: talkCard(t3) }); }
    }
    var body = 'This is the full speaking test: ' + parts.length + ' parts, like the real exam. Do the parts in this order. Before each part, say its name, for example "Part 2".\n\n'
      + parts.map(function (x) { return 'PART ' + x.n + (x.name ? ' (' + x.name + ')' : '') + '. ' + x.body; }).join('\n\n')
      + '\n\nGive the marks and the feedback only once, after the last part, for the whole test.';
    var h = topBar(tx({ en: 'Speaking test', uz: 'Gapirish testi', ru: 'Тест по говорению' }) + ' · ' + parts.length + ' ' + tx({ en: 'parts', uz: 'qism', ru: 'части' }), '<button class="btn ghost" data-go="home" style="padding:6px 12px">Home</button>');
    h += aiCard('sp', ic('mic') + ' Practise with an AI examiner (voice)', spSteps(), speakPrompt(0, body, 'start Part 1: ask the first question.'), true);
    h += '<p class="small mute noi18n" style="margin:4px 4px 10px">' + tx({ en: 'Keep this screen open: each part\'s pictures and cards are below.', uz: "Shu ekranni ochiq qoldiring: har bir qismning rasmlari va kartalari pastda.", ru: 'Не закрывайте этот экран: картинки и карточки каждой части ниже.' }) + '</p>';
    parts.forEach(function (x) { h += '<h3 style="margin:14px 4px 6px">' + tx({ en: 'Part', uz: 'Qism', ru: 'Часть' }) + ' ' + x.n + (x.name ? ' · ' + esc(x.name) : '') + '</h3>' + x.html; });
    h += spFoot('<button class="btn ghost" data-go="spfull">' + tx({ en: 'New test', uz: 'Yangi test', ru: 'Новый тест' }) + '</button>');
    screen(h);
  }

  // talk task: pictures or a photo, talk for some time, then the examiner's questions
  function talk(n, pick) {
    newTest('practice'); T.ckey = 'sp:' + n;
    var list = L.speaking['p' + n], last = T0[n];
    var pool = list.length > 1 ? list.filter(function (x) { return x !== last; }) : list;
    var task = pick != null ? list[pick] : one(pool); T0[n] = task;
    var h = spHead(n, L.speaking['p' + n + 'name']);
    h += spAiTalk(n, task);
    h += '<div class="card"><h3>' + esc(task.title) + '</h3><p style="margin:0 0 8px">' + esc(task.say) + '</p>'
      + '<div class="scene">' + task.scene.map(function (x) { return '<div>' + x[0] + '<small>' + esc(x[1]) + '</small></div>'; }).join('') + '</div>'
      + '<p class="small mute noi18n" style="margin:6px 0 0">' + tx({ en: 'Keep this screen open while you talk to the AI. Talk for about ' + fmtSec(task.time) + '.', uz: "AI bilan gaplashayotganda shu ekranni ochiq qoldiring. Taxminan " + (task.time >= 60 ? task.time / 60 + ' daqiqa' : task.time + ' soniya') + " gapiring.", ru: 'Держите этот экран открытым, пока говорите с ИИ. Говорите около ' + (task.time >= 60 ? task.time / 60 + ' мин' : task.time + ' секунд') + '.' }) + '</p></div>';
    if (task.backups) h += '<div class="card small"><b>If you stop, talk about:</b><ul style="margin:4px 0 0;padding-left:20px">' + task.backups.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
    if (task.phrases) h += '<div class="card small"><b>Useful phrases</b><div>' + task.phrases.map(function (x) { return '<span class="phr">' + esc(x) + '</span>'; }).join('') + '</div></div>';
    if (task.model) h += '<div class="card"><details><summary><b>Example answer</b></summary><div class="script" style="white-space:pre-wrap;margin-top:8px">' + esc(task.model) + '</div></details></div>';
    h += spFoot('<button class="btn ghost" data-go="sp' + n + '">New task</button>');
    screen(h);
  }
  var T0 = {};
  function fmtSec(s) { return s >= 60 ? (s / 60) + ' minute' + (s > 60 ? 's' : '') : s + ' seconds'; }
  // information exchange: the student asks the AI about A, then answers about B
  function sp2(pick) {
    if (L.speaking.p2type === 'talk') return talk(2, pick);
    newTest('practice'); T.ckey = 'sp:2';
    var set = pick != null ? L.speaking.p2[pick] : one(L.speaking.p2), rows = Object.keys(set.a.info);
    var h = spHead(2, set.title);
    h += spAiInfo(set);
    h += '<div class="card"><h3>Step 1: You ask.</h3><p class="small mute noi18n" style="margin-top:0">' + tx({ en: 'The AI knows about <b>' + esc(set.a.who) + '</b>. Ask it the questions and remember the answers.', uz: 'AI <b>' + esc(set.a.who) + "</b> haqida biladi. Unga savol bering va javoblarni eslab qoling.", ru: 'ИИ знает о <b>' + esc(set.a.who) + '</b>. Задайте ему вопросы и запомните ответы.' }) + '</p>'
      + '<div class="big-emoji">' + set.a.pic + '</div>' + infoTable(set.a, function () { return '?'; }, rows) + '</div>';
    h += '<div class="card"><h3>Step 2: You answer.</h3><p class="small mute noi18n" style="margin-top:0">' + tx({ en: 'The AI asks you about <b>' + esc(set.b.who) + '</b>. Answer from this card. Short answers are fine.', uz: 'AI sizdan <b>' + esc(set.b.who) + "</b> haqida so'raydi. Shu kartadan javob bering. Qisqa javob ham bo'ladi.", ru: 'ИИ спрашивает вас о <b>' + esc(set.b.who) + '</b>. Отвечайте по этой карточке. Можно коротко.' }) + '</p>'
      + '<div class="big-emoji">' + set.b.pic + '</div>' + infoTable(set.b, null, Object.keys(set.b.info)) + '</div>';
    h += spFoot('<button class="btn ghost" data-go="sp2">New pictures</button>');
    screen(h);
  }
  function infoTable(person, fill, rows) {
    return '<table class="tbl">' + rows.map(function (k) { var v = fill ? fill(k) : esc(person.info[k]); return '<tr><td>' + esc(k) + '</td><td>' + v + '</td></tr>'; }).join('') + '</table>';
  }

  // ---------- marking writing and speaking with the exam criteria (0-5 each) ----------
  var WCRIT = [
    ['task', 'Task', 'All the points, with details, on topic, the right length. 1–2 gaps = 5 · 3–5 = 3 · 6 or more = 1.'],
    ['org', 'Organisation', 'A clear start, middle and end; ideas in a good order. 1–2 problems = 5 · 3–5 = 3 · 6 or more = 1.'],
    ['gram', 'Grammar', 'Grammar mistakes. 1–2 = 5 · 3–5 = 3 · 6 or more = 1. A 5 also needs some correct longer sentences.'],
    ['voc', 'Vocabulary', 'Topic words, not the same words again and again. 1–2 wrong words = 5 · 3–5 = 3 · 6 or more = 1.'],
    ['link', 'Linking words', 'Ideas joined with linking words, used correctly. 1–2 mistakes = 5 · 3–5 = 3 · 6 or more = 1.']
  ];
  var SCRIT = [
    ['sgram', 'Grammar', ''],
    ['svoc', 'Vocabulary and pronunciation', ''],
    ['scom', 'Communication', '']
  ];
  // the centre's speaking bands: 1-2 mistakes = 5, 3-5 = 3, 6 or more = 1 (Elementary: 6-10 = 1); what a 5 needs depends on the level
  var SBANDS = {
    beginner: ['correct simple sentences', 'enough words for the task, clear pronunciation', 'understands the questions and answers them; does not need them again'],
    elementary: ['good control of simple sentences', 'everyday words, easy to understand', 'keeps a simple conversation going with very little help'],
    b1: ['simple sentences correct, and tries some longer, harder ones (if, which, have done)', 'enough words to give and share opinions; clear stress and sounds', 'starts turns, not only answers; asks the partner and agrees on an answer with little help']
  };
  function setSpeakCrit() {
    var b = SBANDS[L.id] || SBANDS.b1, one = L.id === 'elementary' ? '6–10' : '6 or more';
    SCRIT.forEach(function (c, i) { c[2] = '5 = ' + b[i] + ', 1–2 mistakes · 3 = 3–5 mistakes · 1 = ' + one + ' mistakes.'; });
  }
  function linkers() {
    return (L.writingLink || 'and, but, because, so, then').split(/,\s*/).concat(['and', 'but', 'because', 'so', 'then', 'also', 'when', 'however', 'although', 'first', 'finally'])
      .filter(function (x, i, a) { return a.indexOf(x) === i; });
  }
  function wSuggest(sec) {
    var t = (sec.text || '').trim(), n = words(t), w = sec.w, ticks = sec.ticks || [];
    if (!n) return { task: 0, org: 0, voc: 0, link: 0, lk: 0 };
    var f = w.b.filter(function (_, i) { return ticks[i]; }).length / w.b.length;
    var task = f === 1 ? 5 : f >= 0.66 ? 3 : f > 0 ? 2 : 1;
    if (n < minW()) task = Math.min(task, n < L.writingWords / 2 ? 1 : 3);
    var sents = t.split(/[.!?]+\s+/).filter(Boolean);
    var org = 5 - (sents.filter(function (x) { return /^[a-z]/.test(x); }).length ? 1 : 0) - (/[.!?]$/.test(t) ? 0 : 1)
      - ((t.match(/(^|[^A-Za-z'])i([^A-Za-z'])/g) || []).length ? 1 : 0) - (sents.length < w.b.length ? 1 : 0);
    var ws = t.toLowerCase().match(/[a-z']+/g) || [], uniq = ws.filter(function (x, i) { return ws.indexOf(x) === i; }).length / ws.length;
    var voc = n < 15 ? 1 : uniq >= 0.62 ? 5 : uniq >= 0.55 ? 4 : uniq >= 0.45 ? 3 : 2;
    var low = ' ' + t.toLowerCase().replace(/[^a-z' ]/g, ' ') + ' ';
    var lk = linkers().filter(function (x) { return low.indexOf(' ' + x + ' ') >= 0; });
    var link = lk.length >= 4 ? 5 : lk.length === 3 ? 4 : lk.length === 2 ? 3 : lk.length === 1 ? 2 : 1;
    if (n < minW()) { voc = Math.min(voc, n < L.writingWords / 2 ? 2 : 3); org = Math.min(org, n < L.writingWords / 2 ? 2 : 3); }
    return { task: task, org: Math.max(1, org), voc: voc, link: link, lk: lk };
  }
  function critHtml(list, marks, sug, kind) {
    return list.map(function (c) {
      var v = marks[c[0]];
      return '<div class="crit"><div><b>' + c[1] + '</b>' + (sug && sug[c[0]] != null ? ' <span class="small mute">· the app suggests ' + sug[c[0]] + '</span>' : '')
        + '<div class="small mute">' + esc(c[2]) + '</div></div><div class="marks">'
        + [0, 1, 2, 3, 4, 5].map(function (m) { return '<button class="mk' + (v === m ? ' sel' : '') + '" data-mk="' + kind + ':' + c[0] + ':' + m + '">' + m + '</button>'; }).join('') + '</div></div>';
    }).join('');
  }
  function markTotal(list, marks) {
    var s = 0, all = true; marks = marks || {};
    list.forEach(function (c) { if (marks[c[0]] == null) all = false; else s += marks[c[0]]; });
    return { s: s, max: list.length * 5, all: all, p: Math.round(s * 100 / (list.length * 5)) };
  }
  function totHtml(list, marks) {
    var t = markTotal(list, marks);
    return t.all ? 'Your mark: <b>' + t.s + ' / ' + t.max + '</b> = <b style="color:' + (t.p >= L.pass ? 'var(--ok)' : 'var(--bad)') + '">' + t.p + '%</b>' : '<span class="mute">Choose a mark for every line.</span>';
  }
  function saveCrit(list, marks, prefix) {
    list.forEach(function (c) { var k = prefix + c[1], v = S.tags[k] || [0, 0]; v[0] += marks[c[0]]; v[1] += 5; S.tags[k] = v; });
    save();
  }
  var SPM = { marks: {} }, SQ = null, SQi = 0, MT = null;
  function saveWriting() {
    var ws = T.wsec, wt = markTotal(WCRIT, ws.marks);
    if (!wt.all) return alert('Choose a mark for every line first.');
    if (ws.saved) return doneScreen(ic('pen') + ' ' + wt.p + '%');
    ws.saved = true; saveCrit(WCRIT, ws.marks, 'Writing: ');
    S.log = (S.log || []).concat([{ k: 'Writing (your mark)', r: wt.s, t: wt.max, d: new Date().toLocaleDateString('en-GB') }]).slice(-60); save();
    coachDone(T.ckey || 'write', wt.p);
    doneScreen(ic('pen') + ' ' + wt.p + '%');
  }
  function saveSpeaking(mock) {
    var st = markTotal(SCRIT, SPM.marks);
    if (!st.all) return alert('Choose a mark for every line first.');
    saveCrit(SCRIT, SPM.marks, 'Speaking: ');
    S.log = (S.log || []).concat([{ k: 'Speaking (your mark)', r: st.s, t: st.max, d: new Date().toLocaleDateString('en-GB') }]).slice(-60); save();
    if (mock) { C(); skPush('speaking', st.p); save(); T = MT; MT = null; SQ = null; T.speak = st.p; T.speakMarks = SPM.marks; return mockResults(); }
    coachDone((T && T.ckey) || 'sp:1', st.p);
    if (T && T.full) spParts().forEach(function (n) { C().last['sp:' + n] = { t: Date.now(), p: st.p }; }), save();
    doneScreen(ic('mic') + ' ' + st.p + '%');
  }
  function spMark() {
    var mock = !!SQ;
    var h = topBar('Mark your speaking', mock ? '' : '<button class="btn ghost" data-go="home" style="padding:6px 12px">Home</button>');
    h += '<div class="card"><p class="small" style="margin-top:0">On Speaking Day the teacher gives 0–5 for each of these. Paste the AI\'s APP line below and the marks fill in, or choose them yourself.</p>'
      + critHtml(SCRIT, SPM.marks, null, 's') + '<p id="stot" style="margin:10px 0 0">' + totHtml(SCRIT, SPM.marks) + '</p></div>';
    h += '<div class="card"><b>Practised with an AI examiner?</b>' + pasteHtml('sp') + '</div>';
    h += '<div class="card small noi18n">' + tx({ en: '<b>How to get a 5:</b> answer in full sentences, give a reason (<i>because…</i>) and an example, use words from the units, and keep talking. In pair tasks, ask your partner: <i>What do you think?</i>',
      uz: "<b>5 olish uchun:</b> to'liq gaplar bilan javob bering, sabab (<i>because…</i>) va misol keltiring, Unitlardagi so'zlardan foydalaning va gapirishda davom eting. Juftlik topshirig'ida sherigingizdan so'rang: <i>What do you think?</i>",
      ru: '<b>Как получить 5:</b> отвечайте полными предложениями, называйте причину (<i>because…</i>) и пример, используйте слова из юнитов и продолжайте говорить. В парных заданиях спрашивайте партнёра: <i>What do you think?</i>' }) + '</div>';
    h += '<div class="foot"><div class="in">' + (mock ? '<button class="btn" data-go="smarked">See my final result</button>' : '<button class="btn" data-go="ssave">' + tx({ en: 'Save · Next', uz: 'Saqlash · Keyingi', ru: 'Сохранить · Дальше' }) + ' ' + ic('next') + '</button>') + '</div></div>';
    screen(h);
  }
  function spNext() { SQi++; if (SQi < SQ.length) return runSQ(); spMark(); }
  function runSQ() { var n = SQ[SQi]; if (n === 1) return sp1(1); if (n === 2) return sp2(); return L.speaking.p3type === 'qs' ? sp1(3) : talk(3); }
  function spMock() { MT = T; SPM = { marks: {} }; SQ = [1, 2].concat(L.speaking.p3 ? [3] : []); SQi = 0; runSQ(); }
  function spFoot(newBtn) {
    if (SQ) return '<div class="foot"><div class="in"><button class="btn" data-go="spnext">' + (SQi < SQ.length - 1 ? 'Next part' : 'Finish speaking') + '</button></div></div>';
    return '<div class="foot"><div class="in">' + newBtn + '<button class="btn" data-go="spmark">Mark my speaking</button></div></div>';
  }

  // ---------- prompts for Gemini (the school's AI for marking) ----------
  var CEFR = { beginner: 'A1', elementary: 'A2', 'pre-intermediate': 'B1', intermediate: 'B1+' };
  function lvlName() { return L.name + ' (' + (CEFR[L.id] || '') + ')'; }
  var AIP = {};
  var AIS = [
    { k: 'gemini', n: 'Gemini', u: 'https://gemini.google.com/app', d: 'gemini.google.com', c: '#4285F4', voice: true }
  ];
  function myAi() { return localStorage.getItem('examprep-ai'); }
  function lowLevel() { return /^(beginner|elementary)$/.test(L.id); }
  function aiCard(id, title, steps, gen, open, paste) {
    AIP[id] = gen();
    var voice = id === 'sp', list = AIS.filter(function (a) { return !voice || a.voice; });
    return '<div class="card"><details' + (open ? ' open' : '') + '><summary><b>' + title + '</b></summary>'
      + '<ol class="small" style="padding-left:22px;margin:8px 0">' + steps.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>'
      + '<div class="ais">' + list.map(function (a) {
        return '<button class="aib" data-aiopen="' + id + ':' + a.k + '"><span class="aiic" style="background:' + a.c + '">' + a.n[0]
          + '<img alt="" src="https://www.google.com/s2/favicons?domain=' + a.d + '&sz=64" onerror="this.remove()"></span>' + a.n + '</button>';
      }).join('') + '</div>'
      + '<p class="small mute" id="aimsg-' + id + '" style="margin:6px 0 0">Tap Gemini: it copies the prompt and opens Gemini.</p>'
      + '<details style="margin-top:8px"><summary class="small">See the prompt</summary><textarea readonly class="aip" id="aip-' + id + '" style="min-height:120px;font-size:13px;margin-top:6px">' + esc(AIP[id]) + '</textarea>'
      + '<button class="btn ghost" data-ai="' + id + '" style="margin-top:8px;width:100%">Copy only</button></details>'
      + (paste ? pasteHtml(id) : '') + '</details></div>';
  }
  function pasteHtml(id) {
    var ex = id === 'sp' ? 'APP S 4 3 3 U19G U10V' : 'APP W 4 3 2 3 4 U7G U5V';
    return '<div class="paste"><b class="small">' + tx({ en: 'Paste the AI\'s whole answer here:', uz: "AI javobini to'liq shu yerga qo'ying:", ru: 'Вставьте сюда весь ответ ИИ:' }) + '</b>'
      + '<textarea id="apl-' + id + '" placeholder="… ' + ex + '" autocomplete="off" style="min-height:70px;margin-top:6px"></textarea><button class="btn" data-apl="' + id + '" style="margin-top:6px;width:100%">' + tx({ en: 'Use it', uz: 'Ishlatish', ru: 'Готово' }) + '</button><div class="small" id="aplmsg-' + id + '" style="margin-top:4px"></div></div>';
  }
  // the AI's last line, e.g. "APP W 4 3 2 3 4 U7G U5V": marks in criteria order, then weak units
  function useAppLine(id) {
    var inp = $('#apl-' + id), msg = $('#aplmsg-' + id), v = (inp && inp.value || '').toUpperCase().replace(/[`*_]/g, ' ');
    var kind = id === 'sp' ? 'S' : 'W', list = kind === 'W' ? WCRIT : SCRIT;
    // the AI's whole answer can be pasted: the last APP line counts
    var re = new RegExp('APP[ \\t]*' + kind + '[ \\t]*[:\\-]?[ \\t]*([0-5](?:[ \\t,;/]+[0-5]){' + (list.length - 1) + '})(.*)', 'g'), m = null, mm;
    while ((mm = re.exec(v))) m = mm;
    if (!m) { if (msg) msg.innerHTML = '<span style="color:var(--bad)">I can\'t read this. Copy the AI\'s last line. It starts with <b>APP ' + kind + '</b> and has ' + list.length + ' marks.</span>'; return; }
    var nums = m[1].split(/[\s,;/]+/).map(Number);
    var tags = (m[2].match(/U\s*\d{1,2}\s*[GV]/g) || []).map(function (c) { c = c.replace(/\s/g, ''); return 'u' + parseInt(c.slice(1), 10) + c.slice(-1).toLowerCase(); })
      .filter(function (t, i, a) { return a.indexOf(t) === i && unitById(+t.slice(1, -1)); }).slice(0, 5);
    var marks = kind === 'W' ? T.wsec.marks : SPM.marks;
    list.forEach(function (c, i) { marks[c[0]] = nums[i]; });
    if (tags.length) { S.ai = (S.ai || []).concat([{ k: kind === 'W' ? 'Writing' : 'Speaking', d: new Date().toLocaleDateString('en-GB'), tags: tags, t: Date.now() }]).slice(-10); save(); }
    var done = '<span style="color:var(--ok)"><b>Done ✓</b> Marks filled in' + (tags.length ? '. Weak points saved: ' + esc(tags.map(tagName).join('; ')) : '') + '.</span>';
    if (kind === 'W') {
      var c = $('#wcrit'); if (c) c.innerHTML = critHtml(WCRIT, marks, wSuggest(T.wsec), 'w');
      var te = $('#wtot'); if (te) te.innerHTML = totHtml(WCRIT, marks);
      if (!T.wmode) return saveWriting(); // practice: saved at once, then the next step
      if (msg) msg.innerHTML = done + ' <span class="mute">Check them below.</span>';
    } else { if (!SQ) return saveSpeaking(false); spMark(); var m2 = $('#aplmsg-sp'); if (m2) m2.innerHTML = done; }
  }
  // copy synchronously (still inside the tap) so opening a new tab afterwards doesn't break it
  function copyNow(id) {
    var ta = $('#aip-' + id), ok = false;
    if (ta) { var ro = ta.readOnly; ta.readOnly = false; ta.focus(); ta.select(); ta.setSelectionRange(0, ta.value.length); try { ok = document.execCommand('copy'); } catch (e) { } ta.readOnly = ro; ta.blur(); }
    if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(AIP[id]).catch(function () { }); ok = true; }
    return ok;
  }
  function aiCopy(id, el) { el.textContent = copyNow(id) ? 'Copied ✓ Now paste it into your AI' : 'Select the text above and copy it'; }
  function aiOpen(v, el) {
    var p = v.split(':'), id = p[0], a = AIS.filter(function (x) { return x.k === p[1]; })[0];
    var ok = copyNow(id);
    localStorage.setItem('examprep-ai', a.k);
    $$('[data-aiopen]').forEach(function (b) { var on = b === el; b.classList.toggle('sel', on); var sm = b.querySelector('small'); if (sm) sm.remove();  });
    var m = $('#aimsg-' + id); if (m) m.innerHTML = ok ? '<b style="color:var(--ok)">Copied ✓</b> In ' + a.n + ', press and hold the message box, then <b>Paste</b>' + (id === 'sp' ? ', send it and turn on voice mode.' : ' and send.') : 'Open "See the prompt" and copy it yourself.';
    window.open(a.u, '_blank', 'noopener');
  }
  function critLines(list) { return list.map(function (c, i) { return (i + 1) + '. ' + c[1] + ': ' + c[2]; }).join('\n'); }
  function aName() { return (/^[AEIOU]/.test(L.name) ? 'an ' : 'a ') + L.name; }
  // beginners and elementary choose Uzbek or Russian in the chat; the others get simple English
  function langAsk(when) {
    if (!lowLevel()) return 'Language: write all your feedback in simple English for ' + aName() + ' student: short sentences, easy words.';
    return 'Language: ' + when + ', ask me only this and wait for my answer:\n'
      + '"Feedback in Uzbek or Russian? / Izoh o\'zbekchami yoki ruschami? / Отзыв на узбекском или русском?"\n'
      + 'Then write ALL your feedback in the language I choose (Uzbek in Latin script), headings too. Keep my English words, my mistakes and the corrections in English. Use very short, easy sentences: I am ' + aName() + ' student.';
  }
  function feedbackRule(kind, max) {
    var n = kind === 'W' ? 5 : 3, ex = kind === 'W' ? 'Linking words 2/5' : 'Communication 2/5';
    return 'My feedback must be SHORT and easy to read on a phone: about 120 words, no table, no long paragraphs, no list of every mistake. Use exactly these 5 headings:\n'
      + '1. Mark: total out of ' + max + ' and the percentage. The pass mark is ' + L.pass + '%: write "Pass" or "Not yet".\n'
      + '2. Good: one thing I did well, one sentence.\n'
      + '3. Work on: the 2 or 3 things that will raise my mark the most, the most important first. For each one: the mark it costs me (e.g. "' + ex + '"), what to do in one short sentence, and one example: my words → the correct words.\n'
      + '4. Revise: 1–3 topics from my course list, as "Unit 7: past simple".\n'
      + '5. Next time: one sentence I can remember before my next ' + (kind === 'W' ? 'writing' : 'speaking') + '.\n'
      + 'Do not give the ' + n + ' marks one by one in the feedback: the app shows them.';
  }
  function appRule(kind, names) {
    var ex = kind === 'W' ? 'APP W 4 3 2 3 4 U7G U19G U5V' : 'APP S 4 3 3 U19G U10V';
    return 'After the feedback, write a line with only "---". Under it, write ONE line for my practice app, exactly like this example, in English letters:\n' + ex + '\n'
      + 'A computer reads this line: always write it, as the very last line, start it with APP, only numbers and codes, no bold, stars, quotes or code blocks, and never translate it.\n'
      + 'After "APP ' + kind + '", write my ' + names.length + ' marks (0–5) in this order: ' + names.join(', ') + '. Then up to 5 codes for the course topics I must revise: U + unit number + G for grammar or V for words. Nothing else on that line.';
  }
  function courseList() {
    return (L.units || []).map(function (u) { return 'Unit ' + u.u + ' (' + u.t + '): grammar: ' + u.g + '; words: ' + u.v; }).join('\n');
  }
  function writingPrompt(sec) {
    var w = sec.w;
    return function () {
      var t = (sec.text || '').trim();
      return 'You are an English examiner. Mark my writing for the ' + lvlName() + ' level final exam. Be fair and strict, like the real exam.\n\n'
        + 'The task: ' + w.t + ' Write ' + (L.writingLabel || L.writingWords) + ' words. Say:\n' + w.b.map(function (x) { return '- ' + x; }).join('\n') + '\n\n'
        + 'Mark each of these from 0 to 5 (4 and 2 are in between):\n' + critLines(WCRIT) + '\n\n'
        + langAsk('Before you write any feedback') + '\n\n'
        + feedbackRule('W', 25) + '\n\n'
        + appRule('W', WCRIT.map(function (c) { return c[1]; })) + '\n\n'
        + 'If I ask for more later (all my mistakes, my text corrected), help me, and end that answer with the same APP line.\n\n'
        + 'My course list (Units 1–20):\n' + courseList() + '\n\n'
        + 'My text (' + words(t) + ' words):\n\"\"\"\n' + (t || '(empty)') + '\n\"\"\"';
    };
  }
  function speakPrompt(n, body, start) {
    return function () {
      return 'You are my English speaking examiner for the ' + lvlName() + ' level final exam. We are using voice mode. Speak slowly and clearly, in simple English for my level.\n\n'
        + (n ? 'This is Speaking Part ' + n + '. ' : '') + body + '\n\n'
        + 'Rules:\n- Ask one question at a time, then wait for my answer.\n- Do not correct me or give marks during the test.\n'
        + '- If I don\'t understand, say it again once, then say it in easier words.\n- If my answer is very short, ask "Why?" or "Can you tell me more?" one time.\n\n'
        + 'When the test is finished, mark me from 0 to 5 for each of these (4 and 2 are in between):\n' + critLines(SCRIT) + '\n'
        + 'You hear me through speech recognition: do not take off marks for small sounds you are not sure about.\n\n'
        + langAsk('When the test is finished, before any feedback') + '\n\n'
        + feedbackRule('S', 15) + ' Say the feedback and also write it as text.\n\n'
        + appRule('S', SCRIT.map(function (c) { return c[1]; })) + '\n\n'
        + 'My course list (Units 1–20):\n' + courseList() + '\n\n'
        + 'Start now: say "Hello! Are you ready? Let\'s start." and ' + (start || 'ask the first question.');
    };
  }
  function spSteps() { return ['Tap Gemini below. It copies the examiner prompt.', 'Paste it, send it, then turn on <b>voice mode</b>.', 'Do the test out loud.'].concat(lowLevel() ? ['At the end Gemini asks: Uzbek or Russian? Answer it.'] : []).concat(['Read your feedback. Then copy the whole answer and paste it in <b>Mark my speaking</b>.']); }
  function bodyQs(qs) { return 'Ask me these questions, in this order:\n' + qs.map(function (q, i) { return (i + 1) + '. ' + q; }).join('\n'); }
  function spAiQs(n, qs) { return aiCard('sp', ic('mic') + ' Practise with an AI examiner (voice)', spSteps(), speakPrompt(n, bodyQs(qs)), true); }
  function bodyTalk(task) {
    return 'Read me the task: "' + task.say + '"\nMy pictures show: ' + task.scene.map(function (x) { return x[1]; }).join(', ') + '. (I can see them on my screen.)\n'
      + (/together/i.test(task.say) ? 'This is a pair task, so you are also my partner. Talk with me for about ' + fmtSec(task.time) + ': give your own short ideas, ask what I think, and let me speak more than you. Do not decide everything for me.'
        : 'Then let me talk for about ' + fmtSec(task.time) + '. Do not interrupt me.')
      + (task.follow ? '\nAfter that, ask me these questions one by one:\n' + task.follow.map(function (q, i) { return (i + 1) + '. ' + q; }).join('\n') : '');
  }
  function spAiTalk(n, task) { return aiCard('sp', ic('mic') + ' Practise with an AI examiner (voice)', spSteps(), speakPrompt(n, bodyTalk(task)), true); }
  function bodyInfo(set, full) {
    var a = set.a, b = set.b, ka = Object.keys(a.info), kb = Object.keys(b.info);
    var body = 'It is a question-and-answer task: ' + set.title + '.\n'
      + 'Step 1: I ask you questions. You know about ' + a.who + ': ' + ka.map(function (k) { return k + ' = ' + a.info[k]; }).join('; ') + '. I will ask about: ' + ka.join(', ') + '. Answer with short answers. If my question has a mistake, still answer, but remember the mistake for the end.\n'
      + 'Step 2: you ask me about ' + b.who + '. I have the information on my screen. Ask these questions one by one:\n' + kb.map(function (k, i) { return (i + 1) + '. ' + set.askB[k]; }).join('\n') + '\n'
      + (full ? 'Start this part by telling me to ask my first question.' : 'Start with step 1: tell me to ask my first question.');
    return body;
  }
  function spAiInfo(set) { return aiCard('sp', ic('mic') + ' Practise with an AI examiner (voice)', spSteps(), speakPrompt(2, bodyInfo(set), 'tell me to ask my first question.'), true); }

  // ---------- unit tests ----------
  function unitTest(n) {
    var u = unitById(n); if (!u) return;
    var pair = 'w' + (n % 2 ? n + '-' + (n + 1) : (n - 1) + '-' + n);
    var key = function (x) { return norm(x.q).slice(0, 18); }, seen = unitItems(n).map(key);
    var items = shuffle(unitItems(n)).concat(pick((L.vocab || []).filter(function (x) { return x.tag === pair && seen.indexOf(key(x)) < 0; }), 2));
    practice('g', { items: items, title: 'Unit ' + n + ' · ' + u.t });
    T.unit = n; T.ckey = 'unit:' + n; T.again = function () { unitTest(n); };
    var c = $('.card'); if (c) c.insertAdjacentHTML('beforebegin', '<div class="note small"><b>Grammar:</b> ' + esc(u.g) + '<br><b>Words:</b> ' + esc(u.v) + '</div>');
  }

  // ---------- am I ready? ----------
  function frac(s) { var m = /(\d+)\/(\d+)/.exec(s || ''); return m ? pct(+m[1], +m[2]) : null; }
  function avg(a) { a = a.filter(function (x) { return x != null; }); return a.length ? Math.round(a.reduce(function (x, y) { return x + y; }, 0) / a.length) : null; }
  function readyInfo() {
    var U = L.units || [], R = S.units || {};
    var done = U.filter(function (u) { return R[u.u]; }), low = done.filter(function (u) { return R[u.u].p < L.pass; }), todo = U.filter(function (u) { return !R[u.u]; });
    var mocks = (S.log || []).filter(function (x) { return x.k === 'Mock exam'; }), full = mocks.filter(function (x) { return x.fin != null; }), last3 = mocks.slice(-3);
    var comp = { Listening: avg(last3.map(function (x) { return frac(x.l); })), Reading: avg(last3.map(function (x) { return frac(x.rd); })), Writing: avg(last3.map(function (x) { return x.w; })), Speaking: avg(last3.map(function (x) { return x.s; })) };
    var fins = full.slice(-2).map(function (x) { return x.fin; }), finAvg = avg(fins), margin = L.pass + 5;
    var weakT = Object.keys(S.tags || {}).filter(function (t) { return S.tags[t][1] >= 3 && pct(S.tags[t][0], S.tags[t][1]) < L.pass; });
    var checks = [
      { ok: U.length && done.length >= U.length - 2 && low.length <= 2, t: 'Unit tests', d: done.length + ' of ' + U.length + ' done' + (low.length ? ' · ' + low.length + ' below ' + L.pass + '%' : ''), need: 'Do every unit test. Pass at least ' + (U.length - 2) + ' of them.' },
      { ok: full.length >= 2, t: 'Full mock exams', d: full.length + ' done with speaking' + (mocks.length > full.length ? ' (' + (mocks.length - full.length) + ' without speaking)' : ''), need: 'Do at least 2 full mocks, Day 2 speaking too.' },
      { ok: fins.length >= 2 && finAvg >= margin, t: 'Mock score', d: finAvg == null ? 'no full mock yet' : 'last ' + fins.length + ': ' + finAvg + '% on average', need: 'Get ' + margin + '% or more in your last 2 full mocks. The real exam feels harder, so you need a safety margin.' },
      { ok: Object.keys(comp).every(function (k) { return comp[k] != null && comp[k] >= L.pass; }), t: 'All 4 parts', d: Object.keys(comp).map(function (k) { return k + ' ' + (comp[k] == null ? '–' : comp[k] + '%'); }).join(' · '), need: 'Every part needs ' + L.pass + '% or more. One weak part can pull you down.' },
      { ok: weakT.length <= 3, t: 'Weak points', d: weakT.length + ' topic' + (weakT.length === 1 ? '' : 's') + ' below ' + L.pass + '%', need: 'Practise your weak points until 3 or fewer are left.' }
    ];
    var nOk = checks.filter(function (c) { return c.ok; }).length;
    return { U: U, R: R, low: low, todo: todo, last3: last3, comp: comp, checks: checks, nOk: nOk };
  }
  function ready() {
    var I = readyInfo(), U = I.U, R = I.R, low = I.low, todo = I.todo, last3 = I.last3, comp = I.comp, checks = I.checks, nOk = I.nOk;
    var v = nOk === checks.length ? ['var(--ok)', 'Ready ✓', 'You are ready. Keep doing one mock a week and revise your weak points.']
      : nOk >= 3 ? ['#C27C0E', 'Almost', 'You are close. Fix the red lines below.'] : ['var(--bad)', 'Not yet', 'Not ready yet. Start with the unit tests, then do a full mock.'];
    var h = topBar('Am I ready?', '<button class="btn ghost" data-go="home" style="padding:6px 12px">Home</button>') + coachCard();
    h += '<div class="card" style="text-align:center"><div class="score" style="color:' + v[0] + '">' + v[1] + '</div><p style="margin:4px 0 0">' + v[2] + '</p><p class="small mute" style="margin:6px 0 0">' + nOk + ' of ' + checks.length + ' checks passed</p></div>';
    h += '<div class="card">' + checks.map(function (c) {
      return '<div class="rchk"><span class="ic">' + (c.ok ? ic('ok', 'g') : ic('no', 'r')) + '</span><div><b>' + c.t + '</b> <span class="small mute">· ' + c.d + '</span>' + (c.ok ? '' : '<div class="small">' + c.need + '</div>') + '</div></div>';
    }).join('') + '</div>';
    if (last3.length) h += '<div class="card"><h3>Your 4 parts (last ' + last3.length + ' mock' + (last3.length > 1 ? 's' : '') + ')</h3>' + Object.keys(comp).map(function (k) {
      return '<div class="row" style="justify-content:space-between;margin-top:8px"><b>' + k + '</b><span>' + (comp[k] == null ? '<span class="mute">not done</span>' : comp[k] + '%') + '</span></div>' + bar(comp[k] || 0, L.pass);
    }).join('') + '</div>';
    var next = low.concat(todo).slice(0, 8);
    if (next.length) h += '<div class="card"><h3>Unit tests to do next</h3><div class="ugrid">' + next.map(function (u) { var r = R[u.u]; return '<button class="ub' + (r ? ' bad' : '') + '" data-unit="' + u.u + '" title="' + esc(u.t) + '"><b>' + u.u + '</b><span>' + (r ? r.p + '%' : 'new') + '</span></button>'; }).join('') + '</div></div>';
    h += '<div class="card"><button class="btn big" data-go="mockintro">Do a mock exam</button><button class="btn big ghost" data-go="weak" style="margin-top:8px">Practise my weak points</button></div>';
    screen(h);
  }

  // ---------- weak points ----------
  function wpRow(t) {
    var s = S.tags[t], p = pct(s[0], s[1]);
    return '<div class="wp"><div><b>' + esc(tagName(t)) + '</b><div class="small mute">' + s[0] + ' / ' + s[1] + (tagKind(t) === 'p' ? ' points' : ' right') + '</div></div><div>' + bar(p, L.pass) + '<div class="small" style="text-align:right">' + p + '%</div></div>'
      + (drillItems(t).length || PART[t] || tagKind(t) === 'p' ? '<button class="btn' + (p >= 80 ? ' ghost' : '') + '" data-drill="' + esc(t) + '" style="padding:8px">Practise</button>' : '<span></span>') + '</div>';
  }
  function weak() {
    var tags = Object.keys(S.tags || {}).filter(function (t) { return S.tags[t][1] > 0; });
    var P = function (t) { return pct(S.tags[t][0], S.tags[t][1]); };
    tags.sort(function (a, b) { return P(a) - P(b); });
    var h = topBar('My weak points', '<button class="btn ghost" data-go="home" style="padding:6px 12px">Home</button>') + coachCard();
    var ai = (S.ai || []).slice(-3).reverse();
    if (!tags.length && !ai.length) h += '<div class="card">No answers yet. Do a unit test, a mock exam or practise a part first.</div>';
    var low = tags.filter(function (t) { return P(t) < L.pass; });
    if (low.length) {
      var units = {}; low.forEach(function (t) { tagUnits(t).forEach(function (u) { units[u] = 1; }); });
      Object.keys(S.units || {}).forEach(function (u) { if (S.units[u].p < L.pass) units[u] = 1; });
      var grp = function (k) { return low.filter(function (t) { return tagKind(t) === k; }).slice(0, 4).map(tagName); };
      var sum = [['Grammar', grp('g')], ['Words', grp('v')], ['Exam skills', grp('s')], ['Writing / speaking', grp('p')]].filter(function (x) { return x[1].length; });
      h += '<div class="card"><h2>Revise first</h2>' + sum.map(function (x) { return '<p style="margin:6px 0"><b>' + x[0] + ':</b> ' + esc(x[1].join(' · ')) + '</p>'; }).join('')
        + (Object.keys(units).length ? '<p style="margin:6px 0"><b>Units to revise in your book:</b> ' + Object.keys(units).sort(function (a, b) { return a - b; }).join(', ') + '</p><div class="ugrid">' + Object.keys(units).sort(function (a, b) { return a - b; }).map(function (u) { return '<button class="ub bad" data-unit="' + u + '"><b>' + u + '</b><span>test</span></button>'; }).join('') + '</div>' : '') + '</div>';
    }
    if (ai.length) h += '<div class="card"><h3>The AI said: revise</h3>' + ai.map(function (x) {
      return '<p class="small mute" style="margin:8px 0 4px">' + esc(x.k) + ' · ' + esc(x.d) + '</p>' + x.tags.map(function (t) { return '<div class="wp"><div><b>' + esc(tagName(t)) + '</b></div><div></div><button class="btn" data-drill="' + t + '" style="padding:8px">Practise</button></div>'; }).join('');
    }).join('') + '</div>';
    [['g', 'Grammar'], ['v', 'Vocabulary'], ['s', 'Exam skills (listening and reading)'], ['p', 'Writing and speaking marks']].forEach(function (g) {
      var list = tags.filter(function (t) { return tagKind(t) === g[0]; });
      if (list.length) h += '<div class="card"><h3>' + g[1] + '</h3><p class="small mute" style="margin-top:0">Weakest first. The line is the pass mark.</p>' + list.map(wpRow).join('') + '</div>';
    });
    var log = (S.log || []).slice(-10).reverse();
    if (log.length) h += '<div class="card"><h3>Recent practice</h3>' + log.map(function (x) { return '<div class="small" style="display:flex;justify-content:space-between;border-top:1px solid var(--line);padding:5px 0"><span>' + esc(x.k) + '</span><span>' + x.r + ' / ' + x.t + ' · ' + esc(x.d) + '</span></div>'; }).join('') + '</div>';
    if (tags.length || ai.length) h += '<div class="card"><button class="btn ghost" data-go="reset">Clear my results</button></div>';
    screen(h);
  }
  function drillItems(tag) {
    var all = L.grammar.concat(L.vocab || [], allUnitItems()); Object.keys(L.parts).forEach(function (k) { if (L.parts[k].type === 'replies') all = all.concat(L.parts[k].src); });
    return all.filter(function (x) { return x.tag === tag; });
  }
  var PART = {};
  function drill(tag) {
    if (/^Writing: /.test(tag)) return writingPractice();
    if (/^Speaking: /.test(tag)) return sp1(1);
    var items = drillItems(tag);
    if (!items.length) return PART[tag] ? practice(PART[tag], { ckey: 'drill:' + tag }) : null;
    practice('g', { items: pick(items, 8), title: 'Practise: ' + tagName(tag), ckey: 'drill:' + tag });
  }

  // ---------- the coach: always one next step, never an end ----------
  // It reads everything the app knows (mock parts, practice results, weak points, the mistake bank,
  // the AI's weak units, unit tests, the exam date), scores every possible step and offers the best one.
  // When the student is ready it keeps going: weekly mocks and weak points, until the exam.
  // Daily homework: 4 coach steps a day, chosen for each student. A mock counts as the whole day.
  var DAILY = 4;
  function C() {
    var c = S.c = S.c || {};
    c.last = c.last || {}; c.recent = c.recent || []; c.skip = c.skip || {}; c.sk = c.sk || {};
    if (!c.seeded) { // first run: learn from the mocks already done
      c.seeded = 1;
      (S.log || []).filter(function (x) { return x.k === 'Mock exam'; }).slice(-3).forEach(function (x) {
        skPush('listening', frac(x.l)); skPush('reading', frac(x.rd)); skPush('writing', x.w); skPush('speaking', x.s);
      });
    }
    return c;
  }
  function skPush(sk, p) { if (p == null || isNaN(p)) return; var c = S.c; c.sk[sk] = (c.sk[sk] || []).concat([p]).slice(-4); }
  function skillOf(key) {
    if (/^part:/.test(key)) { var k = key.slice(5); return k === 'g' || k === 'v' ? 'words' : part(k).sec; }
    if (key === 'write') return 'writing';
    if (/^sp:/.test(key)) return 'speaking';
    if (key === 'mock') return 'mock';
    return 'words'; // fix, drill, unit
  }
  function today() { return new Date().toDateString(); }
  function coachDone(key, p, extra) {
    if (!key) return;
    var c = C(), sk = skillOf(key);
    c.last[key] = { t: Date.now(), p: p };
    c.recent = c.recent.concat([key]).slice(-8);
    if (c.day !== today()) { c.day = today(); c.n = 0; }
    c.n = key === 'mock' ? Math.max(DAILY, (c.n || 0) + 1) : (c.n || 0) + 1;
    c.since = key === 'mock' ? 0 : (c.since || 0) + 1;
    if (sk === 'mock' && extra) Object.keys(extra).forEach(function (k) { skPush(k, extra[k]); });
    else if (sk !== 'mock' && sk !== 'words') skPush(sk, p);
    c.res = { p: p, key: key };
    save();
  }
  function skEst(sk) { var a = (S.c.sk || {})[sk]; return a && a.length ? avg(a.slice(-3)) : null; }
  function ago(key) { var x = S.c.last[key]; return x ? (Date.now() - x.t) / 864e5 : null; }
  function skAgo(sk) {
    var best = null; Object.keys(S.c.last).forEach(function (k) { if (skillOf(k) === sk || (k === 'mock' && sk !== 'words')) { var d = ago(k); if (best == null || d < best) best = d; } });
    return best;
  }
  function nItems(k) {
    if (/^(tg|pack):/.test(k)) return testSrc(k).sections.reduce(function (a, x) { return a + x.items.length; }, 0);
    if (k === 'g') return 10; if (k === 'v') return 12;
    var P = L.parts[k]; if (!P) return 8; if (P.n) return P.n;
    var s0 = P.src[0]; return (s0.qs || s0.fields || s0.items || s0.answers || s0.ans || []).length || 6;
  }
  function examDays() {
    var g = myGroup(), m = (window.SCHEDULE || []).filter(function (x) { return x.days === g.days && x.time === g.time; })[0];
    return m ? daysLeft(m.final) : null;
  }
  function spParts() { return [1, 2].concat(L.speaking.p3 ? [3] : []); }
  // the best item inside one skill: never done first, then the lowest score, then the oldest
  function bestIn(keys) {
    return keys.map(function (k) { var x = S.c.last[k]; return { k: k, s: !x ? 1000 : (100 - (x.p || 0)) + ago(k) * 8 }; })
      .sort(function (a, b) { return b.s - a.s; })[0].k;
  }
  function stepFor(sk) {
    if (sk === 'listening' || sk === 'reading') {
      // one part at a time first; the full tests once every part was tried and the level is near the line
      var keys = Object.keys(L.parts).filter(function (k) { return L.parts[k].sec === sk; }), e = skEst(sk);
      if (keys.every(function (k) { return S.c.last['part:' + k]; }) && (e == null || e >= L.pass - 15)) keys = keys.concat(fullTests(sk));
      if (!keys.length) keys = fullTests(sk);
      if (!keys.length) return null;
      return bestIn(keys.map(function (k) { return 'part:' + k; }));
    }
    if (sk === 'writing') return 'write';
    if (sk === 'speaking') return bestIn(spParts().map(function (n) { return 'sp:' + n; }));
    return null;
  }
  function stepInfo(key) {
    var k = key.split(':'), I = { key: key };
    if (key === 'mock') return { key: key, ic: 'flag', t: tx({ en: 'Mock exam', uz: 'Mock imtihon', ru: 'Пробный экзамен' }), min: L.time.listening + L.time.reading + L.time.writing };
    if (key === 'fix') return { key: key, ic: 'again', t: tx({ en: 'Fix your mistakes', uz: "Xatolaringizni tuzating", ru: 'Исправьте ошибки' }), min: Math.max(3, Math.ceil(Math.min(8, (S.mist || []).length) * 0.6)) };
    if (key === 'write') return { key: key, ic: 'pen', t: tx({ en: 'Writing', uz: 'Yozish', ru: 'Письмо' }), min: L.time.writing };
    if (key === 'sp:1') return { key: key, ic: 'mic', t: tx({ en: 'Speaking test', uz: 'Gapirish testi', ru: 'Тест по говорению' }) + ' · ' + spParts().length + ' ' + tx({ en: 'parts', uz: 'qism', ru: 'части' }), min: 4 + spParts().length * 3 };
    if (k[0] === 'sp') return { key: key, ic: 'mic', t: tx({ en: 'Speaking', uz: 'Gapirish', ru: 'Говорение' }) + ' ' + k[1], min: 6 };
    if (k[0] === 'unit') { var u = unitById(+k[1]); return { key: key, ic: 'trophy', t: 'Unit ' + k[1] + (u ? ' · ' + u.t : ''), min: 5 }; }
    if (k[0] === 'drill') { var tg = key.slice(6); return { key: key, ic: 'target', t: tagName(tg), min: 5 }; }
    if (k[0] === 'part') {
      var pk = key.slice(5), P = part(pk), sec = P.sec, full = pk === 'real' || /^(tg|pack):/.test(pk);
      return { key: key, ic: pk === 'g' || pk === 'v' ? 'type' : sec === 'listening' ? 'headphones' : 'book', t: P.name, min: full ? L.time[sec] : Math.max(3, paceMin(sec, nItems(pk))) };
    }
    return I;
  }
  function steps() {
    var c = C(), out = [], pass = L.pass;
    function add(key, score, why) { if (key) out.push({ key: key, s: score, why: why }); }
    var mocks = (S.log || []).filter(function (x) { return x.k === 'Mock exam'; });
    var dMock = ago('mock'); if (dMock == null && mocks.length) dMock = 7; // a mock done before the coach existed
    var ed = examDays();
    // 1. the first time: see the level with a mock
    if (!mocks.length) add('mock', 88, tx({ en: 'First, see your level.', uz: "Avval darajangizni ko'ring.", ru: 'Сначала узнайте свой уровень.' }));
    else if (dMock >= 4 || c.since >= 12) add('mock', 52 + Math.min(20, dMock * 2) + (c.since >= 12 ? 10 : 0), tx({ en: 'Check your progress.', uz: "Natijangizni tekshiring.", ru: 'Проверьте прогресс.' }));
    // 2. the mistake bank
    var nm = (S.mist || []).length;
    if (nm >= 3) add('fix', 62 + Math.min(25, nm * 2), tx({ en: nm + ' old mistakes.', uz: nm + ' ta eski xato.', ru: nm + ' старых ошибок.' }));
    else if (nm) add('fix', 35, tx({ en: 'Clear your last mistakes.', uz: "Oxirgi xatolarni tuzating.", ru: 'Исправьте последние ошибки.' }));
    // 3. what the AI said: weak units, until the unit test is passed after it
    var aiU = {};
    (S.ai || []).slice(-3).forEach(function (e) { (e.tags || []).forEach(function (t) { var n = +t.slice(1, -1), x = c.last['unit:' + n];
      if (unitById(n) && !(x && x.t > (e.t || 0) && x.p >= pass)) aiU[n] = 1; }); });
    Object.keys(aiU).slice(0, 2).forEach(function (n, i) { add('unit:' + n, 76 - i * 4, tx({ en: 'The AI said: revise this.', uz: "AI aytdi: buni takrorlang.", ru: 'ИИ сказал: повторите это.' })); });
    // 4. weak points from all the answers
    Object.keys(S.tags || {}).filter(function (t) { var v = S.tags[t]; return !/^(Writing|Speaking): /.test(t) && v[1] >= 3 && pct(v[0], v[1]) < pass && (drillItems(t).length || PART[t]); })
      .sort(function (a, b) { return pct(S.tags[a][0], S.tags[a][1]) - pct(S.tags[b][0], S.tags[b][1]); }).slice(0, 3)
      .forEach(function (t, i) { add('drill:' + t, Math.min(72, 62 + (pass - pct(S.tags[t][0], S.tags[t][1])) / 5) - i * 4, tx({ en: 'A weak point.', uz: 'Zaif joy.', ru: 'Слабое место.' })); });
    // 5. the four skills: the weakest, the ones never tried, the ones not done for days
    ['listening', 'reading', 'writing', 'speaking'].forEach(function (sk) {
      var e = skEst(sk), d = skAgo(sk), key = stepFor(sk), sc, why;
      if (!key) return;
      if (e == null) { sc = 60; why = tx({ en: 'Not tried yet.', uz: "Hali sinab ko'rilmagan.", ru: 'Ещё не пробовали.' }); }
      else if (e < pass) { sc = 58 + Math.min(12, (pass - e) / 3); why = tx({ en: 'Below the pass mark: ' + e + '%.', uz: "O'tish balidan past: " + e + '%.', ru: 'Ниже проходного: ' + e + '%.' }); }
      else if (e < pass + 10) { sc = 42; why = tx({ en: 'Close to the line: ' + e + '%.', uz: 'Chegaraga yaqin: ' + e + '%.', ru: 'Близко к границе: ' + e + '%.' }); }
      else { sc = 24; why = tx({ en: 'Keep it strong.', uz: "Kuchli saqlang.", ru: 'Держите уровень.' }); }
      // balance: a skill missing from the last steps moves up
      if (c.recent.length >= 4 && !c.recent.some(function (r) { return skillOf(r) === sk || r === 'mock'; })) sc += 14;
      if (d != null && d >= 2) { sc += Math.min(18, d * 3); if (e != null && e >= pass) why = tx({ en: 'Not done for ' + Math.floor(d) + ' days.', uz: Math.floor(d) + ' kundan beri qilinmagan.', ru: 'Не делали ' + Math.floor(d) + ' дн.' }); }
      add(key, sc, why);
    });
    // 6. unit tests: failed ones, then the ones not done
    var U = L.units || [], R = S.units || {};
    U.filter(function (u) { return R[u.u] && R[u.u].p < pass; }).slice(0, 2).forEach(function (u) { add('unit:' + u.u, 50, tx({ en: 'Below ' + pass + '% last time.', uz: "O'tgan safar " + pass + '% dan past.', ru: 'В прошлый раз ниже ' + pass + '%.' })); });
    var todo = U.filter(function (u) { return !R[u.u]; });
    if (todo.length) add('unit:' + todo[0].u, 40 + Math.min(10, todo.length), tx({ en: 'Not done yet.', uz: 'Hali qilinmagan.', ru: 'Ещё не сделано.' }));
    // 7. always something
    add('part:g', 18, tx({ en: 'Quick grammar.', uz: 'Tezkor grammatika.', ru: 'Быстрая грамматика.' }));
    if (L.vocab) add('part:v', 16, tx({ en: 'Quick words.', uz: "Tezkor so'zlar.", ru: 'Быстрые слова.' }));
    // the exam is close: short steps, no new full mock the day before
    if (ed != null && ed >= 0 && ed <= 1) out.forEach(function (x) { if (x.key === 'mock') x.s -= 60; if (x.key === 'fix' || /^drill:/.test(x.key)) x.s += 15; });
    // variety: don't repeat the last step, change the skill
    var last = c.recent[c.recent.length - 1], lastSk = last && skillOf(last);
    out.forEach(function (x) {
      if (x.key === last) x.s -= 60; else if (c.recent.slice(-3).indexOf(x.key) > -1) x.s -= 20;
      if (lastSk && lastSk !== 'mock' && skillOf(x.key) === lastSk) x.s -= 15;
      var prev = c.recent[c.recent.length - 2]; if (prev && skillOf(prev) === lastSk && skillOf(x.key) === lastSk) x.s -= 15;
    });
    var seen = {};
    return out.sort(function (a, b) { return b.s - a.s; }).filter(function (x) { if (seen[x.key]) return false; seen[x.key] = 1; return true; });
  }
  function nextStep() { var s = steps()[0]; var i = stepInfo(s.key); i.why = s.why; return i; }
  // the coach's choices as swipeable cards: the best next step first, then the other good ones
  function stepSlides() { return steps().slice(0, 6).map(function (s) { var i = stepInfo(s.key); i.why = s.why; return i; }); }
  function deckHtml() {
    var sl = stepSlides();
    return '<div class="deck">' + sl.map(function (st, i) {
      return '<div class="slide' + (i ? '' : ' best') + '"><span class="stag">' + (i ? (i + 1) + ' / ' + sl.length : tx({ en: 'Best next', uz: 'Eng yaxshisi', ru: 'Лучший шаг' })) + '</span>'
        + '<div class="cnext"><span class="cic">' + ic(st.ic) + '</span><div><div class="ct">' + esc(st.t) + '</div><div class="small mute">' + esc(st.why || '') + ' · ' + st.min + ' ' + tx({ en: 'min', uz: 'daq', ru: 'мин' }) + '</div></div></div>'
        + '<button class="btn big" data-step="' + esc(st.key) + '">' + ic('play') + ' ' + tx({ en: 'Start', uz: 'Boshlash', ru: 'Начать' }) + '</button></div>';
    }).join('') + '</div>'
      + '<div class="dnav"><button class="dbtn prev" data-go="dprev" aria-label="Back">' + ic('next') + '</button><span class="ddots">'
      + sl.map(function (_, i) { return '<i class="' + (i ? '' : 'on') + '"></i>'; }).join('') + '</span>'
      + '<button class="dbtn" data-go="dnext" aria-label="Next">' + ic('next') + '</button></div>';
  }
  function deckDots(d) {
    var w = d.firstChild ? d.firstChild.offsetWidth + 10 : 1, max = d.scrollWidth - d.clientWidth, dots = d.parentNode.querySelectorAll('.ddots i');
    var k = d.scrollLeft >= max - 2 ? dots.length - 1 : Math.round(d.scrollLeft / w);
    Array.prototype.forEach.call(dots, function (x, i) { x.classList.toggle('on', i === k); });
  }
  function coachCard() {
    var c = C(), R = readyInfo(), n = c.day === today() ? c.n || 0 : 0;
    var lv = R.nOk === R.checks.length ? ['ok', tx({ en: 'Ready ✓', uz: 'Tayyor ✓', ru: 'Готов ✓' })] : R.nOk >= 3 ? ['mid', tx({ en: 'Almost', uz: 'Deyarli', ru: 'Почти' })] : ['bad', tx({ en: 'Not ready yet', uz: 'Hali tayyor emas', ru: 'Пока не готов' })];
    var ed = examDays();
    return '<div class="card coach noi18n">'
      + '<div class="row" style="justify-content:space-between"><b>' + ic('compass') + ' ' + tx({ en: 'Your coach', uz: 'Murabbiyingiz', ru: 'Ваш тренер' }) + '</b>'
      + '<a class="pill ' + lv[0] + '" data-go="ready">' + lv[1] + ' · ' + R.nOk + '/' + R.checks.length + '</a></div>'
      + bar(Math.round(R.nOk * 100 / R.checks.length))
      + deckHtml()
      + '<div class="hw"><b>' + ic('home') + ' ' + tx({ en: 'Homework today', uz: 'Bugungi uy vazifasi', ru: 'Домашка на сегодня' }) + '</b><span class="dots">'
      + Array.apply(null, Array(DAILY)).map(function (_, i) { return '<i class="' + (i < n ? 'on' : '') + '"></i>'; }).join('') + '</span>'
      + (n >= DAILY ? '<b style="color:var(--ok)">' + tx({ en: 'Done ✓', uz: 'Bajarildi ✓', ru: 'Готово ✓' }) + '</b>' : '<span>' + n + '/' + DAILY + '</span>') + '</div>'
      + '<div class="row small" style="justify-content:space-between;margin-top:8px"><span>'
      + (ed != null && ed >= 0 ? tx({ en: 'Exam', uz: 'Imtihon', ru: 'Экзамен' }) + ': ' + leftTxt(ed) : '') + '</span>'
      + '<span class="mute">' + tx({ en: 'Swipe for more', uz: "Ko'proq uchun suring", ru: 'Листайте для выбора' }) + '</span></div></div>';
  }
  function nextBtn() { return '<button class="btn" data-go="next">' + tx({ en: 'Next', uz: 'Keyingi', ru: 'Дальше' }) + ' ' + ic('next') + '</button>'; }
  function doneScreen(big) {
    var c = C(), r = c.res, n = c.n || 0, p = r ? r.p : null;
    var msg = p == null ? '' : p >= L.pass ? tx({ en: 'Good job!', uz: 'Barakalla!', ru: 'Отлично!' }) : tx({ en: 'Keep going. You will get it.', uz: "Davom eting. Uddalaysiz.", ru: 'Продолжайте. Получится.' });
    if (n === DAILY) msg += ' ' + tx({ en: 'Homework done ✓ Extra practice helps more.', uz: "Uy vazifasi bajarildi ✓ Qo'shimcha mashq yana yordam beradi.", ru: 'Домашка готова ✓ Дополнительная практика ещё лучше.' });
    else if (n < DAILY) msg += ' ' + tx({ en: 'Homework: ' + (DAILY - n) + ' more today.', uz: 'Uy vazifasi: bugun yana ' + (DAILY - n) + ' ta.', ru: 'Домашка: ещё ' + (DAILY - n) + ' сегодня.' });
    screen(topBar(tx({ en: 'Coach', uz: 'Murabbiy', ru: 'Тренер' }), homeBtn())
      + (big || p != null ? '<div class="card noi18n" style="text-align:center"><div class="score">' + (big || (p >= L.pass ? ic('ok') + ' ' : ic('up') + ' ') + p + '%') + '</div><p style="margin:4px 0 0">' + msg + '</p></div>' : '')
      + coachCard());
  }
  function fixMistakes() {
    var M = S.mist || [];
    if (!M.length) return startStep(steps().filter(function (x) { return x.key !== 'fix'; })[0].key);
    practice('g', { items: pick(M, 8).map(function (x) { return { q: x.q, opts: x.opts, a: x.a, tag: x.tag }; }), title: tx({ en: 'Fix your mistakes', uz: "Xatolaringizni tuzating", ru: 'Исправьте ошибки' }), ckey: 'fix' });
  }
  function startStep(key) {
    var k = key.split(':');
    if (key === 'mock') return mockIntro();
    if (key === 'fix') return fixMistakes();
    if (key === 'write') return writingPractice();
    if (k[0] === 'sp') { var n = +k[1]; return n === 1 ? spFull() : n === 2 ? sp2() : L.speaking.p3type === 'qs' ? sp1(3) : talk(3); }
    if (k[0] === 'unit') return unitTest(+k[1]);
    if (k[0] === 'drill') return drill(key.slice(6));
    if (k[0] === 'part') return practice(key.slice(5));
    home();
  }

  // ---------- events ----------
  app.addEventListener('scroll', function (e) { if (e.target.classList && e.target.classList.contains('deck')) deckDots(e.target); }, true);
  app.addEventListener('click', function (e) { var z = e.target.closest && e.target.closest('img[data-zoom]'); if (z) z.classList.toggle('zoom'); });
  app.addEventListener('click', function (e) {
    var el = e.target.closest('[data-go],[data-pick],[data-play],[data-prac],[data-review],[data-drill],[data-mk],[data-ai],[data-aiopen],[data-unit],[data-apl],[data-seek],[data-step]');
    if (!el || el.disabled) return;
    var go = el.getAttribute('data-go');
    if (el.hasAttribute('data-pick')) {
      if (T.kind === 'review' || (T.checked && (T.kind !== 'practice' || T.revealed))) return;
      var id = el.getAttribute('data-pick');
      if (T.checked) clearMarks(id);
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
    if (el.hasAttribute('data-step')) return startStep(el.getAttribute('data-step'));
    if (el.hasAttribute('data-prac')) return practice(el.getAttribute('data-prac'));
    if (el.hasAttribute('data-review')) return review(+el.getAttribute('data-review'));
    if (el.hasAttribute('data-drill')) return drill(el.getAttribute('data-drill'));
    if (el.hasAttribute('data-seek')) { var au = $('#realau'); if (au) { au.currentTime = +el.getAttribute('data-seek'); au.play(); } return; }
    if (el.hasAttribute('data-unit')) return unitTest(+el.getAttribute('data-unit'));
    if (el.hasAttribute('data-apl')) return useAppLine(el.getAttribute('data-apl'));
    if (el.hasAttribute('data-aiopen')) return aiOpen(el.getAttribute('data-aiopen'), el);
    if (el.hasAttribute('data-ai')) return aiCopy(el.getAttribute('data-ai'), el);
    if (el.hasAttribute('data-mk')) {
      var mp = el.getAttribute('data-mk').split(':'), mm = mp[0] === 'w' ? T.wsec.marks : SPM.marks;
      mm[mp[1]] = +mp[2];
      $$('[data-mk^="' + mp[0] + ':' + mp[1] + ':"]').forEach(function (b) { b.classList.toggle('sel', b === el); });
      var te = $(mp[0] === 'w' ? '#wtot' : '#stot'); if (te) te.innerHTML = mp[0] === 'w' ? totHtml(WCRIT, mm) : totHtml(SCRIT, mm);
      return;
    }
    switch (go) {
      case 'home':
        if (T && T.kind === 'mock' && !confirm('Leave the mock exam? Your answers will be lost.')) return;
        if (SQ && !confirm('Leave the speaking test?')) return;
        SQ = null; MT = null; return home();
      case 'mockintro': return mockIntro();
      case 'mockstart': return mockStart();
      case 'mockreal': return mockStart(true);
      case 'finish': return finishSection(false);
      case 'psize': var ps = el.closest('.pass'), st = ps.classList.contains('big') ? 'min' : ps.classList.contains('min') ? '' : 'big';
        ps.classList.remove('big', 'min'); if (st) ps.classList.add(st);
        el.textContent = st === 'big' ? tx({ en: 'Hide', uz: 'Yashirish', ru: 'Скрыть' }) : st === 'min' ? tx({ en: 'Show', uz: "Ko'rsatish", ru: 'Показать' }) : tx({ en: 'Bigger', uz: 'Kattaroq', ru: 'Больше' }); return;
      case 'check': return checkPractice();
      case 'recheck': return recheck();
      case 'reveal': return reveal();
      case 'tmr': return tmToggle();
      case 'again': return T.again();
      case 'next': return doneScreen();
      case 'dprev': case 'dnext': var dk = el.closest('.coach').querySelector('.deck'); dk.scrollBy({ left: (go === 'dnext' ? 1 : -1) * (dk.firstChild.offsetWidth + 10), behavior: 'smooth' }); return;
      case 'results': return mockResults();
      case 'copy': return copyReport();
      case 'writing': return writingPractice(el.hasAttribute('data-i') ? +el.getAttribute('data-i') : null);
      case 'wdone': return wDone(false);
      case 'wagain': var w = T.sections[0]; w.text = ''; w.ticks = []; w.marks = null; w.saved = false; return writingScreen(w);
      case 'sp1': return sp1(1);
      case 'spfull': return spFull();
      case 'sp2': return sp2(el.hasAttribute('data-i') ? +el.getAttribute('data-i') : null);
      case 'sp3': return L.speaking.p3type === 'qs' ? sp1(3) : talk(3, el.hasAttribute('data-i') ? +el.getAttribute('data-i') : null);
      case 'weak': return weak();
      case 'packdel': if (!confirm('Delete this test pack from this phone?')) return; return packDel(el.getAttribute('data-id'));
      case 'info': return examInfo();
      case 'hardrefresh': el.disabled = true; el.textContent = tx({ en: 'Updating…', uz: 'Yangilanmoqda…', ru: 'Обновление…' }); return window.hardRefresh && window.hardRefresh();
      case 'ready': return ready();
      case 'spmark': SPM = { marks: {} }; return spMark();
      case 'spnext': return spNext();
      case 'spmock': return spMock();
      case 'wsave':
        return saveWriting();
      case 'wmarked':
        var wm = T.wsec; if (!markTotal(WCRIT, wm.marks).all) return alert('Choose a mark for every line first.');
        wm.marked = true; saveCrit(WCRIT, wm.marks, 'Writing: '); return mockResults();
      case 'ssave': case 'smarked':
        return saveSpeaking(go === 'smarked');
      case 'level': try { localStorage.removeItem('examprep-level'); } catch (e) {} location.href = location.pathname; return;
      case 'reset': if (confirm('Clear all your results on this phone?')) { S.tags = {}; S.log = []; S.units = {}; S.ai = []; save(); weak(); } return;
    }
  });
  app.addEventListener('input', function (e) {
    var g = e.target.getAttribute && e.target.getAttribute('data-gap');
    if (g && T) { T.ans[g] = e.target.value; if (T.checked) clearMarks(g); }
  });
  app.addEventListener('change', function (e) {
    var l = e.target.getAttribute && e.target.getAttribute('data-let');
    if (l && T) { T.ans[l] = e.target.value; if (T.checked) clearMarks(l); }
  });
  window.addEventListener('beforeunload', function (e) { if (T && T.kind === 'mock') { e.preventDefault(); e.returnValue = ''; } });

  function copyReport() {
    var txt = T.report || '';
    function ok() { alert('Copied. Paste it in Telegram to your teacher.'); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, function () { prompt('Copy this:', txt); });
    else prompt('Copy this:', txt);
  }

  // ---------- test packs: files the teacher shares with the group; kept only on this device (IndexedDB) ----------
  var PACKS = [], PACKT = [], URLS = [];
  // Telegram tests for this level that have at least one linked part (see tg.js). Parts without a link are hidden.
  function tgt() {
    return (window.TG_TESTS || []).filter(function (t) { return t.levels.indexOf(L.id) > -1 && ((t.file || t.tgAudio || t.sec !== 'listening') ? !!t.paper : t.sections.some(function (sc) { return sc.tg; })); })
      .map(function (t) { var o = {}; for (var k in t) o[k] = t[k]; if (!t.paper) o.sections = t.sections.filter(function (sc) { return sc.tg; }); return o; });
  }
  function idb(fn) {
    if (!window.indexedDB) return Promise.reject(new Error('no storage'));
    return new Promise(function (ok, bad) {
      var r = indexedDB.open('examprep', 1);
      r.onupgradeneeded = function () { r.result.createObjectStore('packs', { keyPath: 'id' }); };
      r.onerror = function () { bad(r.error); };
      r.onsuccess = function () { var db = r.result, tr = db.transaction('packs', fn.length > 1 ? 'readwrite' : 'readonly'), st = tr.objectStore('packs'), out = fn(st, true);
        tr.oncomplete = function () { ok(out && out.result !== undefined ? out.result : out); db.close(); }; tr.onerror = function () { bad(tr.error); }; };
    });
  }
  function dataBlob(d) { var m = /^data:([^;]+);base64,(.*)$/.exec(d); if (!m) return d; var b = atob(m[2]), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); var u = URL.createObjectURL(new Blob([a], { type: m[1] })); URLS.push(u); return u; }
  function packLoad() {
    return idb(function (st) { return st.getAll(); }).then(function (all) {
      URLS.forEach(function (u) { URL.revokeObjectURL(u); }); URLS = [];
      PACKS = (all || []).sort(function (a, b) { return a.name < b.name ? -1 : 1; });
      PACKT = [];
      PACKS.filter(function (pk) { return pk.level === L.id; }).forEach(function (pk) {
        (pk.tests || []).forEach(function (t) {
          PACKT.push({ name: t.name, sub: pk.source || '', sec: t.sec, sections: t.sections.map(function (sc) {
            var o = {}; for (var k in sc) o[k] = sc[k];
            if (sc.audio) o.audio = dataBlob(sc.audio); if (sc.img) o.img = dataBlob(sc.img); if (sc.keyImg) o.keyImg = dataBlob(sc.keyImg);
            if (sc.imgs) o.imgs = sc.imgs.map(dataBlob);
            o.items = (sc.items || []).map(function (x) { var y = {}; for (var k2 in x) y[k2] = x[k2]; if (x.img) y.img = dataBlob(x.img); return y; });
            return o; }) });
        });
      });
    }).catch(function () { PACKS = []; PACKT = []; });
  }
  function packMsg(t) { var m = $('#packmsg'); if (m) m.textContent = t; }
  function packImport(files) {
    var list = Array.prototype.slice.call(files || []); if (!list.length) return;
    packMsg('…');
    var done = 0, bad = 0, other = 0;
    list.forEach(function (f) {
      var r = new FileReader();
      r.onload = function () {
        var pk = null; try { pk = JSON.parse(r.result); } catch (e) {}
        if (!pk || pk.format !== 'examprep-pack' || !pk.id || !pk.tests) { bad++; return next(); }
        if (pk.level !== L.id) other++;
        idb(function (st, w) { return st.put(pk); }).then(next, function () { bad++; next(); });
      };
      r.onerror = function () { bad++; next(); };
      r.readAsText(f);
    });
    function next() {
      if (++done < list.length) return;
      packLoad().then(function () { home(); packMsg((list.length - bad) + ' imported' + (bad ? ', ' + bad + ' not a test pack' : '') + (other ? '. ' + other + ' are for another level: change level to see them.' : '.')); });
    }
  }
  function packDel(id) { return idb(function (st, w) { return st.delete(id); }).then(packLoad).then(home); }

  window.startApp = function () {
    if (L) return;
    L = window.LEVEL;
    setSpeakCrit();
    // add the official Cambridge sample tasks (official.js) to this level's writing topics and speaking banks
    var OF = (window.OFFICIAL || {})[L.id] || {};
    if (OF.writing) L.writing = L.writing.concat(OF.writing);
    ['p1', 'p2', 'p3'].forEach(function (k) { if (OF[k] && L.speaking[k]) L.speaking[k] = L.speaking[k].concat(OF[k].filter(function (x) { return L.speaking[k].indexOf(x) < 0; })); });
    // listening only with real recorded audio: the parts read by the phone's voice are left out
    Object.keys(L.parts).forEach(function (k) { if (L.parts[k].sec === 'listening') delete L.parts[k]; });
    PART = {}; Object.keys(L.drillPart || {}).forEach(function (t) { if (L.parts[L.drillPart[t]]) PART[t] = L.drillPart[t]; });
    document.title = 'Final Exam Practice · ' + L.name;
    KEY = 'examprep-' + L.id;
    S = load(); S.tags = S.tags || {}; S.log = S.log || [];
    home();
    packLoad().then(function () { if (!T && PACKS.length) home(); });
  };
  if (window.__lvReady) window.startApp();
})();
