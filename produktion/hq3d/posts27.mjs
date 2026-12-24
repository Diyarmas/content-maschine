// erzeugt je Tag+Marke die info-Datei fuer createScheduledPost
import fs from 'fs';import {createHash} from 'crypto';import {text} from './texte27.mjs';
const B=[['de','7925556','17:00'],['en','8100147','17:00'],['es','8382915','17:00'],['pt','8441257','17:30'],['fr','8586907','17:00']];
const O='/home/claude/content-maschine/produktion/hq3d/posts27/';fs.mkdirSync(O,{recursive:true});
const P=JSON.parse(fs.readFileSync('plan27.json'));const out=[];
for(const p of P)B.forEach(([l,b,h],i)=>{const t=text(p.f,p.v,i,p.n);const info={autoPublish:true,draft:false,firstCommentText:t.first,media:[`https://raw.githubusercontent.com/Diyarmas/content-maschine/${p.sha}/${/^(be21e0|3e1421)/.test(p.sha)?'':'neu_'}${p.f}_${p.v}_${l}.mp4`],providers:['facebook','instagram','youtube','tiktok'].map(network=>({network})),publicationDate:{dateTime:`${p.d}T${h}:00`,timezone:'Europe/Berlin'},text:t.text,facebookData:{type:'REEL'},instagramData:{type:'REEL',showReelOnFeed:true,isAiGenerated:true},youtubeData:{title:t.title,type:'short',privacy:'public',tags:t.tags,madeForKids:false,isAiGeneratedContent:true},tiktokData:{privacyOption:'PUBLIC_TO_EVERYONE',title:t.title.slice(0,89),isAigc:true}};
let s=JSON.stringify(info);const f=`${O}${p.d}_${l}.json`;fs.writeFileSync(f,s);out.push([p.d,l,b,h,s.length,createHash('sha256').update(s).digest('hex'),f].join('\t'));});
fs.writeFileSync('/home/claude/hq/nb/posts27.tsv',out.join('\n')+'\n');
// Zusatzreihe pick (bestes Format auf Instagram) abends an freien Tagen
const X=[['2027-02-18','loewe'],['2027-02-24','hai'],['2027-03-02','panda'],['2027-03-08','dino'],['2027-03-14','krake'],['2027-03-20','koala'],['2027-03-26','alien']],T={de:'20:00',en:'19:00',es:'18:00',pt:'21:00',fr:'19:00'};const ex=[];
X.forEach(([d,v],n)=>B.forEach(([l,b],i)=>{const f0=JSON.parse(fs.readFileSync(`${O}${d}_${l}.json`)),t=text('pick',v,i,n),h=['panda','koala'].includes(v)?'3e14215b46e6d3d94b4259aaa1571f0d81952016':'be21e0b45af4120d7115860123c441e7e664b96d';f0.firstCommentText=t.first;f0.media=[`https://raw.githubusercontent.com/Diyarmas/content-maschine/${h}/pick_${v}_${l}.mp4`];f0.publicationDate.dateTime=`${d}T${T[l]}:00`;f0.text=t.text;f0.youtubeData.title=t.title;f0.youtubeData.tags=t.tags;f0.tiktokData.title=t.title.slice(0,89);fs.writeFileSync(`${O}pick_${d}_${l}.json`,JSON.stringify(f0));ex.push(f0.media[0]);}));
console.log(out.length,ex.length);
