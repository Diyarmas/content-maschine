// baut plan27.json: je Tag eine Variante für alle fünf Marken (17-Uhr-Reihe bzw. Hauptzeit), Formate mit Abstand
import fs from 'fs';import {text} from './texte27.mjs';
const V=fs.readFileSync('fabrik.tsv','utf8').trim().split('\n').map(z=>z.split('\t')).filter(r=>!['dj','raum','stau2'].includes(r[0])&&r[1]!=='x'&&r[1]!=='original'&&!(r[0]==='murmel'&&['katze','gorilla','katze_n','gorilla2'].includes(r[1]))&&!(r[0]==='schnitt'&&r[1]==='esel2')&&!(r[0]==='haus'&&r[1]==='buch_n')&&!(r[0]==='flaeche'&&r[1]==='schwarzweiss'));
for(const [h,vs] of [['be21e0b45af4120d7115860123c441e7e664b96d',['elefant','kaktus','papagei']],['3e14215b46e6d3d94b4259aaa1571f0d81952016',['cupcake','ninja']]])for(const v of vs)V.push(['pick',v,h,'']);
// neueste Zeile je Variante zählt
const M=new Map();for(const r of V)M.set(r[0]+' '+r[1],r);
const old=fs.existsSync('plan27.json')?JSON.parse(fs.readFileSync('plan27.json')):[];const used=new Set(old.map(p=>p.f+' '+p.v));
const SEASON={pixel:{santa:'12',friedhof:'10',gruft:'10',elfen:'12',herbst:'09',erntezeit:'09'},pick:{vampir:'10',wichtel:'12',schneemann:'12'},flaeche:{kuerbisgeist:'10'},schnitt:{o_vampir:'10',o_schneemann:'12',o_wichtel:'12',o_geist:'10'},murmel:{o_vampir:'10',o_schneemann:'12',o_wichtel:'12',o_geist:'10'}};
const Q={};for(const[k,r]of M)if(!used.has(k)&&!SEASON[r[0]]?.[r[1]])(Q[r[0]]??=[]).push(r);const SQ={};for(const[k,r]of M)if(!used.has(k)&&!['pick krake','pick koala','pick alien','pick elch','pick schneemann'].includes(k)&&SEASON[r[0]]?.[r[1]])(SQ[SEASON[r[0]][r[1]]]??=[]).push(r);for(const k of ['krake','koala','alien','elch','schneemann'])if(Q.pick)Q.pick=Q.pick.filter(r=>r[1]!==k);
const W={pick:3,pixel:2,murmel:2,schnitt:2,flaeche:2};// Gewicht
const out=[...old];const last={};for(const p of old)last[p.f]=p.d;
let d=new Date((old.length?old.at(-1).d:'2027-02-15')+'T12:00:00Z');const GAP=4;
const cnt={};for(const p of old)cnt[p.f]=(cnt[p.f]||0)+1;
const max=+(process.argv[2]||60);
for(let n=0;n<max;n++){d=new Date(+d+864e5);const D=d.toISOString().slice(0,10);
 const sq=SQ[D.slice(5,7)];if(sq?.length&&(D.slice(5,7)!=='12'||D.slice(8)<'27')){const i=sq.findIndex(r=>!last[r[0]]||(new Date(D)-new Date(last[r[0]]))/864e5>=GAP);if(i>=0&&(D.slice(5,7)==='12'||+D.slice(8)>=14)){const r=sq.splice(i,1)[0];last[r[0]]=D;out.push({d:D,f:r[0],v:r[1],sha:r[2],n:cnt[r[0]]||0});cnt[r[0]]=(cnt[r[0]]||0)+1;continue;}}
 const c=Object.keys(Q).filter(f=>Q[f].length&&(!last[f]||(new Date(D)-new Date(last[f]))/864e5>=(f==='pick'?5:GAP)));if(!c.length){console.log('Pause',D);break;}
 c.sort((x,y)=>Q[y].length-Q[x].length||0);const f=c.includes('pick')?'pick':c.includes('robo')?'robo':c[0],r=Q[f].shift();last[f]=D;cnt[f]=(cnt[f]||0);out.push({d:D,f,v:r[1],sha:r[2],n:cnt[f]++});}
fs.writeFileSync('plan27.json',JSON.stringify(out,null,0));
console.log(out.length,out.map(p=>p.d.slice(5)+' '+p.f+' '+p.v).join(', '));console.log('Rest',Object.entries(Q).map(([k,a])=>k+':'+a.length).join(' '));
