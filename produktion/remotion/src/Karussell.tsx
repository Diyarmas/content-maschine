import React from 'react';
import {AbsoluteFill, Still, registerRoot} from 'remotion';
import {Y,R,FONT} from './kit';
// Bilder-Karussell „Allgemeinwissen-Test“ (17.12.) – 7 Folien, 1080×1350
const INK='#1d2540',TE='#2a9d8f',LI='#8e7dbe';
const ICON=['🐙','🦇','🦴','🪐','⏰'];const ANS=[2,0,1,1,0];
const TX:any={
 de:{brand:'KNOBELZEIT',f:["2 Herzen pumpen Blut durch die Kiemen, 1 durch den Körper 🤯", "Flughörnchen gleiten nur – richtig fliegen kann nur die Fledermaus", "Babys haben sogar rund 300 – viele wachsen später zusammen", "Venus ist heißer als Merkur: Ihre dicke Atmosphäre staut die Hitze (ca. 465 °C)", "24 Stunden × 60 Minuten = 1.440"],ok:"RICHTIG:",t1:'ALLGEMEINWISSEN',t2:'TEST',h:'Nur 5 % schaffen 5/5 😏',sw:'Wische →',fq:'FRAGE',fa:'Lösung auf der nächsten Folie ➜',sol:'LÖSUNGEN',cta:'Wie viele hattest du?',cta2:'Kommentiere 0–5 👇',save:'Speichern & Freunde testen 😏',book:'📚 Mehr Rätsel im Knobelzeit-Buch – Link in der Bio',
  q:[['Wie viele Herzen hat ein Oktopus?',['1','2','3']],['Welches Säugetier kann wirklich fliegen?',['Fledermaus','Flughörnchen','Pinguin']],['Wie viele Knochen hat ein Erwachsener?',['186','206','226']],['Welcher Planet ist am heißesten?',['Merkur','Venus','Mars']],['Wie viele Minuten hat ein Tag?',['1.440','1.240','2.400']]]},
 en:{brand:'RIDDLE TIME',f:["2 hearts pump blood through the gills, 1 through the body 🤯", "Flying squirrels only glide – the bat is the only mammal that truly flies", "Babies have about 300 – many fuse together as we grow", "Venus is hotter than Mercury: its thick atmosphere traps the heat (about 465 °C)", "24 hours × 60 minutes = 1,440"],ok:"CORRECT:",t1:'GENERAL KNOWLEDGE',t2:'TEST',h:'Only 5% get 5/5 😏',sw:'Swipe →',fq:'QUESTION',fa:'Answer on the next slide ➜',sol:'ANSWERS',cta:'How many did you get?',cta2:'Comment 0–5 👇',save:'Save it & test your friends 😏',book:'',
  q:[['How many hearts does an octopus have?',['1','2','3']],['Which mammal can truly fly?',['Bat','Flying squirrel','Penguin']],['How many bones does an adult have?',['186','206','226']],['Which planet is the hottest?',['Mercury','Venus','Mars']],['How many minutes are in a day?',['1,440','1,240','2,400']]]},
 es:{brand:'HORA DE ACERTIJOS',f:["2 corazones bombean sangre a las branquias y 1 al cuerpo 🤯", "La ardilla voladora solo planea: el único mamífero que vuela es el murciélago", "Los bebés tienen unos 300: muchos se fusionan al crecer", "Venus es más caliente que Mercurio: su atmósfera atrapa el calor (unos 465 °C)", "24 horas × 60 minutos = 1440"],ok:"CORRECTA:",t1:'CULTURA GENERAL',t2:'TEST',h:'Solo el 5 % saca 5/5 😏',sw:'Desliza →',fq:'PREGUNTA',fa:'Respuesta en la siguiente imagen ➜',sol:'RESPUESTAS',cta:'¿Cuántas acertaste?',cta2:'Comenta 0–5 👇',save:'Guárdalo y pon a prueba a tus amigos 😏',book:'📚 Más acertijos en el libro Hora de Acertijos – link en la bio',
  q:[['¿Cuántos corazones tiene un pulpo?',['1','2','3']],['¿Qué mamífero puede volar de verdad?',['Murciélago','Ardilla voladora','Pingüino']],['¿Cuántos huesos tiene un adulto?',['186','206','226']],['¿Qué planeta es el más caliente?',['Mercurio','Venus','Marte']],['¿Cuántos minutos tiene un día?',['1440','1240','2400']]]},
 pt:{brand:'HORA DA CHARADA',f:["2 corações bombeiam sangue para as guelras e 1 para o corpo 🤯", "O esquilo-voador só plana: o único mamífero que voa é o morcego", "Os bebés têm cerca de 300: muitos fundem-se ao crescer", "Vénus é mais quente do que Mercúrio: a atmosfera retém o calor (cerca de 465 °C)", "24 horas × 60 minutos = 1440"],ok:"CERTA:",t1:'CULTURA GERAL',t2:'TESTE',h:'Só 5 % acertam 5/5 😏',sw:'Desliza →',fq:'PERGUNTA',fa:'Resposta na próxima imagem ➜',sol:'RESPOSTAS',cta:'Quantas acertaste?',cta2:'Comenta 0–5 👇',save:'Guarda e testa os teus amigos 😏',book:'',
  q:[['Quantos corações tem um polvo?',['1','2','3']],['Que mamífero consegue mesmo voar?',['Morcego','Esquilo-voador','Pinguim']],['Quantos ossos tem um adulto?',['186','206','226']],['Qual é o planeta mais quente?',['Mercúrio','Vénus','Marte']],['Quantos minutos tem um dia?',['1440','1240','2400']]]},
 fr:{brand:"L'HEURE DES ÉNIGMES",f:["2 cœurs pompent le sang vers les branchies, 1 vers le corps 🤯", "L’écureuil volant ne fait que planer : seule la chauve-souris vole vraiment", "Les bébés en ont environ 300 : beaucoup fusionnent en grandissant", "Vénus est plus chaude que Mercure : son atmosphère piège la chaleur (env. 465 °C)", "24 heures × 60 minutes = 1 440"],ok:"BONNE RÉPONSE :",t1:'CULTURE GÉNÉRALE',t2:'TEST',h:'Seuls 5 % font 5/5 😏',sw:'Glisse →',fq:'QUESTION',fa:'Réponse sur l’image suivante ➜',sol:'RÉPONSES',cta:'Combien en as-tu eu ?',cta2:'Commente 0–5 👇',save:'Enregistre et teste tes amis 😏',book:'',
  q:[['Combien de cœurs a une pieuvre ?',['1','2','3']],['Quel mammifère peut vraiment voler ?',['Chauve-souris','Écureuil volant','Manchot']],['Combien d’os a un adulte ?',['186','206','226']],['Quelle planète est la plus chaude ?',['Mercure','Vénus','Mars']],['Combien de minutes dans une journée ?',['1 440','1 240','2 400']]]}};
const txt=(x:number,y:number,s:string,size:number,fill:string,stroke=12,anchor:any='middle')=><text x={x} y={y} textAnchor={anchor} fontFamily={FONT} fontWeight={700} fontSize={size} fill={fill} stroke={INK} strokeWidth={stroke} paintOrder="stroke">{s}</text>;
const fit=(s:string,max:number,w=960)=>Math.min(max,w/(s.length*.56));
const wrap=(s:string,n:number)=>{const w=s.split(' ');const o:string[]=[];let c='';for(const x of w){if((c+' '+x).trim().length>n&&c){o.push(c);c=x;}else c=(c+' '+x).trim();}if(c)o.push(c);return o;};
const KS:React.FC<{lang?:string,slide?:number}>=({lang='de',slide=0})=>{const L=TX[lang];
 const bg=<g><rect width={1080} height={1350} fill="#f3ead8"/>{[...Array(10)].map((_,i)=><circle key={i} cx={(i*197)%1080} cy={80+((i*331)%1250)} r={60+(i%3)*30} fill={Y} opacity={.1}/>)}
  <g transform="translate(540 80)"><rect x={-230} y={-38} width={460} height={70} rx={35} fill={R} stroke={INK} strokeWidth={6}/>{txt(0,13,L.brand,fit(L.brand,38,400),'#fff',0)}</g>
  {slide<11&&<g>{[...Array(12)].map((_,i)=><circle key={i} cx={540-165+i*30} cy={1300} r={9} fill={i===slide?R:'#00000030'}/>)}</g>}</g>;
 let body:any=null;
 if(slide===0){body=<g>
   <text x={540} y={330} textAnchor="middle" fontSize={150}>🧠</text>
   {txt(540,520,L.t1,Math.min(110,900/(L.t1.length*.68)),Y,16)}{txt(540,650,L.t2,130,'#fff',16)}
   <g transform="translate(540 790) rotate(-3)"><rect x={-400} y={-62} width={800} height={110} rx={30} fill={TE} stroke={INK} strokeWidth={8}/>{txt(0,18,L.h,fit(L.h,64,740),'#fff',8)}</g>
   <text x={540} y={1000} textAnchor="middle" fontSize={90}>{ICON.join(' ')}</text>
   <g transform="translate(540 1160)"><rect x={-200} y={-55} width={400} height={100} rx={50} fill={Y} stroke={INK} strokeWidth={8}/>{txt(0,18,L.sw,52,INK,0)}</g></g>;}
 else if(slide<=10&&slide%2===0){const i=slide/2-1;const [q,o]=L.q[i];const a=ANS[i];const fl=wrap(L.f[i],30);body=<g>
   {txt(540,210,`${L.fq} ${i+1}/5`,54,R,10)}
   <text x={540} y={400} textAnchor="middle" fontSize={150}>{ICON[i]}</text>
   {o.map((s:string,k:number)=>{const y=510+k*130;const ok=k===a;return <g key={k} transform={`translate(540 ${y})`} opacity={ok?1:.4}><rect x={-400} y={-54} width={800} height={108} rx={54} fill={ok?'#2a9d8f':'#fff'} stroke={INK} strokeWidth={7}/><circle cx={-330} cy={0} r={38} fill={[Y,TE,LI][k]} stroke={INK} strokeWidth={6}/>{txt(-330,16,'ABC'[k],44,'#fff',6)}{txt(30,19,s+(ok?'  ✅':''),fit(s,56,600),ok?'#fff':INK,ok?8:0)}</g>;})}
   <g transform="translate(540 1010) rotate(-1.5)"><rect x={-470} y={-110} width={940} height={60+fl.length*62} rx={30} fill={Y} stroke={INK} strokeWidth={8}/>{fl.map((s:string,k:number)=>txt(0,-40+k*62,s,fit(s,48,880),INK,0))}</g>
   {txt(540,1250,slide<10?L.sw:'',40,INK,0)}</g>;}
 else if(slide<=10){const i=(slide-1)/2;const [q,o]=L.q[i];const ql=wrap(q,22);body=<g>
   {txt(540,210,`${L.fq} ${i+1}/5`,54,R,10)}
   <text x={540} y={430} textAnchor="middle" fontSize={180}>{ICON[i]}</text>
   {ql.map((s:string,k:number)=>txt(540,560+k*86,s,fit(s,80,980),'#fff',13))}
   {o.map((s:string,k:number)=>{const y=560+ql.length*86+40+k*150;return <g key={k} transform={`translate(540 ${y})`}><rect x={-400} y={-58} width={800} height={116} rx={58} fill="#fff" stroke={INK} strokeWidth={7}/><circle cx={-330} cy={0} r={40} fill={[Y,TE,LI][k]} stroke={INK} strokeWidth={6}/>{txt(-330,17,'ABC'[k],48,'#fff',6)}{txt(30,19,s,fit(s,58,600),INK,0)}</g>;})}
   {txt(540,1250,L.fa,fit(L.fa,38,900),INK,0)}</g>;}
 else{body=<g>
   {txt(540,210,L.sol+' ✅',80,Y,14)}
   {L.q.map(([q,o]:any,i:number)=>{const y=330+i*150;return <g key={i} transform={`translate(540 ${y})`}><rect x={-460} y={-58} width={920} height={120} rx={30} fill="#fff" stroke={INK} strokeWidth={6}/><text x={-400} y={26} textAnchor="middle" fontSize={64}>{ICON[i]}</text>{txt(-330,22,`${i+1}.`,50,INK,0,'start')}<circle cx={-200} cy={0} r={38} fill={[Y,TE,LI][ANS[i]]} stroke={INK} strokeWidth={5}/>{txt(-200,16,'ABC'[ANS[i]],44,'#fff',5)}{txt(-140,20,o[ANS[i]],fit(o[ANS[i]],56,560),INK,0,'start')}</g>;})}
   <g transform="translate(540 1110) rotate(-2)"><rect x={-440} y={-80} width={880} height={160} rx={36} fill={Y} stroke={INK} strokeWidth={8}/>{txt(0,-8,L.cta,fit(L.cta,58,820),INK,0)}{txt(0,58,L.cta2,52,R,0)}</g>
   {txt(540,1245,L.book||L.save,fit(L.book||L.save,40,980),INK,0)}</g>;}
 return <AbsoluteFill><svg width={1080} height={1350} viewBox="0 0 1080 1350">{bg}{body}</svg></AbsoluteFill>;};
const Root:React.FC=()=><Still id="K" component={KS} width={1080} height={1350} defaultProps={{lang:'de',slide:0}}/>;
registerRoot(Root);
