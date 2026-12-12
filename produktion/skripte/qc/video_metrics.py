#!/usr/bin/env python3
"""Misst ein fertiges Short (eigenes Tool, Phase 2).

Ausgabe: Länge, Loudness (ebur128), Stille-Lücken, Anteil "stehender" Frames
(Bild ändert sich kaum = kein Kamera-/Objekt-Movement), harte Schnitte,
lange Standbilder (>= 12 Frames ohne Änderung), Helligkeit/Sättigung,
Anteil reines Schwarz und optional Sprechtempo aus einer words.json.

Nutzung: python3 video_metrics.py video.mp4 [words.json]
"""
import json
import subprocess
import sys

import numpy as np


def run(*a):
    return subprocess.run(a, capture_output=True, text=True)


def main():
    vid = sys.argv[1]
    words = sys.argv[2] if len(sys.argv) > 2 else None
    out = {}
    pr = json.loads(run("ffprobe", "-v", "error", "-show_entries",
                        "format=duration:stream=codec_type,r_frame_rate",
                        "-of", "json", vid).stdout)
    dur = float(pr["format"]["duration"])
    out["dauer_s"] = round(dur, 2)

    e = run("ffmpeg", "-i", vid, "-map", "0:a:0", "-af", "ebur128=peak=true",
            "-f", "null", "-").stderr
    tail = e[e.rfind("Summary:"):]
    for line in tail.splitlines():
        s = line.strip()
        if s.startswith("I:"):
            out["lufs_integrated"] = float(s.split()[1])
        elif s.startswith("LRA:"):
            out["lra_lu"] = float(s.split()[1])
        elif s.startswith("Peak:"):
            out["true_peak_db"] = float(s.split()[1])
    e = run("ffmpeg", "-i", vid, "-map", "0:a:0", "-af",
            "silencedetect=n=-40dB:d=0.4", "-f", "null", "-").stderr
    sil = [l for l in e.splitlines() if "silence_duration" in l]
    out["stille_luecken_ueber_0_4s"] = len(sil)

    W, H = 180, 320
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", vid, "-vf",
                          f"scale={W}:{H}:flags=area", "-f", "rawvideo",
                          "-pix_fmt", "rgb24", "-"], capture_output=True).stdout
    F = np.frombuffer(raw, np.uint8).reshape(-1, H, W, 3)
    n = len(F)
    diff = np.abs(np.diff(F.astype(np.int16), axis=0)).mean(axis=(1, 2, 3))
    med = np.array([np.median(diff[max(0, i - 8):i + 9]) for i in range(len(diff))])
    cuts = [i + 1 for i in range(len(diff)) if diff[i] > 25 and diff[i] > 4 * med[i]]
    held = diff < 0.3
    frozen, start = [], None
    for i, d in enumerate(diff):
        if d < 0.05:
            start = i if start is None else start
        else:
            if start is not None and i - start >= 12:
                frozen.append((start, i))
            start = None
    if start is not None and len(diff) - start >= 12:
        frozen.append((start, len(diff)))
    f32 = F.astype(np.float32) / 255
    luma = f32 @ np.array([0.2126, 0.7152, 0.0722], np.float32)
    mx, mn = f32.max(-1), f32.min(-1)
    sat = np.where(mx > 0.06, (mx - mn) / np.maximum(mx, 1e-6), 0)
    out["frames"] = n
    out["anteil_stehend_pct"] = round(float(held.mean()) * 100, 1)
    out["harte_schnitte"] = len(cuts)
    out["standbilder_ab_12f"] = len(frozen)
    out["laengstes_standbild_f"] = max([b - a for a, b in frozen], default=0)
    out["luma_median"] = round(float(np.median(luma)), 3)
    out["luma_p2"] = round(float(np.percentile(luma, 2)), 3)
    out["anteil_reinschwarz_pct"] = round(float((luma < 0.03).mean()) * 100, 2)
    out["saettigung_mittel"] = round(float(sat.mean()), 3)
    if words:
        w = json.load(open(words))
        ws = w.get("words", w) if isinstance(w, dict) else w
        if ws:
            t0 = ws[0].get("start", 0)
            t1 = ws[-1].get("end", dur)
            out["woerter"] = len(ws)
            out["woerter_pro_s"] = round(len(ws) / max(0.1, t1 - t0), 2)
    print(json.dumps(out, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
