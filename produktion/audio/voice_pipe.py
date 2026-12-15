"""TTS + Straffen + Wortzeiten in einem Schritt (alle Sprachen).
usage: python3 voice_pipe.py <dir> <lang de|en|es|pt> <voice_id> [style=0.45] [tempo=1.2]
liest <dir>/voice.txt, schreibt <dir>/voice.mp3, align.json, voice_tight.wav, words.json
Längere Pause (0,7 s) vor Countdown-Zahlen und vor Sätzen, die mit [pause] markiert sind (Tag wird nicht gesprochen? -> eleven_v3 versteht [pause]).
API-Key: ELEVEN_KEY oder ~/.secrets/eleven (nie woanders speichern)."""
import json, os, sys, base64, subprocess, urllib.request, re
D, LANG, VID = sys.argv[1], sys.argv[2], sys.argv[3]
STYLE = float(sys.argv[4]) if len(sys.argv) > 4 else 0.45
TEMPO = float(sys.argv[5]) if len(sys.argv) > 5 else 1.2
key = os.environ.get('ELEVEN_KEY') or open(os.path.expanduser('~/.secrets/eleven')).read().strip()
txt = open(f'{D}/voice.txt').read().strip()
if not os.path.exists(f'{D}/align.json'):
    body = json.dumps({'text': txt, 'model_id': 'eleven_v3', 'language_code': LANG,
                       'voice_settings': {'stability': float(os.environ.get('VP_STAB', 0.0)), 'similarity_boost': 0.8, 'style': STYLE, **({'speed': float(os.environ['VP_SPEED'])} if os.environ.get('VP_SPEED') else {})}}).encode()
    r = urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{VID}/with-timestamps?output_format=mp3_44100_128',
                               data=body, headers={'xi-api-key': key, 'Content-Type': 'application/json'})
    d = json.loads(urllib.request.urlopen(r, timeout=300).read())
    open(f'{D}/voice.mp3', 'wb').write(base64.b64decode(d['audio_base64']))
    json.dump(d['alignment'], open(f'{D}/align.json', 'w'))
a = json.load(open(f'{D}/align.json'))
c, s, e = a['characters'], a['character_start_times_seconds'], a['character_end_times_seconds']
# Tags [..] ausblenden
intag = [False] * len(c); dep = 0
for i, ch in enumerate(c):
    if ch == '[': dep = 1
    intag[i] = bool(dep)
    if ch == ']': dep = 0
full = ''.join(c)
CD = {'de': ['Drei.', 'Zwei.', 'Eins.'], 'en': ['Three.', 'Two.', 'One.'], 'es': ['Tres.', 'Dos.', 'Uno.'], 'pt': ['Três.', 'Dois.', 'Um.'], 'fr': ['Trois.', 'Deux.', 'Un.']}[LANG]
drama = set()
for m in CD:
    for mm in re.finditer(re.escape(m), full): drama.add(mm.start())
idx = [i for i in range(len(c)) if not intag[i] and not c[i].isspace()]
GAP, DR = float(os.environ.get('VP_GAP', 0.5)), 0.7
keep = []; cur = [s[idx[0]], e[idx[0]]]
for a_, b_ in zip(idx, idx[1:]):
    lim = DR if any(a_ < m <= b_ for m in drama) else GAP
    gap = s[b_] - e[a_]
    if gap > lim:
        keep.append((cur[0], cur[1] + lim / 2)); cur = [s[b_] - lim / 2, e[b_]]
    else:
        cur[1] = e[b_]
keep.append((cur[0], cur[1] + 0.35)); keep[0] = (max(0, keep[0][0] - 0.05), keep[0][1])
def remap(t):
    acc = 0
    for k0, k1 in keep:
        if t < k0: return acc / TEMPO
        if t <= k1: return (acc + t - k0) / TEMPO
        acc += k1 - k0
    return acc / TEMPO
total = sum(k1 - k0 for k0, k1 in keep) / TEMPO
# Wörter
words = []; w = ''; ws = None; we = None
for i, ch in enumerate(c):
    if intag[i]: continue
    if ch.isspace():
        if w: words.append({'w': w, 's': round(remap(ws), 3), 'e': round(remap(we), 3)}); w = ''
        continue
    if not w: ws = s[i]
    w += ch; we = e[i]
if w: words.append({'w': w, 's': round(remap(ws), 3), 'e': round(remap(we), 3)})
json.dump({'words': words, 'duration': round(total, 3)}, open(f'{D}/words.json', 'w'), ensure_ascii=False)
sel = '+'.join(f'between(t,{k0:.3f},{k1:.3f})' for k0, k1 in keep)
subprocess.check_call(['ffmpeg', '-y', '-v', 'error', '-i', f'{D}/voice.mp3', '-af',
                       f"aselect='{sel}',asetpts=N/SR/TB,atempo={TEMPO}", '-ar', '44100', f'{D}/voice_tight.wav'])
# Sätze ausgeben
S = []; cur = []
for x in words:
    cur.append(x['w'])
    if re.search(r'[.?!:]$', x['w']): S.append(' '.join(cur)); cur = []
for i, t in enumerate(S): print(i, t)
print('Dauer:', round(total, 2), 's  Zeichen:', len(txt))
