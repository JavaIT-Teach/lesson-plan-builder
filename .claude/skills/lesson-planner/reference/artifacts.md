# Lesson artifacts: the library

Artifacts are separate full-screen pages in the app (`artifacts/<tpl>.html`) that Java opens on the interactive board
while he teaches from the book. Each one makes one point clearer than the page can: visual, often interactive, often
a game. A lesson stores only settings (`L.artifacts`); the template does the rest. The builder's top bar shows one
button per artifact, named from the book place and the type: **p.42 · Grammar · Ex 6 · Clock**.

Every artifact automatically has: the book place and title on top, **Pen** (write straight on the content),
**Board** (blank white paper), full screen, and, when set, a timer (`timer`: seconds) and a team scoreboard
(`teams`: 2, or names like `["Boys", "Girls"]`, up to 4). Use `teams` when the TB task is a team game or competition.

Look at any template with its demo: open `artifacts/index.html`, or run `node scripts/artifact_check.js --demo --shots DIR`.

## The energizer (every lesson, required)

Every lesson gets one `energizer`: a 3–5 minute **seated** game in the middle of the lesson (around minute 35–45, between
two sections, ideally after the heaviest part) so students don't sit through 80 minutes of exercises. No movement:
everything happens from the seats, in teams. It **recycles the lesson's own language** (this lesson's words, grammar
and questions, plus last lesson's when useful), so it is revision, not lost time. It does not count toward the 1–3.

In the plan it is also a **row**: `num` "Energizer", `page` empty, kind Speaking (or Vocabulary / Grammar, matching what
it recycles), `who` "All together, I lead", `min` 4 (3–5), a one-line `note`. Place the row where it happens. The
3–5 minutes come out of the longest practice row; say which one in the report.

## The writing task (every lesson, required)

Every lesson also gets one `writing` artifact: a short **real-world writing task** for when there is time left at the
end (10–15 min), or as homework. It is **not a plan row** and does not count toward the 80 minutes or the 1–3: Java
opens it only if time allows. The button reads **Writing**.

It uses **this lesson's language**: the target grammar and the words the students learned today. Build it like this:

- **A real purpose, one line** (`task`): a message, email, postcard, note, review or short post to a real reader
  ("A friend wants to visit you. Write a message: compare two places."). Adults (30+ groups) get adult situations
  (work, family, travel, services); teens get theirs. Never "write sentences using the words".
- **Length** for the level: Beginner 30–50 / 50–70 words late in the course, Elementary 60–90, Pre-Intermediate
  90–120, Intermediate 120–150.
- **Model** (`model.text`): a full answer at the level, only taught language (no grammar from later units).
  `model.mark`: the target phrases, highlighted on tap. `model.questions`: 3–4 short questions on meaning and form.
- **Frame** (`frame`): sentence starters with `___` gaps, one line each, 5–8 lines. The frame alone should give about
  80% of the minimum length, so students add one or two sentences of their own. Higher levels get fewer, looser
  starters (paragraph openers) instead of gapped sentences.
- **Today's words** (`bank`): 1–3 groups of the lesson's vocabulary and forms; `[word, form]` shows the base and the
  form to use (`["big", "bigger"]`). This panel is the loudest thing on the board: Java drags words into the frame's
  gaps to show students they must use what they learned. `use`: how many of them each student must use (3–5).
- **Peer check** (`checks`): 4–6 things that matter for **this** task, each with a short example (`eg`): the target
  form, spelling patterns, the vocabulary count, the text type's conventions (greeting / ending, paragraphing), and
  the level's typical error (`more bigger`, a missing verb). Students tick them on a partner's text, then give one
  good sentence and one thing to fix (`feedback` overrides those two lines).
- `timer`: 900 (15 min) by default.
- **Phones:** the board's **Phones** button shows a big QR code. Students scan it and write on their phones: the task,
  the model, today's words (tap a word to add it at the cursor), one box per frame line plus "Your own sentences",
  a live word count and the peer-check list. **Copy my message** puts their text in the clipboard for the class
  Telegram group. Their text stays on their phone (saved there if the page reloads); nothing is collected. The phone
  version travels inside the QR code, so keep the model and the bank tight: `lpb.py` warns above 2400 characters. When the
  code would be too dense (usually Pre-Intermediate and up), the phone leaves the model out and says "Read it on the board".

## App QR (`qr`)

One big QR code for a link, with up to 4 short steps beside it and the link written out under "Or type". Used as the first
button of every Exam prep lesson: it opens the exam app at the group's level
(`https://javait-teach.github.io/lesson-plan-builder/exam/?level=beginner`). Settings: `url` (required), `title`,
`task`, `steps` (1–4 short lines). Give it `sec` "Step 1" and no `num`, so the button reads **Step 1 · App QR**.

## The speaking card (every lesson, required)

Every lesson also gets one `speaking` artifact for the lesson's **main speaking activity** (usually the last
production task: Talking points, the Speaking section, or the freer practice of the grammar). On the board it shows the
questions, a yellow "Say it like this" panel and a **QR code**. Students scan it and get the same **speaking card on
their phone**: the task, questions to ask, phrases, today's words, ways to keep talking, and a self-check. Java can
also tap **Copy link** and send the card to the class Telegram group for home practice.

It is **not a plan row** (the speaking row is already in the plan). Give it the `page`, `sec` and `num` of that row,
so its button reads e.g. **p.105 · Speaking · Ex 2 · Speaking** and Java knows when to open it.

- `task`: one line, what students do. `mode`: who and how long ("Pairs · 2 minutes each", "Groups of 3").
- `questions`: 3–5 questions students ask each other, with the lesson's grammar. For a role-play use `roles`
  (`[{"name": "Student A", "task": "…"}]`); the phone card lets each student pick a role.
- `phrases`: 1–3 groups of sentence starters with `___` (the target grammar first, then reasons / opinions).
- `words`: 6–12 of today's words. `follow`: 3–5 ways to keep the conversation going (Really? Why? Me too!).
- `checks`: 2–3 self-checks ("I used 3 -er words + than").
- `timer`: the activity's seconds, both turns.
- Keep the card short: the whole phone card lives inside the QR code. `lpb.py` warns above 1200 characters.

## Choosing artifacts (the rule that matters)

The book stays the main tool. Make an artifact only where seeing it or doing it at the board teaches **better than
the page**: usually **1–3 per lesson**, never one per exercise. If the book exercise works fine with books open,
leave it alone. Good reasons:

- **The TB Warmer** makes Java write things on the board (categories, questions, a word race): a `warmer` does that
  writing for him, as a team game. The Warmer is the most common artifact.
- **A grammar point that reduces to a pattern** (to be, Present Simple / Continuous, there is / are, comparatives,
  going to, Past Simple questions): a `formula` with practice. Skip it for points that are not a formula
  (used to vs would, article use, most phrasal verbs): don't force a fake one.
- **Telling the time**: `clock`.
- **A distinction students mix up** (countable / uncountable, -ed pronunciation, verb + -ing / to): `sort`.
- **Tense or time meaning** (past / now / future, a daily routine, a story's order): `timeline`.
- **A picture task** (rooms, prepositions of place, parts of the body, a scene to describe): `scene`, using Java's snip.
- **New vocabulary the book page shows no pictures for** (Beginner and Elementary only, Java's boss's rule, Dec 2026):
  a `pictures` artifact with one picture per new word. Skip it when the page already has a picture for each word
  (e.g. animal photos A–H). Not for grammar words or phrases no picture can show; for those, leave the word out.
- **A gap-fill or matching that is better done together at the board** (the TB says "check as a class", or the
  practice needs the class to see the pattern): `drag` or `match`. Not for every gap-fill.

**Reuse before you build.** The eleven templates below cover most needs: change the content, not the code. If a
lesson needs something none of them can carry, say so in the report and propose a new template (what it shows,
what students do). Build it only when Java agrees; it then joins this library for every later lesson.

## Fields every artifact has

| field | |
|---|---|
| `tpl` | the template: warmer, energizer, writing, speaking, formula, clock, drag, match, sort, timeline, scene, pictures |
| `page`, `sec`, `num` | where in the book, exactly as the plan's row (`sec` = the section heading, `num` = exercise number or "Warmer"). The button is made from them, so two "Ex 6" on different pages or sections never look the same. |
| `title` | big heading on the board, student-facing ("Who works where?") |
| `task` | one line telling students what to do, in simple English for the level |
| `timer`, `teams` | optional, see above |

Everything on an artifact is **for students**: no teacher notes, no "Ss", no answers outside the answer fields.
Answers stay hidden until tapped. Use the level's language (A1 for Beginner: short words, short sentences).

## Templates

### warmer
The TB warmer, ready-made, as a game. `rounds`: one or more, each shown as a tab.
```json
{"tpl": "warmer", "page": "38", "sec": "Vocabulary · Jobs", "num": "Warmer", "title": "Who works where?",
 "task": "In teams, say a job for each place. One point for each job.", "timer": 120, "teams": 2,
 "rounds": [
   {"name": "Places", "type": "categories", "columns": [{"name": "Hospital", "items": ["doctor", "nurse"]}, {"name": "School", "items": ["teacher"]}]},
   {"name": "Who am I?", "type": "clues", "items": [["I work in a hospital. I help the doctor.", "nurse"]]},
   {"name": "Words", "type": "words", "items": ["doctor", "pilot"]}]}
```
`categories`: hidden answers under each heading (2–5 columns, up to ~6 items each). `clues`: clue cards, the answer
is revealed on tap (up to 6). `words`: a grid of hidden words (brainstorms, "how many can you remember?").

### energizer
Seated team game, 1–3 rounds (2 is usual for 4 minutes). Teams default to 2; give names with `teams` if the class has
its own. No `page` / `sec` needed; the button reads **Energizer**.
```json
{"tpl": "energizer", "num": "Energizer", "title": "Quick fire", "task": "Teams answer fast. One point for each right answer.",
 "rounds": [
   {"name": "Spin", "type": "wheel", "items": ["What time do you get up?", "How do you go to school?"]},
   {"name": "Race", "type": "race", "category": "Things you do every morning", "seconds": 30, "ideas": ["get up", "have a shower"]},
   {"name": "Odd one out", "type": "oddone", "items": [{"words": ["gets", "goes", "has", "play"], "odd": 3, "why": "play has no -s"}]},
   {"name": "Unscramble", "type": "unscramble", "items": ["breakfast", "He goes to bed at ten."]},
   {"name": "Mystery word", "type": "mystery", "items": [{"word": "shower", "clue": "You have one in the bathroom."}]}]}
```
`wheel`: 4–10 questions with the lesson's grammar; spin, it lands on one, a student or team answers. `race`: a
category; teams list words before the timer ends (`seconds`, default 30); `ideas` are revealed after. `oddone`: 4
words, `odd` = index of the different one, `why` in a few words. `unscramble`: a word (letters shuffled) or a
sentence (words shuffled). `mystery`: letters appear one by one; fewer letters = more points; give a `clue`.
Pick rounds that fit the lesson: grammar lessons → wheel / unscramble sentences / oddone with forms; vocabulary
lessons → race / mystery / oddone with meanings.

### writing
Spare-time writing task in three steps (tabs): Read the model · Write · Check your partner.
```json
{"tpl": "writing", "num": "Writing", "title": "Where should my friend go?",
 "task": "A friend wants to visit you. Write a message: compare two places.", "length": "50–70 words", "timer": 900, "use": 4,
 "model": {"text": "Hi Anna,\nCome to Chimgan, not Tashkent! Tashkent is bigger than Chimgan, but Chimgan is quieter. …\nSee you soon!\nAziz",
           "mark": ["bigger than", "quieter"], "questions": ["Which place is bigger?", "Find the -er words. How many?"]},
 "frame": ["Hi ___,", "Come to ___!", "___ is ___ than ___.", "The ___ is ___.", "See you soon! ___"],
 "bank": [{"name": "Adjectives", "items": [["big", "bigger"], ["hot", "hotter"], ["quiet", "quieter"]]},
          {"name": "Nature", "items": ["mountains", "lake", "forest"]}],
 "checks": [{"text": "4 or more -er words + than", "eg": "hotter than, bigger than"},
            {"text": "Spelling", "eg": "hot → hotter · happy → happier"},
            {"text": "No “more bigger”", "eg": "bigger ✓  more bigger ✗"}]}
```
Every `model.mark` phrase must appear in `model.text`. Up to ~16 bank words fit (fewer with long `[word, form]` pairs);
8 frame lines at most. Run the artifact check: it reports `CUT` if the bank or frame is too long.

### speaking
Board: Ask · Say it like this · QR code. Phone (from the QR): the full card.
```json
{"tpl": "speaking", "page": "103", "sec": "Grammar · Comparatives: short adjectives", "num": "6",
 "title": "Which place is better?", "task": "Compare your city with another place. Your partner asks questions.",
 "mode": "Pairs · 2 minutes each", "timer": 240,
 "questions": ["Where do you live? What's it like?", "Which place is bigger?"],
 "phrases": [{"name": "Compare", "items": ["___ is bigger than ___."]}, {"name": "Say why", "items": ["I like ___ because ___."]}],
 "words": ["bigger", "hotter", "river", "forest"], "follow": ["Really?", "Why?", "Me too!"],
 "checks": ["I used 3 -er words + than", "I asked 2 questions"]}
```
The QR code opens the app's public page (GitHub Pages) with the card packed into the link: no login, no data
from the lessons repo. Never put answers, teacher notes or students' names in it.

### formula
Grammar as colour bricks. Roles keep one colour everywhere: `subj` who (blue), `aux` be / do / have / will (red),
`verb` the action form (yellow), `neg` not (dark), `q` question word (violet), `rest` the rest (grey outline),
`mark` the "?" (dark). Give the forms the lesson teaches (`pos`, `neg`, `q`, any of them).
```json
{"tpl": "formula", "page": "44", "sec": "Grammar · Present Continuous", "num": "1", "title": "Present Continuous",
 "task": "For actions happening now.",
 "forms": {"pos": {"parts": [["Subject", "subj", "She"], ["am / is / are", "aux", "is"], ["verb + ing", "verb", "reading"], ["…", "rest", "a book"]]},
           "q": {"parts": [["Am / Is / Are", "aux", "Is"], ["subject", "subj", "she"], ["verb + ing", "verb", "reading"], ["…", "rest", "a book"], ["?", "mark", "?"]]}},
 "notes": ["I → <em>am</em>", "he / she / it → <em>is</em>", "run → run<em>ning</em>"],
 "practice": [
   {"type": "build", "ask": "Make a sentence.", "words": [["They", "subj"], ["are", "aux"], ["playing", "verb"], ["football", "rest"]]},
   {"type": "transform", "from": [["He", "subj"], ["is", "aux"], ["cooking", "verb"], ["dinner", "rest"]], "to": "neg",
    "words": [["He", "subj"], ["is", "aux"], ["not", "neg"], ["cooking", "verb"], ["dinner", "rest"]]},
   {"type": "fix", "ask": "One part is wrong. Find it.", "words": [["We", "subj"], ["is", "aux", "are"], ["studying", "verb"]]}]}
```
Parts are `[label, role, example]`; the examples make the example sentence. `notes`: up to 5 short lines, `<em>` marks
the key part. `practice`: 4–6 items for Java to model, mixing build, transform and fix; use the lesson's own words
and topic. `build` / `transform`: students tap the words in order; `fix`: one word has `[word, role, correction]`.

### clock
```json
{"tpl": "clock", "page": "30", "sec": "Vocabulary · Telling the time", "num": "3", "title": "What time is it?",
 "task": "Move the hands to show the time.", "mode": "set",
 "items": [{"time": "9:00", "say": "It's nine o'clock."}, {"time": "10:30", "say": "It's half past ten."}]}
```
`set`: students move the hands, then Check. `read`: the clock shows the time, students say it, tap Show.
Time as h:mm, hours 1–12, minutes in fives.

### drag
```json
{"tpl": "drag", "page": "31", "sec": "Grammar · Present Simple", "num": "4", "title": "My morning",
 "task": "Drag the verbs into the sentences.",
 "items": ["Tom ___ up at seven o'clock.", "He ___ a shower and ___ his teeth."],
 "answers": ["gets", "has", "brushes"], "words": ["gets", "has", "brushes", "goes", "get"], "image": "img:…"}
```
One answer per `___`, in order. `words` = all answers plus 1–2 likely wrong forms. Up to ~7 sentences. `image` optional.

### match
```json
{"tpl": "match", "page": "22", "sec": "Vocabulary · Free time", "num": "2", "title": "Verb + activity",
 "task": "Match the verbs with the activities.",
 "left": ["play", "go", "watch"], "right": ["swimming", "football", "TV"], "answers": [1, 0, 2]}
```
`answers[i]` = index in `right` of the partner of `left[i]`. Up to 8 pairs. An item can be a picture: `"img:…"`.

### sort
```json
{"tpl": "sort", "page": "40", "sec": "Grammar · Countable and uncountable", "num": "2", "title": "Can you count it?",
 "task": "Put each word in the right group.",
 "groups": [{"name": "Countable", "items": ["apple", "egg"]}, {"name": "Uncountable", "items": ["milk", "bread"]}]}
```
2–4 groups, up to ~14 words in all.

### timeline
```json
{"tpl": "timeline", "page": "52", "sec": "Grammar · Past Simple", "num": "3", "title": "When does it happen?",
 "task": "Read the sentence. Tap the right place on the timeline.", "mode": "place",
 "zones": ["Past", "Now", "Future"], "now": 1,
 "items": [{"text": "I played football yesterday.", "zone": 0, "tag": "Past Simple"}]}
```
`place`: one sentence at a time, students tap its zone (2–5 zones; `now` = index of the present). `tag` names the form
when it lands. `order`: `"items": [{"text": "I get up.", "time": "7:00"}, …]` in the right order (up to 7); the page
shuffles them and students put them along the line.

### scene
```json
{"tpl": "scene", "page": "20", "sec": "Vocabulary · My room", "num": "1", "title": "Where is it?",
 "task": "Say where each thing is. Tap the number to check.", "image": "img:elementary/p20-ex1.png",
 "spots": [{"x": 22, "y": 30, "label": "on the desk"}]}
```
`x`, `y` = % across and down the picture. Needs Java's snip of the picture (store it with `add-img`); you place the
spots by looking at the snip. Up to ~8 spots.

### pictures
A picture for every new word, for Beginner and Elementary when the book page has none. Cards in a grid; **Hide words**
/ **Show words** for all, tap a card to show or hide its word, **Shuffle**, and **One by one** (one big picture,
arrows). Students say the word, then Java taps to check.
```json
{"tpl": "pictures", "page": "115", "sec": "Vocabulary · School collocations", "num": "1", "title": "School words",
 "task": "Look at the picture. Say the words. Tap to check.", "hidden": true, "credit": "Pictures: Wikimedia Commons",
 "items": [{"word": "take notes", "img": "img:vocab/take-notes.jpg"}, {"word": "pass a test", "img": "img:vocab/pass-a-test.jpg"}]}
```
2–12 items. `hidden`: start with the words hidden (use it when revising; leave it out when presenting new words).
Get the pictures with `scripts/pics.py`: `find WORD "search words"` downloads candidates from Wikimedia Commons and a
numbered contact sheet; **look at the sheet** and keep only a picture that shows the word plainly (no text, logos or
anything unsuitable for class): `keep WORD K` stores it as `img/vocab/NAME.jpg` in the data repo with its credit in
`img/vocab/CREDITS.md`. Reuse a picture already in `img/vocab/` before fetching a new one. Push the data repo after.

