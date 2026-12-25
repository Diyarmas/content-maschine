import React from 'react';
import {useCurrentFrame, AbsoluteFill, Composition, registerRoot, Img, staticFile} from 'remotion';
import {FONT} from './kit';
import {WL,wHead as head,wBack as back,wEase as ease,wCl as cl,wXroom,wStar} from './Wandel';
import {SCN} from './WandelV';
import {aquarium,seastar,STAR_POS} from './Aquarium';
// "Was verändert sich" NEU (22.12., Regel LERNEN.md): objekt-neutrale Stimme aus der Bibliothek,
// kleines Objekt, benachbarter Farbton, Änderung LINEAR von 2,0 s bis kurz vor Ende des Countdowns (>=15 s).
// Sätze: 0 Hook,1 nicht sehen,2 15 s,3 schau hin,[Lücke 15 s],4 Und?,5 gesehen?,6 Lösung:,7 ganz langsam,8 Begriff,9 schick,10 findet er es?
import VDEm from './wvn/v_m_de.json';import VDEf from './wvn/v_f_de.json';
import VEN from './wvn/v_m_en.json';import VES from './wvn/v_m_es.json';import VPT from './wvn/v_m_pt.json';
import VFRm from './wvn/v_m_fr.json';import VFRf from './wvn/v_f_fr.json';
import M3D from './wvn/markt3d.json';
import L3D from './wvn/laden3d.json';
import T3D from './wvn/tal3d.json';
import A3D from './wvn/all3d.json';
import R3D from './wvn/riff3d.json';
import FI from './wvn/fische.json';
import S3D from './wvn/markt4d.json';
// 3D-Weihnachtsmarkt (Blender, produktion/blender/markt.py): Standbild + Tassen-Ausschnitt, der linear eingeblendet wird; Schnee, Dampf, Laternenflackern darueber
const rz=(i:number,k:number)=>{const v=Math.sin(i*12.9898+k*78.233)*43758.5453;return v-Math.floor(v);};
const FL=[...Array(90)].map((_,i)=>{const z=i<46?0:i<76?1:2;return {z,x:rz(i,1)*1120-20,y:rz(i,2)*2000,r:[2.6,4.6,11][z]*(.8+.5*rz(i,3)),v:[62,105,190][z]*(.85+.3*rz(i,4)),d:[14,22,34][z],p:rz(i,5)*6.28,o:[.7,.8,.3][z]};});
const markt3=(t:number,_c:string,_u=0,ph=false)=>ph?<image href={(M3D as any).phone} x={0} y={0} width={1080} height={1920}/>:<g>
 <defs><radialGradient id="lat"><stop offset="0" stopColor="#ffb65a" stopOpacity={.55}/><stop offset="1" stopColor="#ffb65a" stopOpacity={0}/></radialGradient><linearGradient id="ob" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#0b1130" stopOpacity={.88}/><stop offset=".62" stopColor="#0b1130" stopOpacity={.5}/><stop offset="1" stopColor="#0b1130" stopOpacity={0}/></linearGradient><linearGradient id="un" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#0b1130" stopOpacity={0}/><stop offset=".5" stopColor="#0b1130" stopOpacity={.42}/><stop offset="1" stopColor="#0b1130" stopOpacity={.75}/></linearGradient><filter id="df" x="-100%" y="-50%" width="300%" height="200%"><feGaussianBlur stdDeviation="9"/></filter><filter id="sf"><feGaussianBlur stdDeviation="2.6"/></filter></defs>
 <circle cx={(M3D as any).lat[0]} cy={(M3D as any).lat[1]} r={120} fill="url(#lat)" opacity={.55+.16*Math.sin(t*7.3)+.1*Math.sin(t*13.1+1)}/>
 <g filter="url(#df)">{(M3D as any).tassen.map(([x,y]:number[],i:number)=>[0,1,2].map(k=>{const q=((t*.24+k/3+i*.17)%1);return <ellipse key={i+'-'+k} cx={x+Math.sin(q*5+i*2+k)*9} cy={y-8-q*88} rx={8+q*13} ry={13+q*14} fill="#fff" opacity={.24*Math.sin(Math.PI*q)}/>;}))}</g>
 {[0,1,2].map(z=><g key={z} filter={z===2?'url(#sf)':undefined}>{FL.filter(f=>f.z===z).map((f,i)=><circle key={i} cx={f.x+Math.sin(t*.8+f.p)*f.d} cy={((f.y+t*f.v)%2000)-40} r={f.r} fill="#fff" opacity={f.o}/>)}</g>)}
 <rect x={0} y={0} width={1080} height={520} fill="url(#ob)"/><rect x={0} y={1420} width={1080} height={500} fill="url(#un)"/></g>;
// 3D-Bonbonladen (Blender, produktion/blender/laden.py): Seifenblasen und Glitzern darueber, Creme des 2. Cupcakes rosa -> lila
const SB=[...Array(15)].map((_,i)=>({x:rz(i,11)*1080,y:rz(i,12)*2100,r:14+rz(i,13)*34,v:38+rz(i,14)*46,p:rz(i,15)*6.28}));
const GZ=[[172,772],[316,846],[455,766],[598,848],[742,764],[905,850],[540,512],[120,1010],[905,1085],[506,1428]];
const laden3=(t:number,_c:string,_u=0,ph=false)=>ph?<image href={(L3D as any).phone} x={0} y={0} width={1080} height={1920}/>:<g>
 <defs><radialGradient id="bl" cx=".35" cy=".3" r=".75"><stop offset="0" stopColor="#fff" stopOpacity={.55}/><stop offset=".25" stopColor="#fff" stopOpacity={.08}/><stop offset=".8" stopColor="#bfe9ff" stopOpacity={.1}/><stop offset="1" stopColor="#fff" stopOpacity={.6}/></radialGradient><linearGradient id="ob2" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#3a1230" stopOpacity={.62}/><stop offset=".6" stopColor="#3a1230" stopOpacity={.3}/><stop offset="1" stopColor="#3a1230" stopOpacity={0}/></linearGradient><linearGradient id="un2" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#3a1230" stopOpacity={0}/><stop offset="1" stopColor="#3a1230" stopOpacity={.6}/></linearGradient></defs>
 {GZ.map(([x,y],i)=>{const q=Math.max(0,Math.sin(t*1.5+i*2.4))**6;return <path key={i} transform={`translate(${x} ${y}) scale(${q}) rotate(${t*25+i*20})`} d="M0 -17 Q2 -2 17 0 Q2 2 0 17 Q-2 2 -17 0 Q-2 -2 0 -17Z" fill="#fff" opacity={.9}/>;})}
 {SB.map((b,i)=>{const x=b.x+Math.sin(t*.7+b.p)*30,y=2010-((b.y+t*b.v)%2100);return <g key={i} transform={`translate(${x} ${y})`} opacity={.85}><circle r={b.r} fill="url(#bl)" stroke="#fff" strokeOpacity={.55} strokeWidth={1.6}/><ellipse cx={-b.r*.38} cy={-b.r*.45} rx={b.r*.2} ry={b.r*.11} transform={`rotate(-38 ${-b.r*.38} ${-b.r*.45})`} fill="#fff" opacity={.9}/></g>;})}
 <rect x={0} y={0} width={1080} height={560} fill="url(#ob2)"/><rect x={0} y={1480} width={1080} height={440} fill="url(#un2)"/></g>;
// 3D-Ballontal (Blender, produktion/blender/ballone.py tal): Voegel darueber, gestreifter Ballon rosa -> lila
const VG=[...Array(8)].map((_,i)=>({x:(i*173)%1080,y:430+(i*97)%360,v:40+(i*31)%38,p:i*1.7}));
const tal3=(t:number,_c:string,_u=0,ph=false)=>ph?<image href={(T3D as any).phone} x={0} y={0} width={1080} height={1920}/>:<g>
 <defs><linearGradient id="ob3" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#0c2a5a" stopOpacity={.6}/><stop offset=".6" stopColor="#0c2a5a" stopOpacity={.28}/><stop offset="1" stopColor="#0c2a5a" stopOpacity={0}/></linearGradient></defs>
 {VG.map((b,i)=>{const x=(b.x+b.v*t)%1240-80,y=b.y+Math.sin(t*1.4+b.p)*12,f=Math.sin(t*9+b.p)*9;return <path key={i} d={`M${x-20} ${y-f}Q${x-9} ${y-6-f*.3} ${x} ${y}Q${x+9} ${y-6-f*.3} ${x+20} ${y-f}`} fill="none" stroke="#22365f" strokeOpacity={.7} strokeWidth={5} strokeLinecap="round"/>;})}
 <rect x={0} y={0} width={1080} height={520} fill="url(#ob3)"/></g>;
// 3D-Weltall (Blender ufo.py all): Funkelsterne, Sternschnuppen; Alien im weissen UFO gruen -> blau
const FS=[...Array(26)].map((_,i)=>({x:(i*211+37)%1080,y:(i*127)%1000,p:i*1.9,r:7+(i*5)%9}));
const all3=(t:number,_c:string,_u=0,ph=false)=>ph?<image href={(A3D as any).phone} x={0} y={0} width={1080} height={1920}/>:<g>
 <defs><linearGradient id="ob4" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#050a26" stopOpacity={.6}/><stop offset="1" stopColor="#050a26" stopOpacity={0}/></linearGradient><linearGradient id="un4" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#0a0f30" stopOpacity={0}/><stop offset="1" stopColor="#0a0f30" stopOpacity={.55}/></linearGradient></defs>
 {FS.map((b,i)=>{const q=Math.max(0,Math.sin(t*1.7+b.p))**4;return <path key={i} transform={`translate(${b.x} ${b.y}) scale(${q*b.r/12})`} d="M0 -14 Q1.5 -1.5 14 0 Q1.5 1.5 0 14 Q-1.5 1.5 -14 0 Q-1.5 -1.5 0 -14Z" fill="#fff" opacity={.9}/>;})}
 {[0,1,2].map(i=>{const u=((t+i*2.3)%6.9)/.9;if(u>1)return null;const x=[80,620,300][i]+u*420,y=[60,300,20][i]+u*150;return <line key={i} x1={x-110*(1-Math.abs(u-.5))} y1={y-39*(1-Math.abs(u-.5))} x2={x} y2={y} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={Math.sin(Math.PI*u)*.85}/>;})}
 <rect x={0} y={0} width={1080} height={480} fill="url(#ob4)"/><rect x={0} y={1480} width={1080} height={440} fill="url(#un4)"/></g>;
// 3D-Riff (Blender riff.py rv): schwimmende Fische + Blasen; gelbe Koralle links vorn gelb -> gruen
const FW=[{i:0,x:200,y:620,v:92,s:1.0},{i:3,x:860,y:760,v:-70,s:.8},{i:1,x:520,y:940,v:58,s:.75},{i:2,x:60,y:1090,v:80,s:.7},{i:6,x:980,y:520,v:-96,s:.85},{i:5,x:700,y:1130,v:-54,s:.72},{i:8,x:360,y:460,v:64,s:.78},{i:4,x:760,y:880,v:104,s:.66}];
const riff3=(t:number,_c:string,_u=0,ph=false)=>ph?<image href={(R3D as any).phone} x={0} y={0} width={1080} height={1920}/>:<g>
 <defs><linearGradient id="ob5" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#042a48" stopOpacity={.62}/><stop offset="1" stopColor="#042a48" stopOpacity={0}/></linearGradient><linearGradient id="st5" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity={.22}/><stop offset="1" stopColor="#fff" stopOpacity={0}/></linearGradient></defs>
 {[120,420,700,930].map((x,i)=><path key={i} d={`M${x+Math.sin(t*.5+i)*26} -20 L${x+90+Math.sin(t*.5+i)*26} -20 L${x+230+Math.sin(t*.4+i*2)*50} 1250 L${x-40+Math.sin(t*.4+i*2)*50} 1250Z`} fill="url(#st5)" opacity={.55+.3*Math.sin(t*.8+i*2)}/>)}
 {FW.map((b,k)=>{const L=1440,x=(((b.x+b.v*t+180)%L)+L)%L-180,y=b.y+Math.sin(t*1.5+k*2)*16;return <g key={k} transform={`translate(${x} ${y}) rotate(${Math.sin(t*1.5+k*2+1.2)*4}) scale(${b.v<0?-b.s:b.s} ${b.s})`}><image href={(FI as any)['i'+b.i]} x={-150} y={-131} width={300} height={262}/></g>;})}
 {[...Array(12)].map((_,i)=>{const x=(i*263+90)%1080,v=60+(i*37)%50,y=1500-((t*v+i*211)%1500),r=6+(i*7)%13;return <g key={i} transform={`translate(${x+Math.sin(t*2+i)*12} ${y})`}><circle r={r} fill="#fff" fillOpacity={.16} stroke="#fff" strokeOpacity={.7} strokeWidth={2}/><circle cx={-r*.35} cy={-r*.35} r={r*.22} fill="#fff" opacity={.9}/></g>;})}
 <rect x={0} y={0} width={1080} height={500} fill="url(#ob5)"/></g>;
const O='#ff8a1f',W='#ffffff',NAVY='#1d2540';
const hsl=(h0:number,h1:number,s0:number,s1:number,l0:number,l1:number)=>(u:number)=>{u=cl(u);const h=h0+(h1-h0)*u;return `hsl(${((h%360)+360)%360},${s0+(s1-s0)*u}%,${l0+(l1-l0)*u}%)`;};
const PRE:any={de:['VORHER: ','JETZT: '],en:['BEFORE: ','NOW: '],es:['ANTES: ','AHORA: '],pt:['ANTES: ','AGORA: '],fr:['AVANT\u00a0: ','APRÈS\u00a0: ']};
const BASE:any={de:WL.kde,en:WL.ken,es:WL.kes,pt:WL.kpt,fr:WL.kfr};
const SC:any={
 aqua:{room:aquarium,col:hsl(350,378,70,75,65,63),zoom:(c:string)=>seastar(0,0,c,3.4,-12),pos:STAR_POS,g:{de:'m',fr:'f'},
  h0:{de:[['DIESES',0],['AQUARIUM',0],['VERÄNDERT SICH',1]],en:[['SOMETHING IN',0],['THIS AQUARIUM',0],['IS CHANGING',1]],es:[['ALGO EN ESTE',0],['ACUARIO',0],['ESTÁ CAMBIANDO',1]],pt:[['ALGO NESTE',0],['AQUÁRIO',0],['ESTÁ A MUDAR',1]],fr:[['QUELQUE CHOSE',0],['CHANGE DANS',0],['CET AQUARIUM',1]]},
  nm:{de:['PINK','ORANGE'],en:['PINK','ORANGE'],es:['ROSA','NARANJA'],pt:['ROSA','LARANJA'],fr:['ROSE','ORANGE']},bg:'#0a3f66'},
 markt:{room:SCN.markt.room,col:hsl(28,8,70,68,56,52),zoom:SCN.markt.zoom,pos:{x:420,y:955,r:78},g:{de:'f',fr:'f'},
  h0:{de:WL.marktde.h0,en:WL.markten.h0,es:WL.marktes.h0,pt:WL.marktpt.h0,fr:WL.marktfr.h0},
  nm:{de:['ORANGE','ROT'],en:['ORANGE','RED'],es:['NARANJA','ROJA'],pt:['LARANJA','VERMELHA'],fr:['ORANGE','ROUGE']},bg:'#1f2f5c'},
 markt3:{room:markt3,full:true,col:hsl(28,8,70,68,56,52),tile:(v:number)=><g><clipPath id={'tk'+v}><rect x={-226} y={-256} width={452} height={472} rx={26}/></clipPath><image href={(M3D as any)[v?'k1':'k0']} x={-236} y={-256} width={472} height={472} clipPath={`url(#tk${v})`} preserveAspectRatio="xMidYMid slice"/></g>,pos:{x:(M3D as any).pos[0],y:(M3D as any).pos[1],r:80},g:{de:'f',fr:'f'},
  h0:{de:WL.marktde.h0,en:WL.markten.h0,es:WL.marktes.h0,pt:WL.marktpt.h0,fr:WL.marktfr.h0},
  nm:{de:['ORANGE','ROT'],en:['ORANGE','RED'],es:['NARANJA','ROJA'],pt:['LARANJA','VERMELHA'],fr:['ORANGE','ROUGE']},bg:'#2a1a12'},
 markt4:{room:markt3,full:true,D:S3D,dir:'markt4d',ziel:'schal.png',col:hsl(173,214,70,62,36,48),tile:(v:number)=><g><clipPath id={'ts'+v}><rect x={-226} y={-256} width={452} height={472} rx={26}/></clipPath><image href={(S3D as any)[v?'k1':'k0']} x={-236} y={-256} width={472} height={472} clipPath={`url(#ts${v})`} preserveAspectRatio="xMidYMid slice"/></g>,pos:{x:(S3D as any).pos[0],y:(S3D as any).pos[1],r:120},g:{de:'m',fr:'f'},
  h0:{de:WL.marktde.h0,en:WL.markten.h0,es:WL.marktes.h0,pt:WL.marktpt.h0,fr:WL.marktfr.h0},
  nm:{de:['GRÜN','BLAU'],en:['GREEN','BLUE'],es:['VERDE','AZUL'],pt:['VERDE','AZUL'],fr:['VERTE','BLEUE']},bg:'#2a1a12'},
 laden3:{room:laden3,full:true,D:L3D,dir:'laden3d',ziel:'creme.png',col:hsl(345,287,80,62,72,66),tile:(v:number)=><g><clipPath id={'tl'+v}><rect x={-226} y={-256} width={452} height={472} rx={26}/></clipPath><image href={(L3D as any)[v?'k1':'k0']} x={-236} y={-256} width={472} height={472} clipPath={`url(#tl${v})`} preserveAspectRatio="xMidYMid slice"/></g>,pos:{x:(L3D as any).pos[0],y:(L3D as any).pos[1],r:92},g:{de:'m',fr:'m'},
  h0:{de:[['DIESER',0],['BONBONLADEN',0],['VERÄNDERT SICH',1]],en:[['SOMETHING IN',0],['THIS CANDY SHOP',0],['IS CHANGING',1]],es:[['ALGO EN ESTA',0],['TIENDA DE DULCES',0],['ESTÁ CAMBIANDO',1]],pt:[['ALGO NESTA',0],['LOJA DE DOCES',0],['ESTÁ A MUDAR',1]],fr:[['QUELQUE CHOSE',0],['CHANGE DANS',0],['CETTE CONFISERIE',1]]},
  nm:{de:['ROSA','LILA'],en:['PINK','PURPLE'],es:['ROSA','MORADO'],pt:['ROSA','ROXO'],fr:['ROSE','VIOLET']},bg:'#f7b9c6'},
 tal3:{room:tal3,full:true,D:T3D,dir:'tal3d',ziel:'ballon.png',col:hsl(331,277,100,78,73,64),tile:(v:number)=><g><clipPath id={'tb'+v}><rect x={-226} y={-256} width={452} height={472} rx={26}/></clipPath><image href={(T3D as any)[v?'k1':'k0']} x={-236} y={-256} width={472} height={472} clipPath={`url(#tb${v})`} preserveAspectRatio="xMidYMid slice"/></g>,pos:{x:(T3D as any).pos[0],y:(T3D as any).pos[1],r:112},g:{de:'m',fr:'m'},
  h0:{de:[['DIESES',0],['BALLONTAL',0],['VERÄNDERT SICH',1]],en:[['SOMETHING IN',0],['THIS VALLEY',0],['IS CHANGING',1]],es:[['ALGO EN',0],['ESTE VALLE',0],['ESTÁ CAMBIANDO',1]],pt:[['ALGO NESTE',0],['VALE',0],['ESTÁ A MUDAR',1]],fr:[['QUELQUE CHOSE',0],['CHANGE DANS',0],['CETTE VALLÉE',1]]},
  nm:{de:['ROSA','LILA'],en:['PINK','PURPLE'],es:['ROSA','MORADO'],pt:['ROSA','ROXO'],fr:['ROSE','VIOLET']},bg:'#bfe0f5'},
 all3:{room:all3,full:true,D:A3D,dir:'all3d',ziel:'alien.png',col:hsl(110,196,60,78,62,60),tile:(v:number)=><g><clipPath id={'ta'+v}><rect x={-226} y={-256} width={452} height={472} rx={26}/></clipPath><image href={(A3D as any)[v?'k1':'k0']} x={-236} y={-256} width={472} height={472} clipPath={`url(#ta${v})`} preserveAspectRatio="xMidYMid slice"/></g>,pos:{x:(A3D as any).pos[0],y:(A3D as any).pos[1],r:104},g:{de:'m',fr:'m'},
  h0:{de:[['DIESES',0],['WELTALL',0],['VERÄNDERT SICH',1]],en:[['SOMETHING IN',0],['THIS GALAXY',0],['IS CHANGING',1]],es:[['ALGO EN',0],['ESTA GALAXIA',0],['ESTÁ CAMBIANDO',1]],pt:[['ALGO NESTA',0],['GALÁXIA',0],['ESTÁ A MUDAR',1]],fr:[['QUELQUE CHOSE',0],['CHANGE DANS',0],['CETTE GALAXIE',1]]},
  nm:{de:['GRÜN','BLAU'],en:['GREEN','BLUE'],es:['VERDE','AZUL'],pt:['VERDE','AZUL'],fr:['VERT','BLEU']},bg:'#141a4a'},
 riff3:{room:riff3,full:true,D:R3D,dir:'riff3d',ziel:'koralle.png',col:hsl(46,112,92,58,58,54),tile:(v:number)=><g><clipPath id={'tr'+v}><rect x={-226} y={-256} width={452} height={472} rx={26}/></clipPath><image href={(R3D as any)[v?'k1':'k0']} x={-236} y={-256} width={472} height={472} clipPath={`url(#tr${v})`} preserveAspectRatio="xMidYMid slice"/></g>,pos:{x:(R3D as any).pos[0],y:(R3D as any).pos[1],r:112},g:{de:'f',fr:'m'},
  h0:{de:[['DIESES',0],['RIFF',0],['VERÄNDERT SICH',1]],en:[['SOMETHING IN',0],['THIS REEF',0],['IS CHANGING',1]],es:[['ALGO EN ESTE',0],['ARRECIFE',0],['ESTÁ CAMBIANDO',1]],pt:[['ALGO NESTE',0],['RECIFE',0],['ESTÁ A MUDAR',1]],fr:[['QUELQUE CHOSE',0],['CHANGE DANS',0],['CE RÉCIF',1]]},
  nm:{de:['GELB','GRÜN'],en:['YELLOW','GREEN'],es:['AMARILLO','VERDE'],pt:['AMARELO','VERDE'],fr:['JAUNE','VERT']},bg:'#0f7fb0'},
 kinder:{room:SCN.kinder.room,col:hsl(130,160,50,52,48,50),zoom:SCN.kinder.zoom,pos:{x:405,y:990,r:90},g:{de:'m',fr:'m'},
  h0:{de:WL.kinderde.h0,en:WL.kinderen.h0,es:WL.kinderes.h0,pt:WL.kinderpt.h0,fr:WL.kinderfr.h0},
  nm:{de:['GRÜN','TÜRKIS'],en:['GREEN','TEAL'],es:['VERDE','TURQUESA'],pt:['VERDE','TURQUESA'],fr:['VERT','TURQUOISE']},bg:'#fdf0c4'},
 xmas:{room:wXroom,col:hsl(45,28,85,85,55,55),zoom:(c:string)=>wStar(0,0,c,3.2),pos:{x:850,y:712,r:78},g:{de:'m',fr:'f'},
  h0:{de:WL.xde.h0,en:WL.xen.h0,es:WL.xes.h0,pt:WL.xpt.h0,fr:[['CETTE PIÈCE',0],['DE NOËL',0],['CHANGE',1]]},
  nm:{de:['GOLD','ORANGE'],en:['GOLD','ORANGE'],es:['DORADA','NARANJA'],pt:['DOURADA','LARANJA'],fr:['DORÉE','ORANGE']},bg:'#efdcb8'},
};
const VOI=(l:string,g:string)=>l==='de'?(g==='f'?VDEf:VDEm):l==='fr'?(g==='f'?VFRf:VFRm):({en:VEN,es:VES,pt:VPT} as any)[l];
type Wd={w:string;s:number;e:number};
const sentsW=(V:any)=>{const S:Wd[][]=[];let cur:Wd[]=[];for(const x of V.words){cur.push(x);if(/[.?!:]$/.test(x.w)){S.push(cur);cur=[];}}return S;};
export const T0=2.0; // Änderung startet bei 2,0 s
const WN:React.FC<{k:string}>=({k})=>{
 const [sc,l]=k.split('_');const S=SC[sc],B=BASE[l];const V:any=VOI(l,S.g[l]||'m');
 const f=useCurrentFrame(),t=f/30;const SW=sentsW(V);const s=(i:number)=>SW[i][0].s;
 const g0=V.gap[0],g1=V.gap[1];const T1=g1-.3;const u=cl((t-T0)/(T1-T0));const col=S.col(u);
 const scene=t<s(4)-.1?'A':t<s(9)-.1?'B':'F';
 const cur=SW.findIndex((ws,i)=>t>=ws[0].s-.05&&t<=(SW[i+1]?SW[i+1][0].s-.05:ws[ws.length-1].e+.6));
 const cap=()=>{if(cur<0||(t>g0-.2&&t<g1+.2))return null;const ws=SW[cur];const lines:Wd[][]=[[]];let n=0;for(const w of ws){if(n+w.w.length>20&&lines[lines.length-1].length){lines.push([]);n=0;}lines[lines.length-1].push(w);n+=w.w.length+1;}
  return <g>{lines.map((ln,i)=><text key={i} x={540} y={1660-(S.full?Math.max(0,lines.length-2)*78:0)+i*78} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={62} stroke={NAVY} strokeWidth={14} paintOrder="stroke" strokeLinejoin="round">{ln.map((w,j)=><tspan key={j} fill={t>=w.s-.03&&t<=w.e+.12?O:W}>{(j?' ':'')+w.w}</tspan>)}</text>)}</g>};
 const P=S.pos;const lab=(v:number)=>PRE[l][v]+S.nm[l][v];
 return <AbsoluteFill style={{background:NAVY}}>
  {S.full&&(()=>{const D:any=S.D||M3D,dir=S.dir||'markt3d',b=D.box;return <div style={{opacity:scene==='F'?0:1}}><Img src={staticFile(dir+'/voll.jpg')} style={{position:'absolute',left:0,top:0,width:1080,height:1920}}/><Img src={staticFile(dir+'/'+(S.ziel||'tasse.png'))} style={{position:'absolute',left:b[0],top:b[1],width:b[2],height:b[3],opacity:u}}/></div>;})()}
  <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{position:'absolute',left:0,top:0}}>
   <defs><mask id="hole"><rect width={1080} height={1920} fill="#fff"/><circle cx={P.x} cy={P.y} r={P.r*1.15} fill="#000"/></mask></defs>
   {scene!=='F'&&S.room(t,col)}
   {scene==='A'&&<g>
     {t<s(1)-.05&&head(S.h0[l],140,84,back(t/.35))}
     {t>=s(1)-.05&&t<g0&&head(B.h1,130,82,back((t-s(1))/.35))}
     {t>=s(2)-.05&&t<g0&&<g transform={`translate(540 ${B.h1.length>2?420:330}) scale(${back((t-s(2))/.3)})`}><rect x={-190} y={-44} width={380} height={88} rx={44} fill={O} stroke={NAVY} strokeWidth={7}/><text x={0} y={18} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={50} fill={W}>{`15 ${B.sek}`}</text></g>}
     {t>=g0&&t<g1&&(()=>{const left=Math.max(1,Math.ceil(g1-t));const k=cl((t-g0)/(g1-g0));const C=2*Math.PI*120;
       return <g><g transform="translate(540 200)"><circle r={150} fill={NAVY} opacity={.92}/><circle r={120} fill="none" stroke="#2c3656" strokeWidth={22}/><circle r={120} fill="none" stroke={k>.8?'#e4572e':O} strokeWidth={22} strokeDasharray={`${C*(1-k)} ${C}`} transform="rotate(-90)" strokeLinecap="round"/>
        <text x={0} y={46} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={140} fill={W}>{left}</text></g>
        <g transform="translate(540 1660)"><rect x={-430} y={-80} width={860} height={160} rx={30} fill={W} stroke={NAVY} strokeWidth={7}/><text x={0} y={-12} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={44} fill={NAVY}>{B.badge[0]}</text><text x={0} y={46} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={48} fill={O}>{B.badge[1]}</text></g></g>})()}
     {t>=g1&&head(B.h4,150,92)}
   </g>}
   {scene==='B'&&(()=>{const spot=t>=s(6)-.05;const tiles=t>=s(7)-.05;return <g>
     <rect width={1080} height={1920} fill="#0b1024" opacity={tiles?.8:.62} mask={spot&&!tiles?'url(#hole)':undefined}/>
     {spot&&!tiles&&<circle cx={P.x} cy={P.y} r={P.r*1.15*(1+.08*Math.sin((t-s(6))*8))} fill="none" stroke={O} strokeWidth={12} opacity={ease((t-s(6))/.25)}/>}
     {t<s(8)-.05?head(B.h4,150,92):head(B.h9,150,92,back((t-s(8))/.35))}
     {tiles&&[[290,0],[790,1]].map(([x,v],i)=>{const p=back((t-s(7)-i*.45)/.35);return <g key={i} transform={`translate(${x} 860) scale(${p})`}>
       <rect x={-230} y={-260} width={460} height={480} rx={30} fill={S.bg} stroke={W} strokeWidth={8}/>{S.tile?S.tile(v):S.zoom(S.col(v))}
       <g transform="translate(0 290)"><rect x={-215} y={-44} width={430} height={88} rx={22} fill={NAVY} stroke={W} strokeWidth={6}/><text x={0} y={17} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={Math.min(44,380/(lab(v).length*.58))} fill={W}>{lab(v)}</text></g></g>})}
     {tiles&&t>=s(7)+.5&&<path d="M505 860 L575 860 M555 835 L580 860 L555 885" stroke={W} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={ease((t-s(7)-.5)/.3)}/>}
     {tiles&&t>=s(7)+.9&&<g transform={`translate(540 1300) scale(${back((t-s(7)-.9)/.35)})`}><defs><linearGradient id="gr" x1="0" x2="1"><stop offset="0" stopColor={S.col(0)}/><stop offset=".5" stopColor={S.col(.5)}/><stop offset="1" stopColor={S.col(1)}/></linearGradient></defs>
       <rect x={-440} y={-50} width={880} height={100} rx={50} fill="url(#gr)" stroke={W} strokeWidth={6}/><text x={0} y={17} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={44} fill={W} stroke={NAVY} strokeWidth={10} paintOrder="stroke">{B.bar.split('·')[1].trim()}</text></g>}
   </g>})()}
   {scene==='F'&&<g>{head(B.h17,200,92,back((t-s(9))/.35))}
     <g transform="translate(540 1080)"><rect x={-250} y={-500} width={500} height={960} rx={60} fill="#11162b" stroke={W} strokeWidth={10}/><rect x={-60} y={-480} width={120} height={22} rx={11} fill="#2c3352"/>
      <clipPath id="ph"><rect x={-232} y={-440} width={464} height={880} rx={30}/></clipPath><g clipPath="url(#ph)"><g transform="scale(.42) translate(-540 -960)"><rect x={0} y={400} width={1080} height={1120} fill={S.bg}/>{S.room(t,S.col(0),0,true)}</g></g>
      <g transform={`translate(${200+120*ease((t-s(9)-.4)/.8)} ${-430-160*ease((t-s(9)-.4)/.8)}) rotate(-20) scale(1.3)`}><path d="M-60 0 L60 -40 L20 50 L5 10Z" fill={O} stroke={W} strokeWidth={5} strokeLinejoin="round"/></g>
      {t>=s(10)-.05&&<g transform={`translate(0 540) scale(${back((t-s(10))/.35)})`}><rect x={-130} y={-46} width={260} height={92} rx={46} fill={O} stroke={W} strokeWidth={6}/><text x={0} y={18} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={50} fill={W}>{B.pill}</text></g>}</g>
     {t>=s(10)&&<text x={540} y={1790} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={64} fill={W}>{B.find}</text>}
   </g>}
   {scene!=='F'&&cap()}
  </svg>
  {S.full&&<Img src={staticFile(`marke/${l}_96.png`)} style={{position:'absolute',left:40,top:1800}}/>}
 </AbsoluteFill>;
};
const KEYS=['aqua','markt','markt3','markt4','laden3','tal3','all3','riff3','kinder','xmas'].flatMap(a=>['de','en','es','pt','fr'].map(b=>a+'_'+b));
const Root:React.FC=()=><>{KEYS.map(k=>{const [sc,l]=k.split('_');const V:any=VOI(l,SC[sc].g[l]||'m');return <Composition key={k} id={`WN${sc}${l.toUpperCase()}`} component={WN as any} defaultProps={{k}} durationInFrames={Math.ceil((V.duration+0.8)*30)} fps={30} width={1080} height={1920}/>})}</>;
registerRoot(Root);
