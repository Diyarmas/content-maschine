import React from 'react';
import {useCurrentFrame, AbsoluteFill, Img, staticFile, Composition, registerRoot} from 'remotion';
import {FONT} from './kit';
import WA from './w_outro_de.json';
import WB from './w_outro_de_b.json';
import WG from './w_outro_de_g.json';
let W:any=WA;
// Buch-Abspann für alle deutschen Knobelzeit-Videos (ca. 8 s)
const cl=(x:number)=>Math.max(0,Math.min(1,x));
const eio=(x:number)=>{x=cl(x);return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2};
const back=(x:number)=>{x=cl(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
type Wd={w:string;s:number;e:number};
const mkSW=():Wd[][]=>{const S:Wd[][]=[];let cur:Wd[]=[];for(const x of (W as any).words){cur.push(x);if(/[.?!:]$/.test(x.w)){S.push(cur);cur=[];}}if(cur.length)S.push(cur);return S;};
const wt=(k:string)=>{const x=W.words.find((w:Wd)=>w.w.startsWith(k));return x?x.s:99};
const chip=(txt:string,y:number,p:number,bg='#ffc93c',fg='#1d2540',size=54)=><div style={{position:'absolute',left:0,right:0,top:y,display:'flex',justifyContent:'center',transform:`scale(${p})`}}>
 <div style={{background:bg,color:fg,fontFamily:FONT,fontWeight:700,fontSize:size,padding:'16px 38px',borderRadius:60,border:'6px solid #1d2540',whiteSpace:'nowrap'}}>{txt}</div></div>;
const face=(src:string)=><Img src={src} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover'}}/>;
const Outro:React.FC<{xmas:boolean,gw?:boolean}>=({xmas,gw})=>{
 W=gw?WG:(xmas?WA:WB);const SW=mkSW();
 const f=useCurrentFrame(),t=f/30;
 const tAmz=wt('Amazon'),tLink=wt('Link')-.1,tGift=wt('perfekte')-.45;
 const bob=Math.sin(t*1.3)*10,tilt=Math.sin(t*.8)*2.5;
 const pIn=back(t/.5);
 const fan=eio((t-.35)/.6);
 const cap=(()=>{const k=SW.findIndex((ws,i)=>t>=ws[0].s-.05&&t<(SW[i+1]?SW[i+1][0].s-.05:99));return k<0?null:SW[k]})();
 const CW=520,CH=751,cy=1000+bob;
 return <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 45%, #5a3a26 0%, #2c1c14 55%, #140c08 100%)'}}>
  {[...Array(36)].map((_,i)=>{const x=(i*263)%1080,y=((i*181)+t*(25+i%5*8))%1920;return <div key={i} style={{position:'absolute',left:x,top:y,width:6+(i%3)*3,height:6+(i%3)*3,borderRadius:10,background:'#ffd98a',opacity:.25+.2*Math.sin(t*2+i)}}/>})}
  <div style={{position:'absolute',left:0,right:0,top:150,textAlign:'center',fontFamily:FONT,fontWeight:700,fontSize:74,color:'#fff',textShadow:'0 6px 0 #1d2540',transform:`scale(${pIn})`}}>📚 DAS KNOBELZEIT-BUCH</div>
  {t>=tAmz-.15&&chip('JETZT AUF AMAZON',290,back((t-tAmz+.15)/.35))}
  {/* aufgefächerte Seiten hinter dem Cover */}
  <div style={{position:'absolute',left:540-CW/2,top:cy-CH/2,width:CW,height:CH,transform:`translateX(${-150*fan}px) rotate(${-12*fan}deg) scale(${.92*pIn})`,opacity:fan}}>{face(staticFile('book/p116.png'))}</div>
  <div style={{position:'absolute',left:540-CW/2,top:cy-CH/2,width:CW,height:CH,transform:`translateX(${150*fan}px) rotate(${12*fan}deg) scale(${.92*pIn})`,opacity:fan}}>{face(staticFile('book/p25.png'))}</div>
  <div style={{position:'absolute',left:540-CW/2,top:cy-CH/2,width:CW,height:CH,transform:`scale(${pIn}) rotate(${tilt}deg)`}}>{face(staticFile('book/front.png'))}</div>
  {gw&&t>=wt('Kommentiere')-.1&&chip('💬 KOMMENTIERE „BUCH“',1420,back((t-wt('Kommentiere')+.1)/.35),'#e63946','#fff',60)}
  {gw&&t>=wt('gewinne')-.1&&chip('🎁 5 BÜCHER ZU GEWINNEN',1545,back((t-wt('gewinne')+.1)/.35),'#2a9d8f','#fff',50)}
  {!gw&&t>=tLink&&chip('🔗 LINK IN DER BIO',1420,back((t-tLink)/.35),'#e63946','#fff',60)}
  {!gw&&xmas&&t>=tGift&&chip('🎄 PERFEKTES WEIHNACHTSGESCHENK',1545,back((t-tGift)/.35),'#2a9d8f','#fff',44)}
  {!gw&&!xmas&&t>=tLink+.5&&chip('67 KRIMI- & LOGIKRÄTSEL',1545,back((t-tLink-.5)/.35),'#2a9d8f','#fff',46)}
  {cap&&<div style={{position:'absolute',left:60,right:60,top:1690,textAlign:'center',fontFamily:FONT,fontWeight:700,fontSize:58,lineHeight:1.15,color:'#fff',WebkitTextStroke:'12px #1d2540',paintOrder:'stroke fill'}}>{cap.map((w,i)=><span key={i} style={{color:t>=w.s-.03&&t<=w.e+.12?'#ffc93c':'#fff'}}>{(i?' ':'')+w.w}</span>)}</div>}
 </AbsoluteFill>;
};
const R:React.FC=()=><><Composition id="OutroDE" component={Outro as any} defaultProps={{xmas:true}} durationInFrames={Math.ceil(((WA as any).duration+.5)*30)} fps={30} width={1080} height={1920}/><Composition id="OutroDEB" component={Outro as any} defaultProps={{xmas:false}} durationInFrames={Math.ceil(((WB as any).duration+.5)*30)} fps={30} width={1080} height={1920}/><Composition id="OutroDEG" component={Outro as any} defaultProps={{xmas:true,gw:true}} durationInFrames={Math.ceil(((WG as any).duration+.5)*30)} fps={30} width={1080} height={1920}/></>;
registerRoot(R);
