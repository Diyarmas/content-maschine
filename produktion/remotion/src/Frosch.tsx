import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,C,cl,eio,PB,FONT,sents,cards,stamp,tag,cam,flash} from './kit';
import WD from './w_fr_de.json';import WEN from './w_fr_en.json';import WES from './w_fr_es.json';import WPT from './w_fr_pt.json';import WFR from './w_fr_fr.json';
// „Welcher Frosch springt nicht?“ – 6×8 Seerosen (A–F, 1–8). Stiller Frosch: E3 (Spalte 4, Reihe 2). Alle anderen hüpfen zeitversetzt.
// Sätze: 0 Hook · 1 Regel · 2 15 s (Lücke) · 3 Zeit um · 4 Kommentare · 5 Lösung: · 6 F3 · 7 nie bewegt · 8-9 CTA
const L:any={de:{W:WD,t1:'WELCHER FROSCH',t2:'SPRINGT NICHT?',sol:'LÖSUNG',up:'ZEIT IST UM!',heart:'DRÜCK AUF SPEICHERN!',cards:{4:['KOORDINATE IN DIE','KOMMENTARE!'],7:['KEIN EINZIGES MAL','BEWEGT!'],8:['HATTEST DU IHN?']}},
 en:{W:WEN,t1:'WHICH FROG',t2:"DOESN'T JUMP?",sol:'ANSWER',up:"TIME'S UP!",heart:'HIT SAVE!',cards:{4:['COMMENT THE','COORDINATE!'],7:['NOT A SINGLE','MOVE!'],8:['DID YOU GET IT?']}},
 es:{W:WES,t1:'¿QUÉ RANA',t2:'NO SALTA?',sol:'SOLUCIÓN',up:'¡SE ACABÓ!',heart:'¡GUÁRDALO!',cards:{4:['¡COORDENADA EN LOS','COMENTARIOS!'],7:['¡NO SE MOVIÓ','NI UNA VEZ!'],8:['¿LA TENÍAS?']}},
 pt:{W:WPT,t1:'QUAL SAPO',t2:'NÃO SALTA?',sol:'SOLUÇÃO',up:'ACABOU O TEMPO!',heart:'GUARDA O VÍDEO!',cards:{4:['COORDENADA NOS','COMENTÁRIOS!'],7:['NÃO SE MEXEU','NEM UMA VEZ!'],8:['ACERTASTE?']}},
 fr:{W:WFR,fs:72,t1:'QUELLE GRENOUILLE',t2:'NE SAUTE PAS\u00a0?',sol:'SOLUTION',up:'TEMPS ÉCOULÉ\u00a0!',heart:'ENREGISTRE-LA\u00a0!',cards:{4:['ÉCRIS LA COORDONNÉE','EN COMMENTAIRE\u00a0!'],7:['PAS BOUGÉ','UNE SEULE FOIS\u00a0!'],8:["TU L'AVAIS\u00a0?"]}}};
const INK='#10241f';
const COLS=6,ROWS=7,X0=238,DX=134,Y0=690,DY=112;const TC=4,TR=2;
const pos=(c:number,r:number):[number,number]=>[X0+c*DX,Y0+r*DY];
const rnd=(i:number)=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);};
const Frog=({x,y,c,h,t,i,sc=1}:{x:number;y:number;c:number;h:number;t:number;i:number;sc?:number})=>{const body=c?'#7ccf4f':'#2f9e6e',dark=c?'#4e9e2c':'#1f6e4a';const lift=h*22;const s=sc*(1+h*.28);
 return <g>
  <ellipse cx={x+4} cy={y+10} rx={34*(1-h*.35)} ry={20*(1-h*.35)} fill="#000" opacity={.28*(1-h*.5)}/>
  <g transform={`translate(${x} ${y-lift}) scale(${s}) rotate(${h*Math.sin(i)*12})`}>
   {/* Beine */}
   <path d={`M-22 10 Q-44 ${18+h*10} -40 ${30+h*8}`} stroke={dark} strokeWidth={10} fill="none" strokeLinecap="round"/><path d={`M22 10 Q44 ${18+h*10} 40 ${30+h*8}`} stroke={dark} strokeWidth={10} fill="none" strokeLinecap="round"/>
   <path d="M-20 -12 Q-36 -20 -36 -30" stroke={dark} strokeWidth={8} fill="none" strokeLinecap="round"/><path d="M20 -12 Q36 -20 36 -30" stroke={dark} strokeWidth={8} fill="none" strokeLinecap="round"/>
   <ellipse rx={28} ry={32} fill={body} stroke={INK} strokeWidth={4}/>
   <ellipse cy={6} rx={14} ry={14} fill="#fff" opacity={.18}/>
   {[-13,13].map(e=><g key={e}><circle cx={e} cy={-24} r={11} fill={body} stroke={INK} strokeWidth={3.5}/><circle cx={e} cy={-25} r={6} fill="#fff"/><circle cx={e} cy={-25} r={3} fill={INK}/></g>)}
   <path d="M-8 -6 Q0 -1 8 -6" stroke={INK} strokeWidth={2.5} fill="none" strokeLinecap="round"/>
  </g></g>;};
const Pad=({x,y,i,h,lab}:{x:number;y:number;i:number;h:number;lab:string})=>{const r=46+rnd(i)*5;const a=rnd(i+7)*360;
 return <g>
  {h>0&&<circle cx={x} cy={y} r={r+12+h*30} fill="none" stroke="#bff3e6" strokeWidth={3} opacity={.5*(1-h)}/>}
  <g transform={`translate(${x} ${y+8+h*4}) rotate(${a})`}><ellipse rx={r} ry={r*.86} fill="#3f8f55" stroke="#1c4a2e" strokeWidth={3}/><path d={`M0 0 L${r+4} -9 L${r+4} 9Z`} fill="#17615c"/>
   {[30,100,170,240,310].map(k=><line key={k} x1={0} y1={0} x2={Math.cos(k*Math.PI/180)*r*.85} y2={Math.sin(k*Math.PI/180)*r*.72} stroke="#2f7344" strokeWidth={2}/>)}</g>
 </g>;};
const Frosch:React.FC<{lang:string}>=({lang})=>{
 const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a;const dur=(X.W as any).duration;
 const tA=S[2].b+.3,tB=s(3);const timer=t>=tA-.2&&t<tB+.2;const left=Math.min(15,Math.max(0,Math.ceil(15*(1-(t-tA)/(tB-tA)))));
 const freeze=t>=s(5);const solved=t>=s(6);
 const hop=(i:number)=>{if(i===TR*COLS+TC)return 0;const T=freeze?s(5):t;const per=1.6+rnd(i)*1.6,ph=rnd(i+3)*per;const u=((T+ph)%per)/.45;return u<1?Math.sin(u*Math.PI):0;};
 return <AbsoluteFill style={{background:'#0d3b38'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <defs>
    <radialGradient id="pond" cx=".5" cy=".55" r=".7"><stop offset="0" stopColor="#2f8f86"/><stop offset=".6" stopColor="#17615c"/><stop offset="1" stopColor="#0a3532"/></radialGradient>
    <filter id="fgr"><feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="3" seed="4"/><feColorMatrix values="0 0 0 0 .7  0 0 0 0 .95  0 0 0 0 .9  0 0 0 .12 0"/></filter>
   </defs>
   <g transform={cam(t,dur,s(6),540,1000)}>
    <rect width={1080} height={1920} fill="url(#pond)"/>
    <rect width={1080} height={1920} filter="url(#fgr)"/>
    {[...Array(10)].map((_,i)=>{const x=rnd(i+40)*1080,y=560+rnd(i+50)*1000;return <path key={'w'+i} d={`M${x} ${y} q20 -8 40 0`} stroke="#9fe3d6" strokeWidth={3} fill="none" opacity={.25+.15*Math.sin(t+i)}/>;})}
    {[...Array(ROWS)].map((_,r)=>[...Array(COLS)].map((_,c)=>{const i=r*COLS+c;const [x,y]=pos(c,r);return <Pad key={'p'+i} x={x} y={y} i={i} h={hop(i)} lab={'ABCDEF'[c]+(r+1)}/>;}))}
    {[...Array(ROWS)].map((_,r)=>[...Array(COLS)].map((_,c)=>{const i=r*COLS+c;const [x,y]=pos(c,r);const isT=i===TR*COLS+TC;const dim=solved&&!isT;
      return <g key={'f'+i} opacity={dim?.3:1}>{isT&&solved&&<circle cx={x} cy={y-6} r={62+4*Math.sin(t*8)} fill="none" stroke={Y} strokeWidth={9}/>}<Frog x={x} y={y-6} c={(i*5+r)%3===0?0:1} h={hop(i)} t={t} i={i} sc={isT&&solved?1.35:1.12}/></g>;}))}
    {[...Array(COLS)].map((_,c)=>{const [x]=pos(c,0);const hl=solved&&c===TC;return <text key={'ca'+c} x={x} y={Y0-72} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={hl?66:54} fill={hl?Y:'#fff'} stroke={INK} strokeWidth={10} paintOrder="stroke">{'ABCDEF'[c]}</text>;})}
    {[...Array(ROWS)].map((_,r)=>{const [,y]=pos(0,r);const hl=solved&&r===TR;return <text key={'ra'+r} x={X0-112} y={y+18} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={hl?66:54} fill={hl?Y:'#fff'} stroke={INK} strokeWidth={10} paintOrder="stroke">{r+1}</text>;})}
    {solved&&(()=>{const [x,y]=pos(TC,TR);return <g opacity={.35}><rect x={x-DX/2} y={Y0-60} width={DX} height={(ROWS-1)*DY+120} rx={20} fill={Y}/><rect x={X0-150} y={y-DY/2} width={(COLS-1)*DX+215} height={DY} rx={20} fill={Y}/></g>;})()}
    {solved&&(()=>{const [x,y]=pos(TC,TR);return <g transform={`translate(${x} ${y-110}) scale(${PB(t,s(6),.35)})`}>{tag(0,0,'E3',Y,N,48)}</g>;})()}
   </g>
   {/* Titel fest */}
   <g transform="translate(540 300)">
    <text y={-20} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={X.fs||92} fill="#fff" stroke={INK} strokeWidth={16} paintOrder="stroke">{X.t1}</text>
    <text y={84} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={X.fs||92} fill={Y} stroke={INK} strokeWidth={16} paintOrder="stroke">{X.t2}</text>
   </g>
   {timer&&(()=>{const u=cl((t-tA)/(tB-tA));const circ=2*Math.PI*48;return <g transform={`translate(540 500) scale(${PB(t,tA-.2,.3)})`}><circle r={60} fill={C} stroke={N} strokeWidth={7}/><circle r={48} fill="none" stroke={u>.66?R:Y} strokeWidth={12} strokeDasharray={`${circ*(1-u)} ${circ}`} transform="rotate(-90)" strokeLinecap="round"/><text y={22} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={62} fill={N}>{left}</text></g>;})()}
   {t>=s(3)&&t<s(4)&&stamp(t,s(3),s(4)-s(3),X.up,700,96)}
   {t>=s(4)&&t<s(5)&&<g transform="translate(0 1290)">{cards(t,S,X.cards,[4])}</g>}
   {stamp(t,s(5),Math.max(.9,s(6)-s(5)),X.sol,600,100)}
   {flash(t,s(6))}
   {t>=s(7)&&t<s(9)&&<g transform="translate(0 1290)">{cards(t,S,X.cards,[])}</g>}
   {t>=s(9)&&(()=>{const p=PB(t,s(9),.35);return <g transform={`translate(540 1530) scale(${p})`}>{tag(0,0,X.heart,Y,N,52)}</g>;})()}
  </svg>
 </AbsoluteFill>;
};
export const FR:React.FC<{lang:string}>=({lang})=><Frosch lang={lang}/>;
