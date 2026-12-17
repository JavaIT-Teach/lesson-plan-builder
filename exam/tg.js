// Tests whose audio and question pages are in the school's private Telegram channel.
// The app only links to the posts and marks the answers; only approved channel members can open a link.
// HOW TO ADD A LINK: in Telegram, long-press the post (right-click on a laptop) > Copy Link,
// then paste it between the quotes of tg (the audio post) or paper (the question page post).
// A test appears in the app as soon as at least one of its parts has a tg link.
(function () {
  function flyers(n, p2, p3, p4) {
    return {
      levels: ['beginner', 'elementary'], name: 'Flyers Test ' + n + ' · Listening', sub: 'Collins A2 Flyers', sec: 'listening',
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
  window.TG_TESTS = [
    flyers(1, [['museums', 'museum'], ['grange'], ['sister'], ['6', 'six'], ['train', 'a train', 'by train']],
      [['football', 'B'], ['DVD', 'H'], ['umbrella', 'F'], ['torch', 'A'], ['toy train', 'C']], 'CCBCA'),
    flyers(2, [['trains', 'train'], ['saturday'], ['5.15', '5:15', 'five fifteen', 'quarter past five'], ['digby'], ['436227', '436 227']],
      [['Dad', 'E'], ['Aunt Pat', 'C'], ['Uncle Robert', 'G'], ['Sarah', 'D'], ['Katy', 'F']], 'ABCCC'),
    flyers(3, [['lizards', 'lizard'], ['thursday'], ['4.00', '4', "4 o'clock", "four o'clock", 'four', '4:00'], ['lewis'], ['science']],
      [['towels', 'B'], ['books', 'F'], ['glasses', 'G'], ['sandwiches', 'A'], ['doll', 'C']], 'CCBAC')
  ];
})();
