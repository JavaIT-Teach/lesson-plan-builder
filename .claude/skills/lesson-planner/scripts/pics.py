#!/usr/bin/env python3
"""Vocabulary pictures from Wikimedia Commons, for the `pictures` artifact.

  python3 pics.py find WORD "search words" [--n 6]   download up to n candidates and a numbered contact sheet
  python3 pics.py keep WORD K [NAME]                  store candidate K as img/vocab/NAME.jpg in the data repo
                                                      (NAME defaults to the word, e.g. take-notes) and add its credit

Look at the contact sheet (Read the PNG) before you keep anything: the picture must show the word plainly,
with no text, logos or anything unsuitable for a classroom. If none fits, run find again with other search words.
Candidates go to $PICS_TMP (default /tmp/lpb-pics). Data repo: $LPB_DATA (default /home/claude/lesson-plan-data).
Needs the hosts commons.wikimedia.org and upload.wikimedia.org. Pillow is used for the sheet and to shrink.
"""
import json, os, re, sys, time, urllib.parse, urllib.request

UA = os.environ.get('PICS_UA', 'ClassroomPictureFetcher/1.0 (educational use)')  # Wikimedia wants a contact URL or email in it
TMP = os.environ.get('PICS_TMP', '/tmp/lpb-pics')
DATA = os.environ.get('LPB_DATA', '/home/claude/lesson-plan-data')
API = 'https://commons.wikimedia.org/w/api.php'


def slug(w):
    return re.sub(r'[^a-z0-9]+', '-', w.lower()).strip('-')


def get(url, tries=4):
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA}), timeout=30) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code in (429, 503) and i < tries - 1:
                time.sleep(int(e.headers.get('Retry-After') or 0) or 5 * (i + 1))
                continue
            raise


def strip_html(s):
    return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', s or '')).strip()


def find(word, query, n):
    q = {'action': 'query', 'format': 'json', 'generator': 'search', 'gsrnamespace': 6, 'gsrlimit': n * 2,
         'gsrsearch': f'{query} filetype:bitmap', 'prop': 'imageinfo', 'iiprop': 'url|extmetadata|mime', 'iiurlwidth': 330}
    res = json.loads(get(API + '?' + urllib.parse.urlencode(q)))
    pages = sorted((res.get('query') or {}).get('pages', {}).values(), key=lambda p: p.get('index', 0))
    d = os.path.join(TMP, slug(word))
    os.makedirs(d, exist_ok=True)
    for f in os.listdir(d):
        os.remove(os.path.join(d, f))
    cands = []
    for p in pages:
        ii = (p.get('imageinfo') or [{}])[0]
        if ii.get('mime') not in ('image/jpeg', 'image/png') or not ii.get('thumburl'):
            continue
        m = ii.get('extmetadata') or {}
        url = re.sub(r'^https://thumb\.wikimedia\.org/', 'https://upload.wikimedia.org/', ii['thumburl']).split('?')[0]
        k = len(cands) + 1
        path = os.path.join(d, f'{k}.jpg')
        try:
            open(path, 'wb').write(get(url))
        except Exception as e:
            print(f'skip {p["title"]}: {e}', file=sys.stderr)
            continue
        cands.append({'k': k, 'file': path, 'title': p['title'], 'page': ii.get('descriptionurl'),
                      'artist': strip_html((m.get('Artist') or {}).get('value')),
                      'license': strip_html((m.get('LicenseShortName') or {}).get('value'))})
        time.sleep(1)
        if len(cands) >= n:
            break
    json.dump(cands, open(os.path.join(d, 'cands.json'), 'w'), indent=1)
    if not cands:
        print('no pictures found: try other search words')
        return
    sheet = os.path.join(d, 'sheet.png')
    try:
        from PIL import Image, ImageDraw
        W, H = 330, 250
        im = Image.new('RGB', (W * 3, H * ((len(cands) + 2) // 3)), 'white')
        for i, c in enumerate(cands):
            t = Image.open(c['file']).convert('RGB')
            t.thumbnail((W - 10, H - 10))
            x, y = (i % 3) * W, (i // 3) * H
            im.paste(t, (x + 5, y + 5))
            dr = ImageDraw.Draw(im)
            dr.rectangle([x + 5, y + 5, x + 45, y + 45], fill='black')
            dr.text((x + 18, y + 14), str(c['k']), fill='white', font_size=24)
        im.save(sheet)
        print(f'{len(cands)} candidates for "{word}": look at {sheet}')
    except Exception as e:
        print(f'{len(cands)} candidates in {d} (no sheet: {e})')
    for c in cands:
        print(f"  {c['k']}. {c['title']} · {c['license']}")


def keep(word, k, name=None):
    d = os.path.join(TMP, slug(word))
    c = next((x for x in json.load(open(os.path.join(d, 'cands.json'))) if x['k'] == int(k)), None)
    if not c:
        sys.exit(f'no candidate {k} for {word}')
    name = slug(name or word)
    out = os.path.join(DATA, 'img', 'vocab', name + '.jpg')
    os.makedirs(os.path.dirname(out), exist_ok=True)
    try:
        from PIL import Image
        im = Image.open(c['file']).convert('RGB')
        im.thumbnail((600, 600))
        im.save(out, quality=82)
    except Exception:
        import shutil
        shutil.copyfile(c['file'], out)
    cr = os.path.join(DATA, 'img', 'vocab', 'CREDITS.md')
    lines = open(cr).read().splitlines() if os.path.exists(cr) else ['# Vocabulary pictures (Wikimedia Commons)', '']
    lines = [l for l in lines if not l.startswith(f'- {name}.jpg:')]
    lines.append(f"- {name}.jpg: {c['title']} by {c['artist'] or 'unknown'} ({c['license'] or 'see page'}) {c['page']}")
    open(cr, 'w').write('\n'.join(lines) + '\n')
    print(f'stored img/vocab/{name}.jpg. Use {{"word": "{word}", "img": "img:vocab/{name}.jpg"}}')


if __name__ == '__main__':
    a = sys.argv[1:]
    n = 6
    if '--n' in a:
        i = a.index('--n'); n = int(a[i + 1]); del a[i:i + 2]
    if len(a) >= 3 and a[0] == 'find':
        find(a[1], a[2], n)
    elif len(a) >= 3 and a[0] == 'keep':
        keep(a[1], a[2], a[3] if len(a) > 3 else None)
    else:
        sys.exit(__doc__)
