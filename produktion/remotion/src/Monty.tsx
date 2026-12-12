import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,G,cl,eio,PB,FONT,sents,cards,countdown,vign,fig,cam,flash,bubble} from './kit';
import WD from './w_mh_de.json'; import WE from './w_mh_en.json'; import WS from './w_mh_es.json'; import WP from './w_mh_pt.json'; import WF from './w_mh_fr.json';
// Viral-Nachbau Ziegenproblem (Monty Hall). 17 Sätze: 0 Auto/Ziegen · 1 Ana Tür 1 · 2 Moderator weiß · 3 öffnet Tür 3 Ziege · 4 bleiben/wechseln · 5 5 Sek · 6-10 Countdown
// 11 Wechseln · 12 erste Wahl 1/3 · 13 Moderator nie Auto · 14 Wechseln 2/3 · 15 bleiben oder wechseln · 16 Kommentare
const L:any={
 de:{W:WD,ana:'ANA',host:'MODERATOR KENJI',stay:'BLEIBEN',sw:'WECHSELN',emo:'🚪 BLEIBEN · 🔄 WECHSELN',case:'FALL',cards:{0:['1 AUTO,','2 ZIEGEN'],1:['ANA: TÜR 1'],2:['ER WEISS ES'],3:['TÜR 3: ZIEGE!'],4:['BLEIBEN ODER','WECHSELN?'],5:['5 SEKUNDEN!'],11:['WECHSELN!']}},
 en:{W:WE,ana:'ANA',host:'HOST KENJI',stay:'STAY',sw:'SWITCH',emo:'🚪 STAY · 🔄 SWITCH',case:'CASE',cards:{0:['1 CAR,','2 GOATS'],1:['ANA: DOOR 1'],2:['HE KNOWS'],3:['DOOR 3: GOAT!'],4:['STAY OR','SWITCH?'],5:['5 SECONDS!'],11:['SWITCH!']}},
 es:{W:WS,ana:'ANA',host:'PRESENTADOR KENJI',stay:'QUEDARSE',sw:'CAMBIAR',emo:'🚪 QUEDARSE · 🔄 CAMBIAR',case:'CASO',cards:{0:['1 COCHE,','2 CABRAS'],1:['ANA: PUERTA 1'],2:['ÉL LO SABE'],3:['PUERTA 3: ¡CABRA!'],4:['¿QUEDARSE O','CAMBIAR?'],5:['¡5 SEGUNDOS!'],11:['¡CAMBIAR!']}},
 pt:{W:WP,ana:'ANA',host:'APRESENTADOR KENJI',stay:'FICAR',sw:'TROCAR',emo:'🚪 FICAR · 🔄 TROCAR',case:'CASO',cards:{0:['1 CARRO,','2 CABRAS'],1:['ANA: PORTA 1'],2:['ELE SABE'],3:['PORTA 3: CABRA!'],4:['FICAR OU','TROCAR?'],5:['5 SEGUNDOS!'],11:['TROCAR!']}},
 fr:{W:WF,ana:'ANA',host:'PRÉSENTATEUR KENJI',stay:'RESTER',sw:'CHANGER',emo:'🚪 RESTER · 🔄 CHANGER',case:'CAS',cards:{0:['1 VOITURE,','2 CHÈVRES'],1:['ANA : PORTE 1'],2:['IL SAIT'],3:['PORTE 3 : CHÈVRE !'],4:['RESTER OU','CHANGER ?'],5:['5 SECONDES !'],11:['CHANGER !']}},
};
const ANA={n:'',c:'#2a9d8f',hair:'ponytail',hc:'#5a3825',skin:'#f1c7a3',h:440};
const KENJI={n:'',c:'#1d3557',hair:'short',hc:'#111',skin:'#e8c39e',h:500,glasses:1};
const car=(x:number,y:number,s:number)=><g transform={`translate(${x} ${y}) scale(${s})`}>
 <path d="M-90 10 L-80 -20 Q-60 -55 -20 -58 L30 -58 Q60 -55 78 -22 L95 -14 Q104 -10 104 6 L104 22 L-96 22 Q-100 16 -90 10Z" fill={R} stroke={N} strokeWidth={6}/>
 <path d="M-56 -22 Q-44 -46 -16 -48 L-6 -48 L-6 -22Z M6 -22 L6 -48 L28 -48 Q50 -44 60 -22Z" fill="#bde0fe" stroke={N} strokeWidth={4}/>
 <circle cx={-52} cy={24} r={20} fill={N}/><circle cx={-52} cy={24} r={8} fill="#ccc"/><circle cx={60} cy={24} r={20} fill={N}/><circle cx={60} cy={24} r={8} fill="#ccc"/></g>;
const goat=(x:number,y:number,s:number,t=0)=><g transform={`translate(${x} ${y}) scale(${s})`}>
 <ellipse cx={0} cy={-10} rx={62} ry={34} fill="#f1f1f1" stroke={N} strokeWidth={5}/>
 {[-38,-18,22,42].map(dx=><rect key={dx} x={dx-6} y={14} width={12} height={34} fill="#f1f1f1" stroke={N} strokeWidth={4}/>)}
 <g transform={`rotate(${Math.sin(t*5)*6} -60 -30)`}><ellipse cx={-70} cy={-40} rx={26} ry={20} fill="#f1f1f1" stroke={N} strokeWidth={5}/><path d="M-80 -58 Q-92 -84 -70 -88 M-62 -58 Q-58 -84 -40 -80" stroke="#8d6e4a" strokeWidth={6} fill="none"/><circle cx={-76} cy={-44} r={4} fill={N}/><path d="M-84 -22 L-80 -6 L-74 -22" fill="#c9b79c" stroke={N} strokeWidth={3}/></g>
</g>;
const DX=[200,540,880],DY=1250,DW=260,DH=470;
const Monty:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr';cap?:boolean}>=({lang,cap})=>{
 const f=useCurrentFrame(),t=f/30,X=L[lang],S=sents(X.W),s=(k:number)=>S[k].a;
 const dur=S[S.length-1].b+1;
 const sol=t>=s(11)-.05; const tab=t>=s(12)-.05; const tu=tab?eio((t-s(12)+.05)/.5):0;
 const o3=eio((t-s(3)-.3)/.6);
 const bob=Math.sin(t*2.3)*4;
 // Fälle: Auto hinter 1/2/3; Ana wählt immer 1; Moderator öffnet Ziegen-Tür
 const cases=[{car:0,open:2},{car:1,open:2},{car:2,open:1}];
 return <AbsoluteFill style={{background:'#3a0ca3'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <g transform={cam(t,dur,s(11))}>
   {/* Studio */}
   <rect width={1080} height={1920} fill="#3a0ca3"/>
   {[...Array(9)].map((_,i)=><path key={'r'+i} d={`M540 360 L${-200+i*185} 1300 L${-120+i*185} 1300Z`} fill="#4361ee" opacity={.25}/>)}
   {[...Array(14)].map((_,i)=><circle key={'l'+i} cx={60+i*74} cy={560} r={14} fill={(i+Math.floor(t*4))%2?Y:'#fff'} stroke={N} strokeWidth={3}/>)}
   <rect y={1300} width={1080} height={620} fill="#560bad"/>
   <ellipse cx={540} cy={1330} rx={600} ry={60} fill="#7209b7"/>
   {/* Türen */}
   {!tab&&DX.map((x,i)=>{const open=i===2?o3:0;const ana=i===0&&t>=s(1);return <g key={'d'+i}>
    <rect x={x-DW/2-16} y={DY-DH-16} width={DW+32} height={DH+16} rx={18} fill="#f72585" stroke={N} strokeWidth={8}/>
    <rect x={x-DW/2} y={DY-DH} width={DW} height={DH} fill="#240046" stroke={N} strokeWidth={6}/>
    {i===2&&open>0&&goat(x+10,DY-60,1.25,t)}
    <g transform={`translate(${x-DW/2} 0) scale(${1-open*.86} 1) translate(${-(x-DW/2)} 0)`}>
     <rect x={x-DW/2} y={DY-DH} width={DW} height={DH} fill={ana?'#ffd166':'#ff9e00'} stroke={N} strokeWidth={6}/>
     <text x={x} y={DY-DH/2+50} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={170} fill="#fff" stroke={N} strokeWidth={8} paintOrder="stroke">{i+1}</text>
     <circle cx={x+DW/2-30} cy={DY-DH/2} r={12} fill="#fff" stroke={N} strokeWidth={4}/>
    </g>
    {ana&&<g transform={`translate(${x} ${DY-DH-70}) scale(${PB(t,s(1),.35)})`}><rect x={-80} y={-34} width={160} height={68} rx={34} fill={Y} stroke={N} strokeWidth={6}/><text y={16} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={44} fill={N}>{X.ana}</text></g>}
    {t>=s(4)&&!sol&&i===1&&<g transform={`translate(${x} ${DY-DH-70}) scale(${PB(t,s(4),.35)})`}><circle r={40} fill="#fff" stroke={N} strokeWidth={6}/><text y={22} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={56} fill={N}>?</text></g>}
   </g>;})}
   {/* Legende */}
   {!tab&&t<s(1)+.5&&<g opacity={1-cl((t-s(1))/.5)}>{car(330,700,1.1)}{goat(620,712,.9,t)}{goat(820,712,.9,t+1)}</g>}
   {/* Figuren */}
   {!tab&&<g>
    {fig(250,1830+bob*.2,'mh_ana',ANA,X.ana,.95,{look:-6,arm:t>=s(1)&&t<s(2)?'up':'down',grin:sol})}
    {fig(830,1840+bob*.2,'mh_kenji',KENJI,X.host,1.0,{look:-8,shifty:t>=s(2)&&t<s(4),grin:t>=s(3)})}
    {t>=s(2)&&t<s(3)+.3&&<g transform={`translate(830 1180) scale(${PB(t,s(2),.35)})`}><rect x={-120} y={-80} width={240} height={160} rx={40} fill="#fff" stroke={N} strokeWidth={6}/>{car(0,0,.85)}<circle cx={-60} cy={110} r={14} fill="#fff" stroke={N} strokeWidth={5}/></g>}
   </g>}
   {/* Fall-Tabelle (Lösung) */}
   {tab&&<g opacity={tu} transform={`translate(0 ${(1-tu)*60})`}>
    <rect x={30} y={560} width={1020} height={1140} rx={36} fill="#fff" stroke={N} strokeWidth={9}/>
    <text x={700} y={650} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={44} fill={N}>{X.stay}</text>
    <text x={930} y={650} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={44} fill={N}>{X.sw}</text>
    {cases.map((c,r)=>{const y=820+r*320;const a=s(12)+r*.35;if(t<a)return null;const p=PB(t,a,.35);const op=t>=s(13)?eio((t-s(13)-r*.3)/.5):0;const res=t>=s(14)-.1;
     return <g key={'c'+r} transform={`translate(0 ${y}) scale(1 ${p})`}>
      <text x={70} y={-110} fontFamily={FONT} fontWeight={700} fontSize={34} fill="#6c757d">{X.case} {String.fromCharCode(65+r)}</text>
      {[0,1,2].map(d=>{const x=110+d*160;const opened=d===c.open&&op>0;return <g key={d}>
       <rect x={x-62} y={-90} width={124} height={170} rx={12} fill={d===0?'#ffd166':(opened?'#240046':'#ff9e00')} stroke={N} strokeWidth={5} opacity={opened?1:1}/>
       {opened&&goat(x,40,.55,t)}
       {d===c.car&&(res||d!==0&&false)&&car(x,40,.55)}
       {!opened&&!(d===c.car&&res)&&<text x={x} y={20} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={70} fill="#fff" stroke={N} strokeWidth={5} paintOrder="stroke">{d+1}</text>}
      </g>;})}
      {res&&<g>
       <g transform={`translate(700 0) scale(${PB(t,s(14)+r*.25,.3)})`}><circle r={54} fill={c.car===0?G:R} stroke={N} strokeWidth={6}/>{c.car===0?<path d="M-24 0 L-6 18 L26 -18" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round"/>:<path d="M-20 -20 L20 20 M20 -20 L-20 20" stroke="#fff" strokeWidth={11} strokeLinecap="round"/>}</g>
       <g transform={`translate(930 0) scale(${PB(t,s(14)+r*.25+.12,.3)})`}><circle r={54} fill={c.car!==0?G:R} stroke={N} strokeWidth={6}/>{c.car!==0?<path d="M-24 0 L-6 18 L26 -18" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round"/>:<path d="M-20 -20 L20 20 M20 -20 L-20 20" stroke="#fff" strokeWidth={11} strokeLinecap="round"/>}</g>
      </g>}
     </g>;})}
    {t>=s(14)+1&&<g transform={`translate(540 1630) scale(${PB(t,s(14)+1,.35)})`}><text x={-230} y={18} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={64} fill={R}>1/3</text><text x={230} y={18} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={64} fill={G}>2/3</text></g>}
   </g>}
   </g>
   {flash(t,s(11))}
   {vign}
   {t<s(6)-.05&&cards(t,S,Object.fromEntries(Object.entries(X.cards).filter(([k])=>+k<6)),[4])}
   {t>=s(11)-.05&&t<s(12)+.6&&cards(t,S,{11:X.cards[11]},[11])}
   {t<s(11)-.05&&countdown(t,S,[6,7,8,9,10])}
  </svg>
  {cap&&!sol&&<Caps W={X.W} t={t}/>}
  {t>=s(15)-.1&&<div style={{position:'absolute',left:0,right:0,top:330,textAlign:'center'}}><span style={{display:'inline-block',background:'#fff',color:N,fontFamily:FONT,fontWeight:700,fontSize:52,padding:'16px 36px',borderRadius:40,border:`6px solid ${N}`,transform:`scale(${PB(t,s(15)-.1,.35)*(1+.04*Math.sin(t*7))})`}}>💬 {X.emo}</span></div>}
 </AbsoluteFill>;
};
const Caps:React.FC<{W:any;t:number}>=({W,t})=>{const w=W.words as {w:string;s:number;e:number}[];let i=w.findIndex(x=>t>=x.s-.05&&t<x.e+.25);if(i<0)return null;
 let a=i;while(a>0&&!/[.?!:]$/.test(w[a-1].w)&&i-a<2)a--;let z=a;while(z<w.length-1&&z-a<3&&!/[.?!:]$/.test(w[z].w))z++;const seg=w.slice(a,z+1);
 return <div style={{position:'absolute',left:60,right:60,top:470,textAlign:'center',fontFamily:FONT,fontWeight:700,fontSize:62,lineHeight:1.1,color:'#fff',WebkitTextStroke:`13px ${N}`,paintOrder:'stroke fill'}}>{seg.map((x,k)=><span key={k} style={{display:'inline-block',margin:'0 .18em',color:a+k===i?Y:'#fff'}}>{x.w.replace(/[¿¡]/g,'')}</span>)}</div>;};
export const MH:React.FC<{lang:'de'|'en'|'es'|'pt'|'fr';cap?:boolean}>=({lang,cap})=><Monty lang={lang} cap={cap}/>;
