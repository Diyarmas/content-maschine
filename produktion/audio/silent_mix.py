"""Ton für Videos OHNE Stimme: eigene Festtags-Musik (Glöckchen-Arpeggio) + SFX-Events.
usage: silent_mix.py video out.mp4 'events-json' [music_gain=0.22] [bpm=104]
events: [[name, t_sekunden, vol], ...]  name = Datei aus /home/claude/m9/sfx (pop, tick, whoosh, success, stamp, ding, tap, hearts)
        oder synth: scribble (Stift), fail (tiefer Buzzer), bell
"""
import json, subprocess, sys, tempfile, numpy as np, wave
V, O, EV = sys.argv[1], sys.argv[2], json.loads(sys.argv[3])
MG = float(sys.argv[4]) if len(sys.argv) > 4 else 0.22
BPM = float(sys.argv[5]) if len(sys.argv) > 5 else 104
SR = 44100
D = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', V]).decode().strip())
n = int(D * SR) + SR
y = np.zeros(n)
rng = np.random.default_rng(7)

def dec(name):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'/home/claude/m9/sfx/{name}.mp3', '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.int16).astype(float) / 32768

def tone(f, d, decay=6, harm=(1, .5, .25)):
    x = np.arange(int(d * SR)) / SR
    return sum(a * np.sin(2 * np.pi * f * (k + 1) * x) for k, a in enumerate(harm)) * np.exp(-decay * x)

def add(t, a, g):
    i = max(0, int(t * SR)); a = a[:n - i] * g; y[i:i + len(a)] += a

def scribble(d=.3):
    m = int(d * SR); s = rng.standard_normal(m); s = np.convolve(s, np.ones(6) / 6, 'same')
    env = (0.5 + 0.5 * np.abs(np.sin(np.linspace(0, 14 * np.pi * d / .3, m)))) * np.hanning(m) ** .3
    return s * env * .6

SY = {'scribble': lambda: scribble(.3), 'scribble4': lambda: scribble(.4),
      'fail': lambda: (tone(110, .5, 4, (1, .6, .4)) + tone(104, .5, 4, (1, .6, .4))) * .7,
      'bell': lambda: tone(1568, .6, 7, (1, .3, .15))}
for name, t, vol in EV:
    a = SY[name]() if name in SY else dec(name)
    add(t, a, vol)

# Musik: Glöckchen-Arpeggio C–Am–F–G, eigene Melodie
mus = np.zeros(n); beat = 60 / BPM / 2
chords = [[523, 659, 784, 1047], [440, 523, 659, 880], [349, 440, 523, 698], [392, 494, 587, 784]]
i = 0; t = 0.0
while t < D:
    ch = chords[(i // 8) % 4]; f = ch[[0, 1, 2, 3, 2, 1, 2, 3][i % 8]]
    a = tone(f, .45, 9, (1, .35, .12)) * (.9 if i % 2 == 0 else .6)
    k = int(t * SR); mus[k:k + len(a)] += a[:n - k]
    if i % 8 == 0:
        b = tone(ch[0] / 2, 1.6, 2.2, (1, .3)) * .5; mus[k:k + len(b)] += b[:n - k]
    if i % 2 == 1:  # Schlittenglöckchen-Rascheln
        s = rng.standard_normal(int(.06 * SR)) * np.exp(-np.arange(int(.06 * SR)) / SR * 60) * .12
        hp = s - np.convolve(s, np.ones(4) / 4, 'same'); mus[k:k + len(hp)] += hp[:n - k]
    i += 1; t += beat
mus = mus / (np.abs(mus).max() + 1e-9)
fade = np.ones(n); fo = int(1.2 * SR); end = int(D * SR); fade[end - fo:end] = np.linspace(1, 0, fo); fade[end:] = 0
y = y + mus * MG * fade
y = y / max(1e-9, np.abs(y).max()) * .9
tmp = tempfile.mktemp(suffix='.wav')
w = wave.open(tmp, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y[:end] * 32767).astype(np.int16).tobytes()); w.close()
subprocess.check_call(['ffmpeg', '-y', '-v', 'error', '-i', V, '-i', tmp, '-filter_complex', '[1:a]loudnorm=I=-14:TP=-1.5,aresample=44100[a]', '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ac', '2', '-shortest', '-movflags', '+faststart', O])
print(O, D)
