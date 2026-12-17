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
    function alts(str) { var out = [], d = 0, cur = ''; for (var k = 0; k < str.length; k++) { var c = str[k]; if (c === '(') d++; if (c === ')') d--; if (c === '/' && !d) { out.push(cur); cur = ''; } else cur += c; } out.push(cur); return out; }
    function seq(str) {
      var res = [''], k = 0;
      while (k < str.length) {
        var opts;
        if (str[k] === '(') { var d = 1, e = k + 1; while (d) { if (str[e] === '(') d++; if (str[e] === ')') d--; e++; } opts = [''].concat(ex(str.slice(k + 1, e - 1))); k = e; }
        else { var e2 = k; while (e2 < str.length && str[e2] !== '(') e2++; opts = [str.slice(k, e2)]; k = e2; }
        var nx = []; res.forEach(function (r) { opts.forEach(function (o) { nx.push(r + o); }); }); res = nx;
      }
      return res;
    }
    function ex(str) { return [].concat.apply([], alts(str).map(seq)); }
    var seen = {}; return ex(pat).map(function (x) { return x.replace(/\s+/g, ' ').trim(); }).filter(function (x) { if (!x || seen[x]) return false; seen[x] = 1; return true; });
  }
  function gaps(list, from, tag) { return list.map(function (a, i) { return { q: 'Question ' + (from + i) + ': ___', accept: typeof a === 'string' ? ok(a) : a, tag: tag || 'spelling' }; }); }
  function abc(keys, from, n, tag) { return keys.split('').map(function (c, i) { return { q: 'Question ' + (from + i), n: n || 3, let: 1, a: 'ABCDEFGH'.indexOf(c), tag: tag || 'detail' }; }); }
  var CAM = 'https://www.cambridgeenglish.org/Images/';
  function mc(q, opts, ans) { return { q: q, opts: opts, a: opts.indexOf(ans), tag: 'grammar' }; }
  function title(opts, ans) { return { instr: '(6) Now choose the best name for the story.', items: [{ q: 'Question 6: the best name', opts: opts, a: opts.indexOf(ans), tag: 'gist' }] }; }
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
  // Reading (and Writing) papers: the student reads the paper and answers here; writing parts are self-check.
  function yleRW(o) {
    var fly = o.fly, P = 'papers/' + (fly ? 'flyers' : 'movers') + '-sample-' + o.n + '-reading-writing.pdf', S = [];
    S.push({ instr: 'Part 1. Look and read. Write the words.', items: gaps(o.p1, 1) });
    S.push({ instr: fly ? 'Part 2. Read the conversation and choose the best answer (A–H).' : 'Part 2. Read the text and choose the best answer (A, B or C).', items: abc(o.p2, 1, fly ? 8 : 3) });
    S.push({ instr: 'Part 3. Read the story. Choose a word from the box. Write the word.', items: gaps(o.p3, 1) });
    S.push(title(o.t[0], o.t[1]));
    S.push({ instr: 'Part 4. Read the text. Choose the right words.', items: o.p4.map(function (x, i) { return mc('Question ' + (i + 1), x[0], x[1]); }) });
    S.push({ instr: 'Part 5. Look at the pictures and read the story. Write 1, 2, 3 or 4 words.', items: gaps(o.p5, 1) });
    if (fly) S.push({ instr: 'Part 6. Read the diary. Write the missing words.', items: gaps(o.p6, 1, 'grammar') });
    S.push({ instr: fly ? 'Part 7. Look at the three pictures and write a story (20 words or more). Write on paper, then check.' : 'Part 6. Look and read and write. Write on paper, then check.', items: [], key: o.w });
    return { levels: [fly ? 'elementary' : 'beginner'], name: (fly ? 'Flyers' : 'Movers') + ' Sample ' + o.n + ' · Reading & Writing', sub: 'Cambridge official sample · free', sec: 'reading', paper: P, paperNote: '', sections: S };
  }
  function ketRW(o) {
    return { levels: ['pre-intermediate'], name: o.name, sub: 'Cambridge official sample · free', sec: 'reading', paper: o.paper, paperNote: '',
      sections: [
        { instr: 'Part 1. For each question, choose the correct answer.', items: abc(o.p1, 1) },
        { instr: 'Part 2. For each question, choose the correct answer.', items: abc(o.p2, 7) },
        { instr: 'Part 3. For each question, choose the correct answer.', items: abc(o.p3, 14) },
        { instr: 'Part 4. For each question, choose the correct answer.', items: abc(o.p4, 19, 3, 'grammar') },
        { instr: 'Part 5. For each question, write the correct answer. Write one word for each gap.', items: gaps(o.p5, 25, 'grammar') },
        { instr: 'Parts 6 and 7 are writing. Practise them in Writing: the email task is there, and the AI marks it.', items: [] }
      ] };
  }
  function petR(o) {
    return { levels: ['intermediate'], name: o.name, sub: 'Cambridge official sample · free', sec: 'reading', paper: o.paper, paperNote: '',
      sections: [
        { instr: 'Part 1. For each question, choose the correct answer.', items: abc(o.p1, 1) },
        { instr: 'Part 2. For each question, choose the correct answer (A–H).', items: abc(o.p2, 6, 8) },
        { instr: 'Part 3. For each question, choose the correct answer.', items: abc(o.p3, 11, 4) },
        { instr: 'Part 4. Five sentences are missing. Choose the correct answer (A–H).', items: abc(o.p4, 16, 8) },
        { instr: 'Part 5. For each question, choose the correct answer.', items: abc(o.p5, 21, 4, 'grammar') },
        { instr: 'Part 6. For each question, write the correct answer. Write one word for each gap.', items: gaps(o.p6, 27, 'grammar') }
      ] };
  }
  window.TG_TESTS = [
    yleRW({ n: 1, p1: ['(a) nurse', 'tea', '(a) city', '(a) sandwich', '(a) field'], p2: 'BCBABA', p3: ['website', 'ideas', 'frightened', 'hopping', 'cleverest'],
      t: [["Paul's favourite bear", "Jane's new teacher", 'A lesson about animals'], 'A lesson about animals'],
      p4: [[['then', 'that', 'than'], 'than'], [['quick', 'quickly', 'quickest'], 'quickly'], [['out', 'from', 'up'], 'out'], [['which', 'what', 'who'], 'who'], [['swam', 'swim', 'swimming'], 'swim']],
      p5: ['quiet', '(all) (the) animals', '(noisy) trucks', 'work (outside)', 'her parents/her mum and dad/her mother and father', 'tired (and/but happy)/happy (and/but tired)', 'best farmer'],
      w: 'Possible answers: 1 trousers / jeans. 2 black and white. 3 She is carrying some drinks. 4 The flowers are next to the door. 5 The brown dog is playing in the water. 6 There is a red car in front of the house.' }),
    yleRW({ n: 2, p1: ['(a) balcony', '(a) panda', '(a) helmet', 'stairs', '(a) dolphin'], p2: 'CCABCB', p3: ['hospital', 'cook', 'hungry', 'vegetables', 'bowl'],
      t: [['Two children make meatballs', 'Matt has some nice soup', 'The family is very thirsty'], 'Matt has some nice soup'],
      p4: [[['what', 'which', 'where'], 'which'], [['at', 'on', 'of'], 'at'], [['Every', 'Both', 'Most'], 'Most'], [['eating', 'ate', 'eat'], 'eating'], [['That', 'These', 'This'], 'These']],
      p5: [['take a coat', 'take their coats', 'take coats', 'a coat', 'their coats', 'coats'], 'hot and sunny/sunny and hot', '(black) (rain) clouds', ['the camera', 'their camera', 'his camera', 'a camera', 'camera'], '(very) (big) leaves',
        ['home', 'back home', 'their home', 'to their home', 'back to their home', "tom and vicky's home", "to tom and vicky's home", "back to tom and vicky's home"], 'surprised'],
      w: 'Possible answers: 1 a yellow scarf / a purple bag. 2 riding / on. 3 sitting on the seat / feeding the birds / waving. 4 a boy and a girl / some children. 5 e.g. There are three dogs in the picture. 6 e.g. The man who is riding the motorbike is wearing a yellow helmet.' }),
    yleRW({ fly: 1, n: 1, p1: ['jam', 'baseball', 'postcards', '(a) journalist', 'stamps', '(a) pilot', 'magazines', 'hockey', 'sugar', 'golf'], p2: 'GHACF', p3: ['storm', 'restaurant', 'ready', 'fridge', 'cut'],
      t: [['Harry buys pizza', 'Lunch on a boat', 'The new cooks'], 'The new cooks'],
      p4: [[['Each', 'Other', 'All'], 'Each'], [['began', 'begins', 'beginning'], 'begins'], [['until', 'for', 'during'], 'until'], [['lost', 'loses', 'lose'], 'lose'], [['which', 'when', 'where'], 'when'], [['at', 'in', 'on'], 'in'], [['shorter', 'short', 'shortest'], 'short'], [['after', 'again', 'already'], 'again'], [['both', 'same', 'more'], 'same'], [['of', 'up', 'with'], 'of']],
      p5: ['bus', '(the) sea', '(some) juice/a drink (of juice)/(a) juice (to drink)', '(different) parts', 'a race/(started to) run', "hurt his leg/couldn't walk ((very) well)", "(the) (big) (brown) (farmer's) horse/(the) farmer's (big) (brown) horse"],
      p6: ['to', 'class(es)/lesson(s)/studies', 'than', 'took/got', 'because/as/since/and'],
      w: 'A possible answer: An astronaut flew into space and made friends with an alien. The alien invited the astronaut to his house for dinner. The astronaut was hungry and accepted. He had a sandwich and some juice with the alien\'s family.' }),
    yleRW({ fly: 1, n: 2, p1: ['caves', '(an) ambulance', '(a) dictionary', '(a) waiter', '(a) desert', 'woods', '(a) dentist', '(a) postcard', '(a) motorway', '(a) tyre'], p2: 'EACHF', p3: ['felt', 'key', 'nicer', 'bridge', 'sure'],
      t: [["David's dad gets a new job", "David's first day in his new school", 'A new home for David'], 'A new home for David'],
      p4: [[['mean', 'means', 'meaning'], 'means'], [['off', 'from', 'of'], 'of'], [['eating', 'eats', 'eat'], 'eating'], [['then', 'after', 'than'], 'than'], [['have', 'has', 'having'], 'has'], [['to', 'into', 'on'], 'to'], [['if', 'so', 'or'], 'so'], [['where', 'how', 'why'], 'where'], [['across', 'by', 'for'], 'for'], [['do', 'shall', 'are'], 'do']],
      p5: ['breakfast(s)', '(big) tiger (below her)', 'come down/climb down/go down/get down', '(very) surprised', '(just) outside (a/the) village', 'afraid of/frightened of', 'exciting and (really) kind/(really) kind and exciting'],
      p6: ['at/in', 'watching/seeing', 'been', 'this/next', 'which/that'],
      w: 'A possible answer: Sophia went with her friend Oliver to the circus. They saw a clown with a lot of balloons outside the tent. Then they saw the clown on his bike in the tent. There was another bike that no-one was riding. The clown asked Sophia to ride the bike. He gave her his hat to wear too. Everyone thought Sophia and the clown were very funny.' }),
    ketRW({ name: 'A2 Key Sample · Reading', paper: 'papers/a2-key-sample-reading-writing.pdf', p1: 'BCBABC', p2: 'CBABCCA', p3: 'BACBA', p4: 'BBABCC', p5: ['a/this', 'in/during', 'of', 'go', 'play/watch', 'when/after'] }),
    ketRW({ name: 'A2 Key for Schools Sample · Reading', paper: 'papers/a2-key-for-schools-sample-reading-writing.pdf', p1: 'BCAABB', p2: 'BCBACAC', p3: 'BCACB', p4: 'CBACBB', p5: ['your/the', 'is', 'lot', 'on', 'they', 'to'] }),
    petR({ name: 'B1 Preliminary Sample · Reading', paper: 'papers/b1-preliminary-sample-reading.pdf', p1: 'ACCBA', p2: 'FGBCH', p3: 'CCDAB', p4: 'GEFBD', p5: 'CABACD', p6: ['every/each', 'if', 'to', 'so', 'of', 'your'] }),
    petR({ name: 'B1 Preliminary for Schools Sample · Reading', paper: 'papers/b1-preliminary-for-schools-sample-reading.pdf', p1: 'CABAC', p2: 'DAEHC', p3: 'BADCB', p4: 'DHACF', p5: 'ACBADB', p6: ['most', 'if/when', 'from', 'what', 'or', 'was'] }),
    yle({ levels: ['beginner'], name: 'Movers Sample 1 · Listening', file: CAM + 'movers-sample-listening-2018.mp3', paper: 'papers/movers-sample-1-listening.pdf', paperNote: '',
      p1: 'Nick: boy carrying the birthday cake, not walking carefully. Ben: boy sitting on the mat, playing with a toy truck. Paul: man carrying sandwiches. Mary: woman cleaning the table. Jane: woman climbing the tree, putting lamps on it.',
      p2: ['hill', '89/eighty-nine', 'parrot(s)', 'café/cafe', 'burger(s)/hamburger(s)'],
      p3: [['Her uncle', 'G'], ['Her son', 'F'], ['Her cousin', 'D'], ['Her brother', 'B'], ['Her daughter', 'A']], p4: 'BCABC',
      p5: '1 Colour the rock on the ground blue. 2 Colour the cloud with the sun behind it pink. 3 Colour the leaf at the top of the tree red. 4 Write WINDY on the kite. 5 Colour the boy\'s sweater brown.' }),
    yle({ levels: ['beginner'], name: 'Movers Sample 2 · Listening', file: 'audio/cambridge/movers-sample-2.mp3', paper: 'papers/movers-sample-2-listening.pdf', paperNote: '',
      p1: 'Fred: purple socks, playing the guitar. Vicky: laughing, next to the bag. Jane: long straight hair, writing. Mark: playing the piano. Daisy: wearing a hat, dancing.',
      p2: ['floor(s)', '4/four', 'dress', 'friends', ['women', 'ill women', 'women who were ill']],
      p3: [['brother', 'G'], ['daughter', 'C'], ['sister', 'A'], ['cousin', 'H'], ['uncle', 'F']], p4: 'ABBBA',
      p5: '1 Colour the two trees on the small island yellow. 2 Colour the sailing boat green. 3 Colour the boy\'s sweater purple. 4 Write HELLO on the piece of paper in the bird\'s beak. 5 Colour the shell on the rock brown.' }),
    yle({ levels: ['elementary'], name: 'Flyers Sample 1 · Listening', file: CAM + 'flyers-sample-listening-2018.mp3', paper: 'papers/flyers-sample-1-listening.pdf', paperNote: '',
      p1: 'Richard: striped sweater, holding a bottle. Sally: laughing on the bike. David: boy in the red belt with a toy helicopter. Sarah: with the puppy, behind the woman feeding the swans. Harry: waving his arms and looking angry.',
      p2: ['stars', 'moon', 'torch', 'dvd(s)', 'bailey'],
      p3: [['Drums', 'B'], ['Swan', 'G'], ['Fan', 'H'], ['Chocolates', 'F'], ['Gloves', 'D']], p4: 'CBBAC',
      p5: '1 Colour the suitcase on the ground by the hotel entrance blue. 2 Write SUNNY on the board on the front of the boat. 3 Colour the pocket on the backpack orange. 4 Write STAR on the board above the hotel. 5 Colour the flag in the park by the path yellow.' }),
    yle({ levels: ['elementary'], name: 'Flyers Sample 2 · Listening', file: 'audio/cambridge/flyers-sample-2.mp3', paper: 'papers/flyers-sample-2-listening.pdf', paperNote: '',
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
