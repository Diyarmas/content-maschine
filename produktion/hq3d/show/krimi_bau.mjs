// node show/krimi_bau.mjs : sieben Verdaechtige fuer Folge 3 (Hut/Brille/Fliege) aus den eigenen 3D-Figuren -> nachbau/p3/krimi/<name>.png
import fs from 'fs';import {start,open} from '../srv.mjs';
const src=fs.readFileSync('nachbau/pick3w_sprites.html','utf8');
const HILF=`const fli=(y,z,k=1,x=0)=>{const g=GR(x,y,z);g.scale.setScalar(k);const m=Lk('#e8283c');for(const e of[-1,1]){const q=add(new T.ConeGeometry(.23,.40,28),m,e*.23,0,0,g);q.rotation.z=e*PI/2;q.scale.z=.6;}K(.11,m,0,0,.05,1,1,.9,g);};
const zyl=(y,z=0,k=1,x=0,b='#e8283c')=>{const g=GR(x,y,z);g.scale.setScalar(k);g.rotation.z=-.08;const p=lat([[0,.62],[.38,.62],[.40,.56],[.36,.04],[.62,.03],[.62,-.04],[0,-.04]],Lk('#23222c'),0,0,0,g);add(new T.CylinderGeometry(.385,.375,.14,48),Lk(b),0,.13,0,g);};
const bri=(dx,y,z,r=.31,c='#22222c',x=0)=>{const m=M({color:c,roughness:.3});for(const e of[-1,1])add(new T.TorusGeometry(r,r*.15,14,48),m,x+e*dx,y,z);add(new T.CylinderGeometry(r*.12,r*.12,Math.max(.06,2*(dx-r)),12).rotateZ(PI/2),m,x,y+.02,z+.03);};
`;
const F={robo:['robo',"ro('#ee2f38',{ant:0,x:()=>{zyl(.90,0,1.15);bri(.36,.40,.70,.27,'#ffd02e');fli(-.26,.50,.85);}})",'{cam:[0,.45,6.9],ziel:[0,.12,0],rim:"#a8d8ff",env:.7}'],
 monster:['monster',"mo('#ff8a1f',{x:()=>{zyl(.88,0,1.1);bri(.35,.2,.98);}})",'{cam:[0,.6,6.7],ziel:[0,.12,0],rim:"#b8a0ff"}'],
 uhu:['eule',"eu('#22b8b0','#e8fffa',pk('#e8fffa',sch('#22a8a0')),{x:()=>{bri(.34,.36,.92,.33,'#e8283c');}})",'{cam:[0,.45,6.2],rim:"#ffe0a0"}'],
 kater:['kater',"ka('#fbf7f0',{auge:'#4aa8ff',x:()=>{fli(-.96,.55,1);}})",'{}'],
 dino:['dino',"di(muF('#4cc05a'),'#f4ffd0','#ff8a1f')",'{cam:[0,.45,6.3],rim:"#d8ffb0"}'],
 kaktus:['kaktus',"kk('#8a5ae0',muF('#ffd02e',(q,w,h)=>git(q,w,h,14,3,(x,y)=>kr_(q,x,y,18,'#ff8a1f'))),{x:()=>{zyl(.96,0,1.0);fli(-.20,.62,.8);}})",'{cam:[0,.55,6.8],ziel:[0,.16,0],rim:"#ffe0a0"}'],
 schnecke:['schnecke',"sn('#ffb0d8',mu('#3f8bff',(q,w,h)=>git(q,w,h,7,7,(x,y)=>stern(q,x,y,46,'#fff27a'))),{x:()=>{zyl(.62,.40,.78,-.80);}})",'{cam:[-.5,.65,6.9],ziel:[.02,.06,0],rim:"#e0ffb0"}']};
const [s,p]=await start();fs.mkdirSync('nachbau/p3/krimi',{recursive:true});
for(const n of process.argv.slice(2).length?process.argv.slice(2):Object.keys(F)){const [v,x,o]=F[n];const i=src.indexOf("if(v==='"+v+"'"),j=src.indexOf('\n alle([',i);let h=src.slice(0,j)+`\n if(window.KRIMI!==0){OUT.k=shot(${x},600,560,${o});window.OUT=OUT;window.ready=1;throw 'fertig';}`+src.slice(j);
 h=h.replace("if(v==='planet'){",HILF+"if(v==='planet'){");// Helfer, die im Original erst spaeter stehen, vorziehen
 for(const k of['krone','muF','git','zack','RB'])if(h.indexOf('const '+k+'=')>h.indexOf("if(v==='"+v+"'")){}
 const t=`nachbau/_krimi_${n}.html`;fs.writeFileSync(t,h);const [b,g]=await open(`http://localhost:${p}/${t}?v=${v}`);try{await g.waitForFunction(()=>window.ready,{timeout:120000});const u=await g.evaluate(()=>OUT.k);fs.writeFileSync(`nachbau/p3/krimi/${n}.png`,Buffer.from(u.split(',')[1],'base64'));console.log(n,'ok');}catch(e){console.log(n,'FEHLER',e.message.slice(0,200));}await b.close();fs.unlinkSync(t);}
s.close();
