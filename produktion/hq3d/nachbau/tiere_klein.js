// Kleine Figuren fuer Mengenbilder (Fuss bei y=0, Hoehe ~150). tierk(g,art,{f,p,t,z,acc,af,st})  acc: schal|krone|hut|schleife|null
import {el,rr,star,shade} from '/nachbau/nb.js';const LI='#141a33';
export const FARB={hund:['#d9a066','#f0d0a0','#a8713f','#e8e2da'],katze:['#ffb35a','#a8a4b8','#f2ead8','#6a6478'],ente:['#ffe04a','#fff6d8','#ffd23f'],frosch:['#6fd04a','#4fbf6a','#8fd83a'],hase:['#f4eee6','#c9b8a8','#b8b4c4'],baer:['#a8713f','#7a5238','#c99a68'],fuchs:['#f08a3a'],huhn:['#fff4e4'],kroete:['#c9a24a'],hamster:['#e8b070'],panda:['#f7f5f0'],waschbaer:['#8a8a9a']};
const auge=(g,x,y,b,z=0)=>{if(b){g.lineWidth=4;g.strokeStyle=LI;g.beginPath();g.moveTo(x-6,y);g.lineTo(x+6,y);g.stroke();}else{el(g,x+z,y,6,8,LI,null,0);el(g,x+z-2,y-3,2.4,2.4,'#fff',null,0);}};
export const tierk=(g,a,o)=>{const f=o.f,d=shade(f,.74),z=(o.z||1)*2,b=o.b;g.lineJoin=g.lineCap='round';g.strokeStyle=LI;g.lineWidth=6;const E=(x,y,p,q,c,w=6)=>el(g,x,y,p,q,c,LI,w);
 for(const s of[-1,1])E(s*20,-5,18,10,a==='ente'||a==='huhn'?'#ff9a2f':shade(f,.9),5);
 if(a==='katze'||a==='fuchs'){g.beginPath();g.moveTo(34,-20);g.quadraticCurveTo(76,-24,66,-74);for(const [w,c] of[[a==='fuchs'?30:22,LI],[a==='fuchs'?18:12,f]]){g.lineWidth=w;g.strokeStyle=c;g.stroke();}if(a==='fuchs')E(66,-76,10,12,'#fff',4);g.lineWidth=6;g.strokeStyle=LI;}
 if(a==='waschbaer'){for(const [w,c] of[[30,LI],[19,f]]){g.beginPath();g.moveTo(34,-20);g.quadraticCurveTo(76,-24,66,-74);g.lineWidth=w;g.strokeStyle=c;g.stroke();}for(const [x,y] of[[62,-38],[68,-58]])el(g,x,y,10,5,'#3a3a48',null,0);g.lineWidth=6;g.strokeStyle=LI;}
 if(a==='kroete')E(0,-46,58,42,'#a8713f');E(0,-46,42,44,f);el(g,0,-40,27,32,a==='panda'?'#fff':shade(f,1.18),null,0);
 for(const s of[-1,1]){g.beginPath();g.ellipse(s*41,-50,11,24,s*-.35,0,7);g.fillStyle=a==='panda'?'#2a2a36':a==='ente'||a==='huhn'?shade(f,.9):f;g.fill();g.lineWidth=5;g.stroke();}
 // Ohren
 if(a==='hund')for(const s of[-1,1]){g.beginPath();g.ellipse(s*47,-112,14,28,s*-.2,0,7);g.fillStyle=d;g.fill();g.lineWidth=6;g.stroke();}
 if(a==='katze'||a==='fuchs')for(const s of[-1,1]){g.beginPath();g.moveTo(s*46,-118);g.lineTo(s*44,-172);g.lineTo(s*10,-146);g.closePath();g.fillStyle=f;g.fill();g.stroke();g.beginPath();g.moveTo(s*38,-138);g.lineTo(s*37,-158);g.lineTo(s*22,-146);g.closePath();g.fillStyle=a==='fuchs'?'#4a2a20':'#ffb0b8';g.fill();}
 if(a==='hase')for(const s of[-1,1]){g.save();g.translate(s*18,-140);g.rotate(s*.13);E(0,-28,12,36,f);el(g,0,-26,5,24,'#ffb0c0',null,0);g.restore();}
 if(['baer','panda','hamster','waschbaer'].includes(a))for(const s of[-1,1]){E(s*34,-146,16,16,a==='panda'?'#2a2a36':f);if(a!=='panda')el(g,s*34,-146,8,8,'#ffb8a8',null,0);}
 if(a==='huhn'){for(const [x,y] of[[-12,-158],[2,-164],[15,-156]])E(x,y,11,12,'#ff4a4a',5);}
 E(0,-112,a==='frosch'||a==='kroete'?50:44,a==='frosch'||a==='kroete'?36:40,f);
 if(a==='frosch'||a==='kroete')for(const s of[-1,1]){E(s*24,-144,17,17,f);el(g,s*24,-145,11,11,'#fff',null,0);auge(g,s*24,-145,b,z*.6);}
 if(a==='panda')for(const s of[-1,1])el(g,s*18,-114,12,15,'#2a2a36',null,0);if(a==='waschbaer')for(const s of[-1,1])el(g,s*19,-112,17,12,'#3a3a48',null,0);
 if(a==='fuchs'){for(const s of[-1,1])el(g,s*20,-100,20,16,'#fff',null,0);}if(o.fl&&a==='hund')el(g,18,-122,15,16,'#fff',null,0);
 if(a!=='frosch'&&a!=='kroete'){for(const s of[-1,1]){if(a==='panda'||a==='waschbaer')el(g,s*18+z,-115,6,7,'#fff',null,0);auge(g,s*(a==='panda'||a==='waschbaer'?18:17),-116,b,z);if(a==='panda'||a==='waschbaer')el(g,s*18+z,-115,3,4,b?LI:LI,null,0);}}
 for(const s of[-1,1])el(g,s*30,-99,7,4.5,'rgba(255,110,130,.5)',null,0);
 if(a==='ente'){E(z*.5,-101,17,8,'#ff9a2f',5);g.lineWidth=3;g.beginPath();g.moveTo(-14,-100);g.lineTo(16,-100);g.stroke();}
 else if(a==='huhn'){g.beginPath();g.moveTo(-9,-108);g.lineTo(9,-108);g.lineTo(0,-94);g.closePath();g.fillStyle='#ffb02f';g.fill();g.lineWidth=5;g.stroke();E(0,-88,6,8,'#ff4a4a',4);}
 else if(a==='frosch'||a==='kroete'){g.lineWidth=5;g.beginPath();g.arc(0,-116,24,.5,2.64);g.stroke();}
 else{if(['hund','baer','waschbaer','panda'].includes(a))el(g,0,-98,17,12,a==='panda'?'#fff':'#fff4e4',null,0);el(g,z*.3,-103,6.5,5,LI,null,0);g.lineWidth=4;g.beginPath();g.moveTo(0,-98);g.lineTo(0,-94);g.moveTo(-8,-94);g.quadraticCurveTo(-4,-89,0,-94);g.quadraticCurveTo(4,-89,8,-94);g.stroke();if(['katze','hase','fuchs','hamster'].includes(a)){g.lineWidth=3;for(const s of[-1,1])for(const q of[-4,3]){g.beginPath();g.moveTo(s*24,-99+q*.4);g.lineTo(s*48,-101+q*1.6);g.stroke();}}}
 if(o.acc){const k=o.acc==='krone'&&(a==='frosch'||a==='kroete');if(k){g.save();g.translate(0,-16);g.scale(.8,.8);g.translate(0,-22);}zubehoer(g,o);if(k)g.restore();}};
export const zubehoer=(g,o)=>{const c=o.af,LW=5.5;g.lineWidth=LW;g.strokeStyle=LI;if(o.acc==='schal'){const s=o.z||1;g.beginPath();g.roundRect(s*18-10,-74,20,42,7);g.fillStyle=c;g.fill();g.stroke();const p=()=>{g.beginPath();g.moveTo(-44,-88);g.quadraticCurveTo(0,-68,44,-88);g.lineTo(46,-67);g.quadraticCurveTo(0,-45,-46,-67);g.closePath();};p();g.fillStyle=c;g.fill();if(o.st){g.save();g.clip();g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=7;for(let i=-40;i<=40;i+=20){g.beginPath();g.moveTo(i,-94);g.lineTo(i-6,-42);g.stroke();}g.restore();g.strokeStyle=LI;g.lineWidth=LW;p();}g.stroke();}
 if(o.acc==='schleife'){for(const s of[-1,1]){g.beginPath();g.moveTo(s*4,-74);g.lineTo(s*34,-90);g.lineTo(s*34,-56);g.closePath();g.fillStyle=c;g.fill();g.stroke();}el(g,0,-73,10,10,shade(c,.85),LI,5);if(o.st)for(const s of[-1,1])el(g,s*22,-73,4,4,'#fff',null,0);}
 if(o.acc==='krone'){g.beginPath();g.moveTo(-28,-142);g.lineTo(-33,-178);g.lineTo(-15,-162);g.lineTo(0,-188);g.lineTo(15,-162);g.lineTo(33,-178);g.lineTo(28,-142);g.closePath();g.fillStyle='#ffd23f';g.fill();g.stroke();for(const [x,y] of[[-33,-179],[0,-189],[33,-179]])el(g,x,y,5,5,c,LI,3.5);el(g,0,-152,6,6,c,LI,3.5);}
 if(o.acc==='hut'){rr(g,-36,-154,72,12,6,c,LI,LW);g.beginPath();g.moveTo(-25,-154);g.lineTo(-21,-192);g.lineTo(21,-192);g.lineTo(25,-154);g.closePath();g.fillStyle=c;g.fill();g.stroke();g.fillStyle=o.st?'#fff':shade(c,.7);g.fillRect(-23,-166,46,9);}};
