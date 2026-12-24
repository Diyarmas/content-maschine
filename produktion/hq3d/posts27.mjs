// erzeugt je Tag+Marke die info-Datei fuer createScheduledPost
import fs from 'fs';import {createHash} from 'crypto';import {text} from './texte27.mjs';
const B=[['de','7925556','17:00'],['en','8100147','17:00'],['es','8382915','17:00'],['pt','8441257','17:30'],['fr','8586907','17:00']];
const O='/home/claude/content-maschine/produktion/hq3d/posts27/';fs.mkdirSync(O,{recursive:true});
const P=JSON.parse(fs.readFileSync('plan27.json'));const out=[];
for(const p of P)B.forEach(([l,b,h],i)=>{const t=text(p.f,p.v,i,p.n);const info={autoPublish:true,draft:false,firstCommentText:t.first,media:[`https://raw.githubusercontent.com/Diyarmas/content-maschine/${p.sha}/neu_${p.f}_${p.v}_${l}.mp4`],providers:['facebook','instagram','youtube','tiktok'].map(network=>({network})),publicationDate:{dateTime:`${p.d}T${h}:00`,timezone:'Europe/Berlin'},text:t.text,facebookData:{type:'REEL'},instagramData:{type:'REEL',showReelOnFeed:true,isAiGenerated:true},youtubeData:{title:t.title,type:'short',privacy:'public',tags:t.tags,madeForKids:false,isAiGeneratedContent:true},tiktokData:{privacyOption:'PUBLIC_TO_EVERYONE',title:t.title.slice(0,89),isAigc:true}};
let s=JSON.stringify(info);const f=`${O}${p.d}_${l}.json`;fs.writeFileSync(f,s);out.push([p.d,l,b,h,s.length,createHash('sha256').update(s).digest('hex'),f].join('\t'));});
fs.writeFileSync('/home/claude/hq/nb/posts27.tsv',out.join('\n')+'\n');console.log(out.length,out[0]);
