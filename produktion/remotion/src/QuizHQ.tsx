import React from 'react';
import {useCurrentFrame, AbsoluteFill} from 'remotion';
import {N,Y,R,G,C,cl,PB,FONT,sents,countdown,stamp,fig,flash,vign} from './kit';
import Q1D from './w_quiz1_de.json'; import Q1E from './w_quiz1_en.json'; import Q1S from './w_quiz1_es.json'; import Q1P from './w_quiz1_pt.json';
import Q1F from './w_quiz1_fr.json';
import Q3D from './w_quiz3_de.json'; import Q3E from './w_quiz3_en.json'; import Q3S from './w_quiz3_es.json'; import Q3P from './w_quiz3_pt.json'; import Q2F from './w_quiz2_fr.json';
import Q2D from './w_quiz2_de.json'; import Q2E from './w_quiz2_en.json'; import Q2S from './w_quiz2_es.json'; import Q2P from './w_quiz2_pt.json';
import Q4D from './w_fq4_de.json'; import Q4E from './w_fq4_en.json'; import Q4S from './w_fq4_es.json'; import Q4P from './w_fq4_pt.json'; import Q4F from './w_fq4_fr.json';
import Q5D from './w_wq5_de.json'; import Q5E from './w_wq5_en.json'; import Q5S from './w_wq5_es.json'; import Q5P from './w_wq5_pt.json'; import Q5F from './w_wq5_fr.json';
// „3 Fangfragen“: pro Frage Satzindizes {s:Start(„Frage 1“), q:[Fragesätze], cd:[3,2,1], a:Antwort, x:Erklärung}; Outro o:[...]
const BR={n:'',c:'#b08d57',hair:'short',hc:'#4a3728',skin:'#f1c7a3',h:520};
type Q={s:number;q:number[];cd:number[];a:number;x:number;txt:string;ans:string;exp:string};
const EP:any={
 '5de':{W:Q5D,xmas:1,title:'3 WEIHNACHTS-RÄTSEL: WAS BIN ICH?',sub:'NUR 5 % SCHAFFEN ALLE',lbl:'RÄTSEL',sol:'RICHTIG:',end:['WIE VIELE', 'HATTEST DU?'],endS:'🧠 = 3 · 🥔 = 0',name:'KOMMISSAR BRANDT',
  Q:[{s:3,q:[4,5,6],cd:[7,8,9],a:10,x:11,txt:'Ich habe Nadeln, aber ich nähe nicht. Ich trage Kugeln, aber ich spiele nicht Fußball. Was bin ich?',ans:'EIN TANNENBAUM 🎄',exp:'Mit Nadeln und Christbaumkugeln.'},{s:12,q:[13,14,15],cd:[16,17,18],a:19,x:20,txt:'Ich habe einen Hals, aber keinen Kopf. Zwei Arme, aber keine Hände. Was bin ich?',ans:'EIN PULLOVER',exp:'Am liebsten ein hässlicher Weihnachtspulli.'},{s:21,q:[22,23],cd:[24,25,26],a:27,x:28,txt:'Je mehr ich schwitze, desto kleiner werde ich. Was bin ich?',ans:'EINE KERZE 🕯️',exp:'Das Wachs läuft an ihr herunter.'}],o:29},
 '5en':{W:Q5E,xmas:1,title:'3 CHRISTMAS RIDDLES: WHAT AM I?',sub:'ONLY 5% GET ALL 3',lbl:'RIDDLE',sol:'ANSWER:',end:['HOW MANY', 'DID YOU GET?'],endS:'🧠 = 3 · 🥔 = 0',name:'INSPECTOR BRADLEY',
  Q:[{s:3,q:[4,5,6],cd:[7,8,9],a:10,x:11,txt:"I have needles, but I don't sew. I wear balls, but I don't play football. What am I?",ans:'A CHRISTMAS TREE 🎄',exp:'With needles and baubles.'},{s:12,q:[13,14,15],cd:[16,17,18],a:19,x:20,txt:'I have a neck, but no head. Two arms, but no hands. What am I?',ans:'A SWEATER',exp:'Preferably an ugly Christmas sweater.'},{s:21,q:[22,23],cd:[24,25,26],a:27,x:28,txt:'The more I sweat, the smaller I get. What am I?',ans:'A CANDLE 🕯️',exp:'The wax runs down its sides.'}],o:29},
 '5es':{W:Q5S,xmas:1,title:'3 ACERTIJOS DE NAVIDAD: ¿QUÉ SOY?',sub:'SOLO EL 5 % ACIERTA TODOS',lbl:'ACERTIJO',sol:'RESPUESTA:',end:['¿CUÁNTOS', 'ACERTASTE?'],endS:'🧠 = 3 · 🥔 = 0',name:'INSPECTOR BERMÚDEZ',
  Q:[{s:3,q:[4,5,6],cd:[7,8,9],a:10,x:11,txt:'Tengo agujas, pero no coso. Llevo bolas, pero no juego al fútbol. ¿Qué soy?',ans:'UN ÁRBOL DE NAVIDAD 🎄',exp:'Con agujas y bolas de Navidad.'},{s:12,q:[13,14,15],cd:[16,17,18],a:19,x:20,txt:'Tengo cuello, pero no cabeza. Dos brazos, pero no manos. ¿Qué soy?',ans:'UN JERSEY',exp:'Mejor si es un jersey navideño feo.'},{s:21,q:[22,23],cd:[24,25,26],a:27,x:28,txt:'Cuanto más sudo, más pequeña me hago. ¿Qué soy?',ans:'UNA VELA 🕯️',exp:'La cera le cae por los lados.'}],o:29},
 '5pt':{W:Q5P,xmas:1,title:'3 CHARADAS DE NATAL: O QUE SOU EU?',sub:'SÓ 5 % ACERTAM TODAS',lbl:'CHARADA',sol:'RESPOSTA:',end:['QUANTAS', 'ACERTASTE?'],endS:'🧠 = 3 · 🥔 = 0',name:'INSPETOR BARBOSA',
  Q:[{s:3,q:[4,5,6],cd:[7,8,9],a:10,x:11,txt:'Tenho agulhas, mas não coso. Tenho bolas, mas não jogo à bola. O que sou eu?',ans:'UMA ÁRVORE DE NATAL 🎄',exp:'Com agulhas e bolas de Natal.'},{s:12,q:[13,14,15],cd:[16,17,18],a:19,x:20,txt:'Tenho gola, mas não tenho cabeça. Dois braços, mas não tenho mãos. O que sou eu?',ans:'UMA CAMISOLA',exp:'De preferência uma camisola de Natal bem feia.'},{s:21,q:[22,23],cd:[24,25,26],a:27,x:28,txt:'Quanto mais suo, mais pequena fico. O que sou eu?',ans:'UMA VELA 🕯️',exp:'A cera escorre-lhe pelos lados.'}],o:29},
 '5fr':{W:Q5F,xmas:1,title:'3 DEVINETTES DE NOËL : QUI SUIS-JE ?',sub:'PRESQUE PERSONNE NE TROUVE TOUT',lbl:'DEVINETTE',sol:'RÉPONSE :',end:['COMBIEN', 'EN AS-TU ?'],endS:'🧠 = 3 · 🥔 = 0',name:'COMMISSAIRE BERNARD',
  Q:[{s:3,q:[4,5,6],cd:[7,8,9],a:10,x:11,txt:"J'ai des aiguilles, mais je ne couds pas. Je porte des boules, mais je ne joue pas aux boules. Qui suis-je ?",ans:'UN SAPIN DE NOËL 🎄',exp:'Avec ses aiguilles et ses boules.'},{s:12,q:[13,14,15],cd:[16,17,18],a:19,x:20,txt:"J'ai un col, mais pas de tête. Deux bras, mais pas de mains. Qui suis-je ?",ans:'UN PULL',exp:'De préférence un pull de Noël bien moche.'},{s:21,q:[22,23],cd:[24,25,26],a:27,x:28,txt:'Plus je transpire, plus je rapetisse. Qui suis-je ?',ans:'UNE BOUGIE 🕯️',exp:'La cire coule le long de ses côtés.'}],o:29},
 '4de':{W:Q4D,xmas:1,title:'DIE 3 FIESESTEN FANGFRAGEN',sub:'NUR 5 % SCHAFFEN ALLE',lbl:'FRAGE',sol:'RICHTIG:',end:['WIE VIELE', 'HATTEST DU?'],endS:'🧠 = 3 · 🥔 = 0',name:'KOMMISSAR BRANDT',
  Q:[{s:2,q:[3,4],cd:[5,6,7],a:8,x:9,txt:'Ein Hahn legt ein Ei genau auf die Spitze vom Scheunendach. Auf welche Seite rollt es?',ans:'AUF KEINE',exp:'Hähne legen keine Eier.'},{s:10,q:[11],cd:[12,13,14],a:15,x:16,txt:'Darf ein Mann die Schwester seiner Witwe heiraten?',ans:'NEIN',exp:'Wer eine Witwe hinterlässt, ist tot.'},{s:17,q:[18],cd:[19,20,21],a:22,x:23,txt:'Was wird nasser, je mehr es trocknet?',ans:'EIN HANDTUCH',exp:'Es trocknet dich ab – und wird selbst nass.'}],o:24},
 '4en':{W:Q4E,xmas:1,title:'THE 3 NASTIEST TRICK QUESTIONS',sub:'ONLY 5% GET ALL 3',lbl:'QUESTION',sol:'ANSWER:',end:['HOW MANY', 'DID YOU GET?'],endS:'🧠 = 3 · 🥔 = 0',name:'INSPECTOR BRADLEY',
  Q:[{s:2,q:[3,4],cd:[5,6,7],a:8,x:9,txt:'A rooster lays an egg right on the peak of the barn roof. Which side does it roll down?',ans:'NEITHER SIDE',exp:"Roosters don't lay eggs."},{s:10,q:[11],cd:[12,13,14],a:15,x:16,txt:"Can a man marry his widow's sister?",ans:'NO',exp:"If he left a widow, he's dead."},{s:17,q:[18],cd:[19,20,21],a:22,x:23,txt:'What gets wetter the more it dries?',ans:'A TOWEL',exp:'It dries you off – and gets wet itself.'}],o:24},
 '4es':{W:Q4S,xmas:1,title:'LAS 3 PREGUNTAS TRAMPA MÁS CRUELES',sub:'SOLO EL 5 % ACIERTA TODAS',lbl:'PREGUNTA',sol:'RESPUESTA:',end:['¿CUÁNTAS', 'ACERTASTE?'],endS:'🧠 = 3 · 🥔 = 0',name:'INSPECTOR BERMÚDEZ',
  Q:[{s:2,q:[3,4],cd:[5,6,7],a:8,x:9,txt:'Un gallo pone un huevo justo en la punta del tejado del granero. ¿Hacia qué lado rueda?',ans:'HACIA NINGUNO',exp:'Los gallos no ponen huevos.'},{s:10,q:[11],cd:[12,13,14],a:15,x:16,txt:'¿Puede un hombre casarse con la hermana de su viuda?',ans:'NO',exp:'Si deja una viuda, está muerto.'},{s:17,q:[18],cd:[19,20,21],a:22,x:23,txt:'¿Qué se moja más cuanto más seca?',ans:'UNA TOALLA',exp:'Te seca a ti… y se moja ella.'}],o:24},
 '4pt':{W:Q4P,xmas:1,title:'AS 3 PERGUNTAS RASTEIRAS MAIS CRUÉIS',sub:'SÓ 5 % ACERTAM TODAS',lbl:'PERGUNTA',sol:'RESPOSTA:',end:['QUANTAS', 'ACERTASTE?'],endS:'🧠 = 3 · 🥔 = 0',name:'INSPETOR BARBOSA',
  Q:[{s:2,q:[3,4],cd:[5,6,7],a:8,x:9,txt:'Um galo põe um ovo mesmo no topo do telhado do celeiro. Para que lado rola?',ans:'PARA NENHUM',exp:'Os galos não põem ovos.'},{s:10,q:[11],cd:[12,13,14],a:15,x:16,txt:'Um homem pode casar com a irmã da sua viúva?',ans:'NÃO',exp:'Se deixou uma viúva, está morto.'},{s:17,q:[18],cd:[19,20,21],a:22,x:23,txt:'O que fica mais molhado quanto mais seca?',ans:'UMA TOALHA',exp:'Seca-te a ti… e fica ela molhada.'}],o:24},
 '4fr':{W:Q4F,xmas:1,title:'LES 3 QUESTIONS PIÈGES LES PLUS VICIEUSES',sub:'SEULS 5 % TROUVENT TOUT',lbl:'QUESTION',sol:'RÉPONSE :',end:['COMBIEN', 'EN AS-TU ?'],endS:'🧠 = 3 · 🥔 = 0',name:'COMMISSAIRE BERNARD',
  Q:[{s:2,q:[3,4],cd:[5,6,7],a:8,x:9,txt:'Un coq pond un œuf pile sur le faîte du toit de la grange. De quel côté roule-t-il ?',ans:"D'AUCUN CÔTÉ",exp:"Les coqs ne pondent pas d'œufs."},{s:10,q:[11],cd:[12,13,14],a:15,x:16,txt:'Un homme peut-il épouser la sœur de sa veuve ?',ans:'NON',exp:"S'il laisse une veuve, il est mort."},{s:17,q:[18],cd:[19,20,21],a:22,x:23,txt:"Qu'est-ce qui est de plus en plus mouillé à mesure qu'il sèche ?",ans:'UNE SERVIETTE',exp:'Elle te sèche… et se mouille elle-même.'}],o:24},
 '3de':{W:Q3D,xmas:1,title:'3 WEIHNACHTS-FANGFRAGEN',sub:'NUR 5 % SCHAFFEN ALLE',lbl:'FRAGE',sol:'RICHTIG:',end:['WIE VIELE','HATTEST DU?'],endS:'0 · 1 · 2 · 3 👇',name:'KOMMISSAR BRANDT',
  Q:[{s:1,q:[2,3,4,5],cd:[6,7,8],a:9,x:10,txt:'Heiligabend: Du gehst um 20 Uhr ins Bett und stellst deinen alten Zeiger-Wecker auf 9 Uhr. Wie viele Stunden schläfst du?',ans:'1 STUNDE',exp:'Er klingelt schon um 21 Uhr.'},{s:11,q:[12,13,14],cd:[15,16,17],a:18,x:19,txt:'Auf dem Teller liegen 5 Plätzchen. Du nimmst 3 weg. Wie viele hast du?',ans:'DU HAST 3',exp:'Die 3, die du genommen hast.'},{s:20,q:[21,22,23],cd:[24,25,26],a:27,x:28,txt:'Der Weihnachtsexpress ist ein Elektrozug. Er fährt nach Norden, der Wind weht nach Süden. Wohin zieht der Rauch?',ans:'NIRGENDWOHIN',exp:'Ein Elektrozug macht keinen Rauch.'}],o:29},
 '3en':{W:Q3E,xmas:1,title:'3 CHRISTMAS TRICK QUESTIONS',sub:'ONLY 5% GET ALL 3',lbl:'QUESTION',sol:'ANSWER:',end:['HOW MANY','DID YOU GET?'],endS:'0 · 1 · 2 · 3 👇',name:'INSPECTOR BRADLEY',
  Q:[{s:1,q:[2,3,4,5],cd:[6,7,8],a:9,x:10,txt:'Christmas Eve: you go to bed at 8 PM and set your old wind-up alarm clock for 9. How many hours do you sleep?',ans:'1 HOUR',exp:'It rings at 9 PM.'},{s:11,q:[12,13,14],cd:[15,16,17],a:18,x:19,txt:'There are 5 cookies on the plate. You take away 3. How many do you have?',ans:'YOU HAVE 3',exp:'The 3 you took.'},{s:20,q:[21,22,23],cd:[24,25,26],a:27,x:28,txt:'The Christmas Express is an electric train. It goes north, the wind blows south. Which way does the smoke go?',ans:'NOWHERE',exp:'An electric train makes no smoke.'}],o:29},
 '3es':{W:Q3S,xmas:1,title:'3 PREGUNTAS TRAMPA DE NAVIDAD',sub:'SOLO EL 5 % ACIERTA TODAS',lbl:'PREGUNTA',sol:'RESPUESTA:',end:['¿CUÁNTAS','ACERTASTE?'],endS:'0 · 1 · 2 · 3 👇',name:'INSPECTOR BERMÚDEZ',
  Q:[{s:1,q:[2,3,4,5],cd:[6,7,8],a:9,x:10,txt:'Nochebuena: te acuestas a las 20:00 y pones tu viejo despertador de agujas a las 9. ¿Cuántas horas duermes?',ans:'1 HORA',exp:'Suena a las 21:00.'},{s:11,q:[12,13,14],cd:[15,16,17],a:18,x:19,txt:'En el plato hay 5 galletas. Te llevas 3. ¿Cuántas tienes tú?',ans:'TIENES 3',exp:'Las 3 que te llevaste.'},{s:20,q:[21,22,23],cd:[24,25,26],a:27,x:28,txt:'El Expreso de Navidad es un tren eléctrico. Va al norte y el viento sopla al sur. ¿Hacia dónde va el humo?',ans:'A NINGUNA PARTE',exp:'Un tren eléctrico no echa humo.'}],o:29},
 '3pt':{W:Q3P,xmas:1,title:'3 PERGUNTAS RASTEIRA DE NATAL',sub:'SÓ 5 % ACERTAM TODAS',lbl:'PERGUNTA',sol:'RESPOSTA:',end:['QUANTAS','ACERTASTE?'],endS:'0 · 1 · 2 · 3 👇',name:'INSPETOR BARBOSA',
  Q:[{s:1,q:[2,3,4,5],cd:[6,7,8],a:9,x:10,txt:'Véspera de Natal: deitas-te às 20h e pões o teu velho despertador de ponteiros para as 9. Quantas horas dormes?',ans:'1 HORA',exp:'Toca às 21h.'},{s:11,q:[12,13,14],cd:[15,16,17],a:18,x:19,txt:'No prato há 5 bolachas. Tu tiras 3. Quantas tens tu?',ans:'TENS 3',exp:'As 3 que tiraste.'},{s:20,q:[21,22,23],cd:[24,25,26],a:27,x:28,txt:'O Expresso de Natal é um comboio elétrico. Vai para norte e o vento sopra para sul. Para onde vai o fumo?',ans:'PARA LADO NENHUM',exp:'Um comboio elétrico não faz fumo.'}],o:29},
 '1de':{W:Q1D,title:'3 FANGFRAGEN',sub:'NUR 5 % SCHAFFEN ALLE',lbl:'FRAGE',sol:'RICHTIG:',end:['WIE VIELE','HATTEST DU?'],endS:'0 · 1 · 2 · 3 👇',name:'KOMMISSAR BRANDT',
  Q:[{s:1,q:[2,3,4],cd:[5,6,7],a:8,x:9,txt:'Ein Bauer hat 17 Schafe. Alle bis auf 9 sterben. Wie viele bleiben übrig?',ans:'9 SCHAFE',exp:'„Alle bis auf 9“ – 9 leben noch.'},
     {s:10,q:[11],cd:[12,13,14],a:15,x:16,txt:'Wie viele Tiere jeder Art nahm Mose mit auf die Arche?',ans:'KEIN EINZIGES',exp:'Mit der Arche war Noah unterwegs, nicht Mose.'},
     {s:17,q:[18,19],cd:[20,21,22],a:23,x:24,txt:'Du überholst bei einem Rennen den Zweiten. Auf welchem Platz bist du jetzt?',ans:'PLATZ 2',exp:'Du hast den Zweiten überholt, nicht den Ersten.'}],o:25},
 '1en':{W:Q1E,title:'3 TRICK QUESTIONS',sub:'ONLY 5% GET ALL 3',lbl:'QUESTION',sol:'ANSWER:',end:['HOW MANY','DID YOU GET?'],endS:'0 · 1 · 2 · 3 👇',name:'INSPECTOR BRADLEY',
  Q:[{s:1,q:[2,3,4],cd:[5,6,7],a:8,x:9,txt:'A farmer has 17 sheep. All but 9 die. How many are left?',ans:'9 SHEEP',exp:'"All but 9" means 9 are still alive.'},
     {s:10,q:[11],cd:[12,13,14],a:15,x:16,txt:'How many animals of each kind did Moses take on the ark?',ans:'NONE AT ALL',exp:'It was Noah on the ark, not Moses.'},
     {s:17,q:[18,19],cd:[20,21,22],a:23,x:24,txt:'You pass the person in second place in a race. What place are you in now?',ans:'SECOND PLACE',exp:'You passed second, not first.'}],o:25},
 '1es':{W:Q1S,title:'3 PREGUNTAS TRAMPA',sub:'SOLO EL 5 % ACIERTA TODAS',lbl:'PREGUNTA',sol:'RESPUESTA:',end:['¿CUÁNTAS','ACERTASTE?'],endS:'0 · 1 · 2 · 3 👇',name:'INSPECTOR BERMÚDEZ',
  Q:[{s:1,q:[2,3,4],cd:[5,6,7],a:8,x:9,txt:'Un granjero tiene 17 ovejas. Mueren todas menos 9. ¿Cuántas le quedan?',ans:'9 OVEJAS',exp:'«Todas menos 9»: 9 siguen vivas.'},
     {s:10,q:[11],cd:[12,13,14],a:15,x:16,txt:'¿Cuántos animales de cada especie llevó Moisés en el arca?',ans:'NINGUNO',exp:'En el arca iba Noé, no Moisés.'},
     {s:17,q:[18,19],cd:[20,21,22],a:23,x:24,txt:'En una carrera adelantas al que va segundo. ¿En qué puesto vas ahora?',ans:'SEGUNDO',exp:'Adelantaste al segundo, no al primero.'}],o:25},
 '1pt':{W:Q1P,title:'3 PERGUNTAS PEGADINHA',sub:'SÓ 5 % ACERTAM TODAS',lbl:'PERGUNTA',sol:'RESPOSTA:',end:['QUANTAS VOCÊ','ACERTOU?'],endS:'0 · 1 · 2 · 3 👇',name:'DELEGADO BARBOSA',
  Q:[{s:1,q:[2,3,4],cd:[5,6,7],a:8,x:9,txt:'Um fazendeiro tem 17 ovelhas. Todas morrem, menos 9. Quantas sobraram?',ans:'9 OVELHAS',exp:'„Todas menos 9": 9 continuam vivas.'},
     {s:10,q:[11],cd:[12,13,14],a:15,x:16,txt:'Quantos animais de cada espécie Moisés levou na arca?',ans:'NENHUM',exp:'Quem estava na arca era Noé, não Moisés.'},
     {s:17,q:[18,19],cd:[20,21,22],a:23,x:24,txt:'Numa corrida, você ultrapassa o segundo colocado. Em que posição você está?',ans:'SEGUNDO LUGAR',exp:'Você passou o segundo, não o primeiro.'}],o:25},
 '1fr':{W:Q1F,title:'3 QUESTIONS PIÈGES',sub:'SEULS 5 % TROUVENT TOUT',lbl:'QUESTION',sol:'RÉPONSE :',end:['COMBIEN','EN AS-TU ?'],endS:'0 · 1 · 2 · 3 👇',name:'COMMISSAIRE BERNARD',
  Q:[{s:1,q:[2,3,4],cd:[5,6,7],a:8,x:9,txt:'Un fermier a 17 moutons. Tous meurent sauf 9. Combien lui en reste-t-il ?',ans:'9 MOUTONS',exp:'« Tous sauf 9 » : 9 sont encore vivants.'},
     {s:10,q:[11],cd:[12,13,14],a:15,x:16,txt:"Combien d'animaux de chaque espèce Moïse a-t-il emmenés dans l'arche ?",ans:'AUCUN',exp:"Dans l'arche, c'était Noé, pas Moïse."},
     {s:17,q:[18,19],cd:[20,21,22],a:23,x:24,txt:'Dans une course, tu dépasses le deuxième. À quelle place es-tu ?',ans:'DEUXIÈME',exp:'Tu as dépassé le deuxième, pas le premier.'}],o:25},
 '2de':{W:Q2D,title:'3 NEUE FANGFRAGEN',sub:'SCHAFFST DU ALLE?',lbl:'FRAGE',sol:'RICHTIG:',end:['WIE VIELE','HATTEST DU?'],endS:'0 · 1 · 2 · 3 👇',name:'KOMMISSAR BRANDT',
  Q:[{s:1,q:[2,3],cd:[4,5,6],a:7,x:8,txt:'Ein Flugzeug stürzt genau auf der Grenze zwischen Deutschland und Österreich ab. Wo werden die Überlebenden begraben?',ans:'GAR NICHT',exp:'Überlebende begräbt man nicht.'},{s:9,q:[10],cd:[11,12,13],a:14,x:15,txt:'Was ist schwerer: ein Kilo Federn oder ein Kilo Eisen?',ans:'BEIDE GLEICH',exp:'Ein Kilo ist ein Kilo.'},{s:16,q:[17],cd:[18,19,20],a:21,x:22,txt:'Wie oft kannst du 10 von 100 abziehen?',ans:'NUR EINMAL',exp:'Danach ziehst du sie von 90 ab.'}],o:23},
 '2en':{W:Q2E,title:'3 NEW TRICK QUESTIONS',sub:'CAN YOU GET ALL 3?',lbl:'QUESTION',sol:'ANSWER:',end:['HOW MANY','DID YOU GET?'],endS:'0 · 1 · 2 · 3 👇',name:'INSPECTOR BRADLEY',
  Q:[{s:1,q:[2,3],cd:[4,5,6],a:7,x:8,txt:'A plane crashes exactly on the border between the USA and Canada. Where do they bury the survivors?',ans:'NOWHERE',exp:'You don\'t bury survivors.'},{s:9,q:[10],cd:[11,12,13],a:14,x:15,txt:'What is heavier: a kilo of feathers or a kilo of iron?',ans:'THE SAME',exp:'A kilo is a kilo.'},{s:16,q:[17],cd:[18,19,20],a:21,x:22,txt:'How many times can you subtract 10 from 100?',ans:'ONLY ONCE',exp:'After that, you subtract it from 90.'}],o:23},
 '2es':{W:Q2S,title:'3 NUEVAS PREGUNTAS TRAMPA',sub:'¿LAS ACIERTAS TODAS?',lbl:'PREGUNTA',sol:'RESPUESTA:',end:['¿CUÁNTAS','ACERTASTE?'],endS:'0 · 1 · 2 · 3 👇',name:'INSPECTOR BERMÚDEZ',
  Q:[{s:1,q:[2,3],cd:[4,5,6],a:7,x:8,txt:'Un avión se estrella justo en la frontera entre España y Francia. ¿Dónde entierran a los supervivientes?',ans:'EN NINGÚN SITIO',exp:'A los supervivientes no se les entierra.'},{s:9,q:[10],cd:[11,12,13],a:14,x:15,txt:'¿Qué pesa más: un kilo de plumas o un kilo de hierro?',ans:'LO MISMO',exp:'Un kilo es un kilo.'},{s:16,q:[17],cd:[18,19,20],a:21,x:22,txt:'¿Cuántas veces puedes restar 10 a 100?',ans:'SOLO UNA VEZ',exp:'Después se lo restas a 90.'}],o:23},
 '2fr':{W:Q2F,title:'3 NOUVELLES QUESTIONS PIÈGES',sub:'TU LES TROUVES TOUTES ?',lbl:'QUESTION',sol:'RÉPONSE :',end:['COMBIEN','EN AS-TU ?'],endS:'0 · 1 · 2 · 3 👇',name:'COMMISSAIRE BERNARD',
  Q:[{s:1,q:[2,3],cd:[4,5,6],a:7,x:8,txt:"Un avion s'écrase pile sur la frontière entre la France et l'Espagne. Où enterre-t-on les survivants ?",ans:'NULLE PART',exp:"On n'enterre pas les survivants."},{s:9,q:[10],cd:[11,12,13],a:14,x:15,txt:'Le plus lourd : un kilo de plumes ou un kilo de fer ?',ans:'PAREIL',exp:"Un kilo, c'est un kilo."},{s:16,q:[17],cd:[18,19,20],a:21,x:22,txt:'Combien de fois peux-tu enlever 10 à 100 ?',ans:'UNE SEULE FOIS',exp:'Après, tu enlèves à 90.'}],o:23},
 '2pt':{W:Q2P,title:'3 NOVAS PEGADINHAS',sub:'VOCÊ ACERTA TODAS?',lbl:'PERGUNTA',sol:'RESPOSTA:',end:['QUANTAS VOCÊ','ACERTOU?'],endS:'0 · 1 · 2 · 3 👇',name:'DELEGADO BARBOSA',
  Q:[{s:1,q:[2,3],cd:[4,5,6],a:7,x:8,txt:'Um avião cai bem na fronteira entre o Brasil e a Argentina. Onde enterram os sobreviventes?',ans:'EM LUGAR NENHUM',exp:'Sobrevivente não se enterra.'},{s:9,q:[10],cd:[11,12,13],a:14,x:15,txt:'O que pesa mais: um quilo de penas ou um quilo de ferro?',ans:'PESAM IGUAL',exp:'Um quilo é um quilo.'},{s:16,q:[17],cd:[18,19,20],a:21,x:22,txt:'Quantas vezes você pode tirar 10 de 100?',ans:'SÓ UMA VEZ',exp:'Depois você já tira de 90.'}],o:23},
};
const QuizHQ:React.FC<{ep:string}>=({ep})=>{
  const f=useCurrentFrame(),t=f/30,X=EP[ep],S=sents(X.W),s=(k:number)=>S[k].a;
  const cur=(X.Q as Q[]).reduce((acc:number,q,i)=>t>=s(q.s)-.2?i:acc,-1);
  const outro=t>=s(X.o)-.2;
  const q:Q|undefined=cur>=0&&!outro?X.Q[cur]:undefined;
  const ansOn=q&&t>=s(q.a)-.05;
  const done=(i:number)=>t>=s(X.Q[i].a);
  const intro=cur<0;
  const pop=q?PB(t,s(q.s)-.2,.35):0;
  return <AbsoluteFill style={{background:'#1d3557'}}>
   <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position:'absolute'}}>
    <defs>
     <radialGradient id="stage" cx=".5" cy=".35" r=".85"><stop offset="0" stopColor="#3a4fa0"/><stop offset=".55" stopColor="#1d2a66"/><stop offset="1" stopColor="#0b1033"/></radialGradient>
     <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff6cf" stopOpacity=".55"/><stop offset="1" stopColor="#fff6cf" stopOpacity="0"/></linearGradient>
     <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5b2a86"/><stop offset="1" stopColor="#1a0b2e"/></linearGradient>
     <linearGradient id="curt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7a0d1e"/><stop offset=".5" stopColor="#c81d34"/><stop offset="1" stopColor="#7a0d1e"/></linearGradient>
     <linearGradient id="pod" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d4a017"/><stop offset=".5" stopColor="#ffe08a"/><stop offset="1" stopColor="#b8860b"/></linearGradient>
     <filter id="bl12"><feGaussianBlur stdDeviation="12"/></filter>
    </defs>
    <rect width={1080} height={1920} fill="url(#stage)"/>
    {[...Array(6)].map((_,i)=><path key={'c'+i} d={`M${i<3?i*55:1080-(i-3)*55-60} 0 h60 q${i<3?20:-20} 900 0 1500 h-60 q${i<3?-15:15} -700 0 -1500Z`} fill="url(#curt)" stroke="#4a0610" strokeWidth={3} opacity={.95}/>)}
    {[[200,0,-1],[880,0,1],[540,0,0]].map(([x,y,d],i)=><path key={'b'+i} d={`M${x-30} ${y} L${x+30} ${y} L${540+d*120+260} 1500 L${540+d*120-260} 1500Z`} fill="url(#beam)" opacity={.45+.1*Math.sin(t*1.5+i)}/>)}
    {[...Array(26)].map((_,i)=><circle key={'s'+i} cx={(i*197+60)%1080} cy={(i*313+90)%1300} r={3} fill="#fff" opacity={.25+.25*Math.sin(t*2+i)}/>)}
    <path d="M0 1420 Q540 1360 1080 1420 V1920 H0Z" fill="url(#floor)"/>
    <ellipse cx={540} cy={1500} rx={520} ry={70} fill="#fff" opacity={.08} filter="url(#bl12)"/>
    {[...Array(22)].map((_,i)=><g key={'m'+i}><circle cx={70+i*45} cy={1425-Math.sin(i/21*Math.PI)*58} r={9} fill={(Math.floor(t*4)+i)%3===0?'#ffe9a0':'#a88a3a'} stroke="#2a1a05" strokeWidth={2}/></g>)}
    {X.xmas&&[...Array(60)].map((_,i)=>{const sp=40+(i*37)%60;const y=((i*211)+t*sp)%1980-40;const x=(i*149)%1080+Math.sin(t*.8+i)*24;return <circle key={'sn'+i} cx={x} cy={y} r={4+(i%4)*2.5} fill="#fff" opacity={.55+.3*((i%3)/2)}/>})}
    {X.xmas&&[...Array(14)].map((_,i)=><g key={'gl'+i}><path d={`M${i*80-10} ${40+Math.sin(i*.9)*8} q40 40 80 0`} stroke="#1f7a3a" strokeWidth={16} fill="none"/><circle cx={i*80+30} cy={62} r={11} fill={['#e63946','#ffd166','#4cc9f0'][i%3]} opacity={(Math.floor(t*3)+i)%2?1:.45}/></g>)}
    {/* Fortschritt */}
    {[0,1,2].map(i=>{const ok=done(i);const act=cur===i&&!outro;return <g key={i} transform={`translate(${400+i*140} 1330)`}><circle r={52} fill={ok?G:act?Y:'#33507a'} stroke={N} strokeWidth={7}/><text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={56} fill={ok?'#fff':N}>{ok?'✓':i+1}</text></g>;})}
    <ellipse cx={190} cy={1860} rx={150} ry={26} fill="#000" opacity={.4}/>
    {fig(190,1860,'qm_'+ep,BR,X.name,1.0,{hat:'black',look:8,arm:ansOn?'up':'down'})}
    <g transform="translate(560 1560)"><path d="M-190 0 L190 0 L160 330 L-160 330Z" fill="url(#pod)" stroke="#3a2a05" strokeWidth={8}/><rect x={-210} y={-26} width={420} height={40} rx={10} fill="#ffe08a" stroke="#3a2a05" strokeWidth={8}/><circle cx={0} cy={140} r={62} fill="#c81d34" stroke="#3a2a05" strokeWidth={8}/><text y={162} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={66} fill="#fff">?</text></g>
    {vign}
    {countdown(t,S,q?q.cd:[])}
    {ansOn&&stamp(t,s(q!.a)-.05,.9,X.sol,520,90)}
    {flash(t,q?s(q.a):-9)}
   </svg>
   {intro&&<div style={{position:'absolute',left:140,top:520,width:800,textAlign:'center',transform:`scale(${PB(t,0,.4)})`}}>
     <div style={{fontFamily:FONT,fontWeight:700,fontSize:104,color:Y,lineHeight:1.05,textShadow:'0 8px 0 #0b1d33'}}>{X.title}</div>
     <div style={{marginTop:40,display:'inline-block',background:R,color:'#fff',fontFamily:FONT,fontWeight:700,fontSize:52,padding:'14px 34px',borderRadius:24,border:`7px solid ${N}`}}>{X.sub}</div></div>}
   {q&&<div style={{position:'absolute',left:140,top:470,width:800,transform:`scale(${pop})`,transformOrigin:'50% 0%'}}>
     <div style={{display:'inline-block',background:Y,color:N,fontFamily:FONT,fontWeight:700,fontSize:46,padding:'8px 26px',borderRadius:18,border:`6px solid ${N}`,marginBottom:22}}>{X.lbl} {cur+1}/3</div>
     <div style={{background:C,border:`8px solid ${N}`,borderRadius:34,padding:'38px 42px',fontFamily:FONT,fontWeight:700,fontSize:q.txt.length>70?58:64,lineHeight:1.18,color:N,boxShadow:'0 14px 0 #0b1d33'}}>{q.txt}</div>
     {ansOn&&<div style={{marginTop:34,transform:`scale(${PB(t,s(q.a)-.05,.3)})`}}>
       <div style={{background:G,color:'#fff',border:`8px solid ${N}`,borderRadius:30,padding:'22px 34px',fontFamily:FONT,fontWeight:700,fontSize:72,textAlign:'center'}}>{q.ans}</div>
       {t>=s(q.x)-.1&&<div style={{marginTop:22,color:'#fff',fontFamily:FONT,fontWeight:700,fontSize:44,textAlign:'center',lineHeight:1.2,opacity:cl((t-s(q.x)+.1)/.3)}}>{q.exp}</div>}</div>}
   </div>}
   {outro&&<div style={{position:'absolute',left:140,top:560,width:800,textAlign:'center',transform:`scale(${PB(t,s(X.o)-.2,.4)})`}}>
     <div style={{fontFamily:FONT,fontWeight:700,fontSize:96,color:Y,lineHeight:1.05,textShadow:'0 8px 0 #0b1d33'}}>{X.end[0]}<br/>{X.end[1]}</div>
     <div style={{marginTop:40,display:'inline-block',background:C,color:N,fontFamily:FONT,fontWeight:700,fontSize:70,padding:'14px 40px',borderRadius:26,border:`8px solid ${N}`}}>{X.endS}</div></div>}
  </AbsoluteFill>;
};
export const QuizHQ3DE:React.FC=()=><QuizHQ ep="3de"/>;
export const QuizHQ3EN:React.FC=()=><QuizHQ ep="3en"/>;
export const QuizHQ3ES:React.FC=()=><QuizHQ ep="3es"/>;
export const QuizHQ3PT:React.FC=()=><QuizHQ ep="3pt"/>;
export const QuizHQ1DE:React.FC=()=><QuizHQ ep="1de"/>;
export const QuizHQ1EN:React.FC=()=><QuizHQ ep="1en"/>;
export const QuizHQ1ES:React.FC=()=><QuizHQ ep="1es"/>;
export const QuizHQ1PT:React.FC=()=><QuizHQ ep="1pt"/>;
export const QuizHQ2DE:React.FC=()=><QuizHQ ep="2de"/>;
export const QuizHQ2EN:React.FC=()=><QuizHQ ep="2en"/>;
export const QuizHQ2ES:React.FC=()=><QuizHQ ep="2es"/>;
export const QuizHQ2PT:React.FC=()=><QuizHQ ep="2pt"/>;
export const QuizHQ1FR:React.FC=()=><QuizHQ ep="1fr"/>;
export const QuizHQ2FR:React.FC=()=><QuizHQ ep="2fr"/>;
export const QuizHQ4DE:React.FC=()=><QuizHQ ep="4de"/>;
export const QuizHQ4EN:React.FC=()=><QuizHQ ep="4en"/>;
export const QuizHQ4ES:React.FC=()=><QuizHQ ep="4es"/>;
export const QuizHQ4PT:React.FC=()=><QuizHQ ep="4pt"/>;
export const QuizHQ4FR:React.FC=()=><QuizHQ ep="4fr"/>;
export const QuizHQ5DE:React.FC=()=><QuizHQ ep="5de"/>;
export const QuizHQ5EN:React.FC=()=><QuizHQ ep="5en"/>;
export const QuizHQ5ES:React.FC=()=><QuizHQ ep="5es"/>;
export const QuizHQ5PT:React.FC=()=><QuizHQ ep="5pt"/>;
export const QuizHQ5FR:React.FC=()=><QuizHQ ep="5fr"/>;
