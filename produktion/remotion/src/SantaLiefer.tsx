import React from 'react';
import {useCurrentFrame, AbsoluteFill, Composition, registerRoot, Img, staticFile} from 'remotion';
import {FONT} from './kit';
import {COLS, SHELF, ROOF, FLY, V, SKIP, SKIP2, LETTERS, plan, pos, sAt, FALL} from './santa_plan.mjs';
import HC from './santa_colors.json';
// Nachbau Viral-Vorlage „Welches Haus hat der Weihnachtsmann ausgelassen?“ – eigene Grafik, keine Stimme (18.12.)
const INK = '#2a1a33', D = 15, DR = 18.5, K = 0.78;
const P1 = plan(SKIP), P2 = plan(SKIP2);
const GIFT = [['#e4572e', '#ffd166'], ['#2a9d8f', '#fff3d6'], ['#4d7cfe', '#ffd166'], ['#ffd166', '#e4572e'], ['#9b5de5', '#ffffff'], ['#06d6a0', '#e4572e']];
const cl = (x: number) => Math.max(0, Math.min(1, x));
const clamp = (x: number, a: number) => Math.max(-a, Math.min(a, x));

// Ausrichtung an der Bahn: Neigung + weiches Umdrehen am Rand
function pose(s: number) {
  const q = pos(s); const len = Math.hypot(q.vx, q.vy) || 1;
  const sign = q.vx >= 0 ? 1 : -1;
  const a = clamp(Math.atan2(q.vy, Math.abs(q.vx) + 1e-6), 0.55);
  const sx = sign * K;
  return {x: q.x, y: q.y, a, sx};
}
const tf = (p: any) => `translate(${p.x} ${p.y}) scale(${p.sx} ${K}) rotate(${p.a * 180 / Math.PI})`;
const world = (p: any, lx: number, ly: number) => { const c = Math.cos(p.a), s = Math.sin(p.a); return [p.x + p.sx * (lx * c - ly * s), p.y + K * (lx * s + ly * c)]; };

const Gift: React.FC<{c: string[]; s?: number}> = ({c, s = 1}) => <g transform={`scale(${s})`}>
  <rect x={-11} y={-9} width={22} height={18} rx={3} fill={c[0]} stroke={INK} strokeWidth={2.5}/>
  <rect x={-2.5} y={-9} width={5} height={18} fill={c[1]}/><rect x={-11} y={-2} width={22} height={4} fill={c[1]}/>
  <path d="M0 -9 q-9 -9 -10 -1 q5 2 10 1 q9 -9 10 -1 q-5 2 -10 1" fill={c[1]} stroke={INK} strokeWidth={2}/>
</g>;

// Schlitten mit Weihnachtsmann, schaut nach +x, Mitte = (0,0)
const Sleigh: React.FC<{t: number}> = ({t}) => <g>
  <path d="M-62 30 L50 30 Q70 30 70 12 Q70 2 62 4" fill="none" stroke="#f2b632" strokeWidth={6} strokeLinecap="round"/>
  <line x1={-40} y1={22} x2={-40} y2={30} stroke="#f2b632" strokeWidth={5}/><line x1={30} y1={22} x2={30} y2={30} stroke="#f2b632" strokeWidth={5}/>
  <ellipse cx={-38} cy={-14} rx={24} ry={22} fill="#9c6b3c" stroke={INK} strokeWidth={3}/>
  <g transform="translate(-48 -34) rotate(-12)"><Gift c={GIFT[1]} s={0.8}/></g>
  <g transform="translate(-28 -36) rotate(10)"><Gift c={GIFT[2]} s={0.75}/></g>
  <path d="M-34 -36 q4 -8 10 -2" stroke={INK} strokeWidth={3} fill="none"/>
  {/* Weihnachtsmann */}
  <ellipse cx={4} cy={-16} rx={20} ry={21} fill="#d62828" stroke={INK} strokeWidth={3}/>
  <rect x={-15} y={-12} width={38} height={7} rx={3} fill="#fff"/>
  <path d="M14 -24 Q34 -20 44 -12" stroke="#d62828" strokeWidth={10} strokeLinecap="round" fill="none"/>
  <circle cx={46} cy={-11} r={6} fill="#fff" stroke={INK} strokeWidth={2}/>
  <circle cx={8} cy={-44} r={14} fill="#f5c9a6" stroke={INK} strokeWidth={3}/>
  <path d="M-5 -42 Q-6 -22 9 -20 Q24 -22 22 -42 Q15 -34 9 -36 Q2 -34 -5 -42Z" fill="#fff" stroke={INK} strokeWidth={2.5}/>
  <circle cx={13} cy={-47} r={2.6} fill={INK}/><circle cx={20} cy={-42} r={3.2} fill="#ff9e9e"/>
  <path d="M-7 -52 Q6 -76 24 -54 Z" fill="#d62828" stroke={INK} strokeWidth={3}/>
  <path d="M6 -70 Q-8 -78 -18 -62" stroke="#d62828" strokeWidth={9} strokeLinecap="round" fill="none"/>
  <circle cx={-19} cy={-60} r={6} fill="#fff" stroke={INK} strokeWidth={2}/>
  <rect x={-9} y={-57} width={34} height={8} rx={4} fill="#fff" stroke={INK} strokeWidth={2}/>
  {/* Schlittenkörper */}
  <path d="M-60 -4 L40 -4 Q64 -4 62 16 L56 26 L-54 26 Q-64 26 -62 10 Z" fill="#c1121f" stroke={INK} strokeWidth={3.5}/>
  <path d="M-58 4 L54 4" stroke="#f2b632" strokeWidth={4}/>
  <path d="M40 -4 Q64 -4 62 16" fill="none" stroke="#f2b632" strokeWidth={4}/>
  <circle cx={-20} cy={15} r={4} fill="#f2b632"/><circle cx={10} cy={15} r={4} fill="#f2b632"/>
</g>;

// Rentier, schaut nach +x
const Deer: React.FC<{t: number; ph: number}> = ({t, ph}) => {
  const g = Math.sin(t * 18 + ph) * 22;
  const leg = (x: number, a: number) => <path d={`M${x} 6 l${Math.sin(a * Math.PI / 180) * 20} 20`} stroke="#6b3f1f" strokeWidth={6} strokeLinecap="round"/>;
  return <g>
    {leg(-16, g)}{leg(-10, -g)}{leg(14, -g)}{leg(20, g)}
    <ellipse cx={0} cy={0} rx={28} ry={13} fill="#a86b3c" stroke={INK} strokeWidth={3}/>
    <ellipse cx={4} cy={4} rx={14} ry={6} fill="#e9c9a0"/>
    <path d="M-27 -4 q-9 -6 -6 -12" stroke="#a86b3c" strokeWidth={6} strokeLinecap="round" fill="none"/>
    <rect x={-10} y={-13} width={9} height={26} rx={3} fill="#d62828" stroke={INK} strokeWidth={2}/>
    <circle cx={-5.5} cy={14} r={3.6} fill="#f2b632" stroke={INK} strokeWidth={1.5}/>
    <path d="M20 -6 Q28 -22 34 -26" stroke="#a86b3c" strokeWidth={12} strokeLinecap="round" fill="none"/>
    <path d="M30 -38 l-6 -12 m3 6 l-8 -2 M36 -38 l4 -14 m-2 6 l7 -3" stroke="#5a3418" strokeWidth={3.5} strokeLinecap="round" fill="none"/>
    <ellipse cx={37} cy={-30} rx={12} ry={9} fill="#a86b3c" stroke={INK} strokeWidth={3}/>
    <ellipse cx={48} cy={-27} rx={6} ry={5} fill="#c58a5a" stroke={INK} strokeWidth={2}/>
    <circle cx={53} cy={-28} r={3.2} fill={INK}/>
    <circle cx={38} cy={-33} r={2.4} fill={INK}/>
    <path d="M29 -36 l-6 -4 l3 6" fill="#a86b3c" stroke={INK} strokeWidth={2}/>
  </g>;
};

// Fröhliche Augen auf einem beschenkten Haus
const Happy: React.FC<{row: number; col: number; o: number}> = ({row, col, o}) => {
  const c = (HC as any)[row][col]; const y = SHELF(row) - 22.25, x = COLS[col];
  return <g opacity={o}>{[-20, 20].map(dx => <g key={dx}>
    <rect x={x + dx - 6.5} y={y - 6.5} width={13} height={13} fill={c.win}/>
    <path d={`M${x + dx - 5} ${y + 3} Q${x + dx} ${y - 6} ${x + dx + 5} ${y + 3}`} stroke="#4b3a46" strokeWidth={3} fill="none" strokeLinecap="round"/>
  </g>)}
  </g>;
};

const Burst: React.FC<{x: number; y: number; u: number}> = ({x, y, u}) => <g opacity={1 - u}>
  {[...Array(8)].map((_, i) => { const a = i / 8 * Math.PI * 2, r = 8 + u * 34; return <circle key={i} cx={x + Math.cos(a) * r} cy={y + Math.sin(a) * r * 0.8} r={3.5 * (1 - u * 0.6)} fill={i % 2 ? '#ffd166' : '#fff'}/>; })}
  <path d={`M${x} ${y - 14} L${x + 4} ${y - 4} L${x + 14} ${y} L${x + 4} ${y + 4} L${x} ${y + 14} L${x - 4} ${y + 4} L${x - 14} ${y} L${x - 4} ${y - 4}Z`} fill="#fff6c9" transform={`translate(${x} ${y}) scale(${0.6 + u * 0.6}) translate(${-x} ${-y})`}/>
</g>;

const RV: Record<string, string> = {de: "Hier gab's kein Geschenk 🎁", en: 'No present here 🎁', es: 'Aquí no hubo regalo 🎁', pt: 'Aqui não houve prenda 🎁', fr: 'Pas de cadeau ici 🎁'};
const SantaVid: React.FC<{reveal?: boolean; lang?: string; v2?: boolean}> = ({reveal = false, lang = 'de', v2 = false}) => {
  const SK = v2 ? SKIP2 : SKIP, P = v2 ? P2 : P1, LBL = LETTERS[SK.col] + (SK.row + 1) + '!';
  const t = useCurrentFrame() / 30;
  const s = sAt(Math.min(t, 14.6));
  const bob = Math.sin(t * 7) * 3;
  const sp = {...pose(s)}; sp.y += bob;
  const d1 = pose(s + 66), d2 = pose(s + 120);
  d1.y += Math.sin(t * 9 + 1) * 3; d2.y += Math.sin(t * 9 + 2.4) * 3;
  const hand = world(sp, 46, -11), h1 = world(d1, -8, -2), n1 = world(d1, 22, -8), h2 = world(d2, -8, -2);
  // Feenstaub hinter dem Schlitten
  const trail = [...Array(16)].map((_, i) => { const q = pose(s - 34 - i * 12); return {x: q.x + Math.sin(i * 2.3 + t * 3) * 5, y: q.y + 18 + i * 1.6, o: (1 - i / 16) * 0.9, r: 3.2 - i * 0.13}; });
  const sx = 2 * (SK.col === 0 ? 0 : 1);
  const rv = reveal ? cl((t - D) / 0.4) : 0;
  const gx = COLS[SK.col], gy = ROOF(SK.row) + 10;
  return <AbsoluteFill style={{background: '#0d0f1f'}}>
    <Img src={staticFile(lang === 'de' ? 'santa/bg.png' : `santa/bg_${lang}.png`)} style={{position: 'absolute', width: 1080, height: 1920}}/>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute'}}>
      {P.map((d, i) => { const age = t - d.land; if (age < 0 || age > 1.3) return null; return <Happy key={'h' + i} row={d.row} col={d.col} o={age < 1.0 ? cl(age / 0.12) : 1 - (age - 1.0) / 0.3}/>; })}
      {P.map((d, i) => { const u = (t - d.t) / FALL; if (u < 0 || u > 1.15) return null;
        const p0 = pose(sAt(d.t)); const x0 = p0.x - d.dir * 34, y0 = FLY(d.row) - 8;
        const x1 = COLS[d.col], y1 = ROOF(d.row) + 10; const uu = cl(u);
        const x = x0 + (x1 - x0) * uu, y = y0 + (y1 - y0) * uu * uu - 34 * uu * (1 - uu);
        const sc = u > 1 ? 1 - (u - 1) / 0.15 : 1;
        return <g key={'g' + i} transform={`translate(${x} ${y}) rotate(${-d.dir * uu * 200})`}><Gift c={GIFT[i % GIFT.length]} s={1.05 * sc}/></g>; })}
      {P.map((d, i) => { const u = (t - d.land) / 0.5; if (u < 0 || u > 1) return null; return <Burst key={'b' + i} x={COLS[d.col]} y={ROOF(d.row) + 8} u={u}/>; })}
      {t < 14.6 && <g>
        {trail.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={Math.max(0.8, p.r)} fill={i % 3 ? '#ffd166' : '#fff'} opacity={p.o}/>)}
        <path d={`M${hand[0]} ${hand[1]} L${h1[0]} ${h1[1]} M${n1[0]} ${n1[1]} L${h2[0]} ${h2[1]}`} stroke="#f2b632" strokeWidth={3} fill="none"/>
        <g transform={tf(d2)}><Deer t={t} ph={0}/></g>
        <g transform={tf(d1)}><Deer t={t} ph={1.6}/></g>
        <g transform={tf(sp)}><Sleigh t={t}/></g>
      </g>}
      {rv > 0 && <g>
        <path fillRule="evenodd" d={`M0 0H1080V1920H0Z M${COLS[SK.col] - 72} ${SHELF(SK.row) - 45} a72 72 0 1 0 144 0 a72 72 0 1 0 -144 0Z`} fill="#05060f" opacity={0.6 * rv}/>
        {t > D + 0.9 && (() => { const u = cl((t - D - 0.9) / 0.6); return u < 1 ? <g transform={`translate(${gx} ${120 + (gy - 120) * u * u}) rotate(${u * 300})`}><Gift c={GIFT[0]} s={1.3}/></g> : null; })()}
        {t > D + 1.5 && <Happy row={SK.row} col={SK.col} o={1}/>}
        {t > D + 1.5 && t < D + 2 && <Burst x={gx} y={gy} u={cl((t - D - 1.5) / 0.5)}/>}
        <circle cx={COLS[SK.col]} cy={SHELF(SK.row) - 45} r={70 + Math.sin(t * 6) * 5} fill="none" stroke="#ffd166" strokeWidth={8} opacity={rv}/>
        <g opacity={rv} transform={`translate(540 1760)`}>
          <text textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={110} fill="#ffd166" stroke={INK} strokeWidth={14} paintOrder="stroke">{LBL}</text>
          <text y={80} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={50} fill="#fff" stroke={INK} strokeWidth={10} paintOrder="stroke">{RV[lang]}</text>
        </g>
      </g>}
    </svg>
  </AbsoluteFill>;
};
const Root: React.FC = () => <>
  <Composition id="LieferDE" component={SantaVid} durationInFrames={D * 30} fps={30} width={1080} height={1920} defaultProps={{reveal: false}}/>
  <Composition id="LieferRevealDE" component={SantaVid} durationInFrames={Math.round(DR * 30)} fps={30} width={1080} height={1920} defaultProps={{reveal: true}}/>
  {['de', 'en', 'es', 'pt', 'fr'].map(l => <Composition key={'v2' + l} id={`LieferV2${l.toUpperCase()}`} component={SantaVid} durationInFrames={Math.round(DR * 30)} fps={30} width={1080} height={1920} defaultProps={{reveal: true, lang: l, v2: true}}/>)}
  {['en', 'es', 'pt', 'fr'].map(l => <Composition key={l} id={`LieferReveal${l.toUpperCase()}`} component={SantaVid} durationInFrames={Math.round(DR * 30)} fps={30} width={1080} height={1920} defaultProps={{reveal: true, lang: l}}/>)}
</>;
registerRoot(Root);
