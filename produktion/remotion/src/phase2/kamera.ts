// Phase 2 – Kamera-Sprache für alle Rätselvideos (Research 12.12.2026).
// Regeln: kein Standbild – jede Haltephase schiebt langsam rein (Creep);
// Szenenwechsel gleiten (smootherstep, 18–30 Frames) statt hart zu springen;
// Punch-Zoom auf Schlüsselwörtern; Aufprall-Wackler wechselt jedes Frame das
// Vorzeichen und klingt über 7 Frames ab. Nur auf die Rätsel-Bühne anwenden,
// nicht auf Banner/Untertitel (die bleiben ruhig und lesbar).

const smoother = (x: number) => {
  const u = Math.max(0, Math.min(1, x));
  return u * u * u * (u * (u * 6 - 15) + 10);
};

export type CamOpts = {
  beats: number[]; // Sekunden: Beginn neuer Bild-Phasen (Creep startet neu)
  punches?: number[]; // Sekunden: Schlüsselwörter (kurzer Zoom-Punch)
  kicks?: number[]; // Sekunden: Aufprall/Enthüllung (Wackler)
  creepPerSec?: number; // Zoom pro Sekunde in der Haltephase (Standard 2,4 %)
  creepMax?: number; // max. Creep-Zoom (Standard 8 %)
  glide?: number; // Gleitdauer in Sekunden beim Phasenwechsel
  drift?: number; // seitliche Mini-Bewegung in px (Standard 10)
};

// Liefert scale/x/y für Zeit t (Sekunden). Anwenden als
// translate(cx+x cy+y) scale(s) translate(-cx -cy)
export const cam = (t: number, o: CamOpts) => {
  const creepPerSec = o.creepPerSec ?? 0.024;
  const creepMax = o.creepMax ?? 0.08;
  const glide = o.glide ?? 0.8;
  const drift = o.drift ?? 10;
  const bs = [...o.beats].sort((a, b) => a - b);
  let i = -1;
  for (let k = 0; k < bs.length; k++) if (t >= bs[k]) i = k;
  const start = i >= 0 ? bs[i] : 0;
  const prevStart = i > 0 ? bs[i - 1] : 0;
  const creepAt = (from: number, until: number) =>
    Math.min(creepMax, Math.max(0, until - from) * creepPerSec);
  // Creep der laufenden Phase
  let s = 1 + creepAt(start, t);
  // Gleiten: vom Endzustand der vorigen Phase sanft auf den neuen Startwert
  if (i > 0 && t - start < glide) {
    const prevEnd = 1 + creepAt(prevStart, start);
    const g = smoother((t - start) / glide);
    s = prevEnd + (s - prevEnd) * g;
  }
  // seitlicher Drift je Phase (wechselnde Richtung), sehr klein
  const dir = i % 2 === 0 ? 1 : -1;
  let x = dir * drift * Math.min(1, (t - start) / 3);
  let y = -0.5 * drift * Math.min(1, (t - start) / 3);
  // Punch auf Schlüsselwörtern: +3 % in 0,2 s, zurück in 0,4 s
  for (const p of o.punches ?? []) {
    const d = t - p;
    if (d >= 0 && d < 0.6) s += d < 0.2 ? 0.03 * smoother(d / 0.2) : 0.03 * (1 - smoother((d - 0.2) / 0.4));
  }
  // Aufprall-Wackler: Vorzeichen wechselt jedes Frame, Abklingen über 7 Frames
  for (const k of o.kicks ?? []) {
    const f = Math.round((t - k) * 30);
    if (f >= 0 && f < 7) {
      const amp = 14 * (1 - f / 7);
      x += (f % 2 === 0 ? 1 : -1) * amp;
      y += (f % 2 === 0 ? -0.6 : 0.6) * amp;
    }
  }
  return {s, x, y};
};

export const camTransform = (c: {s: number; x: number; y: number}, cx = 540, cy = 900) =>
  `translate(${cx + c.x} ${cy + c.y}) scale(${c.s}) translate(${-cx} ${-cy})`;
