#!/usr/bin/env python3
"""Brennt zwei Engagement-Trigger in ein fertiges Video (ohne Neu-Render).
Mitte (bei 30 %, 3 s): Doppeltippen-Trigger. Ende (letzte 4 s): Speichern/Teilen-Trigger.
Nutzung: python3 cta_overlay.py <in.mp4> <out.mp4> <DE|EN|ES|PT>
"""
import sys, subprocess, json, os
from PIL import Image, ImageDraw, ImageFont

TXT = {
    "DE": ("Nur Schlaue lösen das", "Tippe doppelt, wenn du's bist!", "Warst du schlau genug?", "Dann drück auf Speichern!"),
    "EN": ("Only smart people get this", "Double tap if that's you!", "Smart enough to solve it?", "Prove it: hit save!"),
    "ES": ("Solo los listos lo resuelven", "¡Toca dos veces si eres uno!", "¿Fuiste lo bastante listo?", "¡Demuéstralo: guárdalo!"),
    "PT": ("Só gente esperta resolve", "Toque duas vezes se for você!", "Foi esperto o bastante?", "Prova: salva o vídeo!"),
    # TikTok-Testvariante (Diyar 04.12. ok): Mitte Kommentar- statt Like-Aufruf
    "DE_TT": ("Nur Schlaue lösen das", "Schreib deine Antwort, bevor sie kommt!", "Warst du schlau genug?", "Dann drück auf Speichern!"),
    "EN_TT": ("Only smart people get this", "Comment your answer before it drops!", "Smart enough to solve it?", "Prove it: hit save!"),
    "ES_TT": ("Solo los listos lo resuelven", "¡Comenta tu respuesta antes de verla!", "¿Fuiste lo bastante listo?", "¡Demuéstralo: guárdalo!"),
    "FR_TT": ("Seuls les malins trouvent", "Écris ta réponse avant la solution !", "Assez malin pour trouver ?", "Prouve-le : enregistre !"),
    "PT_TT": ("Só gente esperta resolve", "Comenta a tua resposta antes de ver!", "Foste esperto o suficiente?", "Prova: guarda o vídeo!"),
}
N, Y, R, W = (29, 37, 64), (255, 201, 60), (228, 87, 46), (255, 255, 255)
FONT = os.path.expanduser("~/.fonts/Fredoka.ttf")


def font(size):
    f = ImageFont.truetype(FONT, size)
    try:
        f.set_variation_by_name("Bold")
    except Exception:
        pass
    return f


def heart(d, cx, cy, s, col):
    d.ellipse([cx - s, cy - s * .7, cx, cy + s * .3], fill=col)
    d.ellipse([cx, cy - s * .7, cx + s, cy + s * .3], fill=col)
    d.polygon([(cx - s * .97, cy - s * .05), (cx + s * .97, cy - s * .05), (cx, cy + s * 1.05)], fill=col)


def bookmark(d, cx, cy, s, col):
    d.polygon([(cx - s * .6, cy - s), (cx + s * .6, cy - s), (cx + s * .6, cy + s), (cx, cy + s * .5), (cx - s * .6, cy + s)], fill=col)


def bubble(d, cx, cy, s, col):
    d.rounded_rectangle([cx - s, cy - s * .75, cx + s, cy + s * .55], int(s * .35), fill=col)
    d.polygon([(cx - s * .45, cy + s * .5), (cx - s * .05, cy + s * .5), (cx - s * .55, cy + s * 1.0)], fill=col)


def badge(l1, l2, icon, path):
    f1, f2 = font(46), font(62)
    tmp = ImageDraw.Draw(Image.new("RGB", (10, 10)))
    w = max(tmp.textlength(l1, font=f1), tmp.textlength(l2, font=f2))
    while w > 760:
        f2 = font(f2.size - 4)
        w = max(tmp.textlength(l1, font=f1), tmp.textlength(l2, font=f2))
    bw, bh = int(w + 200), 190
    im = Image.new("RGBA", (bw + 20, bh + 20), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle([12, 14, bw + 12, bh + 14], 46, fill=(0, 0, 0, 90))  # Schatten
    d.rounded_rectangle([4, 4, bw + 4, bh + 4], 46, fill=Y, outline=N, width=8)
    d.ellipse([30, 47, 130, 147], fill=W, outline=N, width=6)
    {"heart": heart, "bubble": bubble}.get(icon, bookmark)(d, 80, 97, 30, N if icon == "bookmark" else R)
    tx = 150 + (bw - 160 - w) / 2
    d.text((tx, 32), l1, font=f1, fill=N)
    d.text((tx, 84), l2, font=f2, fill=N if icon == "bookmark" else R)
    im.save(path)
    return im.size


def main(src, dst, lang):
    a, b, c, e = TXT[lang]
    s1 = badge(a, b, "bubble" if lang.endswith("_TT") else "heart", "/tmp/cta_mid.png")
    s2 = badge(c, e, "bookmark", "/tmp/cta_end.png")
    dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", src]).decode())
    m0 = round(float(os.environ.get('CTA_MID', dur * .30)), 2); m1 = m0 + 3.0
    e0 = round(dur - 4.0, 2)
    y = int(os.environ.get("CTA_Y", 500))
    def pop(t0, t1):
        # einblenden mit kleinem Rein-Sliden von oben
        return f"overlay=x=(W-w)/2:y='{y}-max(0,40*(1-(t-{t0})/0.25))':enable='between(t,{t0},{t1})'"
    fc = (f"[1]format=rgba[m];[2]format=rgba[e];"
          f"[0][m]{pop(m0, m1)}[v1];[v1][e]{pop(e0, dur)}[v]")
    subprocess.check_call(["ffmpeg", "-v", "error", "-y", "-i", src, "-loop", "1", "-i", "/tmp/cta_mid.png", "-loop", "1", "-i", "/tmp/cta_end.png",
                           "-filter_complex", fc, "-map", "[v]", "-map", "0:a", "-c:v", "libx264", "-preset", "veryfast", "-crf", "22",
                           "-pix_fmt", "yuv420p", "-c:a", "copy", "-t", str(dur), "-movflags", "+faststart", dst])
    print(json.dumps({"dst": dst, "mid": [m0, m1], "end": [e0, round(dur, 2)]}))


if __name__ == "__main__":
    main(*sys.argv[1:4])
