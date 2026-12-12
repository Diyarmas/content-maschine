import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,G,cl,eio,PB,FONT,sents,cards,stamp,cam,flash,vign} from './kit';
import {VZ} from './z4voices';
// Zahnrad v4 (Kette 5 Räder / Riemen). Sätze: 0 Frage,1 Rad1 CW,2 Aufbau,3 Kommentar,[10 s],4 Zeit um,5 Lösung:,6 Regel,7 Kette,8 rechte Seite,9 Antwort,10 Hattest du,11 Speichern
const LZ:any={
 de:{q:['HOCH ODER','RUNTER?'],r1:['RAD 1 DREHT','IM UHRZEIGERSINN'],com:['HOCH ODER RUNTER?','AB IN DIE KOMMENTARE!'],up:['ZEIT IST UM!'],sol:'LÖSUNG',ans:['RUNTER!','HOCH!'],save:'DRÜCK AUF SPEICHERN!',q2:['WELCHER EIMER','GEHT HOCH?'],com2:['A ODER B?','AB IN DIE KOMMENTARE!'],bk:'EIMER',r1c:['RAD 1 DREHT','GEGEN DEN UHRZEIGERSINN'],belt:'RIEMEN',xbelt:'GEKREUZTER RIEMEN'},
 en:{q:['UP OR','DOWN?'],r1:['GEAR 1 TURNS','CLOCKWISE'],com:['UP OR DOWN?','COMMENT NOW!'],up:["TIME'S UP!"],sol:'ANSWER',ans:['DOWN!','UP!'],save:'HIT SAVE!',q2:['WHICH BUCKET','GOES UP?'],com2:['A OR B?','COMMENT NOW!'],bk:'BUCKET',r1c:['GEAR 1 TURNS','COUNTERCLOCKWISE'],belt:'BELT',xbelt:'CROSSED BELT'},
 es:{q:['¿SUBE O','BAJA?'],r1:['EL 1 GIRA EN','SENTIDO HORARIO'],com:['¿SUBE O BAJA?','¡A LOS COMENTARIOS!'],up:['¡SE ACABÓ EL TIEMPO!'],sol:'SOLUCIÓN',ans:['¡BAJA!','¡SUBE!'],save:'¡GUÁRDALO!',q2:['¿QUÉ CUBO','SUBE?'],com2:['¿A O B?','¡A LOS COMENTARIOS!'],bk:'CUBO',r1c:['EL 1 GIRA EN','SENTIDO ANTIHORARIO'],belt:'CORREA',xbelt:'CORREA CRUZADA'},
 pt:{q:['SOBE OU','DESCE?'],r1:['A 1 GIRA NO','SENTIDO HORÁRIO'],com:['SOBE OU DESCE?','NOS COMENTÁRIOS!'],up:['ACABOU O TEMPO!'],sol:'SOLUÇÃO',ans:['DESCE!','SOBE!'],save:'GUARDA O VÍDEO!',q2:['QUE BALDE','SOBE?'],com2:['A OU B?','NOS COMENTÁRIOS!'],bk:'BALDE',r1c:['A 1 GIRA NO','SENTIDO ANTI-HORÁRIO'],belt:'CORREIA',xbelt:'CORREIA CRUZADA'},
 fr:{q:['IL MONTE OU','IL DESCEND ?'],r1:["L'ENGRENAGE 1 TOURNE",'DANS LE SENS HORAIRE'],com:['MONTE OU DESCEND ?','EN COMMENTAIRE !'],up:['TEMPS ÉCOULÉ !'],sol:'SOLUTION',ans:['IL DESCEND !','IL MONTE !'],save:'ENREGISTRE-LA !',q2:['QUEL SEAU','MONTE ?'],com2:['A OU B ?','EN COMMENTAIRE !'],bk:'SEAU',r1c:["L'ENGRENAGE 1 TOURNE",'DANS LE SENS ANTIHORAIRE'],belt:'COURROIE',xbelt:'COURROIE CROISÉE'},
};
type Gr={x:number,y:number,r:number,d:number};
const ZV:Record<string,{g:Gr[],belt?:[number,number],cross?:boolean,belts?:[number,number,boolean][],left?:boolean,drop?:number,arrowB?:boolean,bk?:{g:number,left:boolean,down:boolean,l:string,drop:number}[],down:boolean}>={
 zweieimer:{down:false,bk:[{g:2,left:true,down:false,l:'A',drop:230},{g:4,left:false,down:true,l:'B',drop:150}],g:[{x:300,y:620,r:80,d:1},{x:426,y:692,r:75,d:-1},{x:456,y:839,r:85,d:1},{x:592,y:790,r:70,d:-1},{x:722,y:865,r:90,d:1}]},
 zweikreuz:{down:false,left:true,drop:230,belts:[[1,2,true],[2,3,true]],g:[{x:220,y:620,r:85,d:1},{x:295,y:750,r:80,d:-1},{x:560,y:640,r:75,d:1},{x:820,y:780,r:80,d:-1},{x:745,y:910,r:85,d:1}]},
 doppel:{down:true,drop:120,arrowB:true,belts:[[1,2,false],[3,4,true]],g:[{x:230,y:600,r:80,d:1},{x:307,y:716,r:75,d:-1},{x:610,y:650,r:80,d:-1},{x:610,y:800,r:85,d:1},{x:870,y:950,r:75,d:-1},{x:748,y:1020,r:80,d:1}]},
 links:{down:false,left:true,drop:250,g:[{x:787,y:737,r:124,d:-1},{x:666,y:898,r:98,d:1},{x:478,y:1015,r:143,d:-1},{x:290,y:875,r:111,d:1}]},
 riesen:{down:true,g:[{x:215,y:590,r:60,d:1},{x:278,y:674,r:60,d:-1},{x:461,y:788,r:170,d:1},{x:654,y:693,r:60,d:-1},{x:754,y:768,r:80,d:1},{x:778,y:886,r:55,d:-1},{x:847,y:978,r:75,d:1}]},
 sechs:{down:false,g:[{x:290,y:780,r:80,d:1},{x:393,y:867,r:70,d:-1},{x:537,y:814,r:100,d:1},{x:611,y:943,r:65,d:-1},{x:746,y:907,r:90,d:1},{x:796,y:1044,r:72,d:-1}]},
 kreuz:{down:true,belt:[1,2],cross:true,g:[{x:190,y:850,r:95,d:1},{x:323,y:926,r:75,d:-1},{x:650,y:790,r:85,d:1},{x:686,y:925,r:70,d:-1},{x:821,y:974,r:90,d:1}]},
 kette:{down:true,g:[{x:230,y:770,r:90,d:1},{x:340,y:863,r:70,d:-1},{x:509,y:925,r:130,d:1},{x:665,y:835,r:70,d:-1},{x:763,y:952,r:100,d:1}]},
 riemen:{down:false,belt:[1,2],g:[{x:240,y:740,r:90,d:1},{x:372,y:817,r:80,d:-1},{x:700,y:817,r:80,d:-1},{x:768,y:934,r:70,d:1},{x:696,y:1059,r:90,d:-1}]},
};
const COL=['#e76f51','#2a9d8f','#e9c46a','#3d7ea6','#8e6bbf','#d1495b','#66a182'];
const gearPath=(r:number)=>{const n=Math.round(2*Math.PI*r/40);let d='';for(let i=0;i<n*2;i++){const a0=i/(n*2)*Math.PI*2,a1=(i+1)/(n*2)*Math.PI*2,rr=i%2?r*.82:r;d+=(i?'L':'M')+(Math.cos(a0)*rr).toFixed(1)+' '+(Math.sin(a0)*rr).toFixed(1)+'L'+(Math.cos(a1)*rr).toFixed(1)+' '+(Math.sin(a1)*rr).toFixed(1);}return d+'Z';};
const arrow=(x:number,y:number,cw:boolean,sc:number)=><g transform={`translate(${x} ${y}) scale(${sc})`}><rect x={-52} y={-30} width={104} height={56} rx={16} fill={cw?G:R} stroke={N} strokeWidth={5}/><text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={42} fill="#fff">{cw?'↻':'↺'}</text></g>;
const Zahn4:React.FC<{lang:string,v:string}>=({lang,v})=>{
 const f=useCurrentFrame(),t=f/30,X=LZ[lang],V=ZV[v],W=VZ[v+'_'+lang],S=sents(W),s=(k:number)=>S[k].a,e=(k:number)=>S[k].b;const dur=W.duration,gap=W.gap;
 const sol=s(5),run=t>=s(7);const tau=run?t-s(7):0;const r0=V.g[0].r;
 const ang=(g:Gr)=>g.d*tau*45*r0/g.r;
 const last=V.g[V.g.length-1];const rx=V.left?last.x-last.r*.9:last.x+last.r*.9;const by=last.y+(V.drop||150)+(V.down?1:-1)*Math.min(100,tau*28);
 const tl=Math.max(0,Math.min(Math.round(gap[1]-gap[0]),Math.ceil(gap[1]-t-1e-6)));
 const BK=V.bk?V.bk.map(b=>{const G=V.g[b.g];const x=b.left?G.x-G.r*.9:G.x+G.r*.9;return {x,y0:G.y,y:G.y+b.drop+(b.down?1:-1)*Math.min(100,tau*28),l:b.l,down:b.down,left:b.left};}):[{x:rx,y0:last.y,y:by,l:'',down:V.down,left:!!V.left}];const nA=V.g.length;const BL:[number,number,boolean][]=V.belts??(V.belt?[[V.belt[0],V.belt[1],!!V.cross]]:[]);const aAt=(k:number)=>s(7)+k*Math.max(.5,(e(7)-s(7))/nA);
 return <AbsoluteFill style={{background:'#2e2a27'}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
   <defs>
    <linearGradient id="zw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6b4a32"/><stop offset=".55" stopColor="#8a6446"/><stop offset="1" stopColor="#5a3d29"/></linearGradient>
    <linearGradient id="zb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c99a64"/><stop offset="1" stopColor="#9c7140"/></linearGradient>
    <pattern id="zp" width="44" height="44" patternUnits="userSpaceOnUse"><circle cx="22" cy="22" r="5" fill="#6e4e2c" opacity=".55"/></pattern>
    <radialGradient id="zbr" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#fff2b8"/><stop offset=".45" stopColor="#e2b54a"/><stop offset="1" stopColor="#8a6418"/></radialGradient>
    {COL.map((c,i)=><radialGradient key={i} id={'zg'+i} cx=".35" cy=".3" r=".85"><stop offset="0" stopColor="#fff" stopOpacity=".5"/><stop offset=".3" stopColor={c}/><stop offset="1" stopColor={c}/></radialGradient>)}
    <filter id="zds" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur in="SourceAlpha" stdDeviation="8"/><feOffset dx="9" dy="12"/><feComponentTransfer><feFuncA type="linear" slope=".45"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
   </defs>
   <g transform={cam(t,dur,sol,540,950)}>
    <rect width={1080} height={1920} fill="url(#zw)"/>
    {[...Array(9)].map((_,i)=><rect key={i} x={i*124-10} y={0} width={124} height={1600} fill={i%2?'#7d5a3e':'#86603f'} opacity={.5}/>)}
    <rect x={-20} y={1450} width={1120} height={480} fill="#4a2d17"/><rect x={-20} y={1450} width={1120} height={22} fill="#a8703f"/>
    <rect x={90} y={500} width={900} height={850} rx={24} fill="url(#zb)" stroke="#3b2414" strokeWidth={9}/>
    <rect x={108} y={518} width={864} height={814} rx={16} fill="url(#zp)"/>
    {/* Seil + Eimer */}
    {BK.map((b,bi)=><g key={'bk'+bi}><line x1={b.x} y1={b.y0} x2={b.x} y2={b.y} stroke="#d8c3a0" strokeWidth={8}/>
    <g transform={`translate(${b.x} ${b.y})`}><path d="M-34 -6 Q0 -40 34 -6" stroke="#5f6b77" strokeWidth={6} fill="none"/><path d="M-46 0 L46 0 L36 96 L-36 96Z" fill="#9aa7b3" stroke={N} strokeWidth={6}/><line x1={-42} y1={30} x2={42} y2={30} stroke="#5f6b77" strokeWidth={5}/>{b.l&&<text y={78} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={44} fill={N}>{b.l}</text>}</g></g>)}
    {V.g.map((g,i)=><g key={i} transform={`translate(${g.x} ${g.y}) rotate(${ang(g)+i*7})`} filter="url(#zds)"><path d={gearPath(g.r)} fill={`url(#zg${i})`} stroke="#1e1712" strokeWidth={6} strokeLinejoin="round"/><circle r={g.r*.6} fill="none" stroke="#1e1712" strokeWidth={4} opacity={.5}/>{[0,1,2,3,4,5].map(k=><circle key={k} cx={Math.cos(k*Math.PI/3)*g.r*.4} cy={Math.sin(k*Math.PI/3)*g.r*.4} r={g.r*.09} fill="#1e1712" opacity={.5}/>)}</g>)}
    {BL.map(([ia,ib,cr],bi)=>{const A=V.g[ia],B=V.g[ib];const rr=48;const hl=t>=s(2)&&t<e(2)+.5||t>=s(6)&&t<e(6);return <g key={'belt'+bi}>
      {[A,B].map((q,k)=><circle key={k} cx={q.x} cy={q.y} r={rr} fill="#5f6b77" stroke={N} strokeWidth={6}/>)}
      {[-1,1].map(sg=>{const yb=cr?-sg:sg;return <g key={sg}><line x1={A.x} y1={A.y+sg*rr} x2={B.x} y2={B.y+yb*rr} stroke={hl?Y:'#2b2b2b'} strokeWidth={16}/>{run&&<line x1={A.x} y1={A.y+sg*rr} x2={B.x} y2={B.y+yb*rr} stroke="#777" strokeWidth={6} strokeDasharray="20 20" strokeDashoffset={sg*tau*90*A.d}/>}</g>;})}
      <path d={`M${A.x} ${A.y-rr} A${rr} ${rr} 0 0 0 ${A.x} ${A.y+rr}`} fill="none" stroke={hl?Y:'#2b2b2b'} strokeWidth={16}/><path d={`M${B.x} ${B.y-rr} A${rr} ${rr} 0 0 1 ${B.x} ${B.y+rr}`} fill="none" stroke={hl?Y:'#2b2b2b'} strokeWidth={16}/>
      {hl&&<g transform={`translate(${(A.x+B.x)/2} ${bi%2?Math.max(A.y,B.y)+rr+44:Math.min(A.y,B.y)-rr-44})`}><rect x={cr?-190:-110} y={-30} width={cr?380:220} height={60} rx={16} fill={Y} stroke={N} strokeWidth={5}/><text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={cr?30:36} fill={N}>{cr?X.xbelt:X.belt}</text></g>}
    </g>;})}
    {V.g.map((g,i)=><g key={'h'+i}><circle cx={g.x} cy={g.y} r={36} fill="url(#zbr)" stroke="#1e1712" strokeWidth={5}/><text x={g.x} y={g.y+15} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={44} fill={N}>{i+1}</text></g>)}
    {t>=s(1)&&t<s(4)&&arrow(V.g[0].x,V.g[0].y-V.g[0].r-40,V.g[0].d>0,PB(t,s(1),.3))}
    {V.g.map((g,i)=>t>=aAt(i)&&<g key={'a'+i}>{arrow(g.x,g.y-Math.max(g.r*.62,58),g.d>0,PB(t,aAt(i),.3)*.95)}</g>)}
    {t>=s(8)&&(V.bk?BK.map((b,bi)=><g key={'ar'+bi} transform={`translate(${b.left?b.x-75:b.x+75} ${b.y+40}) scale(${PB(t,s(8),.3)})`}><path d={b.down?'M0 -50 L0 40 M-26 14 L0 44 L26 14':'M0 50 L0 -40 M-26 -14 L0 -44 L26 -14'} stroke={Y} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round"/></g>):<g transform={`translate(${V.arrowB?rx-85:V.left?rx-60:rx+60} ${V.arrowB?by+40:last.y+20}) scale(${PB(t,s(8),.3)})`}><path d={V.down?'M0 -50 L0 40 M-26 14 L0 44 L26 14':'M0 50 L0 -40 M-26 -14 L0 -44 L26 -14'} stroke={Y} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round"/></g>)}
   </g>
   {vign}
   {cards(t,S,{0:V.bk?X.q2:X.q,1:V.g[0].d>0?X.r1:X.r1c,3:V.bk?X.com2:X.com,4:X.up},[0])}
   {t>=gap[0]&&t<gap[1]+.2&&<g transform={`translate(540 300) scale(${PB(t,gap[0],.3)})`}><circle r={92} fill="#fff" stroke={N} strokeWidth={8}/><circle r={78} fill="none" stroke={R} strokeWidth={12} strokeDasharray={`${2*Math.PI*78*cl((gap[1]-t)/(gap[1]-gap[0]))} 999`} transform="rotate(-90)"/><text y={38} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={104} fill={N}>{tl}</text></g>}
   {stamp(t,sol,1.0,X.sol)}
   {stamp(t,s(9),Math.max(1.6,s(10)-s(9)+.2),V.bk?`${X.bk} ${(V.bk.find(b=>!b.down)||{l:'?'}).l}!`:X.ans[V.down?0:1],620,110)}
   {t>=s(11)-.1&&<g transform={`translate(540 300) scale(${PB(t,s(11)-.1,.3)})`}><rect x={-330} y={-60} width={660} height={120} rx={60} fill="#e63946" stroke="#fff" strokeWidth={7}/><text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={X.save.length>16?46:54} fill="#fff">{X.save}</text></g>}
   {flash(t,sol)}
  </svg>
 </AbsoluteFill>;
};
export const Z4:React.FC<{lang:string,v:string}>=(p)=><Zahn4 {...p}/>;
