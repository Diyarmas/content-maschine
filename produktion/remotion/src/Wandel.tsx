import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,FONT,fig,CAST} from './kit';
import WD from './w_wandel_de.json';
import {SCN} from './WandelV';
import {VW} from './wvvoices';
import KDE from './w_wandel_k_de.json';import XDE from './w_wandel_x_de.json';import XEN from './w_wandel_x_en.json';import XES from './w_wandel_x_es.json';import XPT from './w_wandel_x_pt.json';import KEN from './w_wandel_k_en.json';import KES from './w_wandel_k_es.json';import KPT from './w_wandel_k_pt.json';import KFR from './w_wandel_k_fr.json';import HDE from './w_wandel_h_de.json';import HEN from './w_wandel_h_en.json';import HES from './w_wandel_h_es.json';import HPT from './w_wandel_h_pt.json';import HFR from './w_wandel_h_fr.json';
// Veränderungsblindheit: Sessel wechselt in 15 s unbemerkt von Rot zu Blau. Danach Simons & Levin 1998 (Tür-Experiment).
// Sätze: 0 Hook,1 nicht sehen,2 15 s,3 schau hin,[15 s Countdown],4 Und?,5 gesehen?,6 rot,7 blau,8 langsam,9 Begriff,10 1998,11 Mann fragt,12 Tür,13 ausgetauscht,14 Hälfte,15 Gehirn,16 Rest,17 schick,18 findet er es?
const O='#ff8a1f',W='#ffffff',NAVY='#1d2540';
const L:any={de:{W:WD,
 h0:[['AUF DIESEM BILD',0],['VERÄNDERT SICH',0],['ETWAS',0]],h1:[['DU WIRST ES',0],['NICHT',1],['SEHEN',0]],sek:'SEKUNDEN',badge:['Schreib in die Kommentare,','sobald du es siehst!'],
 h4:[['HAST DU ES',0],['GESEHEN?',1]],before:'VORHER: GELB',now:'JETZT: MINT',bar:'15 SEKUNDEN · GANZ LANGSAM',h9:[['VERÄNDERUNGS-',0],['BLINDHEIT',1]],
 exp:'EXPERIMENT AUF DER STRASSE',ask:['Wo geht’s','zum Bahnhof?'],swap:'AUSGETAUSCHT!',h14:[['RUND DIE',0],['HÄLFTE',1]],sub14:'HAT ES NICHT BEMERKT',
 h15:[['ES MERKT SICH NUR',0],['DAS WICHTIGE',1]],h16:[['DEN REST',0],['FÜLLT ES AUF',1]],h17:[['SCHICK DAS',0],['EINEM FREUND',1]],pill:'15 SEK.',find:'Findet er es?'}};
const DEc=L.de;
L.kde={...DEc,W:KDE,short:1,h4:[['HAST DU ES',0],['GESEHEN?',1]]};
L.ken={W:KEN,short:1,h0:[['IN THIS PICTURE',0],['SOMETHING',0],['IS CHANGING',0]],h1:[["YOU WON'T",0],['SEE',1],['IT',0]],sek:'SECONDS',badge:['Comment the second','you spot it!'],
 h4:[['DID YOU',0],['SEE IT?',1]],before:'BEFORE: YELLOW',now:'NOW: MINT',bar:'15 SECONDS · REALLY SLOWLY',h9:[['CHANGE',0],['BLINDNESS',1]],h17:[['SEND THIS',0],['TO A FRIEND',1]],pill:'15 SEC.',find:'Can they spot it?'};
L.kes={W:KES,short:1,h0:[['EN ESTA IMAGEN',0],['ALGO ESTÁ',0],['CAMBIANDO',0]],h1:[['PERO NO LO',0],['VAS A VER',1]],sek:'SEGUNDOS',badge:['¡Comenta en cuanto','lo veas!'],
 h4:[['¿LO',0],['VISTE?',1]],before:'ANTES: AMARILLO',now:'AHORA: MENTA',bar:'15 SEGUNDOS · MUY DESPACIO',h9:[['CEGUERA',0],['AL CAMBIO',1]],h17:[['MÁNDALO A',0],['UN AMIGO',1]],pill:'15 SEG.',find:'¿Lo encuentra?'};
L.kpt={W:KPT,short:1,h0:[['NESTA IMAGEM',0],['ALGO ESTÁ',0],['A MUDAR',0]],h1:[['MAS TU NÃO',0],['VAIS VER',1]],sek:'SEGUNDOS',badge:['Comenta assim','que vires!'],
 h4:[['E ENTÃO?',0],['VISTE?',1]],before:'ANTES: AMARELO',now:'AGORA: MENTA',bar:'15 SEGUNDOS · MUITO DEVAGAR',h9:[['CEGUEIRA',0],['À MUDANÇA',1]],h17:[['ENVIA A',0],['UM AMIGO',1]],pill:'15 SEG.',find:'Ele encontra?'};
L.kfr={W:KFR,short:1,h0:[['SUR CETTE IMAGE',0],['QUELQUE CHOSE',0],['CHANGE',0]],h1:[['TU NE VAS PAS',0],['LE VOIR',1]],sek:'SECONDES',badge:['Commente dès que','tu le vois\u00a0!'],
 h4:[["TU L'AS",0],['VU\u00a0?',1]],before:'AVANT\u00a0: JAUNE',now:'APRÈS\u00a0: MENTHE',bar:'15 SECONDES · TRÈS LENTEMENT',h9:[['CÉCITÉ AU',0],['CHANGEMENT',1]],h17:[['ENVOIE ÇA',0],['À UN AMI',1]],pill:'15 SEC.',find:'Il le trouve\u00a0?'};

// Neue Szenen KW51-KW1
L['lampede']={...L.kde,W:VW['lampe_de'],sv:SCN['lampe'],before:'VORHER: ROT',now:'JETZT: BLAU'};
L['lampeen']={...L.ken,W:VW['lampe_en'],sv:SCN['lampe'],before:'BEFORE: RED',now:'NOW: BLUE'};
L['lampees']={...L.kes,W:VW['lampe_es'],sv:SCN['lampe'],before:'ANTES: ROJA',now:'AHORA: AZUL'};
L['lampept']={...L.kpt,W:VW['lampe_pt'],sv:SCN['lampe'],before:'ANTES: VERMELHO',now:'AGORA: AZUL'};
L['lampefr']={...L.kfr,W:VW['lampe_fr'],sv:SCN['lampe'],before:'AVANT : ROUGE',now:'APRÈS : BLEU'};
L['tuerde']={...L.kde,W:VW['tuer_de'],sv:SCN['tuer'],before:'VORHER: BLAU',now:'JETZT: GRÜN'};
L['tueren']={...L.ken,W:VW['tuer_en'],sv:SCN['tuer'],before:'BEFORE: BLUE',now:'NOW: GREEN'};
L['tueres']={...L.kes,W:VW['tuer_es'],sv:SCN['tuer'],before:'ANTES: AZUL',now:'AHORA: VERDE'};
L['tuerpt']={...L.kpt,W:VW['tuer_pt'],sv:SCN['tuer'],before:'ANTES: AZUL',now:'AGORA: VERDE'};
L['tuerfr']={...L.kfr,W:VW['tuer_fr'],sv:SCN['tuer'],before:'AVANT : BLEUE',now:'APRÈS : VERTE'};
L['tassede']={...L.kde,W:VW['tasse_de'],sv:SCN['tasse'],before:'VORHER: ORANGE',now:'JETZT: LILA'};
L['tasseen']={...L.ken,W:VW['tasse_en'],sv:SCN['tasse'],before:'BEFORE: ORANGE',now:'NOW: PURPLE'};
L['tassees']={...L.kes,W:VW['tasse_es'],sv:SCN['tasse'],before:'ANTES: NARANJA',now:'AHORA: MORADA'};
L['tassept']={...L.kpt,W:VW['tasse_pt'],sv:SCN['tasse'],before:'ANTES: LARANJA',now:'AGORA: ROXA'};
L['tassefr']={...L.kfr,W:VW['tasse_fr'],sv:SCN['tasse'],before:'AVANT : ORANGE',now:'APRÈS : VIOLETTE'};
L['marktde']={...L.tassede,sv:SCN['markt'],h0:[['DIESER',0],['WEIHNACHTSMARKT',0],['VERÄNDERT SICH',1]]};
L['markten']={...L.tasseen,sv:SCN['markt'],h0:[['SOMETHING AT THIS',0],['CHRISTMAS MARKET',0],['IS CHANGING',1]]};
L['marktes']={...L.tassees,sv:SCN['markt'],h0:[['ALGO EN ESTE',0],['MERCADO NAVIDEÑO',0],['ESTÁ CAMBIANDO',1]]};
L['marktpt']={...L.tassept,sv:SCN['markt'],h0:[['ALGO NESTE',0],['MERCADO DE NATAL',0],['ESTÁ A MUDAR',1]]};
L['marktfr']={...L.tassefr,sv:SCN['markt'],h0:[['QUELQUE CHOSE',0],['CHANGE SUR CE',0],['MARCHÉ DE NOËL',1]]};
L['kinderde']={...L.lampede,sv:SCN['kinder'],h0:[['DIESES',0],['KINDERZIMMER',0],['VERÄNDERT SICH',1]]};
L['kinderen']={...L.lampeen,sv:SCN['kinder'],h0:[["SOMETHING IN THIS",0],["KID'S ROOM",0],['IS CHANGING',1]]};
L['kinderes']={...L.lampees,sv:SCN['kinder'],h0:[['ALGO EN ESTE',0],['CUARTO INFANTIL',0],['ESTÁ CAMBIANDO',1]]};
L['kinderpt']={...L.lampept,sv:SCN['kinder'],h0:[['ALGO NESTE',0],['QUARTO DE CRIANÇA',0],['ESTÁ A MUDAR',1]]};
L['kinderfr']={...L.lampefr,sv:SCN['kinder'],h0:[['QUELQUE CHOSE',0],['CHANGE DANS CETTE',0],["CHAMBRE D'ENFANT",1]]};
L['handtuchde']={...L.kde,W:VW['handtuch_de'],sv:SCN['handtuch'],before:'VORHER: PINK',now:'JETZT: TÜRKIS'};
L['handtuchen']={...L.ken,W:VW['handtuch_en'],sv:SCN['handtuch'],before:'BEFORE: PINK',now:'NOW: TURQUOISE'};
L['handtuches']={...L.kes,W:VW['handtuch_es'],sv:SCN['handtuch'],before:'ANTES: ROSA',now:'AHORA: TURQUESA'};
L['handtuchpt']={...L.kpt,W:VW['handtuch_pt'],sv:SCN['handtuch'],before:'ANTES: ROSA',now:'AGORA: TURQUESA'};
L['handtuchfr']={...L.kfr,W:VW['handtuch_fr'],sv:SCN['handtuch'],before:'AVANT : ROSE',now:'APRÈS : TURQUOISE'};
L['jackede']={...L.kde,W:VW['jacke_de'],sv:SCN['jacke'],before:'VORHER: GELB',now:'JETZT: BLAU'};
L['jackeen']={...L.ken,W:VW['jacke_en'],sv:SCN['jacke'],before:'BEFORE: YELLOW',now:'NOW: BLUE'};
L['jackees']={...L.kes,W:VW['jacke_es'],sv:SCN['jacke'],before:'ANTES: AMARILLA',now:'AHORA: AZUL'};
L['jackept']={...L.kpt,W:VW['jacke_pt'],sv:SCN['jacke'],before:'ANTES: AMARELO',now:'AGORA: AZUL'};
L['jackefr']={...L.kfr,W:VW['jacke_fr'],sv:SCN['jacke'],before:'AVANT\u00a0: JAUNE',now:'APRÈS\u00a0: BLEUE'};
L['kerzede']={...L.kde,W:VW['kerze_de'],sv:SCN['kerze'],before:'VORHER: GRÜN',now:'JETZT: ROT'};
L['kerzeen']={...L.ken,W:VW['kerze_en'],sv:SCN['kerze'],before:'BEFORE: GREEN',now:'NOW: RED'};
L['kerzees']={...L.kes,W:VW['kerze_es'],sv:SCN['kerze'],before:'ANTES: VERDE',now:'AHORA: ROJA'};
L['kerzept']={...L.kpt,W:VW['kerze_pt'],sv:SCN['kerze'],before:'ANTES: VERDE',now:'AGORA: VERMELHA'};
L['kerzefr']={...L.kfr,W:VW['kerze_fr'],sv:SCN['kerze'],before:'AVANT\u00a0: VERTE',now:'APRÈS\u00a0: ROUGE'};
const cl=(x:number)=>Math.max(0,Math.min(1,x));
const ease=(x:number)=>{x=cl(x);return 1-Math.pow(1-x,3)};
const back=(x:number)=>{x=cl(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const chairCol=(u:number)=>{u=cl(u);const h=48+(155-48)*u,s=82-37*u,l=60+8*u;return `hsl(${h.toFixed(1)},${s.toFixed(1)}%,${l.toFixed(1)}%)`};
type Wd={w:string;s:number;e:number};
const sentsW=(W:any)=>{const S:Wd[][]=[];let cur:Wd[]=[];for(const x of W.words){cur.push(x);if(/[.?!:]$/.test(x.w)){S.push(cur);cur=[];}}return S;};
const head=(lines:[string,number][],y=170,size=86,p=1)=> <g transform={`translate(540 ${y}) scale(${p})`}>{lines.map(([s,o],i)=><text key={i} x={0} y={i*size*1.08} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={size} fill={o?O:W} stroke={NAVY} strokeWidth={16} paintOrder="stroke" strokeLinejoin="round">{s}</text>)}</g>;
const chair=(x:number,y:number,col:string,sc=1)=> <g transform={`translate(${x} ${y}) scale(${sc})`}>
 <ellipse cx={0} cy={6} rx={170} ry={22} fill="#000" opacity={.18}/>
 <rect x={-130} y={-40} width={16} height={46} rx={6} fill="#5a3a22"/><rect x={114} y={-40} width={16} height={46} rx={6} fill="#5a3a22"/>
 <rect x={-120} y={-330} width={240} height={250} rx={60} fill={col} stroke={NAVY} strokeWidth={8}/>
 <rect x={-96} y={-300} width={192} height={60} rx={30} fill="#fff" opacity={.18}/>
 <rect x={-150} y={-150} width={300} height={110} rx={34} fill={col} stroke={NAVY} strokeWidth={8}/>
 <rect x={-178} y={-210} width={64} height={180} rx={30} fill={col} stroke={NAVY} strokeWidth={8}/><rect x={114} y={-210} width={64} height={180} rx={30} fill={col} stroke={NAVY} strokeWidth={8}/>
 <rect x={-150} y={-60} width={300} height={22} fill="#000" opacity={.12}/></g>;
const cushion=(x:number,y:number,col:string,sc=1)=> <g transform={`translate(${x} ${y}) scale(${sc})`}><path d="M-62 -52 Q0 -64 62 -52 Q72 0 62 52 Q0 64 -62 52 Q-72 0 -62 -52Z" fill={col} stroke={NAVY} strokeWidth={7}/><path d="M-40 -30 Q0 -38 30 -28" stroke="#fff" strokeWidth={8} opacity={.35} fill="none" strokeLinecap="round"/></g>;
const sofa=(x:number,y:number,col:string)=> <g transform={`translate(${x} ${y})`}>
 <ellipse cx={0} cy={6} rx={300} ry={24} fill="#000" opacity={.18}/>
 {[-250,230].map((lx,i)=><rect key={i} x={lx} y={-40} width={20} height={46} rx={6} fill="#5a3a22"/>)}
 <rect x={-260} y={-300} width={520} height={210} rx={50} fill="#5f7d95" stroke={NAVY} strokeWidth={8}/>
 <rect x={-280} y={-150} width={560} height={110} rx={34} fill="#5f7d95" stroke={NAVY} strokeWidth={8}/>
 <rect x={-310} y={-210} width={70} height={180} rx={30} fill="#5f7d95" stroke={NAVY} strokeWidth={8}/><rect x={240} y={-210} width={70} height={180} rx={30} fill="#5f7d95" stroke={NAVY} strokeWidth={8}/>
 <line x1={0} y1={-150} x2={0} y2={-46} stroke={NAVY} strokeWidth={6}/>
 {cushion(-150,-180,col,.95)}{cushion(150,-180,'#e9dcc4',.95)}</g>;
const room=(t:number,col:string)=> <g>
 <rect x={0} y={420} width={1080} height={830} fill="#f3e3c3"/>
 {[...Array(12)].map((_,i)=><rect key={'s'+i} x={i*90+30} y={420} width={30} height={830} fill="#e9d5ae" opacity={.55}/>)}
 <rect x={0} y={1240} width={1080} height={280} fill="#c98b55"/>{[...Array(5)].map((_,i)=><line key={'p'+i} x1={0} y1={1280+i*52} x2={1080} y2={1280+i*52} stroke="#a86f40" strokeWidth={5}/>)}
 <rect x={0} y={1228} width={1080} height={22} fill="#f7f0e2" stroke={NAVY} strokeWidth={5}/>
 {/* Fenster */}
 <g><rect x={100} y={500} width={290} height={350} rx={10} fill="#9fd3ea" stroke={NAVY} strokeWidth={8}/><path d="M100 760 Q180 700 250 740 T390 720 L390 850 L100 850Z" fill="#7fc28a"/><circle cx={320} cy={570} r={34} fill="#ffd166"/>
  <line x1={245} y1={500} x2={245} y2={850} stroke="#fff" strokeWidth={10}/><line x1={100} y1={675} x2={390} y2={675} stroke="#fff" strokeWidth={10}/>
  <path d="M70 480 Q110 680 80 880 L140 880 Q150 680 130 480Z" fill="#2a9d8f" stroke={NAVY} strokeWidth={6}/><path d="M420 480 Q380 680 410 880 L350 880 Q340 680 360 480Z" fill="#2a9d8f" stroke={NAVY} strokeWidth={6}/>
  <rect x={60} y={468} width={370} height={18} rx={8} fill="#5a3a22"/></g>
 {/* Uhr */}
 <g transform="translate(560 580)"><circle r={62} fill="#fff" stroke={NAVY} strokeWidth={8}/>{[...Array(12)].map((_,i)=><circle key={i} cx={Math.sin(i*Math.PI/6)*46} cy={-Math.cos(i*Math.PI/6)*46} r={4} fill={NAVY}/>)}
  <line x1={0} y1={0} x2={28} y2={28} stroke="#e4572e" strokeWidth={5} strokeLinecap="round"/><line x1={0} y1={0} x2={22} y2={-18} stroke={NAVY} strokeWidth={8} strokeLinecap="round"/><circle r={6} fill={NAVY}/></g>
 {/* Bild */}
 <g><rect x={700} y={500} width={220} height={170} fill="#fff7e6" stroke="#5a3a22" strokeWidth={12}/><path d="M712 655 L770 585 L810 625 L850 575 L908 655Z" fill="#3d7ea6"/><circle cx={870} cy={540} r={16} fill="#ffc93c"/></g>
 {/* Regal */}
 <g><rect x={830} y={760} width={190} height={480} fill="#8a5a36" stroke={NAVY} strokeWidth={7}/>{[0,1,2].map(r=><g key={r}><rect x={842} y={880+r*120} width={166} height={10} fill="#5a3a22"/>{[...Array(5)].map((_,i)=><rect key={i} x={848+i*32} y={800+r*120+(i%2)*10} width={26} height={78-(i%2)*10} fill={['#e4572e','#ffc93c','#3d7ea6','#6a994e','#8e6bbf'][(i+r)%5]} stroke={NAVY} strokeWidth={3}/>)}</g>)}</g>
 {/* Stehlampe */}
 <g><line x1={600} y1={860} x2={600} y2={1230} stroke={NAVY} strokeWidth={10}/><ellipse cx={600} cy={1232} rx={50} ry={12} fill={NAVY}/><path d="M545 860 L655 860 L630 780 L570 780Z" fill="#ffc93c" stroke={NAVY} strokeWidth={6}/></g>
 {/* Teppich */}
 <ellipse cx={500} cy={1400} rx={400} ry={70} fill="#c8553d" stroke={NAVY} strokeWidth={6}/><ellipse cx={500} cy={1400} rx={320} ry={48} fill="none" stroke="#e08a6b" strokeWidth={10}/>
 {/* Beistelltisch + Pflanze */}
 <g><rect x={690} y={1100} width={120} height={14} rx={6} fill="#5a3a22"/><rect x={744} y={1110} width={14} height={120} fill="#5a3a22"/><path d="M720 1100 L780 1100 L772 1050 L728 1050Z" fill="#e4572e" stroke={NAVY} strokeWidth={5}/>
  {[-30,-10,10,30].map((a,i)=><ellipse key={i} cx={750+a} cy={1010-(i%2)*30} rx={16} ry={44} fill="#4f9d5b" stroke={NAVY} strokeWidth={4} transform={`rotate(${a} ${750+a} ${1010-(i%2)*30})`}/>)}</g>
 {/* Katze */}
 <g transform="translate(760 1390)"><ellipse cx={0} cy={0} rx={80} ry={36} fill="#8a8f9c" stroke={NAVY} strokeWidth={6}/><circle cx={-70} cy={-20} r={30} fill="#8a8f9c" stroke={NAVY} strokeWidth={6}/><path d="M-92 -40 L-86 -64 L-72 -46Z M-62 -48 L-50 -66 L-46 -42Z" fill="#8a8f9c" stroke={NAVY} strokeWidth={4}/><path d="M-82 -20 q6 4 12 0 M-64 -20 q6 4 12 0" stroke={NAVY} strokeWidth={3} fill="none"/><path d="M70 10 Q120 0 100 -30" stroke="#8a8f9c" strokeWidth={16} fill="none" strokeLinecap="round"/></g>
 {sofa(390,1300,col)}
</g>;
L.xde={...L.kde,W:XDE,xm:1,h0:[['DIESES',0],['WEIHNACHTSZIMMER',0],['VERÄNDERT SICH',0]],before:'VORHER: GOLD',now:'JETZT: SILBER',h9:[['DEIN GEHIRN',0],['MERKT ES NICHT',1]]};
L.xen={...L.ken,W:XEN,xm:1,h0:[['THIS CHRISTMAS',0],['ROOM',0],['IS CHANGING',0]],before:'BEFORE: GOLD',now:'NOW: SILVER',h9:[['YOUR BRAIN',0],['DOESN’T NOTICE',1]]};
L.xes={...L.kes,W:XES,xm:1,h0:[['ESTE SALÓN',0],['NAVIDEÑO',0],['ESTÁ CAMBIANDO',0]],before:'ANTES: DORADA',now:'AHORA: PLATEADA',h9:[['TU CEREBRO',0],['NO LO NOTA',1]]};
L.xpt={...L.kpt,W:XPT,xm:1,h0:[['ESTA SALA',0],['DE NATAL',0],['ESTÁ A MUDAR',0]],before:'ANTES: DOURADA',now:'AGORA: PRATEADA',h9:[['O TEU CÉREBRO',0],['NÃO REPARA',1]]};

L.hde={...L.kde,W:HDE,hd:1,gs:20,h0:[['IN DIESER KÜCHE',0],['VERÄNDERT SICH',0],['ETWAS',1]],h1:[['FINDEST DU ES',0],['IN 20 SEKUNDEN?',1]],hard:'BESONDERS SCHWER',before:'VORHER: GELB',now:'JETZT: OLIV',bar:'20 SEKUNDEN · EXTREM LANGSAM',h9:[['DIE MEISTEN',0],['SEHEN ES NIE',1]],pill:'20 SEK.'};
L.hen={...L.ken,W:HEN,hd:1,gs:20,h0:[['SOMETHING IN',0],['THIS KITCHEN',0],['IS CHANGING',1]],h1:[['CAN YOU SPOT IT',0],['IN 20 SECONDS?',1]],hard:'EXTRA HARD',before:'BEFORE: YELLOW',now:'NOW: OLIVE',bar:'20 SECONDS · EXTREMELY SLOWLY',h9:[['MOST PEOPLE',0],['NEVER SEE IT',1]],pill:'20 SEC.'};
L.hes={...L.kes,W:HES,hd:1,gs:20,h0:[['ALGO EN',0],['ESTA COCINA',0],['ESTÁ CAMBIANDO',1]],h1:[['¿LO ENCUENTRAS',0],['EN 20 SEGUNDOS?',1]],hard:'MUY DIFÍCIL',before:'ANTES: AMARILLA',now:'AHORA: OLIVA',bar:'20 SEGUNDOS · SÚPER DESPACIO',h9:[['LA MAYORÍA',0],['NUNCA LO VE',1]],pill:'20 SEG.'};
L.hpt={...L.kpt,W:HPT,hd:1,gs:20,h0:[['ALGO NESTA',0],['COZINHA',0],['ESTÁ A MUDAR',1]],h1:[['CONSEGUES',0],['ENCONTRAR',0],['EM 20 SEGUNDOS?',1]],hard:'MUITO DIFÍCIL',before:'ANTES: AMARELO',now:'AGORA: OLIVA',bar:'20 SEGUNDOS · MUITO DEVAGAR',h9:[['A MAIORIA',0],['NUNCA VÊ',1]],pill:'20 SEG.'};
L.hfr={...L.kfr,W:HFR,hd:1,gs:20,h0:[['QUELQUE CHOSE',0],['CHANGE DANS',0],['CETTE CUISINE',1]],h1:[['TU LE TROUVES',0],['EN 20 SECONDES\u00a0?',1]],hard:'TRÈS DIFFICILE',before:'AVANT\u00a0: JAUNE',now:'APRÈS\u00a0: OLIVE',bar:'20 SECONDES · TRÈS LENTEMENT',h9:[['LA PLUPART',0],['NE LE VOIENT PAS',1]],pill:'20 SEC.'};
const starCol=(u:number)=>{u=cl(u);const a=[232,180,30],b=[196,203,214];return `rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*u)).join(',')})`};
const starP=(r:number)=>[...Array(10)].map((_,i)=>{const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;return `${(Math.cos(a)*rr).toFixed(1)},${(Math.sin(a)*rr).toFixed(1)}`}).join(' ');
const star=(x:number,y:number,col:string,sc=1)=> <g transform={`translate(${x} ${y}) scale(${sc})`}><polygon points={starP(50)} fill={col} stroke={NAVY} strokeWidth={7} strokeLinejoin="round"/><polygon points={starP(24)} fill="#fff" opacity={.25}/></g>;
const xroom=(t:number,col:string)=> <g>
 <rect x={0} y={420} width={1080} height={830} fill="#efdcb8"/>
 {[...Array(12)].map((_,i)=><rect key={'s'+i} x={i*90+30} y={420} width={30} height={830} fill="#e4cfa4" opacity={.55}/>)}
 <rect x={0} y={1240} width={1080} height={280} fill="#c98b55"/>{[...Array(5)].map((_,i)=><line key={'p'+i} x1={0} y1={1280+i*52} x2={1080} y2={1280+i*52} stroke="#a86f40" strokeWidth={5}/>)}
 <rect x={0} y={1228} width={1080} height={22} fill="#f7f0e2" stroke={NAVY} strokeWidth={5}/>
 <g><rect x={100} y={500} width={290} height={350} rx={10} fill="#1f3a68" stroke={NAVY} strokeWidth={8}/><path d="M100 770 Q180 720 250 750 T390 735 L390 850 L100 850Z" fill="#f4f7fb"/><path d="M318 548 A26 26 0 1 0 340 590 A20 20 0 1 1 318 548Z" fill="#ffe8a3"/>
  {[...Array(14)].map((_,i)=><circle key={i} cx={110+((i*67)%270)} cy={510+((i*97)%250)} r={4} fill="#fff"/>)}
  <line x1={245} y1={500} x2={245} y2={850} stroke="#fff" strokeWidth={10}/><line x1={100} y1={675} x2={390} y2={675} stroke="#fff" strokeWidth={10}/>
  <path d="M70 480 Q110 680 80 880 L140 880 Q150 680 130 480Z" fill="#b23a3a" stroke={NAVY} strokeWidth={6}/><path d="M420 480 Q380 680 410 880 L350 880 Q340 680 360 480Z" fill="#b23a3a" stroke={NAVY} strokeWidth={6}/>
  <rect x={60} y={468} width={370} height={18} rx={8} fill="#5a3a22"/></g>
 <path d="M0 440 Q135 500 270 440 T540 440 T810 440 T1080 440" stroke="#2f7d4a" strokeWidth={22} fill="none"/>{[...Array(8)].map((_,i)=><circle key={'gl'+i} cx={67+i*135} cy={468} r={11} fill={['#e63946','#ffd166','#4cc9f0'][i%3]}/>)}
 <g transform="translate(560 580)"><circle r={62} fill="#fff" stroke={NAVY} strokeWidth={8}/>{[...Array(12)].map((_,i)=><circle key={i} cx={Math.sin(i*Math.PI/6)*46} cy={-Math.cos(i*Math.PI/6)*46} r={4} fill={NAVY}/>)}
  <line x1={0} y1={0} x2={28} y2={28} stroke="#e4572e" strokeWidth={5} strokeLinecap="round"/><line x1={0} y1={0} x2={22} y2={-18} stroke={NAVY} strokeWidth={8} strokeLinecap="round"/><circle r={6} fill={NAVY}/></g>
 <g><rect x={830} y={1150} width={40} height={80} fill="#6b4226" stroke={NAVY} strokeWidth={5}/>
  {[[1160,190,190],[1000,160,170],[850,120,150]].map(([by,w,h],i)=><path key={i} d={`M${850-w} ${by} L850 ${by-h} L${850+w} ${by}Z`} fill="#2f7d4a" stroke={NAVY} strokeWidth={7} strokeLinejoin="round"/>)}
  {[[780,1120,'#e63946'],[920,1110,'#4cc9f0'],[850,1060,'#ffd166'],[800,960,'#4cc9f0'],[905,975,'#e63946'],[850,880,'#e63946'],[760,1150,'#ffd166'],[945,1150,'#e63946']].map(([x,y,c]:any,i)=><circle key={i} cx={x} cy={y} r={15} fill={c} stroke={NAVY} strokeWidth={4}/>)}
  {star(850,712,col,.95)}</g>
 <g><rect x={660} y={1160} width={110} height={80} fill="#4cc9f0" stroke={NAVY} strokeWidth={6}/><rect x={706} y={1160} width={18} height={80} fill="#fff"/><rect x={940} y={1175} width={100} height={65} fill="#e63946" stroke={NAVY} strokeWidth={6}/><rect x={982} y={1175} width={16} height={65} fill="#ffd166"/></g>
 <ellipse cx={500} cy={1400} rx={400} ry={70} fill="#2f7d4a" stroke={NAVY} strokeWidth={6}/><ellipse cx={500} cy={1400} rx={320} ry={48} fill="none" stroke="#6fbf7f" strokeWidth={10}/>
 <g transform="translate(760 1390)"><ellipse cx={0} cy={0} rx={80} ry={36} fill="#8a8f9c" stroke={NAVY} strokeWidth={6}/><circle cx={-70} cy={-20} r={30} fill="#8a8f9c" stroke={NAVY} strokeWidth={6}/><path d="M-92 -40 L-86 -64 L-72 -46Z M-62 -48 L-50 -66 L-46 -42Z" fill="#8a8f9c" stroke={NAVY} strokeWidth={4}/><path d="M-82 -20 q6 4 12 0 M-64 -20 q6 4 12 0" stroke={NAVY} strokeWidth={3} fill="none"/><path d="M70 10 Q120 0 100 -30" stroke="#8a8f9c" strokeWidth={16} fill="none" strokeLinecap="round"/></g>
 <g transform="translate(390 1300)">
  <ellipse cx={0} cy={6} rx={300} ry={24} fill="#000" opacity={.18}/>{[-250,230].map((lx,i)=><rect key={i} x={lx} y={-40} width={20} height={46} rx={6} fill="#5a3a22"/>)}
  <rect x={-260} y={-300} width={520} height={210} rx={50} fill="#5f7d95" stroke={NAVY} strokeWidth={8}/><rect x={-280} y={-150} width={560} height={110} rx={34} fill="#5f7d95" stroke={NAVY} strokeWidth={8}/>
  <rect x={-310} y={-210} width={70} height={180} rx={30} fill="#5f7d95" stroke={NAVY} strokeWidth={8}/><rect x={240} y={-210} width={70} height={180} rx={30} fill="#5f7d95" stroke={NAVY} strokeWidth={8}/>
  <line x1={0} y1={-150} x2={0} y2={-46} stroke={NAVY} strokeWidth={6}/>{cushion(-150,-180,'#b23a3a',.95)}{cushion(150,-180,'#e9dcc4',.95)}</g>
</g>;

// ===== Küche (besonders schwer): Teekanne gelb -> nur halber Weg Richtung Dunkelgrün. NICHTS sonst bewegt sich. =====
const hCol=(u:number)=>{u=cl(u)*0.5;const a=[232,190,40],b=[40,110,60];return `rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*u)).join(',')})`};
const teapot=(x:number,y:number,col:string,sc=1)=> <g transform={`translate(${x} ${y}) scale(${sc})`}>
 <path d="M60 -10 Q120 -20 130 -80 L112 -84 Q100 -40 58 -40Z" fill={col} stroke={NAVY} strokeWidth={6} strokeLinejoin="round"/>
 <path d="M-62 -60 Q-118 -60 -112 -20 Q-106 18 -58 10" fill="none" stroke={NAVY} strokeWidth={22} strokeLinecap="round"/><path d="M-62 -60 Q-118 -60 -112 -20 Q-106 18 -58 10" fill="none" stroke={col} strokeWidth={10} strokeLinecap="round"/>
 <path d="M-70 -70 Q-80 30 0 34 Q80 30 70 -70 Q0 -96 -70 -70Z" fill={col} stroke={NAVY} strokeWidth={7}/>
 <path d="M-48 -78 Q0 -104 48 -78 L40 -92 Q0 -112 -40 -92Z" fill={col} stroke={NAVY} strokeWidth={6}/><circle cx={0} cy={-108} r={11} fill={col} stroke={NAVY} strokeWidth={5}/>
 <path d="M-44 -48 Q-50 -10 -30 10" stroke="#fff" strokeWidth={9} opacity={.35} fill="none" strokeLinecap="round"/></g>;
const kroom=(t:number,col:string)=> <g>
 <rect x={0} y={420} width={1080} height={830} fill="#eef3e8"/>
 {[...Array(13)].map((_,i)=><line key={'tv'+i} x1={i*90} y1={880} x2={i*90} y2={1080} stroke="#d4ddd0" strokeWidth={4}/>)}{[0,1,2].map(i=><line key={'th'+i} x1={0} y1={880+i*100} x2={1080} y2={880+i*100} stroke="#d4ddd0" strokeWidth={4}/>)}
 {[...Array(9)].map((_,i)=>[...Array(4)].map((_,j)=><rect key={'fl'+i+'_'+j} x={i*120} y={1240+j*70} width={120} height={70} fill={(i+j)%2?'#d9c4a3':'#f2e6cf'}/>))}
 <rect x={0} y={1228} width={1080} height={20} fill="#f7f0e2" stroke={NAVY} strokeWidth={5}/>
 {/* Fenster */}
 <g><rect x={90} y={480} width={300} height={300} rx={10} fill="#a9d8ee" stroke={NAVY} strokeWidth={8}/><path d="M90 700 Q170 650 240 690 T390 670 L390 780 L90 780Z" fill="#86c38f"/><circle cx={160} cy={660} r={38} fill="#4f9d5b" stroke={NAVY} strokeWidth={4}/><rect x={155} y={690} width={10} height={40} fill="#6b4226"/>
  <line x1={240} y1={480} x2={240} y2={780} stroke="#fff" strokeWidth={10}/><line x1={90} y1={630} x2={390} y2={630} stroke="#fff" strokeWidth={10}/>
  <path d="M70 465 L410 465 L400 530 Q320 560 240 530 Q160 560 80 530Z" fill="#e4572e" stroke={NAVY} strokeWidth={6}/>{[110,170,230,290,350].map((x,i)=><circle key={i} cx={x} cy={500} r={7} fill="#fff" opacity={.8}/>)}</g>
 {/* Uhr (steht still) */}
 <g transform="translate(500 560)"><circle r={56} fill="#fff" stroke={NAVY} strokeWidth={8}/>{[...Array(12)].map((_,i)=><circle key={i} cx={Math.sin(i*Math.PI/6)*42} cy={-Math.cos(i*Math.PI/6)*42} r={4} fill={NAVY}/>)}
  <line x1={0} y1={0} x2={-26} y2={22} stroke="#e4572e" strokeWidth={5} strokeLinecap="round"/><line x1={0} y1={0} x2={0} y2={-30} stroke={NAVY} strokeWidth={8} strokeLinecap="round"/><circle r={6} fill={NAVY}/></g>
 {/* Regal mit Gläsern */}
 <g><rect x={640} y={640} width={360} height={14} fill="#8a5a36" stroke={NAVY} strokeWidth={4}/><rect x={640} y={500} width={360} height={14} fill="#8a5a36" stroke={NAVY} strokeWidth={4}/>
  {[['#e4572e',660],['#ffc93c',730],['#6a994e',800],['#3d7ea6',870],['#8e6bbf',940]].map(([c,x]:any,i)=><g key={i}><rect x={x} y={560} width={50} height={80} rx={8} fill="#ffffffaa" stroke={NAVY} strokeWidth={4}/><rect x={x+4} y={590} width={42} height={46} rx={6} fill={c}/><rect x={x-2} y={548} width={54} height={16} rx={5} fill="#c9a26b" stroke={NAVY} strokeWidth={3}/></g>)}
  {[0,1,2].map(i=><circle key={'pl'+i} cx={690+i*130} cy={472} r={26} fill="#4f9d5b" stroke={NAVY} strokeWidth={4}/>)}{[0,1,2].map(i=><rect key={'pp'+i} x={670+i*130} y={470} width={40} height={30} fill="#c8553d" stroke={NAVY} strokeWidth={4}/>)}</g>
 {/* Arbeitsplatte + Herd */}
 <g><rect x={0} y={1080} width={760} height={150} fill="#7a9eb5" stroke={NAVY} strokeWidth={7}/>{[0,1,2,3].map(i=><g key={i}><rect x={20+i*185} y={1100} width={165} height={110} rx={8} fill="#8fb2c7" stroke={NAVY} strokeWidth={4}/><rect x={80+i*185} y={1118} width={45} height={10} rx={5} fill={NAVY}/></g>)}
  <rect x={-10} y={1060} width={780} height={26} fill="#d9d2c5" stroke={NAVY} strokeWidth={6}/>
  <rect x={70} y={1040} width={240} height={22} rx={6} fill="#3a3f4d"/><ellipse cx={130} cy={1040} rx={40} ry={8} fill="#1d2540"/><ellipse cx={250} cy={1040} rx={40} ry={8} fill="#1d2540"/>
  <g transform="translate(250 1000)"><path d="M-46 36 L-40 -10 Q0 -34 40 -10 L46 36Z" fill="#b8c0cc" stroke={NAVY} strokeWidth={5}/><rect x={-50} y={30} width={100} height={10} rx={4} fill="#8a93a3" stroke={NAVY} strokeWidth={3}/><path d="M-30 -18 Q0 -60 30 -18" fill="none" stroke={NAVY} strokeWidth={7}/></g>
  <g><rect x={420} y={1050} width={160} height={14} rx={6} fill="#aab4c0" stroke={NAVY} strokeWidth={4}/><path d="M560 1050 L560 990 Q560 970 530 970 L510 970" fill="none" stroke="#8a93a3" strokeWidth={10} strokeLinecap="round"/></g></g>
 {/* Kühlschrank */}
 <g><rect x={800} y={720} width={240} height={510} rx={22} fill="#f7f9fb" stroke={NAVY} strokeWidth={8}/><line x1={800} y1={900} x2={1040} y2={900} stroke={NAVY} strokeWidth={6}/><rect x={820} y={790} width={12} height={70} rx={6} fill="#aab4c0"/><rect x={820} y={930} width={12} height={110} rx={6} fill="#aab4c0"/>
  <rect x={900} y={780} width={70} height={52} fill="#fff7c2" stroke={NAVY} strokeWidth={3} transform="rotate(-6 935 806)"/><circle cx={960} cy={980} r={16} fill="#e4572e" stroke={NAVY} strokeWidth={3}/><circle cx={900} cy={1010} r={14} fill="#3d7ea6" stroke={NAVY} strokeWidth={3}/></g>
 {/* Lampe (hängt still) */}
 <g><line x1={610} y1={420} x2={610} y2={700} stroke={NAVY} strokeWidth={5}/><path d="M550 760 Q610 690 670 760Z" fill="#2a9d8f" stroke={NAVY} strokeWidth={6}/><ellipse cx={610} cy={762} rx={22} ry={8} fill="#ffd166"/></g>
 {/* Tisch mit Tischdecke */}
 <g><ellipse cx={540} cy={1500} rx={360} ry={30} fill="#000" opacity={.15}/>
  <rect x={300} y={1340} width={18} height={160} fill="#6b4226"/><rect x={762} y={1340} width={18} height={160} fill="#6b4226"/>
  <path d="M220 1300 L860 1300 L900 1400 L180 1400Z" fill="#fff" stroke={NAVY} strokeWidth={7}/>{[...Array(8)].map((_,i)=><rect key={i} x={230+i*80} y={1300} width={40} height={100} fill="#e4572e" opacity={.22}/>)}
  {/* Obstschale */}
  <g transform="translate(720 1300)"><path d="M-80 -10 Q0 50 80 -10Z" fill="#c9a26b" stroke={NAVY} strokeWidth={5}/><circle cx={-38} cy={-28} r={24} fill="#e63946" stroke={NAVY} strokeWidth={4}/><circle cx={4} cy={-36} r={24} fill="#6a994e" stroke={NAVY} strokeWidth={4}/><circle cx={44} cy={-26} r={22} fill="#ffb347" stroke={NAVY} strokeWidth={4}/></g>
  {/* Tassen */}
  <g transform="translate(560 1290)"><rect x={-28} y={-50} width={56} height={56} rx={10} fill="#3d7ea6" stroke={NAVY} strokeWidth={5}/><path d="M28 -36 Q50 -30 28 -10" fill="none" stroke={NAVY} strokeWidth={6}/></g>
  <g transform="translate(470 1305)"><rect x={-26} y={-46} width={52} height={52} rx={10} fill="#e9dcc4" stroke={NAVY} strokeWidth={5}/><path d="M-26 -32 Q-48 -26 -26 -6" fill="none" stroke={NAVY} strokeWidth={6}/></g>
  {teapot(350,1290,col,.8)}</g>
</g>;
const person=(x:number,y:number,c:string,sc=1)=> <g transform={`translate(${x} ${y}) scale(${sc})`}><circle cx={0} cy={-80} r={34} fill="#f1c7a3" stroke={W} strokeWidth={6}/><path d="M-46 0 Q-46 -46 0 -46 Q46 -46 46 0Z" fill={c} stroke={W} strokeWidth={6}/></g>;
const Wandel:React.FC<{lang:string}>=({lang})=>{
 const f=useCurrentFrame(),t=f/30,c=L[lang];const SW=sentsW(c.W);const s=(k:number)=>SW[k][0].s,e=(k:number)=>SW[k][SW[k].length-1].e;
 const g0=(c.W as any).gap[0],g1=(c.W as any).gap[1];const u=cl((t-g0)/(g1-g0));const CC=c.sv?c.sv.col:c.hd?hCol:c.xm?starCol:chairCol;const RM=c.sv?c.sv.room:c.hd?kroom:c.xm?xroom:room;const col=CC(t<g0?0:u);
 const FS=c.short?10:17;const scene=t<s(4)-.1?'A':t<s(10)-.1?'B':c.short?'F':t<s(14)-.1?'C':t<s(15)-.1?'D':t<s(17)-.1?'E':'F';
 // Untertitel
 const cur=SW.findIndex((ws,k)=>t>=ws[0].s-.05&&t<=(SW[k+1]?SW[k+1][0].s-.05:ws[ws.length-1].e+.6));
 const cap=()=>{if(cur<0||(t>g0&&t<g1))return null;const ws=SW[cur];const lines:Wd[][]=[[]];let n=0;for(const w of ws){if(n+w.w.length>20&&lines[lines.length-1].length){lines.push([]);n=0;}lines[lines.length-1].push(w);n+=w.w.length+1;}
  return <g>{lines.map((ln,i)=><text key={i} x={540} y={1650+i*78} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={62} stroke={NAVY} strokeWidth={14} paintOrder="stroke" strokeLinejoin="round">{ln.map((w,j)=><tspan key={j} fill={t>=w.s-.03&&t<=w.e+.12?O:W}>{(j?' ':'')+w.w}</tspan>)}</text>)}</g>};
 const dark=scene==='D'||scene==='E'||scene==='F';
 return <AbsoluteFill style={{background:dark?NAVY:'#8fc9e8'}}>
  <svg viewBox="0 0 1080 1920" width="100%" height="100%">
   {scene==='A'&&<g>{RM(t,col)}
     {t<s(1)-.05&&head(c.h0,140,84,back((t-s(0))/.35))}
     {t>=s(1)-.05&&t<g0&&head(c.h1,130,82,back((t-s(1))/.35))}
     {t>=s(2)-.05&&t<g0&&<g transform={`translate(540 ${c.hard&&c.h1.length>2?420:392}) scale(${back((t-s(2))/.3)})`}><rect x={c.hard?-290:-190} y={-44} width={c.hard?580:380} height={88} rx={44} fill={c.hard?'#e63946':O} stroke={NAVY} strokeWidth={7}/><text x={0} y={18} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={50} fill={W}>{c.hard||`${c.gs||15} ${c.sek}`}</text></g>}
     {t>=g0&&t<g1&&(()=>{const left=Math.max(1,Math.ceil(g1-t));const k=cl((t-g0)/(g1-g0));const r=Math.round(29+(228-29)*k),g=Math.round(37+(87-37)*k),b=Math.round(64+(46-64)*k);
       return <g><g transform="translate(540 220)"><rect x={-170} y={-150} width={340} height={260} rx={34} fill={`rgb(${r},${g},${b})`} stroke={W} strokeWidth={8}/><text x={0} y={40} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={170} fill={W}>{left}</text><text x={0} y={92} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={40} fill={W}>{c.sek}</text></g>
        <g transform="translate(540 1650)"><rect x={-430} y={-80} width={860} height={160} rx={30} fill={W} stroke={NAVY} strokeWidth={7}/><text x={0} y={-12} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={44} fill={NAVY}>{c.badge[0]}</text><text x={0} y={46} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={48} fill={O}>{c.badge[1]}</text></g></g>})()}
     {t>=g1&&(c.short?head(c.h4,150,92):head([[c.h4[0][0],0]],150,88))}
   </g>}
   {scene==='B'&&<g>{RM(t,CC(1))}<rect width={1080} height={1920} fill="#0b1024" opacity={.62}/>
     {t<s(9)-.05?head(c.h4,150,92):head(c.h9,150,92,back((t-s(9))/.35))}
     {[[290,0,c.before,s(6)],[790,1,c.now,s(7)]].map(([x,v,lab,a]:any,i)=>{const p=back((t-(i?s(7):s(5)))/.35);return <g key={i} transform={`translate(${x} 860) scale(${p})`}>
       <rect x={-230} y={-260} width={460} height={480} rx={30} fill="#f3e3c3" stroke={W} strokeWidth={8}/>{c.sv?c.sv.zoom(CC(v)):c.hd?teapot(0,40,CC(v),2.1):c.xm?star(0,0,CC(v),3.2):cushion(0,0,chairCol(v),2.4)}
       {t>=a-.05&&<g transform={`translate(0 290) scale(${back((t-a)/.3)})`}><rect x={-210} y={-44} width={420} height={88} rx={22} fill={c.sv?c.sv.tag[v]:c.hd?(v?'#7d8a32':'#d9b21c'):c.xm?(v?'#8e9aab':'#d4a017'):(v?'#3fae86':'#e2b21c')} stroke={W} strokeWidth={6}/><text x={0} y={17} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={Math.min(46,370/(String(lab).length*.6))} fill={W}>{lab}</text></g>}</g>})}
     {t>=s(7)&&<path d="M505 860 L575 860 M555 835 L580 860 L555 885" stroke={W} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={ease((t-s(7))/.3)}/>}
     {t>=s(8)-.05&&<g transform={`translate(540 1300) scale(${back((t-s(8))/.35)})`}><rect x={-440} y={-50} width={880} height={100} rx={50} fill={W}/><text x={0} y={18} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={46} fill={NAVY}>{c.bar}</text></g>}
   </g>}
   {scene==='C'&&(()=>{const dA=s(12),dB=e(12)+.3;const dx=-260+(1340+260)*cl((t-dA)/(dB-dA));const swapped=t>=dA&&dx>420;
     return <g><rect width={1080} height={1920} fill="#bfe3f2"/>
     <g><rect x={140} y={560} width={800} height={720} fill="#e8d8bd" stroke={NAVY} strokeWidth={8}/><path d="M100 570 L540 380 L980 570Z" fill="#c7a77c" stroke={NAVY} strokeWidth={8}/>{[...Array(5)].map((_,i)=><rect key={i} x={200+i*150} y={640} width={60} height={600} fill="#f7efe0" stroke={NAVY} strokeWidth={6}/>)}<rect x={470} y={1080} width={140} height={200} fill="#5a3a22" stroke={NAVY} strokeWidth={6}/></g>
     <rect x={0} y={1280} width={1080} height={640} fill="#9aa3ad"/><rect x={0} y={1280} width={1080} height={20} fill="#6b7480"/>
     {head([[c.exp,0]],300,58)}
     <g transform={`translate(540 160) scale(${back((t-s(10))/.35)})`}><rect x={-150} y={-70} width={300} height={140} rx={30} fill={O} stroke={NAVY} strokeWidth={8}/><text x={0} y={34} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={96} fill={W}>1998</text></g>
     {fig(760,1560,'wd_pass',{...CAST.zeynep},'',.95,{look:-1})}
     {!swapped?fig(320,1560,'wd_a',{...CAST.dragan,c:O},'',.95,{look:1}):fig(320,1560,'wd_b',{...CAST.peter,c:'#8e6bbf'},'',1,{look:1})}
     {t>=s(11)&&t<dA+.2&&<g transform={`translate(330 830) scale(${back((t-s(11))/.3)})`}><rect x={-200} y={-90} width={400} height={170} rx={30} fill={W} stroke={NAVY} strokeWidth={7}/><path d="M-20 78 L10 130 L30 78Z" fill={W} stroke={NAVY} strokeWidth={7}/><text x={0} y={-12} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={48} fill={NAVY}>{c.ask[0]}</text><text x={0} y={46} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={48} fill={NAVY}>{c.ask[1]}</text></g>}
     {t>=dA&&t<=dB&&<g transform={`translate(${dx} 1560)`}>{[-110,110].map((lx,i)=><g key={i}><rect x={lx-34} y={-110} width={24} height={110} fill={NAVY}/><rect x={lx+10} y={-110} width={24} height={110} fill={NAVY}/></g>)}<rect x={-190} y={-760} width={380} height={660} rx={10} fill="#a0693d" stroke={NAVY} strokeWidth={9}/><rect x={-150} y={-710} width={300} height={260} rx={8} fill="none" stroke="#7a4a2a" strokeWidth={8}/><rect x={-150} y={-420} width={300} height={260} rx={8} fill="none" stroke="#7a4a2a" strokeWidth={8}/><circle cx={130} cy={-430} r={16} fill="#ffc93c" stroke={NAVY} strokeWidth={4}/></g>}
     {t>=s(13)&&<g transform={`translate(320 820) rotate(-6) scale(${back((t-s(13))/.35)})`}><rect x={-250} y={-60} width={500} height={120} rx={26} fill="#8e6bbf" stroke={W} strokeWidth={8}/><text x={0} y={22} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={60} fill={W}>{c.swap}</text></g>}
     </g>})()}
   {scene==='D'&&<g>{head(c.h14,330,120,back((t-s(14))/.35))}<text x={540} y={590} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={52} fill={W}>{c.sub14}</text>
     {[...Array(15)].map((_,i)=>{const r=Math.floor(i/5),q=i%5;const on=[0,2,3,6,8,9,12].includes(i)&&t>=s(14)+.4+i*.06;return <g key={i}>{person(220+q*160,880+r*240,on?O:'#4a5578',1.3)}</g>})}
   </g>}
   {scene==='E'&&<g>{head(t<s(16)-.05?c.h15:c.h16,200,84)}
     <g transform="translate(540 1060) scale(.8) translate(-540 -960)"><rect x={0} y={420} width={1080} height={1100} fill="#000"/>{room(t,chairCol(1))}
      {[...Array(6)].map((_,r)=>[...Array(6)].map((_,q)=>{const x=q*180,y=420+r*183;const keep=(q<=2&&r<=2)||(q===3&&r===0)||(q>=3&&r>=4&&q<=4);return <g key={r+'_'+q}>{!keep&&<rect x={x} y={y} width={180} height={183} fill={NAVY} opacity={t>=s(16)?.86:.55}/>}<rect x={x} y={y} width={180} height={183} fill="none" stroke={NAVY} strokeWidth={6}/></g>}))}
      {[[90,460,320,420],[490,500,140,160],[660,1320,200,120]].map(([x,y,w,h],i)=><rect key={i} x={x} y={y} width={w} height={h} rx={14} fill="none" stroke={O} strokeWidth={12} opacity={ease((t-s(15)-.3-i*.25)/.3)}/>)}</g>
   </g>}
   {scene==='F'&&<g>{head(c.h17,200,92,back((t-s(FS))/.35))}
     <g transform="translate(540 1080)"><rect x={-250} y={-500} width={500} height={960} rx={60} fill="#11162b" stroke={W} strokeWidth={10}/><rect x={-60} y={-480} width={120} height={22} rx={11} fill="#2c3352"/>
      <g transform="scale(.42) translate(-540 -960)"><rect x={0} y={420} width={1080} height={1100} fill="#f3e3c3"/>{RM(t,CC(0))}</g>
      <g transform={`translate(${200+120*ease((t-s(FS)-.4)/.8)} ${-430-160*ease((t-s(FS)-.4)/.8)}) rotate(-20) scale(1.3)`}><path d="M-60 0 L60 -40 L20 50 L5 10Z" fill={O} stroke={W} strokeWidth={5} strokeLinejoin="round"/></g>
      {t>=s(FS+1)-.05&&<g transform={`translate(0 540) scale(${back((t-s(FS+1))/.35)})`}><rect x={-130} y={-46} width={260} height={92} rx={46} fill={O} stroke={W} strokeWidth={6}/><text x={0} y={18} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={50} fill={W}>{c.pill}</text></g>}</g>
     {t>=s(FS+1)&&<text x={540} y={1790} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={64} fill={W}>{c.find}</text>}
   </g>}
   {scene!=='F'&&cap()}
  </svg>
 </AbsoluteFill>;
};
export const WandelDE:React.FC=()=><Wandel lang="de"/>;
export const WK:React.FC<{lang:string}>=({lang})=><Wandel lang={lang}/>;
export {L as WL,head as wHead,back as wBack,ease as wEase,cl as wCl,xroom as wXroom,star as wStar};
