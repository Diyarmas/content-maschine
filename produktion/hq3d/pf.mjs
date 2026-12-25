// pf.mjs <datei plan.json> <von> <bis> [clip] -> je Fabrik-Clip Zeile "blogId datum info" ; Medium = Stimmversion stm_ (shas.json), pick = Originaldatei (hat Stimme)
import fs from 'fs';import {text} from './texte27.mjs';import {execFileSync} from 'child_process';
const [pl,a,b,nur]=process.argv.slice(2),L=['de','en','es','pt','fr'],LB={de:'7925556',en:'8100147',es:'8382915',pt:'8441257',fr:'8586907'};
const S=JSON.parse(fs.readFileSync('/home/claude/voice/shas.json')),T={};for(const f of['fabrik.tsv','marke.tsv'])for(const z of fs.readFileSync(f,'utf8').split('\n')){const q=z.split('\t');if(q[2])T[q[0]+'_'+q[1]]=q[2].trim();}
let min=999,max=0;for(const [d,t,l,c] of JSON.parse(fs.readFileSync(pl))){if(d<a||d>b||c==='LEER'||(nur&&c!==nur))continue;const i=L.indexOf(l);if(i<0)continue;const k=c.indexOf('_');
 if(k<0||/^(pingu|springt|zaehl|jacke)_/.test(c)){console.log(execFileSync('python3',['/home/claude/hq/jahr/post.py',c,l,`${d}T${t}`]).toString().trim());continue;}
 const f=c.slice(0,k),v=c.slice(k+1),n=[...c].reduce((s,x)=>s+x.charCodeAt(0),0),x=text(f,v,i,n),st=`stm_${c}_${l}.mp4`,sha=S[st];let m;if(sha)m=`${sha}/${st}`;else if(f==='pick')m=`${T[c]}/neu_${c}_${l}.mp4`;else{console.log('FEHLT STIMME',d,t,l,c);continue;}
 min=Math.min(min,x.text.length);max=Math.max(max,x.text.length);
 console.log(LB[l],`${d}T${t}:00+01:00`,JSON.stringify({autoPublish:true,draft:false,firstCommentText:x.first,media:[`https://raw.githubusercontent.com/Diyarmas/content-maschine/${m}`],providers:['facebook','instagram','youtube','tiktok'].map(network=>({network})),publicationDate:{dateTime:`${d}T${t}:00`,timezone:'Europe/Berlin'},text:x.text,facebookData:{type:'REEL'},instagramData:{type:'REEL',showReelOnFeed:true,isAiGenerated:true},youtubeData:{title:x.title,type:'short',privacy:'public',tags:x.tags,madeForKids:false,isAiGeneratedContent:true},tiktokData:{privacyOption:'PUBLIC_TO_EVERYONE',title:x.title.slice(0,89),isAigc:true}}));}
console.error('Textlaenge',min,max);
