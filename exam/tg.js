// Extra listening tests: free official Cambridge samples (audio plays from Cambridge's site) and tests
// whose audio and question pages are in the school's private Telegram channel. The app links and marks the answers.
// HOW TO ADD A LINK: in Telegram, long-press the post (right-click on a laptop) > Copy Link,
// then paste it between the quotes of tg (the audio post) or paper (the question page post).
// A Collins test appears once one of its parts has a tg link. A Cambridge sample appears once it has
// audio (file or tgAudio) and a question paper link (paper).
(function () {
  function flyers(n, p2, p3, p4) {
    return {
      levels: ['elementary'], name: 'Flyers Test ' + n + ' · Listening', sub: 'Collins A2 Flyers', sec: 'listening',
      sections: [
        { instr: 'Part 1. Listen and draw lines. There is one example. (Draw on paper, then check with your teacher.)', tg: '', paper: '', items: [] },
        { instr: 'Part 2. Listen and write. There is one example.', tg: '', paper: '',
          items: p2.map(function (a, i) { return { q: 'Question ' + (i + 1) + ': ___', accept: a, tag: 'spelling' }; }) },
        { instr: 'Part 3. Listen and write a letter in each box. There is one example.', tg: '', paper: '',
          items: p3.map(function (x) { return { q: x[0], n: 8, a: 'ABCDEFGH'.indexOf(x[1]), tag: 'detail' }; }) },
        { instr: 'Part 4. Listen and tick the box. There is one example.', tg: '', paper: '',
          items: p4.split('').map(function (c, i) { return { q: 'Question ' + (i + 1), n: 3, a: 'ABC'.indexOf(c), tag: 'detail' }; }) },
        { instr: 'Part 5. Listen and colour and write. There is one example. (Use a pencil on paper, then check with your teacher.)', tg: '', paper: '', items: [] }
      ]
    };
  }
  // "(a/an/the) waterfall(s)" -> every accepted answer: words in brackets are optional, "/" gives choices, "(s)" an optional plural.
  function ok(pat) {
    var out = [''];
    pat.split(' ').forEach(function (w) {
      var ch = /^\(.*\)$/.test(w) ? [''].concat(w.slice(1, -1).split('/')) : w.split('/');
      ch = [].concat.apply([], ch.map(function (c) { return /\(s\)$/.test(c) ? [c.slice(0, -3), c.slice(0, -3) + 's'] : [c]; }));
      var nx = []; out.forEach(function (o) { ch.forEach(function (c) { nx.push((o + ' ' + c).trim()); }); }); out = nx;
    });
    return out;
  }
  function gaps(list, from, tag) { return list.map(function (a, i) { return { q: 'Question ' + (from + i) + ': ___', accept: typeof a === 'string' ? ok(a) : a, tag: tag || 'spelling' }; }); }
  function abc(keys, from, n, tag) { return keys.split('').map(function (c, i) { return { q: 'Question ' + (from + i), n: n || 3, let: 1, a: 'ABCDEFGH'.indexOf(c), tag: tag || 'detail' }; }); }
  var CAM = 'https://www.cambridgeenglish.org/Images/';
  var YLE1 = CAM + '722535-cambridge-english-young-learners-sample-papers-volume-1.pdf', YLE2 = CAM + '722536-cambridge-english-young-learners-sample-papers-volume-2.pdf';
  // Free official Cambridge sample tests (© Cambridge University Press & Assessment, free from cambridgeenglish.org).
  // Where Cambridge offers no direct file (zip downloads only), a copy is in audio/cambridge/ and papers/.
  // The audio plays straight from Cambridge's site (file);
  // tgAudio / paper can point to Telegram posts where Cambridge has no direct link.
  function yle(o) {
    return {
      levels: o.levels, name: o.name, sub: 'Cambridge official sample · free', sec: 'listening', file: o.file || '', tgAudio: o.tgAudio || '', paper: o.paper, paperNote: o.paperNote,
      sections: [
        { instr: 'Part 1. Listen and draw lines. There is one example. (Draw on the question paper, then check.)', items: [], key: o.p1 },
        { instr: 'Part 2. Listen and write. There is one example.', items: gaps(o.p2, 1) },
        { instr: 'Part 3. Listen and write a letter in each box. There is one example.', items: o.p3.map(function (x) { return { q: x[0], n: 8, a: 'ABCDEFGH'.indexOf(x[1]), tag: 'detail' }; }) },
        { instr: 'Part 4. Listen and tick the box. There is one example.', items: abc(o.p4, 1) },
        { instr: 'Part 5. Listen and colour and write. There is one example. (Use pencils on the question paper, then check.)', items: [], key: o.p5 }
      ]
    };
  }
  function ket(o) {
    return {
      levels: ['pre-intermediate'], name: o.name, sub: 'Cambridge official sample · free', sec: 'listening', file: o.file, paper: o.paper || '', paperNote: 'the Listening question paper',
      sections: [
        { instr: 'Part 1. For each question, choose the correct answer (A, B or C).', items: abc(o.p1, 1) },
        { instr: 'Part 2. For each question, write the correct answer in the gap. Write one word or a number or a date or a time.', items: gaps(o.p2, 6) },
        { instr: 'Part 3. For each question, choose the correct answer.', items: abc(o.p3, 11) },
        { instr: 'Part 4. For each question, choose the correct answer.', items: abc(o.p4, 16) },
        { instr: 'Part 5. For each question, choose the correct answer (A–H).', items: abc(o.p5, 21, 8) }
      ]
    };
  }
  function pet(o) {
    return {
      levels: ['intermediate'], name: o.name, sub: 'Cambridge official sample · free', sec: 'listening', file: o.file, paper: o.paper || '', paperNote: 'the Listening question paper',
      sections: [
        { instr: 'Part 1. For each question, choose the correct answer (A, B or C).', items: abc(o.p1, 1) },
        { instr: 'Part 2. For each question, choose the correct answer.', items: abc(o.p2, 8) },
        { instr: 'Part 3. For each question, write the correct answer in the gap. Write one or two words or a number or a date or a time.', items: gaps(o.p3, 14) },
        { instr: 'Part 4. For each question, choose the correct answer.', items: abc(o.p4, 20) }
      ]
    };
  }
  window.TG_TESTS = [
    yle({ levels: ['beginner'], name: 'Movers Sample 1 · Listening', file: CAM + 'movers-sample-listening-2018.mp3', paper: YLE1, paperNote: 'Cambridge PDF, pages 30–36',
      p1: 'Nick: boy carrying the birthday cake, not walking carefully. Ben: boy sitting on the mat, playing with a toy truck. Paul: man carrying sandwiches. Mary: woman cleaning the table. Jane: woman climbing the tree, putting lamps on it.',
      p2: ['hill', '89/eighty-nine', 'parrot(s)', 'café/cafe', 'burger(s)/hamburger(s)'],
      p3: [['Her uncle', 'G'], ['Her son', 'F'], ['Her cousin', 'D'], ['Her brother', 'B'], ['Her daughter', 'A']], p4: 'BCABC',
      p5: '1 Colour the rock on the ground blue. 2 Colour the cloud with the sun behind it pink. 3 Colour the leaf at the top of the tree red. 4 Write WINDY on the kite. 5 Colour the boy\'s sweater brown.' }),
    yle({ levels: ['beginner'], name: 'Movers Sample 2 · Listening', file: 'audio/cambridge/movers-sample-2.mp3', paper: YLE2, paperNote: 'Cambridge PDF, pages 30–36',
      p1: 'Fred: purple socks, playing the guitar. Vicky: laughing, next to the bag. Jane: long straight hair, writing. Mark: playing the piano. Daisy: wearing a hat, dancing.',
      p2: ['floor(s)', '4/four', 'dress', 'friends', ['women', 'ill women', 'women who were ill']],
      p3: [['brother', 'G'], ['daughter', 'C'], ['sister', 'A'], ['cousin', 'H'], ['uncle', 'F']], p4: 'ABBBA',
      p5: '1 Colour the two trees on the small island yellow. 2 Colour the sailing boat green. 3 Colour the boy\'s sweater purple. 4 Write HELLO on the piece of paper in the bird\'s beak. 5 Colour the shell on the rock brown.' }),
    yle({ levels: ['elementary'], name: 'Flyers Sample 1 · Listening', file: CAM + 'flyers-sample-listening-2018.mp3', paper: YLE1, paperNote: 'Cambridge PDF, pages 64–70',
      p1: 'Richard: striped sweater, holding a bottle. Sally: laughing on the bike. David: boy in the red belt with a toy helicopter. Sarah: with the puppy, behind the woman feeding the swans. Harry: waving his arms and looking angry.',
      p2: ['stars', 'moon', 'torch', 'dvd(s)', 'bailey'],
      p3: [['Drums', 'B'], ['Swan', 'G'], ['Fan', 'H'], ['Chocolates', 'F'], ['Gloves', 'D']], p4: 'CBBAC',
      p5: '1 Colour the suitcase on the ground by the hotel entrance blue. 2 Write SUNNY on the board on the front of the boat. 3 Colour the pocket on the backpack orange. 4 Write STAR on the board above the hotel. 5 Colour the flag in the park by the path yellow.' }),
    yle({ levels: ['elementary'], name: 'Flyers Sample 2 · Listening', file: 'audio/cambridge/flyers-sample-2.mp3', paper: YLE2, paperNote: 'Cambridge PDF, pages 64–70',
      p1: 'Emma: girl in the pink skirt, playing volleyball. William: man looking angry, pointing to the ball. Oliver: boy pushing the other boy into the sea. Daisy: girl wearing a hat, holding a fishing net. Jack: boy in blue shorts, holding a shell.',
      p2: ['princes', ['library', 'the library', 'house where jane lives', 'the house where jane lives', 'jane s house', "jane's house"], 'downstairs', '(a/the) swing', '(the) basement'],
      p3: [['Mrs Cook', 'H'], ['Mrs West', 'C'], ['Miss Richards', 'A'], ['Mr Bridges', 'D'], ['Mrs Hill', 'E']], p4: 'CACCB',
      p5: '1 Colour the penguin on top of the rock, waving its wings, grey. 2 Colour the smaller octopus pink. 3 Write QUEEN on the side of the boat, above "of the Sea". 4 Write GOLD in the square on the treasure box. 5 Colour the striped fish purple.' }),
    ket({ name: 'A2 Key Sample · Listening', paper: 'papers/a2-key-sample-listening.pdf', file: CAM + '707994-a2-key-handbook-for-teachers-listening-audio-files.mp3',
      p1: 'ACCAA', p2: ['august', '19/nineteen/19th', 'drive', '65/sixty-five', 'photograph/photo'], p3: 'BACBB', p4: 'ABCBA', p5: 'FCADH' }),
    ket({ name: 'A2 Key for Schools Sample · Listening', paper: 'papers/a2-key-for-schools-sample-listening.pdf', file: CAM + '506891-a2-key-for-schools-handbook-for-teachers-listening-audio-files.mp3',
      p1: 'CACAA', p2: ['fairford', 'friday', ['7.30', '7:30', 'half past seven', 'seven thirty'], 'train', 'boots'], p3: 'BACBA', p4: 'BCBAB', p5: 'EFGAB' }),
    pet({ name: 'B1 Preliminary Sample · Listening', paper: 'papers/b1-preliminary-sample-listening.pdf', file: CAM + '505234-b1-preliminary-handbook-for-teachers-listening-audio-files.mp3',
      p1: 'BBACBBC', p2: 'ABCAAA', p3: ['(a/an/the) (fantastic) waterfall(s)/waterfal', '(a/an/the) shark(s)', '(a/an/the/her) horse', '(a/an/the) musical (show/play)', 'sugar/suger', '(some) ring(s)'], p4: 'CABAAC' }),
    pet({ name: 'B1 Preliminary for Schools Sample · Listening', paper: 'papers/b1-preliminary-for-schools-sample-listening.pdf', file: CAM + '709695-b1-preliminary-for-schools-handbook-for-teachers-listening-audio-files.mp3',
      p1: 'ABCCCAC', p2: 'BACCBC', p3: ['radio', '(news) paper(s)/newspaper(s)', 'jacket(s)', 'people', 'business/busines/bussines/bussiness', 'producer'], p4: 'AACBCB' }),

    flyers(1, [['museums', 'museum'], ['grange'], ['sister'], ['6', 'six'], ['train', 'a train', 'by train']],
      [['football', 'B'], ['DVD', 'H'], ['umbrella', 'F'], ['torch', 'A'], ['toy train', 'C']], 'CCBCA'),
    flyers(2, [['trains', 'train'], ['saturday'], ['5.15', '5:15', 'five fifteen', 'quarter past five'], ['digby'], ['436227', '436 227']],
      [['Dad', 'E'], ['Aunt Pat', 'C'], ['Uncle Robert', 'G'], ['Sarah', 'D'], ['Katy', 'F']], 'ABCCC'),
    flyers(3, [['lizards', 'lizard'], ['thursday'], ['4.00', '4', "4 o'clock", "four o'clock", 'four', '4:00'], ['lewis'], ['science']],
      [['towels', 'B'], ['books', 'F'], ['glasses', 'G'], ['sandwiches', 'A'], ['doll', 'C']], 'CCBAC')
  ];
})();
