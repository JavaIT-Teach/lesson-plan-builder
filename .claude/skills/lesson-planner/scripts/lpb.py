#!/usr/bin/env python3
"""Read and write Java's Lesson Plan Builder data (lessons.json in the private lesson-plan-data repo).

The app syncs that file with GitHub: when this script pushes a new version, the app picks it up the
next time it checks (on open, on returning to the tab, or within ~5 minutes).

Commands
  status                      every group: next lesson date, roadmap unit/section, current draft, carry-over
  show  GROUP [--all]         the group's next-lesson draft (and with --all its taught lessons) in full
  write GROUP PLAN.json       put a plan into GROUP's next lesson (draft); see SKILL.md for the plan format
                              add --for SECTION (e.g. --for 2.2) to plan a later roadmap lesson ahead
                              add --dry-run to validate and preview without saving
                              add --replace to overwrite the current draft without keeping a copy
                              (only for revising a plan you wrote yourself that Java hasn't edited)
  set-aims GROUP AIMS.json    fill only the Cambridge aims of the next lesson (or --for SECTION); exercises untouched
  set-tg GROUP MSG.txt        set the Telegram message of the next lesson (or --for SECTION, or --date YYYY-MM-DD
                              for a lesson already taught)
  set-world GROUP WORLD.json  add the lesson-world book copy (lesson "book" look + each exercise's "world") to the next
                              lesson (or --for SECTION) without touching anything else; rows matched by page + num
  set-artifacts GROUP ART.json  replace the lesson artifacts ({"artifacts": [...]}) of the next lesson (or --for SECTION)
                              without touching anything else; see reference/artifacts.md for the templates
  add-img FILE NAME           store a book picture as img/NAME in the data repo (shrunk to 1400 px wide when Pillow
                              is installed); use it in a world block as {"type": "image", "src": "img:NAME"}
  log [DAYS]                  write PLANS.md (the plan log: per group, what was taught, what is planned and
                              ready, what still needs a plan in the next DAYS days, default 14) and print it
  push  "message"             refresh PLANS.md, then commit lessons.json, PLANS.md and img/ and push them to GitHub

Options
  --data DIR                  folder of the lesson-plan-data clone (default: $LPB_DATA or /home/claude/lesson-plan-data)

Group ids: e-odd2 b-odd e-odd b30-odd (Mon/Wed/Fri)   b-even e-even p-even i-even (Tue/Thu/Sat)
"""
import json, os, random, re, shutil, string, subprocess, sys, time
from datetime import date, timedelta

KINDS = ['Grammar', 'Listening', 'Vocabulary', 'Speaking', 'Reading', 'Writing', 'Other']
WHO = ['On their own', 'All together, I lead', 'In pairs']
WHO_ALIASES = {'individual': WHO[0], 'individually': WHO[0], 'alone': WHO[0], 'own': WHO[0],
               'class': WHO[1], 'whole class': WHO[1], 'all together': WHO[1], 'frontal': WHO[1], 'teacher': WHO[1],
               'pairs': WHO[2], 'pair': WHO[2], 'pw': WHO[2], 'in pairs': WHO[2]}
LEVEL = {'beginner': 'Beginner', 'elementary': 'Elementary', 'preint': 'Pre-Intermediate', 'inter': 'Intermediate'}
# Roadmap copied from app.js (unit: book sections; * = all 4 pages in one lesson; skip = greyed out, takes no lesson;
# PREP = Exam prep lessons, no book: their number comes from the group's exam dates, see prep_n)
RM = {
    'beginner': '0:1.1*|1:1.2*|2:1.3*|3:2.1 2.2|4:2.3 3.1|5:3.2 3.3|6:4.1 4.2|7:4.3 5.1|8:5.2 5.3|9:6.1 6.2|10:6.3 7.1|11:7.2 7.3|12:8.1 8.2|13:skip|14:8.3 9.1|15:9.2 9.3|16:skip|17:10.1 10.2|18:10.3 11.1|19:11.2 11.3|20:12.1 12.2|PREP:P|FE:FE1 FE2',
    'elementary': '0:1.1*|1:1.2*|2:1.3*|3:2.1 2.2|4:skip|5:2.3 3.1|6:3.2 3.3|7:4.1 4.2|8:4.3 5.1|9:5.2 5.3|10:6.1 6.2|11:6.3 7.1|12:7.2 7.3|13:8.1 8.2|14:skip|15:8.3 9.1|16:9.2 9.3|17:10.1 10.2|18:10.3 11.1|19:11.2 11.3|20:12.1 12.2|PREP:P|FE:FE1 FE2',
    'preint': '1:1.1 1.2|2:skip|3:1.3 2.1|4:2.2 2.3|5:3.1 3.2|6:skip|7:3.3 4.1|8:4.2 4.3|9:5.1 5.2|10:5.3 6.1|11:6.2 6.3|12:7.1 7.2|13:7.3 8.1|14:8.2 8.3|15:9.1 9.2|16:9.3 10.1|17:10.2 10.3|18:11.1 11.2|19:11.3 12.1|20:12.2 12.3|PREP:P|FE:FE1 FE2',
    'inter': '1:1.1 1.2|2:1.3 2.1|3:skip|4:2.2 2.3|5:3.1 3.2|6:3.3 4.1|7:4.2 4.3|8:skip|9:5.1 5.2|10:5.3 6.1|11:6.2 6.3|12:7.1 7.2|13:7.3 8.1|14:8.2 8.3|15:9.1 9.2|16:9.3 10.1|17:10.2 10.3|18:11.1 11.2|19:11.3 12.1|20:12.2 12.3|PREP:P|FE:FE1 FE2',
}


def die(msg):
    print('ERROR: ' + msg, file=sys.stderr)
    sys.exit(1)


def uid():
    return ''.join(random.choice(string.ascii_lowercase + string.digits) for _ in range(7))


def gslots(g):
    # the group's lesson order; slotSwap [[a, b]] = two lessons taught out of book order (same as the app)
    s = slots(g['level'], prep_n(g))
    for a, b in g.get('slotSwap', []):
        if a < len(s) and b < len(s):
            s[a], s[b] = s[b], s[a]
    return s


def slots(level, prep=0):
    out = []
    for part in RM[level].split('|'):
        u, r = part.split(':')
        if r == 'skip':
            continue
        secs = [f"P{i + 1}" for i in range(max(0, prep))] if u == 'PREP' else r.replace('*', '').split(' ')
        for i, s in enumerate(secs):
            out.append({'u': u, 'sec': s, 'i': i, 'n': len(secs), 'all': r.endswith('*')})
    return out


def unit_info(level, u):
    for part in RM[level].split('|'):
        k, r = part.split(':')
        if k.lower() == str(u).strip().lower().replace('unit', '').strip():
            return {'u': k, 'skip': r == 'skip', 'secs': [] if r == 'skip' else r.replace('*', '').split(' ')}
    return None


def is_type(d, t):
    return d.weekday() in ((0, 2, 4) if t == 'odd' else (1, 3, 5))


def prep_n(g):
    """Same rule as the app: every class day left before the Final exam (g['exam']['final']) that the book
    units do not use is an Exam prep lesson. No exam date: 1 for Beginner / Elementary, 0 otherwise."""
    fin = (g.get('exam') or {}).get('final')
    if not fin:
        return 1 if g['level'] in ('beginner', 'elementary') else 0
    book = sum(1 for x in slots(g['level']) if x['u'] != 'FE')
    fin, d, free = date.fromisoformat(fin), next_day(g), 0
    while d < fin:
        if is_type(d, g['dayType']) and d.isoformat() not in g['noClass']:
            free += 1
        d += timedelta(days=1)
    extras = (1 if g['draft'].get('extra') else 0) + sum(1 for p in g.get('plans') or [] if p.get('extra') and p.get('forSlot', -1) >= done_of(g))
    return max(0, done_of(g) + free - extras - book)


def next_day(g):
    """Same rule as the app: day after the last taught lesson (or today), skipping non-class and No-class days."""
    today = date.today()
    last = max((date.fromisoformat(t['date']) for t in g['taught']), default=None)
    d = last + timedelta(days=1) if last and last + timedelta(days=1) > today else today
    while not is_type(d, g['dayType']) or d.isoformat() in g['noClass']:
        d += timedelta(days=1)
    return d


def done_of(g):
    return sum(1 for t in g['taught'] if t.get('slot'))


def plan_for(g, k):
    if k == done_of(g) and not g['draft'].get('extra'):
        return g['draft']
    return next((p for p in g.get('plans') or [] if p.get('forSlot') == k and not p.get('extra')), None)


def has_own(L):
    return bool(L) and any(not e.get('fromCarry') for e in L['exercises'])


def slot_date(g, k):
    d = next_day(g)
    for _ in range(done_of(g), k):
        d += timedelta(days=1)
        while not is_type(d, g['dayType']) or d.isoformat() in g['noClass']:
            d += timedelta(days=1)
    return d


def sec_label(sl):
    if sl['u'] == 'FE':
        return 'Final exam' if sl['i'] == 0 else 'Speaking exam'
    if sl['u'] == 'PREP':
        return f"Exam prep {sl['i'] + 1}"
    u = f"Unit {sl['u']}"
    return f"{u}{', Part ' + str(sl['i'] + 1) if sl['n'] > 1 else ''}"


def label(g):
    return f"{LEVEL[g['level']]}{' 30+' if g.get('is30') else ''}, {g['dayType']} days, {g['start']}"


ORDER = ['e-odd2', 'b-odd', 'e-odd', 'b30-odd', 'b-even', 'e-even', 'p-even', 'i-even']


def build_log(db, days=14):
    """Plain-text plan log for a fresh chat: what each group was taught, what is ready, what is missing."""
    from datetime import datetime
    today, end = date.today(), date.today() + timedelta(days=days)
    fmt = lambda d: d.strftime('%a %d %b')
    out = [f"# Lesson plan log", "",
           f"Written automatically by lpb.py on every push. Last update: {datetime.now().strftime('%a %d %b %Y %H:%M')}.",
           "lessons.json is the source of truth; this file is a readable summary of it.", ""]
    todo = {}
    body = []
    # lessons any group already has (taught or planned), so missing ones can be copied instead of rebuilt
    have = {}
    for gid, g in db['groups'].items():
        sl = gslots(g)
        hist = {h['id']: h for h in g['history']}
        for i, t in enumerate([t for t in g['taught'] if t.get('slot')]):
            h = hist.get(t.get('lessonId'))
            if i < len(sl) and h and has_own(h):
                have.setdefault(f"{g['level']} {sec_label(sl[i])}", f"{label(g).split(', ')[0]} {g['start']}, taught {fmt(date.fromisoformat(t['date']))}")
        for k in range(done_of(g), len(sl)):
            L = plan_for(g, k)
            if has_own(L):
                have.setdefault(f"{g['level']} {sec_label(sl[k])}", f"{label(g).split(', ')[0]} {g['start']}, planned for {fmt(slot_date(g, k))}")
    for gid in ORDER + [k for k in db['groups'] if k not in ORDER]:
        g = db['groups'].get(gid)
        if not g:
            continue
        sl, done = gslots(g), done_of(g)
        body += [f"## {label(g)} (`{gid}`)", f"Roadmap: {done} of {len(sl)} lessons taught.", "", "Taught (latest 4):"]
        hist = {h['id']: h for h in g['history']}
        taught = [t for t in g['taught'] if t.get('slot')]
        for i, t in list(enumerate(taught))[-4:]:
            h = hist.get(t.get('lessonId'), {})
            sent = 'Telegram sent' if h.get('tgSent') else 'Telegram skipped' if h.get('tgSkip') else 'Telegram not sent'
            body.append(f"- {fmt(date.fromisoformat(t['date']))} · {sec_label(sl[i]) if i < len(sl) else 'Unit ' + str(t['unit'])}"
                        f"{' · ' + h['name'] if h.get('name') else ''} · {sent}")
        body += ["", "Next lessons:"]
        for k in range(done, len(sl)):
            d = slot_date(g, k)
            if d > end:
                break
            L = plan_for(g, k)
            if has_own(L):
                own = [e for e in L['exercises'] if not e.get('skipped')]
                mins = sum(e.get('min') for e in own if isinstance(e.get('min'), int))
                carry = sum(1 for e in L['exercises'] if e.get('fromCarry'))
                mykey = sum(1 for e in own if 'my key' in (e.get('self') or ''))
                bits = [f"{len(own)} rows, {mins} min", 'Telegram ready' if L.get('tg') else 'no Telegram message',
                        f"{carry} carried over" if carry else '', f"{mykey} rows with my key (check before class)" if mykey else '']
                body.append(f"- {fmt(d)} · {sec_label(sl[k])} · {L.get('name') or ''} · READY ({', '.join(b for b in bits if b)})")
            else:
                body.append(f"- {fmt(d)} · {sec_label(sl[k])} · NEEDS A PLAN")
                key = (g['level'], sec_label(sl[k]))
                todo.setdefault(key, []).append((d, f"{label(g).split(', ')[0]} {g['start']} {fmt(d)}"))
        waiting = [c for c in db.get('carry', []) if c.get('groupId') == gid]
        if waiting:
            body.append(f"Carry-over waiting: " + '; '.join(f"p.{c['ex'].get('page', '')} ex {c['ex'].get('num', '')}" for c in waiting))
        body.append("")
    out += [f"## Still to plan (next {days} days)", ""]
    if todo:
        for (lv, sec), v in sorted(todo.items(), key=lambda kv: min(x[0] for x in kv[1])):
            src = have.get(f"{lv} {sec}")
            out.append(f"- **{LEVEL[lv]} {sec}**: {', '.join(x[1] for x in sorted(v))}"
                       + (f" · copy from {src} (no new pages needed)" if src else " · no book: own activities" if sec.startswith('Exam prep') else " · needs CB + TB pages"))
    else:
        out.append("- Nothing. Every lesson in this period has a plan.")
    out.append("")
    return '\n'.join(out + body)


def write_log(d, db, days=14):
    with open(os.path.join(d, 'PLANS.md'), 'w', encoding='utf-8') as f:
        f.write(build_log(db, days))


def data_dir(args):
    if '--data' in args:
        i = args.index('--data')
        d = args[i + 1]
        del args[i:i + 2]
        return d
    return os.environ.get('LPB_DATA', '/home/claude/lesson-plan-data')


def load(d):
    p = os.path.join(d, 'lessons.json')
    if not os.path.exists(p):
        die(f'{p} not found. Attach and clone JavaIT-Teach/lesson-plan-data first (see SKILL.md).')
    with open(p, encoding='utf-8') as f:
        return json.load(f)


def save(d, db):
    db['updatedAt'] = int(time.time() * 1000)
    with open(os.path.join(d, 'lessons.json'), 'w', encoding='utf-8') as f:
        json.dump(db, f, ensure_ascii=False, separators=(',', ':'))


def git(d, *a):
    r = subprocess.run(['git', '-C', d] + list(a), capture_output=True, text=True)
    if r.returncode:
        die(f"git {' '.join(a)} failed: {r.stderr.strip()}")
    return r.stdout.strip()


def ex_line(i, e):
    if e.get('skipped'):
        return f"  {i}. SKIP  p.{e.get('page','')} ex.{e.get('num','')}"
    mins = e['min'] if e.get('min') not in (None, 'other') else (e.get('otherMin') or '-')
    extra = f" [{e['grammar']}]" if e.get('kind') == 'Grammar' and e.get('grammar') else f" [Track {e['track']}]" if e.get('kind') == 'Listening' and e.get('track') else ''
    carry = '  (carried over)' if e.get('fromCarry') else ''
    carry += '  [book copy]' if e.get('world') else ''
    s = f"  {i}. {e.get('kind') or '?'}{extra}  p.{e.get('page','')} ex.{e.get('num','')}  {e.get('who') or '?'}  {mins} min{carry}"
    if e.get('note'):
        s += f"\n       note: {e['note']}"
    if e.get('self'):
        s += f"\n       self: {e['self']}"
    return s


def show_lesson(title, L):
    total = sum(int(e['min']) for e in L['exercises'] if not e.get('skipped') and isinstance(e.get('min'), int))
    print(f"{title}: Unit {L.get('unit') or '?'}{' · ' + L['name'] if L.get('name') else ''}  ({len(L['exercises'])} exercises, {total} min + 5-7 warm-up)")
    for i, e in enumerate(L['exercises'], 1):
        print(ex_line(i, e))
    for a in L.get('artifacts') or []:
        print(f"  [artifact] {art_label(a)}  ({a.get('title', '')})")


def cmd_status(db):
    for gid, g in db['groups'].items():
        done = sum(1 for t in g['taught'] if t.get('slot'))
        sl = gslots(g)
        nxt = sl[done] if done < len(sl) else None
        where = sec_label(nxt) if nxt else 'course finished'
        dr = g['draft']
        own = [e for e in dr['exercises'] if not e.get('fromCarry')]
        carry = [c for c in db['carry'] if c['groupId'] == gid and c['lessonId'] != dr['id']]
        print(f"{gid:8} {label(g):36} next {next_day(g).strftime('%a %d %b')} · {where} · {done}/{len(sl)} done")
        ahead = []
        for k in range(done, len(sl)):
            if has_own(plan_for(g, k)):
                ahead.append(sec_label(sl[k]))
            else:
                print(f"         next LP to prepare: {sec_label(sl[k])} for {slot_date(g, k).strftime('%a %d %b')}"
                      + (f" · already planned: {', '.join(ahead)}" if ahead else ''))
                break
        print(f"         draft: Unit {dr.get('unit') or '?'} {dr.get('name') or ''} · {len(own)} own exercises"
              f"{' · ' + str(len(dr['exercises']) - len(own)) + ' carried-over in plan' if len(own) < len(dr['exercises']) else ''}"
              f" · {len(carry)} waiting in carry-over{' · LESSON IN PROGRESS' if dr['run'].get('lessonStart') else ''}")


def cmd_show(db, gid, all_):
    g = db['groups'].get(gid) or die(f'unknown group {gid}')
    print(label(g))
    show_lesson(f"Next lesson ({next_day(g).strftime('%a %d %b')})", g['draft'])
    print('  aims: ' + json.dumps(g['draft']['aims'], ensure_ascii=False))
    for p in sorted([p for p in g.get('plans') or [] if p.get('forSlot') is not None and p['forSlot'] > done_of(g)], key=lambda p: p['forSlot']):
        show_lesson(f"Planned ahead for {sec_label(gslots(g)[p['forSlot']])} ({slot_date(g, p['forSlot']).strftime('%a %d %b')})", p)
    used = [L['aims'].get('personal') for L in g['history'][-4:] + [g['draft']] if L['aims'].get('personal')]
    if used:
        print('Recent personal aims (pick a different one): ' + ' | '.join(used))
    carry = [c for c in db['carry'] if c['groupId'] == gid and c['lessonId'] != g['draft']['id']]
    if carry:
        print('Carry-over waiting (only for this group):')
        for c in carry:
            print(f"  - p.{c['ex'].get('page','')} ex.{c['ex'].get('num','')} {c['ex'].get('note','')} ({c['mark']})")
    if all_:
        for h in g['history']:
            show_lesson(f"Taught {h.get('date')}", h)


# ---------- lesson world (world.html in the app): a copy of the book page ----------
BLOCKS = {'words': ['items'], 'list': ['items'], 'match': ['left', 'right'], 'table': ['rows'], 'rule': ['items'],
          'text': ['body'], 'dialogue': ['lines'], 'answers': ['items'], 'image': ['src'], 'break': []}
HEX = re.compile(r'^#[0-9a-fA-F]{6}$')
# student steps: the TB procedure as panels (see SKILL.md Step 2c)
STEPS = {'book': [], 'ask': ['questions'], 'choose': ['questions'], 'drag': ['items', 'answers'], 'match': ['left', 'right', 'answers'],
         'clock': ['items'], 'pairs': ['prompt']}
DATA = None  # data repo folder, set in main(); used to check that pictures exist


def check_world(w, n):
    if not isinstance(w, dict):
        die(f"exercise {n}: world must be an object with rubric and blocks")
    if not str(w.get('rubric', '')).strip() and not w.get('steps'):
        print(f"warning: exercise {n}: world has no rubric (the book's instruction line)", file=sys.stderr)
    for j, b in enumerate(w.get('blocks') or [], 1):
        t = b.get('type') if isinstance(b, dict) else None
        if t not in BLOCKS:
            die(f"exercise {n}, block {j}: type must be one of {sorted(BLOCKS)}, got {t!r}")
        miss = [k for k in BLOCKS[t] if not b.get(k)]
        if miss:
            die(f"exercise {n}, block {j} ({t}): missing {', '.join(miss)}")
        if t == 'list' and b.get('answers'):
            gaps = sum(len(re.findall(r'_{3,}', str(i))) for i in b['items'])
            want = gaps or len(b['items'])
            if len(b['answers']) != want:
                print(f"warning: exercise {n}, block {j}: {len(b['answers'])} answers for {want} {'gaps' if gaps else 'items'}", file=sys.stderr)
        if t == 'image':
            check_img(b['src'], n)
    steps = w.get('steps') or []
    if steps and not any(s.get('type') == 'book' for s in steps if isinstance(s, dict)) and w.get('blocks'):
        print(f"warning: exercise {n}: steps have no {{\"type\": \"book\"}} step, so the book copy is never shown", file=sys.stderr)
    for j, st in enumerate(steps, 1):
        t = st.get('type') if isinstance(st, dict) else None
        if t not in STEPS:
            die(f"exercise {n}, step {j}: type must be one of {sorted(STEPS)}, got {t!r}")
        miss = [k for k in STEPS[t] if not st.get(k)]
        if miss:
            die(f"exercise {n}, step {j} ({t}): missing {', '.join(miss)}")
        if t == 'drag':
            gaps = sum(len(re.findall(r'_{3,}', str(i))) for i in st['items'])
            if gaps != len(st['answers']):
                die(f"exercise {n}, step {j} (drag): {len(st['answers'])} answers for {gaps} gaps")
            if st.get('words') and not set(st['answers']) <= set(st['words']):
                die(f"exercise {n}, step {j} (drag): every answer must be among the words")
        if t == 'match' and sorted(st['answers']) != list(range(len(st['right']))):
            die(f"exercise {n}, step {j} (match): answers must give each left item the index of its right item, using each once")
        if t == 'clock':
            for it in st['items']:
                if not re.match(r'^(1[0-2]|[1-9])[:.][0-5]\d$', str(it.get('time', ''))) or not it.get('say'):
                    die(f"exercise {n}, step {j} (clock): each item needs time like 9:30 (1-12 h, minutes a multiple of 5 to be settable) and say")
        if t == 'choose':
            for q in st['questions']:
                if not q.get('q') or not q.get('options') or not isinstance(q.get('answer'), int) or not 0 <= q['answer'] < len(q['options']):
                    die(f"exercise {n}, step {j} (choose): each question needs q, options and answer (index of the right option)")
        if st.get('image'):
            check_img(st['image'], n)


# ---------- lesson artifacts (artifacts/*.html in the app): reusable pages, one button each in the builder ----------
# template: required fields. See reference/artifacts.md for the full formats.
ARTS = {'warmer': ['rounds'], 'energizer': ['rounds'], 'writing': ['frame', 'bank'], 'speaking': ['phrases'], 'formula': ['forms'], 'clock': ['items'], 'drag': ['items', 'answers'],
        'match': ['left', 'right', 'answers'], 'sort': ['groups'], 'timeline': ['items'], 'scene': ['spots'], 'pictures': ['items']}
ART_NAMES = {'warmer': 'Warmer game', 'energizer': 'Energizer', 'writing': 'Writing', 'speaking': 'Speaking', 'formula': 'Formula', 'clock': 'Clock', 'drag': 'Drag into gaps', 'match': 'Match',
             'sort': 'Sort', 'timeline': 'Timeline', 'scene': 'Picture', 'pictures': 'Word pictures'}
ROLES = {'subj', 'aux', 'verb', 'neg', 'q', 'rest', 'mark'}


def art_label(a):
    """The builder's button text: p.42 · Grammar · Ex 6 · Clock (same rule as artLabel in app.js)."""
    n, sec = str(a.get('num', '')).strip(), str(a.get('sec', '')).split('·')[0].strip()
    parts = [f"p.{a['page']}" if a.get('page') else '', sec, ('Ex ' + n if re.match(r'^\d', n) else n) if n else '']
    parts = [x for x in parts if x]
    if not ((a.get('tpl') == 'warmer' and 'warmer' in n.lower()) or (a.get('tpl') == 'energizer' and re.search(r'energi[sz]er', n.lower())) or (a.get('tpl') == 'writing' and 'writing' in n.lower()) or (a.get('tpl') == 'speaking' and 'speaking' in n.lower())):
        parts.append(ART_NAMES.get(a.get('tpl'), a.get('tpl') or 'Artifact'))
    return ' · '.join(parts)


def check_artifacts(arts):
    if not isinstance(arts, list):
        die('artifacts must be a list')
    seen = {}
    for n, a in enumerate(arts, 1):
        t = a.get('tpl') if isinstance(a, dict) else None
        w = f"artifact {n} ({t})"
        if t not in ARTS:
            die(f"artifact {n}: tpl must be one of {sorted(ARTS)}, got {t!r}")
        miss = [k for k in ['title'] + ARTS[t] if not a.get(k)]
        if miss:
            die(f"{w}: missing {', '.join(miss)}")
        if t not in ('energizer', 'writing') and (not a.get('page') or not a.get('num')):
            print(f"warning: {w}: give page and num so the button says where it is in the book", file=sys.stderr)
        lab = art_label(a)
        if lab in seen:
            die(f"artifacts {seen[lab]} and {n} get the same button \"{lab}\"; add sec, or merge them")
        seen[lab] = n
        if t == 'drag':
            gaps = sum(len(re.findall(r'_{3,}', str(i))) for i in a['items'])
            if gaps != len(a['answers']):
                die(f"{w}: {len(a['answers'])} answers for {gaps} gaps")
            if a.get('words') and not all(a['words'].count(x) >= a['answers'].count(x) for x in set(a['answers'])):
                die(f"{w}: words must hold every answer (as many times as it is used)")
        if t == 'match' and sorted(a['answers']) != list(range(len(a['right']))):
            die(f"{w}: answers must give each left item the index of its right item, using each once")
        if t == 'clock':
            for it in a['items']:
                if not re.match(r'^(1[0-2]|[1-9]):[0-5][05]$', str(it.get('time', ''))):
                    die(f"{w}: each item needs time like 9:30 (hours 1-12, minutes in fives), got {it.get('time')!r}")
        if t == 'formula':
            for k, f in a['forms'].items():
                if k not in ('pos', 'neg', 'q') or not f.get('parts'):
                    die(f"{w}: forms are pos / neg / q, each with parts")
                for part in f['parts']:
                    if len(part) < 2 or part[1] not in ROLES:
                        die(f"{w}: each part is [label, role, example] with role in {sorted(ROLES)}, got {part!r}")
            for j, pr in enumerate(a.get('practice') or [], 1):
                if pr.get('type') not in ('build', 'transform', 'fix') or not pr.get('words'):
                    die(f"{w}, practice {j}: type build / transform / fix with words")
                if any(len(x) < 2 or x[1] not in ROLES for x in pr['words']):
                    die(f"{w}, practice {j}: each word is [word, role] (fix: [word, role, correction])")
                if pr['type'] == 'transform' and not pr.get('from'):
                    die(f"{w}, practice {j}: transform needs from (the sentence to change) and to")
                if pr['type'] == 'fix' and not any(len(x) > 2 and x[2] for x in pr['words']):
                    die(f"{w}, practice {j}: fix needs one word with a correction: [word, role, correction]")
        if t == 'timeline' and a.get('mode', 'place') == 'place':
            nz = len(a.get('zones') or ['Past', 'Now', 'Future'])
            if any(not isinstance(it.get('zone'), int) or not 0 <= it['zone'] < nz for it in a['items']):
                die(f"{w}: each item needs zone = index into zones (0-{nz - 1})")
        if t == 'warmer':
            for j, r in enumerate(a['rounds'], 1):
                if r.get('type') not in ('categories', 'clues', 'words'):
                    die(f"{w}, round {j}: type must be categories, clues or words")
        if t == 'energizer':
            for j, r in enumerate(a['rounds'], 1):
                rt = r.get('type')
                if rt not in ('wheel', 'race', 'oddone', 'unscramble', 'mystery'):
                    die(f"{w}, round {j}: type must be wheel, race, oddone, unscramble or mystery")
                if rt == 'race' and not r.get('category'):
                    die(f"{w}, round {j} (race): needs category")
                if rt != 'race' and not r.get('items'):
                    die(f"{w}, round {j} ({rt}): needs items")
                if rt == 'oddone' and any(not isinstance(x.get('odd'), int) or not 0 <= x['odd'] < len(x.get('words') or []) for x in r['items']):
                    die(f"{w}, round {j} (oddone): each item needs words and odd = index of the odd word")
                if rt == 'mystery' and any(not x.get('word') for x in r['items']):
                    die(f"{w}, round {j} (mystery): each item needs word (and a clue)")
        if t == 'writing':
            if not any(re.search(r'_{3,}', str(l)) for l in a['frame']):
                die(f"{w}: frame needs gaps (___) for students to fill")
            for j, g in enumerate(a['bank'], 1):
                if not isinstance(g, dict) or not g.get('items'):
                    die(f"{w}, bank group {j}: needs items (words from this lesson)")
                if any(not (isinstance(x, str) and x.strip()) and not (isinstance(x, list) and len(x) == 2 and all(x)) for x in g['items']):
                    die(f"{w}, bank group {j}: each item is a word or [word, form], e.g. [\"big\", \"bigger\"]")
            if not a.get('checks'):
                print(f"warning: {w}: add checks (the peer-check list students use on each other's work)", file=sys.stderr)
            m = a.get('model') or {}
            if not m.get('text'):
                print(f"warning: {w}: add model.text (a model answer students read first)", file=sys.stderr)
            for x in m.get('mark') or []:
                if x not in m.get('text', ''):
                    die(f"{w}: model.mark {x!r} is not in model.text")
            # the phone version travels inside a QR code: task, model text, frame, bank, checks
            size = len(json.dumps([a.get('title'), a.get('task'), a.get('length'), m.get('text'), a['frame'], a['bank'], [k.get('text', k) if isinstance(k, dict) else k for k in a.get('checks') or []]], ensure_ascii=False))
            if size > 3200:
                die(f"{w}: too long for the phone QR code ({size} characters); shorten the model or the bank")
            if size > 2400:
                print(f"warning: {w}: phone version is {size} characters; the QR code gets dense, keep it under 2400", file=sys.stderr)
        if t == 'speaking':
            if not a.get('questions') and not a.get('roles'):
                die(f"{w}: needs questions (what students ask) or roles (for a role-play)")
            if any(not isinstance(g, dict) or not g.get('items') for g in a['phrases']):
                die(f"{w}: phrases is a list of groups: {{\"name\": \"Compare\", \"items\": [\"___ is bigger than ___.\"]}}")
            if any(not isinstance(r, dict) or not r.get('name') or not r.get('task') for r in a.get('roles') or []):
                die(f"{w}: each role needs name and task")
            size = len(json.dumps({k: a.get(k) for k in ('title', 'task', 'mode', 'roles', 'questions', 'phrases', 'words', 'follow', 'checks') if a.get(k)}, ensure_ascii=False))
            if size > 1600:
                die(f"{w}: the phone card is too long for a QR code ({size} characters, keep it under 1200)")
            if size > 1200:
                print(f"warning: {w}: phone card is {size} characters; the QR code gets dense, shorten it under 1200", file=sys.stderr)
        if t == 'pictures':
            its = a['items']
            if not 2 <= len(its) <= 12 or any(not isinstance(x, dict) or not x.get('word') for x in its):
                die(f"{w}: items is 2-12 of {{\"word\": \"take notes\", \"img\": \"img:vocab/take-notes.jpg\"}}")
            for x in its:
                if not x.get('img'):
                    print(f"warning: {w}: no picture for {x['word']!r}; store one with lpb.py pic", file=sys.stderr)
                else:
                    check_img(x['img'], f"artifact {n}")
        if t == 'scene':
            if any(not (0 <= float(sp.get('x', -1)) <= 100 and 0 <= float(sp.get('y', -1)) <= 100) or not sp.get('label') for sp in a['spots']):
                die(f"{w}: each spot needs x and y (0-100, % of the picture) and label")
        for k in ('image',):
            if a.get(k):
                check_img(a[k], f"artifact {n}")
    return arts


def check_img(src, n):
    src = str(src)
    if src.startswith('img:') and DATA and not os.path.exists(os.path.join(DATA, 'img', src[4:])):
        print(f"warning: exercise {n}: picture {src} is not in img/ yet; store it with add-img", file=sys.stderr)


def check_book(bk):
    if not isinstance(bk, dict):
        die('book must be an object: unitColor, sections, numStyle, headStyle, font')
    for k, v in [('unitColor', bk.get('unitColor'))] + [(f'sections[{s}]', c) for s, c in (bk.get('sections') or {}).items()]:
        if v is not None and not HEX.match(str(v)):
            die(f'book {k}: colour must look like #1C7ED6, got {v!r}')
    for k, ok in (('numStyle', ('circle', 'square', 'plain')), ('headStyle', ('band', 'tab', 'text')), ('font', ('sans', 'rounded', 'serif'))):
        if bk.get(k) is not None and bk[k] not in ok:
            die(f'book {k} must be one of {ok}')
    return bk


def build_ex(x, n, presets):
    e = {'id': uid(), 'page': str(x.get('page', '')), 'num': str(x.get('num', '')), 'kind': x.get('kind', ''),
         'grammar': x.get('grammar', ''), 'track': str(x.get('track', '')), 'note': x.get('note', ''),
         'who': x.get('who', ''), 'min': x.get('min'), 'otherMin': '', 'self': x.get('self', ''),
         'skipped': bool(x.get('skipped')), 'saved': True, 'fromCarry': None}
    if x.get('sec'):
        e['sec'] = x['sec']
    if x.get('world'):
        check_world(x['world'], n)
        e['world'] = x['world']
    if e['skipped']:
        return e
    if e['kind'] not in KINDS:
        die(f"exercise {n}: kind must be one of {KINDS}, got {e['kind']!r}")
    w = str(e['who']).strip()
    e['who'] = w if w in WHO else WHO_ALIASES.get(w.lower(), w)
    if e['who'] not in WHO:
        die(f"exercise {n}: who must be one of {WHO}, got {x.get('who')!r}")
    if e['min'] is not None:
        try:
            e['min'] = int(e['min'])
        except (TypeError, ValueError):
            die(f"exercise {n}: min must be a whole number")
        if e['min'] not in presets:
            presets.add(e['min'])  # becomes a preset button in the app, like typing it under "Other"
    if e['kind'] != 'Grammar':
        e['grammar'] = ''
    if e['kind'] != 'Listening':
        e['track'] = ''
    if e['kind'] == 'Grammar' and not e['grammar']:
        print(f"warning: exercise {n} is Grammar but has no grammar point", file=sys.stderr)
    return e


def own_pages(L):
    out = set()
    for e in (L or {}).get('exercises', []):
        if e.get('fromCarry') or e.get('skipped'):
            continue
        try:
            out.add(int(str(e.get('page', '')).strip()))
        except ValueError:
            pass
    return out


def known_pages(db, level, skip=None):
    """Coursebook pages already used for each roadmap section of a level, from every group's lessons
    (taught, draft and planned ahead): {sec: (pages, where)}."""
    out = {}
    for g in db['groups'].values():
        if g['level'] != level:
            continue
        sl = gslots(g)
        hist = {h['id']: h for h in g.get('history', [])}
        found = []
        for j, t in enumerate(t for t in g['taught'] if t.get('slot')):
            if j < len(sl) and t.get('lessonId') in hist:
                found.append((sl[j], hist[t['lessonId']], f"{label(g)}, taught {t.get('date', '')}"))
        done = done_of(g)
        for k in range(done, len(sl)):
            if skip == (id(g), k):
                continue  # the lesson being written: don't compare a plan with the copy it replaces
            L = plan_for(g, k)
            if has_own(L):
                found.append((sl[k], L, f"{label(g)}, planned"))
        for s, L, where in found:
            p = own_pages(L)
            if p and s['sec'] not in out:
                out[s['sec']] = (p, where)
    return out


def check_pages(db, g, k, exs):
    """Warn when the plan's pages don't fit the book: another group used other pages for the same lesson,
    or the pages don't follow on from the lesson before / lead into the lesson after."""
    new = own_pages({'exercises': exs})
    if not new:
        return
    order = slots(g['level'])
    s = gslots(g)[k]
    pos = next((i for i, x in enumerate(order) if x['sec'] == s['sec']), None)
    known = known_pages(db, g['level'], skip=(id(g), k))
    pg = lambda p: 'p.' + '–'.join(str(x) for x in sorted({min(p), max(p)}))
    if s['sec'] in known and known[s['sec']][0] != new:
        p, where = known[s['sec']]
        print(f"warning: PAGES: {sec_label(s)} is {pg(p)} in {where}, but this plan is {pg(new)}. "
              f"Check the page numbers on the CB pages.", file=sys.stderr)
    if pos is not None and pos > 0 and order[pos - 1]['sec'] in known:
        p, where = known[order[pos - 1]['sec']]
        # within a unit the next part starts on the very next page; a new unit may start later
        # (review or exam pages can sit between units), but never on or before the last page used
        same_unit = order[pos - 1]['u'] == s['u']
        if min(new) <= max(p) or (same_unit and min(new) > max(p) + 1):
            print(f"warning: PAGES: the lesson before ({sec_label(order[pos - 1])}) is {pg(p)} in {where}, "
                  f"so {sec_label(s)} should start on p.{max(p) + 1}, but this plan starts on p.{min(new)}.", file=sys.stderr)
    if pos is not None and pos + 1 < len(order) and order[pos + 1]['sec'] in known:
        p, where = known[order[pos + 1]['sec']]
        if max(new) >= min(p):
            print(f"warning: PAGES: the lesson after ({sec_label(order[pos + 1])}) is {pg(p)} in {where}, "
                  f"but this plan already uses p.{max(new)}.", file=sys.stderr)


def cmd_write(db, gid, plan_path, dry, replace=False, sec=None):
    g = db['groups'].get(gid) or die(f'unknown group {gid}')
    with open(plan_path, encoding='utf-8') as f:
        plan = json.load(f)
    done, sl = done_of(g), gslots(g)
    k = done
    if sec:
        k = next((i for i in range(done, len(sl)) if sec in (sl[i]['sec'], sec_label(sl[i]))), None)
        if k is None:
            die(f"{sec} is not an upcoming {LEVEL[g['level']]} roadmap lesson. Upcoming: {', '.join(sec_label(x) for x in sl[done:done + 6])}")
    ahead_new = None
    if k == done:
        dr = g['draft']
        if dr['run'].get('lessonStart'):
            die(f'{label(g)}: the lesson is in progress in the app. Finish it first.')
    else:
        dr = plan_for(g, k)
        if not dr:
            ahead_new = dr = {'id': uid(), 'unit': sl[k]['u'], 'name': '', 'date': None, 'exercises': [],
                              'aims': {'main': '', 'sub': '', 'personal': '', 'prob1': '', 'prob2': ''},
                              'run': {'lessonStart': None, 'warmDone': False, 'idx': None, 'status': {}, 'curStart': None},
                              'results': {}, 'drop': {}, 'notes': [], 'forSlot': k}
        if not plan.get('unit'):
            plan['unit'] = sl[k]['u']
        elif str(plan['unit']) != sl[k]['u']:
            print(f"warning: plan says Unit {plan['unit']} but {sec} is {sec_label(sl[k])}", file=sys.stderr)
    base = {1, 2, 3, 5, 7, 15, 20}
    presets = base | set(db.get('customMins') or [])
    exs = [build_ex(x, i, presets) for i, x in enumerate(plan.get('exercises', []), 1)]
    if not exs:
        die('plan has no exercises')
    unit = str(plan.get('unit') or dr.get('unit') or '')
    ui = unit_info(g['level'], unit)
    if not ui:
        print(f"warning: Unit {unit} is not on the {LEVEL[g['level']]} roadmap", file=sys.stderr)
    elif ui['skip']:
        print(f"warning: Unit {unit} is a skippable (greyed-out) unit for {LEVEL[g['level']]}", file=sys.stderr)
    keep_carry = [e for e in dr['exercises'] if e.get('fromCarry')]
    old_own = [e for e in dr['exercises'] if not e.get('fromCarry')]
    new = dict(dr)
    new.update({'unit': unit, 'name': plan.get('name', dr.get('name', '')), 'exercises': keep_carry + exs})
    if plan.get('book'):
        new['book'] = check_book(plan['book'])
    if plan.get('artifacts') is not None:
        new['artifacts'] = check_artifacts(plan['artifacts'])
    if not new.get('artifacts'):
        print('warning: no artifacts; plans from Nov 2026 on get 1-3 artifacts plus the energizer (see reference/artifacts.md)', file=sys.stderr)
    elif not any(a.get('tpl') == 'energizer' for a in new['artifacts']):
        print('warning: no energizer artifact; every lesson gets one mid-lesson (see reference/artifacts.md)', file=sys.stderr)
    if new.get('artifacts') and not any(a.get('tpl') == 'writing' for a in new['artifacts']):
        print('warning: no writing artifact; every lesson gets one for spare time at the end (see reference/artifacts.md)', file=sys.stderr)
    if new.get('artifacts') and not any(a.get('tpl') == 'speaking' for a in new['artifacts']):
        print('warning: no speaking artifact; every lesson gets one with a QR card for phones (see reference/artifacts.md)', file=sys.stderr)
    if not any(re.search(r'energi[sz]er', str(e.get('num', '')).lower()) for e in exs):
        print('warning: no Energizer row; add one mid-lesson (num "Energizer", 3-5 min) so the minutes count', file=sys.stderr)
    if plan.get('telegram'):
        new['tg'] = plan['telegram'].strip()
    elif not new.get('tg'):
        print('warning: no telegram message in the plan; the skill should write one', file=sys.stderr)
    if plan.get('aims'):
        new['aims'] = {**dr['aims'], **{k: v for k, v in plan['aims'].items() if k in dr['aims']}}
    total = sum(e['min'] for e in exs if not e['skipped'] and isinstance(e['min'], int))
    print(f"{label(g)} · {'next lesson' if k == done else 'planned ahead: ' + sec_label(sl[k])} {slot_date(g, k).strftime('%a %d %b')}")
    if not any((new.get('aims') or {}).values()):
        print('warning: aims are empty; the skill should fill main, sub, personal, prob1, prob2', file=sys.stderr)
    show_lesson('New plan', new)
    check_pages(db, g, k, exs)
    if total + 7 > 82 or total + 5 < 70:
        print(f"warning: exercises add up to {total} min; with the 5-7 min warm-up the lesson is {total + 5}-{total + 7} of 80", file=sys.stderr)
    if dry:
        print('(dry run: nothing saved)')
        return
    if (old_own or dr.get('name')) and not replace:
        old = json.loads(json.dumps(dr))
        old.update({'id': uid(), 'savedAt': int(time.time() * 1000), 'exercises': old_own})
        old.pop('forSlot', None)
        g['plans'] = (g.get('plans') or []) + [old]
        print(f"The previous plan for this lesson ({len(old_own)} exercises) was moved to Saved lessons.")
    if k == done:
        g['draft'] = new
    else:
        g['plans'] = [p for p in g.get('plans') or [] if p is not dr] + [new]
    added = sorted(presets - base - set(db.get('customMins') or []))
    if added:
        db['customMins'] = (db.get('customMins') or []) + added
    return True


def main():
    args = sys.argv[1:]
    d = data_dir(args)
    if not args or args[0] in ('-h', '--help'):
        print(__doc__)
        return
    c = args[0]
    if c == 'push':
        msg = args[1] if len(args) > 1 else 'Lesson plan written by Claude'
        write_log(d, load(d))
        git(d, 'add', 'lessons.json', 'PLANS.md')
        if os.path.isdir(os.path.join(d, 'img')):
            git(d, 'add', 'img')
        if not git(d, 'status', '--porcelain'):
            print('nothing to push')
            return
        git(d, '-c', 'user.name=JavaIT-Teach', '-c', 'user.email=javahirahmedov@gmail.com', 'commit', '-q', '-m', msg)
        git(d, 'push', '-q', 'origin', 'HEAD')
        print('pushed: ' + git(d, 'log', '--oneline', '-1'))
        return
    global DATA
    DATA = d
    if c == 'add-img':
        src, name = args[1], args[2].replace('\\', '/').lstrip('/')
        if not re.match(r'^[\w./-]+\.(png|jpe?g|webp)$', name, re.I) or '..' in name:
            die('NAME must be like beginner/p16-ex1.png (letters, digits, - _ / and .png .jpg or .webp)')
        out = os.path.join(d, 'img', name)
        os.makedirs(os.path.dirname(out), exist_ok=True)
        try:
            from PIL import Image
            im = Image.open(src)
            if im.width > 1400:
                im = im.resize((1400, round(im.height * 1400 / im.width)))
            im.save(out)
        except Exception:  # no Pillow, or a format it can't read: keep the file as it is
            shutil.copyfile(src, out)
        kb = os.path.getsize(out) // 1024
        print(f'stored img/{name} ({kb} KB). Use {{"type": "image", "src": "img:{name}"}}')
        if kb > 600:
            print('warning: big picture; crop it tighter so the board loads it fast', file=sys.stderr)
        return
    db = load(d)
    if c == 'log':
        days = int(args[1]) if len(args) > 1 and args[1].isdigit() else 14
        write_log(d, db, days)
        print(build_log(db, days))
        return
    if c == 'status':
        cmd_status(db)
    elif c == 'show':
        cmd_show(db, args[1], '--all' in args)
    elif c == 'set-aims':
        sec = None
        if '--for' in args:
            i = args.index('--for'); sec = args[i + 1]; del args[i:i + 2]
        g = db['groups'].get(args[1]) or die(f'unknown group {args[1]}')
        sl, done = gslots(g), done_of(g)
        k = done if not sec else next((i for i in range(done, len(sl)) if sec in (sl[i]['sec'], sec_label(sl[i]))), None)
        L = plan_for(g, k) if k is not None else None
        if not L:
            die('no plan for that lesson yet')
        with open(args[2], encoding='utf-8') as f:
            aims = json.load(f)
        bad = set(aims) - set(L['aims'])
        if bad:
            die(f'unknown aim fields {bad}; use main, sub, personal, prob1, prob2')
        L['aims'].update(aims)
        save(d, db)
        print('aims set: ' + json.dumps(L['aims'], ensure_ascii=False, indent=1))
    elif c == 'set-tg':
        sec = date_ = None
        if '--for' in args:
            i = args.index('--for'); sec = args[i + 1]; del args[i:i + 2]
        if '--date' in args:
            i = args.index('--date'); date_ = args[i + 1]; del args[i:i + 2]
        g = db['groups'].get(args[1]) or die(f'unknown group {args[1]}')
        if date_:
            L = next((h for h in g['history'] if h.get('date') == date_), None)
        else:
            sl, done = gslots(g), done_of(g)
            k = done if not sec else next((i for i in range(done, len(sl)) if sec in (sl[i]['sec'], sec_label(sl[i]))), None)
            L = plan_for(g, k) if k is not None else None
        if not L:
            die('no lesson found for that group / date / section')
        with open(args[2], encoding='utf-8') as f:
            L['tg'] = f.read().strip()
        save(d, db)
        print(f"telegram message set ({len(L['tg'])} chars) on Unit {L.get('unit')} {L.get('name') or ''}")
        if len(L['tg']) > 4000:
            print('warning: Telegram messages are limited to 4096 characters', file=sys.stderr)
    elif c == 'set-world':
        sec = None
        if '--for' in args:
            i = args.index('--for'); sec = args[i + 1]; del args[i:i + 2]
        g = db['groups'].get(args[1]) or die(f'unknown group {args[1]}')
        sl, done = gslots(g), done_of(g)
        k = done if not sec else next((i for i in range(done, len(sl)) if sec in (sl[i]['sec'], sec_label(sl[i]))), None)
        L = plan_for(g, k) if k is not None else None
        if not L:
            die('no plan for that lesson yet; write the plan first')
        with open(args[2], encoding='utf-8') as f:
            wd = json.load(f)
        if wd.get('book'):
            L['book'] = check_book(wd['book'])
        key = lambda e: (str(e.get('page', '')).strip(), str(e.get('num', '')).strip().lower())
        for n, x in enumerate(wd.get('exercises', []), 1):
            # page + num, and the section when given (a page can have Grammar ex 1 and Speaking ex 1)
            hits = [e for e in L['exercises'] if key(e) == key(x) and (not x.get('sec') or e.get('sec', '') == x['sec'])]
            if len(hits) > 1:
                die(f"p.{x.get('page','')} ex.{x.get('num','')} matches {len(hits)} rows; add its \"sec\" to tell them apart")
            e = hits[0] if hits else None
            if not e:
                print(f"warning: no row p.{x.get('page','')} ex.{x.get('num','')} in the plan; skipped", file=sys.stderr)
                continue
            check_world(x['world'], n)
            e['world'] = x['world']
        save(d, db)
        show_lesson('Lesson world copy added', L)
    elif c == 'set-artifacts':
        sec = None
        if '--for' in args:
            i = args.index('--for'); sec = args[i + 1]; del args[i:i + 2]
        g = db['groups'].get(args[1]) or die(f'unknown group {args[1]}')
        sl, done = gslots(g), done_of(g)
        k = done if not sec else next((i for i in range(done, len(sl)) if sec in (sl[i]['sec'], sec_label(sl[i]))), None)
        L = plan_for(g, k) if k is not None else None
        if not L:
            die('no plan for that lesson yet; write the plan first')
        with open(args[2], encoding='utf-8') as f:
            ad = json.load(f)
        L['artifacts'] = check_artifacts(ad.get('artifacts') if isinstance(ad, dict) else ad)
        save(d, db)
        show_lesson('Artifacts set', L)
    elif c == 'write':
        dry, replace = '--dry-run' in args, '--replace' in args
        sec = None
        if '--for' in args:
            i = args.index('--for'); sec = args[i + 1]; del args[i:i + 2]
        args = [a for a in args if a not in ('--dry-run', '--replace')]
        if cmd_write(db, args[1], args[2], dry, replace, sec):
            save(d, db)
            print('saved lessons.json (run: lpb.py push "message")')
    else:
        die('unknown command ' + c)


if __name__ == '__main__':
    main()
