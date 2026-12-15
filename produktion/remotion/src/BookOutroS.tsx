import React from 'react';
import {useCurrentFrame, AbsoluteFill, Img, staticFile, Composition, registerRoot} from 'remotion';
import {FONT} from './kit';
import WG from './w_outro_s_g.json';
import WA from './w_outro_s_a.json';
import WC from './w_outro_s_c.json';
// KURZ-Abspann (Diyar 11.12.: Watchtime) – transparentes Overlay über dem stehenden Schlussbild, ~5 s
const cl=(x:number)=>Math.max(0,Math.min(1,x));
const back=(x:number)=>{x=cl(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const chip=(txt:string,y:number,p:number,bg:string,fg='#fff')=><div key={txt} style={{position:'absolute',left:400,top:y,transform:`scale(${p})`,transformOrigin:'0% 50%'}}>
 <div style={{background:bg,color:fg,fontFamily:FONT,fontWeight:700,fontSize:Math.min(42,600/(txt.length*.6)),padding:'14px 30px',borderRadius:50,border:'6px solid #1d2540',whiteSpace:'nowrap',boxShadow:'0 8px 0 rgba(0,0,0,.35)'}}>{txt}</div></div>;
const O:React.FC<{v:'g'|'a'|'b'|'c'}>=({v})=>{
 const W:any=v==='g'?WG:v==='c'?WC:WA;const f=useCurrentFrame(),t=f/30;
 const wt=(k:string)=>{const x=W.words.find((w:any)=>w.w.replace(/[„“]/g,'').startsWith(k));return x?x.s:0};
 const bg=cl(t/.25),pb=back((t-.05)/.4),bob=Math.sin(t*2)*6;
 const rows:[string,number,string,string?][]=[['📚 SO EIN RÄTSEL IM BUCH',0,'#ffc93c','#1d2540'],['🛒 JETZT AUF AMAZON',wt('Amazon'),'#2a9d8f'],[v==='c'?'🔗 LINK IN DER BIO':'🔗 LINK IN DER BESCHREIBUNG',wt('Link'),'#e63946'],
  ...(v==='g'?[['💬 KOMMENTIERE „BUCH“',wt('Kommentier'),'#3d5a80'],['🎁 GEWINNE 1 VON 5',wt('gewinnen')-.3,'#3d5a80']] as [string,number,string][]:[])];
 return <AbsoluteFill>
  <div style={{position:'absolute',left:0,right:0,top:1020,bottom:0,background:'linear-gradient(180deg, rgba(20,12,8,0) 0%, rgba(20,12,8,.82) 22%, rgba(20,12,8,.92) 100%)',opacity:bg}}/>
  <div style={{position:'absolute',left:60,top:1170+bob,width:300,height:433,transform:`scale(${pb}) rotate(${-4+Math.sin(t*1.5)*1.5}deg)`,boxShadow:'0 18px 40px rgba(0,0,0,.6)',borderRadius:8,overflow:'hidden',border:'5px solid #1d2540'}}>
   <Img src={staticFile('book/front.png')} style={{width:'100%',height:'100%',objectFit:'cover'}}/></div>
  {rows.map(([txt,ts,bgc,fg],i)=>t>=ts-.12?chip(txt,1140+i*112,back((t-ts+.12)/.35),bgc,fg):null)}
 </AbsoluteFill>;
};
const R:React.FC=()=><>
 <Composition id="OutroSG" component={O as any} defaultProps={{v:'g'}} durationInFrames={Math.ceil(((WG as any).duration+.3)*30)} fps={30} width={1080} height={1920}/>
 <Composition id="OutroSA" component={O as any} defaultProps={{v:'a'}} durationInFrames={Math.ceil(((WA as any).duration+.3)*30)} fps={30} width={1080} height={1920}/>
 <Composition id="OutroSB" component={O as any} defaultProps={{v:'b'}} durationInFrames={Math.ceil(((WA as any).duration+.3)*30)} fps={30} width={1080} height={1920}/>
  <Composition id="OutroSC" component={O as any} defaultProps={{v:'c'}} durationInFrames={Math.ceil(((WC as any).duration+.3)*30)} fps={30} width={1080} height={1920}/>
</>;
registerRoot(R);
