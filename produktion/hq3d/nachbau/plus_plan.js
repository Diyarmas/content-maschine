// Bahnen fuer Briefing 07: Dreieckswellen, Kontakte exakt gerechnet, Saat gesucht bis genau n getrennte weisse Kontakte
import {rnd} from '/nachbau/nb.js';
export const X0=80,Y0=440,BW=920,BH=1040,RA=44;
const tri=(p,L)=>{const m=((p%(2*L))+2*L)%(2*L);return m<L?m:2*L-m;};
export const pos=(b,t)=>[X0+RA+tri(b.x+b.vx*t,BW-2*RA),Y0+RA+tri(b.y+b.vy*t,BH-2*RA)];
const hits=(b,i,D)=>{const o=[];for(const [p,v,L,ax] of[[b.x,b.vx,BW-2*RA,'x'],[b.y,b.vy,BH-2*RA,'y']]){const a=p/L,c=(p+v*D)/L,lo=Math.min(a,c),hi=Math.max(a,c);for(let k=Math.ceil(lo);k<=hi;k++){const t=(k*L-p)/v;if(t>0&&t<D)o.push({t,i,ax,seite:((k%2)+2)%2});}}return o;};
export const suche=(n,D,s0,gap=.5,nw=4,nb=4,V=300)=>{for(let s=s0;s<s0+400000;s++){const R=rnd(s);R();const B=[];for(let i=0;i<nw+nb;i++){const a=(.18+.64*R())*Math.PI/2+Math.floor(R()*4)*Math.PI/2,v=V*(.8+.5*R());B.push({x:R()*(BW-2*RA),y:R()*(BH-2*RA),vx:Math.cos(a)*v,vy:Math.sin(a)*v,w:i<nw});}const H=B.flatMap((b,i)=>b.w?hits(b,i,D):[]).sort((a,b)=>a.t-b.t);if(H.length!==n||H[0].t<.9||H.at(-1).t>D-.6)continue;let ok=true;for(let k=1;k<n&&ok;k++)ok=H[k].t-H[k-1].t>=gap;if(!ok)continue;const S=B.flatMap((b,i)=>b.w?[]:hits(b,i,D));let ab=true;for(let i=0;i<B.length&&ab;i++)for(let j=0;j<i&&ab;j++)ab=Math.hypot(B[i].x-B[j].x,B[i].y-B[j].y)>110;if(!ab)continue;return{B,H,S,s};}return null;};
