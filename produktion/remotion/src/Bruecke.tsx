import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,C,cl,eio,PB,FONT,sents,cards,countdown,stamp,tag,num,cam,flash,vign} from './kit';
import {Hiker,Backdrop,Flame,deckY,SHIFT} from './BrueckeArt';
import WD from './w_br_de.json';import WE from './w_br_en.json';import WS from './w_br_es.json';import WP from './w_br_pt.json';
// Reihenfolge-Rätsel: (1) Brandt direkt vor Lena (2) Max irgendwo vor Tim (3) Tim nicht ganz hinten.
// Block BL auf 1-2 oder 2-3 -> Tim auf 4 (verboten). Also BL auf 3-4, M 1, T 2. Lösung: Max vorne.
// Sätze: 0 Frage · 1 Setting · 2-4 Hinweise · 5 Wer vorne · 6 Kommentare · 7-9 Countdown · 10 Lösung: · 11 Max · 12 BL zusammen · 13 vorne/mitte->Tim hinten · 14 verboten · 15 beide hinten · 16 Tim, Max vorne · 17 Richtig? · 18 Tippe doppelt
const L:any={
 de:{W:WD,nm:['LENA','TIM','MAX','BRANDT'],sol:'LÖSUNG',ans:'MAX!',verb:'VERBOTEN!',vorne:'VORNE',heart:'TIPPE DOPPELT!',
  clues:['BRANDT DIREKT VOR LENA','MAX IRGENDWO VOR TIM','TIM NICHT GANZ HINTEN'],q5:['WER GEHT','GANZ VORNE?'],q6:['NAMEN IN DIE','KOMMENTARE!'],
  cards:{0:['WER GEHT','GANZ VORNE?'],1:['VIER WANDERER,','EINE FACKEL'],12:['BRANDT + LENA:','IMMER ZUSAMMEN'],13:['VORNE ODER MITTE','→ TIM GANZ HINTEN'],15:['DIE BEIDEN','GANZ HINTEN'],16:['GANZ VORNE:','MAX!'],17:['RICHTIG GELÖST?']}},
 en:{W:WE,nm:['LENA','TIM','MAX','OWEN'],sol:'ANSWER',ans:'MAX!',verb:'NOT ALLOWED!',vorne:'FRONT',heart:'DOUBLE TAP!',
  alt:{jacket:'#3a8f4a',jacketD:'#2a6b36',hat:'cap',hatC:'#6b4a2e',hair:'#3b2a20',torch:true,col:'#3a8f4a'},
  clues:['OWEN JUST AHEAD OF LENA','MAX SOMEWHERE AHEAD OF TIM','TIM IS NOT LAST'],q5:['WHO IS','AT THE FRONT?'],q6:['COMMENT','THE NAME!'],
  cards:{0:['WHO WALKS','AT THE FRONT?'],1:['FOUR HIKERS,','ONE TORCH'],12:['OWEN + LENA:','ALWAYS TOGETHER'],13:['FRONT OR MIDDLE','→ TIM IS LAST'],15:['THOSE TWO','AT THE BACK'],16:['AT THE FRONT:','MAX!'],17:['DID YOU GET IT?']}},
 es:{W:WS,nm:['LENA','TIM','MAX','BRANDT'],sol:'SOLUCIÓN',ans:'¡MAX!',verb:'¡PROHIBIDO!',vorne:'DELANTE',heart:'¡TOCA DOS VECES!',
  clues:['BRANDT JUSTO DELANTE DE LENA','MAX VA ANTES QUE TIM','TIM NO VA EL ÚLTIMO'],q5:['¿QUIÉN VA','PRIMERO?'],q6:['¡ESCRIBE','EL NOMBRE!'],
  cards:{0:['¿QUIÉN VA','PRIMERO?'],1:['4 EXCURSIONISTAS,','1 ANTORCHA'],12:['BRANDT + LENA:','SIEMPRE JUNTOS'],13:['DELANTE O EN MEDIO','→ TIM EL ÚLTIMO'],15:['ESOS DOS','AL FINAL'],16:['EL PRIMERO:','¡MAX!'],17:['¿LO ACERTASTE?']}},
 pt:{W:WP,nm:['LENA','TIM','MAX','BRANDT'],sol:'SOLUÇÃO',ans:'MAX!',verb:'PROIBIDO!',vorne:'FRENTE',heart:'TOCA DUAS VEZES!',
  clues:['BRANDT LOGO À FRENTE DA LENA','MAX ALGURES À FRENTE DO TIM','TIM NÃO VAI EM ÚLTIMO'],q5:['QUEM VAI','À FRENTE?'],q6:['ESCREVE','O NOME!'],
  cards:{0:['QUEM VAI','À FRENTE?'],1:['4 CAMINHANTES,','1 TOCHA'],12:['BRANDT + LENA:','SEMPRE JUNTOS'],13:['À FRENTE OU NO MEIO','→ TIM EM ÚLTIMO'],15:['ESSES DOIS','NO FIM'],16:['À FRENTE:','O MAX!'],17:['ACERTASTE?']}},
};
// Figuren: 0 Lena 1 Tim 2 Max 3 Brandt
const FIG=[
 {jacket:'#e8492f',jacketD:'#b5321f',hat:'band',hatC:'#d23c2a',hair:'#8a4f2a',girl:true,col:'#e8492f'},
 {jacket:'#1f9e8f',jacketD:'#157266',hat:'cap',hatC:'#f2c230',hair:'#6b3f1f',col:'#1f9e8f'},
 {jacket:'#f2b632',jacketD:'#c98c16',hat:'beanie',hatC:'#9b2335',glasses:true,col:'#c98c16'},
 {jacket:'#2f5fd0',jacketD:'#1f3f94',hat:'brandt',glasses:true,torch:true,col:'#2f5fd0'},
];
const FX=[220,420,640,840],FY=1330,FS=1.1;
const SLOT=[0,830,705,580,455]; // Platz 1 (vorne) rechts
const banner=(lines:string[],y:number,p:number,bg=Y)=>{const sz=62;const w=Math.max(...lines.map(l=>l.length))*sz*.62+90,h=lines.length*sz*1.12+40;
 return <g transform={`translate(540 ${y}) rotate(-2) scale(${p})`}><rect x={-w/2+8} y={-h/2+10} width={w} height={h} rx={28} fill="#000" opacity={.3}/><rect x={-w/2} y={-h/2} width={w} height={h} rx={28} fill={bg} stroke={N} strokeWidth={9}/>
  {lines.map((l,i)=><text key={i} y={-h/2+20+sz*.95+i*sz*1.12} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={sz} fill={N}>{l}</text>)}</g>;};
const Bruecke:React.FC<{lang:'de'|'en'|'es'|'pt'}>=({lang})=>{
 const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a,e=(k:number)=>S[k].b;const dur=(X.W as any).duration;
 const tw=Math.sin(t*9)*.04+Math.sin(t*23)*.03;
 // Hervorhebung im Vordergrund
 let hi:number[]|null=null;
 if(t>=s(2)&&t<s(3))hi=[3,0]; else if(t>=s(3)&&t<s(4))hi=[2,1]; else if(t>=s(4)&&t<s(5))hi=[1];
 else if(t>=s(11)&&t<s(12))hi=[2]; else if(t>=s(16)&&t<s(17))hi=[2];
 // Einlaufen 0..1.5 s
 const inU=eio(t/1.5);
 // Mini-Figuren auf der Brücke: Keyframes [Zeit, Plätze L,T,M,B]
 const mid13=(s(13)+e(13))/2;
 const INIT=[580,455,705,830]; // Tim, Lena, Max, Brandt von links (vorne = rechts)
 const KF:[number,number[]][]=[[0,INIT],[s(12),[SLOT[2],SLOT[4],SLOT[3],SLOT[1]]],[mid13,[SLOT[3],SLOT[4],SLOT[1],SLOT[2]]],[s(15),[SLOT[4],SLOT[2],SLOT[1],SLOT[3]]]];
 const miniOn=true;const numOn=t>=s(12)&&t<s(17);
 const pos=(i:number)=>{let k=0;for(let j=0;j<KF.length;j++)if(t>=KF[j][0])k=j;
   if(k===0){const x=INIT[i]-(1-inU)*130;return {x,mov:inU<1,p:1};}
   const u=eio((t-KF[k][0])/.7);const x0=KF[k-1][1][i],x1=KF[k][1][i];return {x:x0+(x1-x0)*u,mov:u<1&&x0!==x1,p:1};};
 const tX=t>=s(13)+.3&&t<s(15); // Tim ganz hinten markieren
 const zu=1;
 const okAll=t>=s(16)&&t<s(17);
 return <AbsoluteFill style={{background:'#0b1433'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <g transform={cam(t,dur,s(11),540,1000)}><g transform={`translate(${-100*zu+640} ${280*zu+620}) scale(${1+.6*zu}) translate(-640 -620)`}>
    <Backdrop tw={tw}/>
    {/* Platz-Nummern unter der Brücke (Lösungsteil) */}
    {numOn&&[1,2,3,4].map(n=><g key={'n'+n} opacity={PB(t,s(12),.3)}>{num(SLOT[n],deckY(SLOT[n])+SHIFT+62,n,n===1,26)}</g>)}
    {numOn&&<g opacity={PB(t,s(12),.3)}>{tag(SLOT[1],deckY(SLOT[1])+SHIFT+128,X.vorne+' →',Y,N,30)}</g>}
    {/* Mini-Figuren */}
    {miniOn&&[0,1,2,3].map(i=>{const q=pos(i);if(!q)return null;const fy=deckY(q.x)+SHIFT+4;const st=q.mov?Math.sin(t*14)*.6:0;const F:any=(i===3&&X.alt)?X.alt:FIG[i];
      const bad=tX&&i===1;const top=fy-205;const dim=hi!==null&&!hi.includes(i);
      return <g key={'m'+i} opacity={dim?.4:1}>
       {i===3&&<circle cx={q.x+40} cy={fy-118} r={110*(1+tw)} fill="url(#torch)"/>}
       <g transform={`translate(${q.x} ${fy}) scale(${.52*q.p}) translate(${-q.x} ${-fy})`}><Hiker x={q.x} y={fy} {...F} step={st} face={6}/></g>
       {i===3&&q.p>.9&&<Flame x={q.x+40} y={fy-117} s={.5} tw={tw}/>}
       <g opacity={q.p}>{tag(q.x,top-10,X.nm[i],F.col,'#fff',20)}</g>
       {bad&&<g transform={`translate(${q.x} ${fy-90})`} opacity={PB(t,s(13)+.5,.3)}><circle r={92} fill="none" stroke={R} strokeWidth={10}/>{t>=s(14)&&<path d="M-50 -50 L50 50 M50 -50 L-50 50" stroke={R} strokeWidth={14} strokeLinecap="round"/>}</g>}
       {okAll&&<g transform={`translate(${q.x} ${top-52}) scale(${PB(t,s(16)+i*.1,.3)})`}><circle r={20} fill="#2f9e44" stroke={N} strokeWidth={4}/><path d="M-9 0 L-2 8 L10 -8" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round"/></g>}
      </g>;})}
   </g></g>
   {vign}
   {/* Hinweis-Tafel */}
   {t>=s(2)&&t<s(10)&&X.clues.map((c:string,i:number)=>{if(t<s(2+i))return null;const p=PB(t,s(2+i),.35);const act=t>=s(2+i)&&t<e(2+i)+.3;const y=250+i*92;
     return <g key={'c'+i} transform={`translate(540 ${y}) scale(${p})`}><rect x={-392} y={-36} width={800} height={80} rx={20} fill="#000" opacity={.3}/><rect x={-400} y={-42} width={800} height={80} rx={20} fill={act?Y:C} stroke={N} strokeWidth={6}/>
      {num(-350,-2,i+1,false,26)}<text x={36} y={14} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={Math.min(42,680/(c.length*.6))} fill={N}>{c}</text></g>;})}
   {t<s(2)&&cards(t,S,X.cards,[0])}
   {t>=s(12)&&!(t>=s(14)-.05&&t<s(15))&&cards(t,S,X.cards,[16])}
   {t>=s(5)&&t<s(6)&&banner(X.q5,1290,PB(t,s(5),.3))}
   {t>=s(6)&&t<s(7)&&banner(X.q6,1290,PB(t,s(6),.3),C)}
   <g transform="translate(0 1000)">{countdown(t,S,[7,8,9])}</g>
   {stamp(t,s(10),Math.max(.9,s(11)-s(10)),X.sol)}
   {t>=s(11)&&t<s(12)&&(()=>{const p=PB(t,s(11),.35);const w=X.ans.length*110*.6+140;return <g transform={`translate(540 300) rotate(-5) scale(${p})`}><rect x={-w/2} y={-100} width={w} height={200} rx={28} fill="#2f9e44" stroke={N} strokeWidth={12}/><text y={40} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={110} fill="#fff">{X.ans}</text></g>;})()}
   {flash(t,s(11))}
   {t>=s(14)&&t<s(15)&&(()=>{const p=PB(t,s(14),.3);const w=X.verb.length*58+110;return <g transform={`translate(540 300) rotate(-7) scale(${p})`}><rect x={-w/2} y={-95} width={w} height={190} rx={26} fill={C} stroke={R} strokeWidth={16}/><text y={34} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={96} fill={R}>{X.verb}</text></g>;})()}
   {t>=s(18)&&(()=>{const p=PB(t,s(18),.35);return <g transform={`translate(540 330) scale(${p})`}><path d="M0 70 C-120 -10 -90 -110 0 -50 C90 -110 120 -10 0 70Z" fill={R} stroke={N} strokeWidth={8}/>{tag(0,150,X.heart,C,N,52)}</g>;})()}
  </svg>
 </AbsoluteFill>;
};
export const BR:React.FC<{lang:'de'|'en'|'es'|'pt'}>=({lang})=><Bruecke lang={lang}/>;
