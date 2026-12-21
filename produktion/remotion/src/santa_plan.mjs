// Weihnachtsmann-Lieferrätsel: Flugbahn + Zustellplan (gemeinsam für Render und Prüfung)
export const COLS = [205, 346, 487, 628, 769, 910];   // Hausmitten A–F (1080er Raster)
export const SHELF = k => 695.5 + 140 * k;            // Oberkante Schneebrett Reihe k (0..6)
export const ROOF = k => SHELF(k) - 80;               // Dachfirst
export const FLY = k => 591.5 + 140 * k;              // Flughöhe Schlitten (Mitte)
export const XL = 130, XR = 950, R = 70, V = 520;     // Wendepunkte, Wenderadius, px/s
export const SKIP = { row: 4, col: 3 };               // D5 wird ausgelassen (v1)
export const SKIP2 = { row: 6, col: 2 };              // C7 = 4.-letztes Haus der Route (v2, 21.12.)
export const LETTERS = 'ABCDEF';
const STRAIGHT = XR - XL, TURN = Math.PI * R, CYCLE = STRAIGHT + TURN; // 820 + 220 = 1040 px = 2,0 s

// Position auf der Bahn bei Bogenlänge s (s=0: Reihe 1 links)
export function pos(s) {
  if (s < 0) return { x: XL + s, y: FLY(0), vx: 1, vy: 0 };
  const k = Math.min(6, Math.floor(s / CYCLE));
  const r = s - k * CYCLE, dir = k % 2 === 0 ? 1 : -1;
  if (k === 6 || r <= STRAIGHT) {               // gerade Strecke (Reihe 7 läuft bis aus dem Bild)
    const x0 = dir > 0 ? XL : XR;
    return { x: x0 + dir * r, y: FLY(k), vx: dir, vy: 0 };
  }
  const a = (r - STRAIGHT) / R;                 // 0..π über den Halbkreis
  const cx = dir > 0 ? XR : XL, cy = FLY(k) + R;
  return { x: cx + dir * R * Math.sin(a), y: cy - R * Math.cos(a), vx: dir * Math.cos(a), vy: Math.sin(a) };
}
export const sAt = t => V * t;

// Zustellungen: Abwurf, wenn die Schlittenmitte über dem Haus ist
export const FALL = 0.5;
export function plan(skip = SKIP) {
  const out = [];
  for (let k = 0; k < 7; k++) {
    const dir = k % 2 === 0 ? 1 : -1, x0 = dir > 0 ? XL : XR;
    for (let c = 0; c < 6; c++) {
      if (k === skip.row && c === skip.col) continue;
      const t = (k * CYCLE + Math.abs(COLS[c] - x0)) / V;
      out.push({ row: k, col: c, id: LETTERS[c] + (k + 1), t, land: t + FALL, dir });
    }
  }
  return out.sort((a, b) => a.t - b.t);
}
