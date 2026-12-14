import React from 'react';
import {useCurrentFrame, AbsoluteFill, Img, staticFile} from 'remotion';
import {FONT} from './kit';
import PDE from './w_promo_de.json';
import PES from './w_promo_es.json';
import PEN from './w_promo_en.json';
const T:any={de:{W:PDE,top:'NEU: DAS KNOBELZEIT-BUCH',c1:'67 KRIMI- & LOGIKRÄTSEL',c2:'+ DER GROSSE MEISTERFALL',c3:'2 TIPPS PRO RÄTSEL · PUNKTESYSTEM',c4:'DETEKTIV-URKUNDE',c5:'DAS PERFEKTE WEIHNACHTSGESCHENK 🎄',c6:'JETZT AUF AMAZON',c7:'LINK IM PROFIL'},
 en:{W:PEN,dir:'book_en',topSize:64,top:'THE RIDDLE TIME BOOK',c1:'67 MYSTERY & LOGIC RIDDLES',s1:44,c2:'+ THE GRAND MASTER CASE',c3:'2 CLUES PER CASE · POINTS SYSTEM',s3:40,c4:'DETECTIVE CERTIFICATE',c5:'THE PERFECT CHRISTMAS GIFT 🎄',s5:42,c6:'NOW ON AMAZON',c7:'LINK IN THE DESCRIPTION',s7:50},
 es:{W:PES,dir:'book_es',topSize:58,top:'EL LIBRO HORA DE ACERTIJOS',c1:'67 ENIGMAS POLICIACOS Y DE LÓGICA',s1:38,c2:'+ EL GRAN CASO FINAL',c3:'2 PISTAS POR CASO · SISTEMA DE PUNTOS',s3:36,c4:'CERTIFICADO DE DETECTIVE',c5:'EL REGALO PERFECTO PARA NAVIDAD 🎄',s5:38,c6:'YA EN AMAZON',c7:'ENLACE EN LA DESCRIPCIÓN',s7:50}};
const cl=(x:number)=>Math.max(0,Math.min(1,x));
const eio=(x:number)=>{x=cl(x);return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2};
const back=(x:number)=>{x=cl(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
type Wd={w:string;s:number;e:number};
const sentsW=(Wj:any)=>{const S:Wd[][]=[];let cur:Wd[]=[];for(const x of Wj.words){cur.push(x);if(/[.?!:]$/.test(x.w)){S.push(cur);cur=[];}}return S;};
const PW=470,PH=679;
let DIR='book';
const pg=(n:number)=>staticFile(`${DIR}/p${n}.png`);
const fr=()=>staticFile(`${DIR}/front.png`);
const face=(src:string,extra:any={})=><Img src={src} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',backfaceVisibility:'hidden',...extra}}/>;
const chip=(txt:string,y:number,p:number,bg='#ffc93c',fg='#1d2540',size=50)=><div style={{position:'absolute',left:0,right:0,top:y,display:'flex',justifyContent:'center',transform:`scale(${p})`}}>
 <div style={{background:bg,color:fg,fontFamily:FONT,fontWeight:700,fontSize:size,padding:'14px 34px',borderRadius:60,border:'6px solid #1d2540',whiteSpace:'nowrap'}}>{txt}</div></div>;
const BookPromo:React.FC<{lang:string}>=({lang})=>{
 const f=useCurrentFrame(),t=f/30,c=T[lang];DIR=c.dir||'book';const SW=sentsW(c.W);const s=(k:number)=>SW[k][0].s;const dur=(c.W as any).duration;
 // Druckbogen-Folge und Blätter-Zeiten
 const spreads:[number,number][]=[[6,7],[9,10],[15,16],[25,26],[33,34],[91,92],[96,97],[114,115]];
 const flips=[s(1)+.3,s(1)+1.6,s(1)+2.9,s(1)+4.1,s(3)-.2,s(4)-.1,s(4)+2.0];// Übergang spreads[i]->spreads[i+1]
 const openA=s(1)-.4,openD=.8;// Cover klappt auf
 const urk=s(5)-.15, closeT=s(6)-.2;
 let idx=0;flips.forEach((ft,i)=>{if(t>=ft+.7)idx=i+1});
 const flipping=flips.findIndex(ft=>t>=ft&&t<ft+.7);
 const cur=spreads[idx],nxt=flipping>=0?spreads[flipping+1]:null;const fu=flipping>=0?eio((t-flips[flipping])/.7):0;
 const isOpen=t>=openA&&t<urk;const coverOpen=eio((t-openA)/openD);
 // Kamera: leichtes Schweben
 const tilt=Math.sin(t*.6)*3, bob=Math.sin(t*1.1)*8;
 const showCover=t<openA+openD||t>=closeT;
 const bookY=1020+bob;
 const sc=t<1.2?.75+.25*eio(t/1.2):1;
 const cap=(()=>{const k=SW.findIndex((ws,i)=>t>=ws[0].s-.05&&t<(SW[i+1]?SW[i+1][0].s-.05:ws[ws.length-1].e+1));if(k<0)return null;return SW[k]})();
 return <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 45%, #5a3a26 0%, #2c1c14 55%, #140c08 100%)'}}>
  {[...Array(40)].map((_,i)=>{const x=(i*263)%1080,y=((i*181)+t*(20+i%5*8))%1920;return <div key={i} style={{position:'absolute',left:x,top:y,width:6+(i%3)*3,height:6+(i%3)*3,borderRadius:10,background:'#ffd98a',opacity:.25+.2*Math.sin(t*2+i)}}/>})}
  <div style={{position:'absolute',left:0,right:0,top:120,textAlign:'center',fontFamily:FONT,fontWeight:700,fontSize:c.topSize||72,color:'#fff',textShadow:'0 6px 0 #1d2540, 0 0 30px rgba(0,0,0,.5)',transform:`scale(${back(t/.5)})`}}>{c.top}</div>
  {t>=s(1)&&t<s(2)&&chip(c.c1,250,back((t-s(1))/.35),'#ffc93c','#1d2540',c.s1||50)}
  {t>=s(3)-.1&&t<s(4)&&chip(c.c2,250,back((t-s(3))/.35),'#e4572e','#fff')}
  {t>=s(4)-.1&&t<s(5)-.1&&chip(c.c3,250,back((t-s(4))/.35),'#2a9d8f','#fff',c.s3||44)}
  {t>=s(5)-.1&&t<s(6)-.2&&chip(c.c4,250,back((t-s(5))/.35))}
  {t>=s(6)-.1&&t<s(7)&&chip(c.c5,250,back((t-s(6))/.35),'#e4572e','#fff',c.s5||42)}
  {t>=s(7)-.1&&<>{chip(c.c6,250,back((t-s(7))/.35))}{chip(c.c7,1540,back((t-s(7)-.4)/.35),'#e63946','#fff',c.s7||56)}</>}
  {/* Buch (2D-Blättern, kein CSS-3D) */}
  <div style={{position:'absolute',left:540,top:bookY,width:0,height:0,transform:`scale(${sc}) rotate(${tilt*.3}deg)`}}>
    <div style={{position:'absolute',left:-PW-30,top:-PH/2+40,width:2*PW+60,height:PH,background:'radial-gradient(ellipse at center, rgba(0,0,0,.5) 0%, rgba(0,0,0,0) 70%)'}}/>
    {isOpen&&(()=>{const ph=(x:number)=>Math.cos(Math.PI*x);
     const leftSrc=coverOpen<1&&coverOpen<.5?null:(nxt&&fu>=.5?nxt[0]:cur[0]);
     return <>
     <div style={{position:'absolute',left:-PW,top:-PH/2,width:PW,height:PH,background:'#f3ead8',boxShadow:'inset -30px 0 40px -20px rgba(0,0,0,.35)'}}>{leftSrc&&face(pg(leftSrc))}</div>
     <div style={{position:'absolute',left:0,top:-PH/2,width:PW,height:PH,background:'#fff',boxShadow:'inset 30px 0 40px -20px rgba(0,0,0,.35)'}}>{face(pg(nxt?nxt[1]:cur[1]))}</div>
     {nxt&&fu<.5&&<div style={{position:'absolute',left:0,top:-PH/2,width:PW,height:PH,transformOrigin:'0 50%',transform:`scaleX(${ph(fu)}) skewY(${-6*Math.sin(Math.PI*fu)}deg)`}}>{face(pg(cur[1]))}<div style={{position:'absolute',inset:0,background:`rgba(0,0,0,${.3*fu})`}}/></div>}
     {nxt&&fu>=.5&&fu<1&&<div style={{position:'absolute',left:-PW,top:-PH/2,width:PW,height:PH,transformOrigin:'100% 50%',transform:`scaleX(${-ph(fu)}) skewY(${6*Math.sin(Math.PI*fu)}deg)`}}>{face(pg(nxt[0]))}<div style={{position:'absolute',inset:0,background:`rgba(0,0,0,${.3*(1-fu)})`}}/></div>}
     {coverOpen<.5&&<div style={{position:'absolute',left:0,top:-PH/2,width:PW,height:PH,transformOrigin:'0 50%',transform:`scaleX(${ph(coverOpen)}) skewY(${-6*Math.sin(Math.PI*coverOpen)}deg)`}}>{face(fr())}</div>}
     {coverOpen>=.5&&coverOpen<1&&<div style={{position:'absolute',left:-PW,top:-PH/2,width:PW,height:PH,transformOrigin:'100% 50%',transform:`scaleX(${-ph(coverOpen)})`,background:'#f3ead8'}}/>}
    </>})()}
    {!isOpen&&t<urk&&<div style={{position:'absolute',left:-PW/2,top:-PH/2,width:PW,height:PH}}>{face(fr())}</div>}
  </div>
  {/* Urkunde gross */}
  {t>=urk&&t<closeT+.3&&<div style={{position:'absolute',left:540-330,top:1000-470+bob,width:660,height:954,transform:`scale(${back((t-urk)/.45)}) rotate(${-2+tilt*.3}deg)`,opacity:1-cl((t-closeT)/.3)}}>{face(pg(116))}</div>}
  {/* Cover am Ende */}
  {t>=closeT&&<div style={{position:'absolute',left:540-300,top:1000-434+bob,width:600,height:867,transform:`scale(${back((t-closeT)/.45)}) rotate(${tilt*.5}deg)`}}>{face(fr())}</div>}
  <div style={{position:'absolute',left:0,top:0,width:PW,height:PH,opacity:0.001,pointerEvents:'none'}}>{[6,7,9,10,15,16,25,26,33,34,91,92,96,97,114,115,116].map(n=><Img key={n} src={pg(n)} style={{position:'absolute',inset:0,width:PW,height:PH}}/>)}<Img src={fr()} style={{position:'absolute',inset:0,width:PW,height:PH}}/></div>
  {cap&&<div style={{position:'absolute',left:60,right:60,top:1660,textAlign:'center',fontFamily:FONT,fontWeight:700,fontSize:56,lineHeight:1.15,color:'#fff',WebkitTextStroke:'12px #1d2540',paintOrder:'stroke fill'}}>{cap.map((w,i)=><span key={i} style={{color:t>=w.s-.03&&t<=w.e+.12?'#ff8c42':'#fff'}}>{(i?' ':'')+w.w}</span>)}</div>}
 </AbsoluteFill>;
};
export const BP:React.FC<{lang:string}>=({lang})=><BookPromo lang={lang}/>;
