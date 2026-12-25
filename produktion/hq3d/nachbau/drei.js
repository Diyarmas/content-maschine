// drei.js: gemeinsame Bausteine der realistischen 3D-Geschichten (Texturen, Karten, Countdown, Bild-Zwischenspeicher)
import * as T from 'three';import {g,U,go,rr,el,tx,cl,eo,eio,bk,Y} from '/nachbau/nb.js';import {l} from '/nachbau/t.js';
export {T,g,U,cl,eo,eio,bk,l};export const W=1080,H=1920;export const LX=['de','en','es','pt','fr'].indexOf(l);export const mkr=s=>()=>(s=(s*16807)%2147483647)/2147483647;
export const kit=rn=>{const R=(a,b)=>a+(b-a)*rn();const cvs=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c;};
 const tex=(c,x=1,y=1,srgb=1)=>{const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(x,y);t.anisotropy=8;if(srgb)t.colorSpace=T.SRGBColorSpace;return t;};
 const korn=(q,w,h,n,a)=>{for(let i=0;i<n;i++){q.fillStyle=`rgba(${rn()<.5?'0,0,0':'255,255,255'},${rn()*a})`;const z=R(.6,2.2);q.fillRect(rn()*w,rn()*h,z,z);}};
 const fleck=(q,w,h,n,c,a,r0,r1)=>{for(let i=0;i<n;i++){const x=rn()*w,y=rn()*h,z=R(r0,r1),G=q.createRadialGradient(x,y,0,x,y,z);G.addColorStop(0,`rgba(${c},${a*rn()})`);G.addColorStop(1,`rgba(${c},0)`);q.fillStyle=G;q.fillRect(x-z,y-z,2*z,2*z);}};
 return {R,cvs,tex,korn,fleck};};
export const M=o=>new T.MeshStandardMaterial(o),PH=o=>new T.MeshPhysicalMaterial(o);
export const adder=s=>(geo,mat,x=0,y=0,z=0,p=s,sh=1)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=!!sh;m.receiveShadow=true;p.add(m);return m;};
export const renderer=(exp=1.08)=>{const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setPixelRatio(1);r.setSize(W,H);r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=exp;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;return r;};
const RO='#ff4d5e',LI='#1a1440',GR='#2fd677';
const wrap=(q,z,w)=>{g.font=`700 ${z}px Fredoka`;const o=[];let c='';for(const p of q.split(' ')){const n=c?c+' '+p:p;if(g.measureText(n).width>w&&c){o.push(c);c=p;}else c=n;}o.push(c);return o;};
const karte=(q,f,c,p,z0)=>{if(p<=0)return;let z=z0,A=wrap(q,z,880);while(A.length>3){z-=3;A=wrap(q,z,880);}const h=A.length*z*1.18+58;g.save();g.translate(540,150+h/2);g.scale(p,p);g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=34;g.shadowOffsetY=12;rr(g,-490,-h/2,980,h,40,f,null,0);g.shadowColor='transparent';A.forEach((a,i)=>tx(g,a,0,(i-(A.length-1)/2)*z*1.18+4,z,c));g.restore();};
// geschichte3: name = Tonname ohne Sprache, r = Renderer, szene(tk) mit tk<100 vor der Loesung, 100+lo danach
export const geschichte3=async(name,v,Z,S,r,szene,dunkel=.28,extra=null)=>{let BI=null;window.LOES={ende:Z.end};const vg=(()=>{const q=new OffscreenCanvas(W,H).getContext('2d'),G=q.createRadialGradient(540,1000,560,540,1000,1250);G.addColorStop(0,'rgba(0,0,0,0)');G.addColorStop(1,`rgba(8,6,20,${dunkel})`);q.fillStyle=G;q.fillRect(0,0,W,H);return q.canvas;})();
 await go(Z.end,name+'_'+l,[.05,1.2,3.2,Z.cd+1.4,Z.loes+.3,Z.loes+1.3,Z.loes+2.3,Z.end-.2],t=>{const lo=t>=Z.loes?t-Z.loes+.001:0;if(BI)g.drawImage(BI,0,0);else{szene(lo?100+lo:t);g.drawImage(r.domElement,0,0);}g.drawImage(vg,0,0);
  if(extra)extra(t,lo);
  if(lo){karte(S[2],GR,LI,bk(lo/.3),74);U.pill(['Hattest du es?','Did you get it?','¿Lo sabías?','Sabias?','Tu l’avais ?'][LX],540,1700,64,bk((t-Z.end+1.3)/.3));}
  else if(t<Z.frage-.05)karte(S[0],'#fff',LI,1,64);else karte(S[1],Y,LI,bk((t-Z.frage+.05)/.3),76);
  if(t>=Z.cd&&!lo){const Lg=Z.loes-Z.cd,u=(t-Z.cd)/Lg,m=Math.max(1,4-Math.floor(u*4)),f=(u*4)%1;g.save();g.translate(540,1690);const q=1+.2*(1-eo(f/.3));g.scale(q,q);el(g,0,0,118,118,'rgba(20,14,60,.82)',LI,11);g.lineWidth=20;g.lineCap='round';g.strokeStyle=m===1?RO:Y;g.beginPath();g.arc(0,0,92,-Math.PI/2,-Math.PI/2+6.283*(1-u));g.stroke();tx(g,m,0,7,118,'#fff');g.restore();}
  U.bar(t/Z.end);});
 window.roh=(tk,k)=>{szene(tk);return r.domElement.toDataURL('image/jpeg',k).split(',')[1];};const q=new URLSearchParams(location.search).get('c');
 if(q){const J=window.jpg;window.jpg=async(t,k)=>{const i=t>=Z.loes?'b'+Math.round((t-Z.loes)*30):'a'+Math.round(t*30);const b=await(await fetch(`/w/${q}/${i}.jpg`)).blob();BI=await createImageBitmap(b);const o=J(t,k);BI.close();BI=null;return o;};}};
