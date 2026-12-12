#!/usr/bin/env python3
"""Stimme natürlich lassen, nur Pausen kürzen (kein Time-Stretch -> kein Echo/Phasing).
Nutzung: gapfit.py IN_DIR OUT_DIR [satzpause=0.2] [wortpause_max=0.35]
IN_DIR enthält voice_tight.wav + words.json (Format voice_pipe). Stille wird per Pegel erkannt
und gekürzt; Wortzeiten werden neu abgebildet."""
import json, os, re, subprocess, sys
import numpy as np
src, dst = sys.argv[1], sys.argv[2]
SP = float(sys.argv[3]) if len(sys.argv) > 3 else 0.2
WP = float(sys.argv[4]) if len(sys.argv) > 4 else 0.35
os.makedirs(dst, exist_ok=True)
sr = 44100
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{src}/voice_tight.wav', '-ac', '1', '-ar', str(sr), '-f', 's16le', '-'], capture_output=True).stdout, np.int16).astype(np.float32) / 32768
W = json.load(open(f'{src}/words.json')); ws = W['words']
fr = 441
db = 20 * np.log10(np.array([np.sqrt(np.mean(x[i:i + fr] ** 2)) + 1e-9 for i in range(0, len(x) - fr, fr)]))
thr = max(-40.0, np.percentile(db[db > -80], 95) - 30)
V = db > thr
# Stille-Läufe finden
runs = []; s = None
for i, v in enumerate(V):
    if not v and s is None: s = i
    if v and s is not None:
        runs.append((s, i)); s = None
ends_sentence = set()
for w in ws:
    if re.search(r'[.?!:]$', w['w']): ends_sentence.add(round(w['e'], 2))
cuts = []  # (start_s, end_s) zu entfernen
for a, b in runs:
    ta, tb = a * .01, b * .01
    if ta < 0.05: continue
    L = tb - ta
    # Satzende in der Nähe?
    near = any(abs(e - ta) < 0.35 for e in ends_sentence)
    keep = SP if near else WP
    if L > keep + 0.03:
        mid = ta + keep / 2
        cuts.append((mid, mid + (L - keep)))
# Ausschneiden mit 8 ms Crossfade
out = []; last = 0.0; maps = []; T = 0.0; xf = int(0.008 * sr)
for a, b in cuts:
    seg = x[int(last * sr):int(a * sr)].copy()
    out.append(seg); maps.append((last, a, T)); T += len(seg) / sr; last = b
seg = x[int(last * sr):]; out.append(seg); maps.append((last, len(x) / sr, T)); T += len(seg) / sr
y = out[0]
for seg in out[1:]:
    if len(y) > xf and len(seg) > xf:
        r = np.linspace(0, 1, xf)
        y[-xf:] = y[-xf:] * (1 - r) + seg[:xf] * r
        y = np.concatenate([y, seg[xf:]])
    else:
        y = np.concatenate([y, seg])
def mp(t):
    for a, b, A in maps:
        if a <= t <= b: return A + (t - a)
    for (a, b, A), (a2, b2, A2) in zip(maps, maps[1:]):
        if b < t < a2: return A + (b - a)
    return t
for w in ws:
    w['s'] = round(mp(w['s']), 3); w['e'] = round(mp(w['e']), 3)
if 'gap' in W: W['gap'] = [round(mp(g), 3) for g in W['gap']]
W['duration'] = round(len(y) / sr, 3)
json.dump(W, open(f'{dst}/words.json', 'w'), ensure_ascii=False)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', f'{dst}/voice_tight.wav'], input=y.astype(np.float32).tobytes())
print(src, 'vorher', round(len(x) / sr, 2), 's  nachher', W['duration'], 's  Schnitte', len(cuts))
