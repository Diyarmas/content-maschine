// Texte + Objekte je Thema/Sprache
const Z=['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'];
const ZC=['#e5383b','#2d9d5a','#f2b705','#8fb8de','#ff7b00','#5e8c61','#f284b6','#7b1e3b','#6c4ab6','#6b4f3a','#2196c9','#1fb6a6'];
const MC=['#5aa9e6','#e85d9a','#58b368','#b388eb','#f9c80e','#ff6b6b','#ff9f1c','#e63946','#c77d2e','#ff7b00','#7f8c9b','#1b7f5c'];
const zod={
 de:['WIDDER','STIER','ZWILLINGE','KREBS','LÖWE','JUNGFRAU','WAAGE','SKORPION','SCHÜTZE','STEINBOCK','WASSERMANN','FISCHE'],
 en:['ARIES','TAURUS','GEMINI','CANCER','LEO','VIRGO','LIBRA','SCORPIO','SAGITTARIUS','CAPRICORN','AQUARIUS','PISCES'],
 es:['ARIES','TAURO','GÉMINIS','CÁNCER','LEO','VIRGO','LIBRA','ESCORPIO','SAGITARIO','CAPRICORNIO','ACUARIO','PISCIS'],
 pt:['CARNEIRO','TOURO','GÉMEOS','CARANGUEJO','LEÃO','VIRGEM','BALANÇA','ESCORPIÃO','SAGITÁRIO','CAPRICÓRNIO','AQUÁRIO','PEIXES'],
 fr:['BÉLIER','TAUREAU','GÉMEAUX','CANCER','LION','VIERGE','BALANCE','SCORPION','SAGITTAIRE','CAPRICORNE','VERSEAU','POISSONS']};
const mon={
 de:['JANUAR','FEBRUAR','MÄRZ','APRIL','MAI','JUNI','JULI','AUGUST','SEPTEMBER','OKTOBER','NOVEMBER','DEZEMBER'],
 en:['JANUARY','FEBRUARY','MARCH','APRIL','MAY','JUNE','JULY','AUGUST','SEPTEMBER','OCTOBER','NOVEMBER','DECEMBER'],
 es:['ENERO','FEBRERO','MARZO','ABRIL','MAYO','JUNIO','JULIO','AGOSTO','SEPTIEMBRE','OCTUBRE','NOVIEMBRE','DICIEMBRE'],
 pt:['JANEIRO','FEVEREIRO','MARÇO','ABRIL','MAIO','JUNHO','JULHO','AGOSTO','SETEMBRO','OUTUBRO','NOVEMBRO','DEZEMBRO'],
 fr:['JANVIER','FÉVRIER','MARS','AVRIL','MAI','JUIN','JUILLET','AOÛT','SEPTEMBRE','OCTOBRE','NOVEMBRE','DÉCEMBRE']};
const flags={
 de:[['de','DEUTSCHLAND'],['at','ÖSTERREICH'],['ch','SCHWEIZ'],['tr','TÜRKEI'],['pl','POLEN'],['it','ITALIEN'],['hr','KROATIEN'],['gr','GRIECHENLAND'],['ro','RUMÄNIEN'],['al','ALBANIEN'],['es','SPANIEN'],['ua','UKRAINE']],
 en:[['us','USA'],['gb','UK'],['ph','PHILIPPINES'],['in','INDIA'],['ca','CANADA'],['au','AUSTRALIA'],['ng','NIGERIA'],['za','SOUTH AFRICA'],['ie','IRELAND'],['nz','NEW ZEALAND'],['jm','JAMAICA'],['pk','PAKISTAN']],
 pt:[['br','BRASIL'],['pt','PORTUGAL'],['ao','ANGOLA'],['mz','MOÇAMBIQUE'],['cv','CABO VERDE'],['gw','GUINÉ-BISSAU'],['st','SÃO TOMÉ'],['tl','TIMOR-LESTE'],['ch','SUÍÇA'],['fr','FRANÇA'],['lu','LUXEMBURGO'],['es','ESPANHA']],
 fr:[['fr','FRANCE'],['be','BELGIQUE'],['ch','SUISSE'],['ca','CANADA'],['ma','MAROC'],['dz','ALGÉRIE'],['tn','TUNISIE'],['sn','SÉNÉGAL'],['ci',"CÔTE D'IVOIRE"],['cm','CAMEROUN'],['cd','RD CONGO'],['ht','HAÏTI']]};
flags.es=[['mx','MÉXICO'],['co','COLOMBIA'],['ar','ARGENTINA'],['uy','URUGUAY'],['py','PARAGUAY'],['cr','COSTA RICA'],['pa','PANAMÁ'],['hn','HONDURAS'],['sv','EL SALVADOR'],['ni','NICARAGUA'],['pr','PUERTO RICO'],['es','ESPAÑA']];
const flags2={de:[['de','DEUTSCHLAND'],['at','ÖSTERREICH'],['tr','TÜRKEI'],['rs','SERBIEN'],['ba','BOSNIEN'],['cz','TSCHECHIEN'],['pt','PORTUGAL'],['bg','BULGARIEN'],['hu','UNGARN'],['nl','NIEDERLANDE'],['fr','FRANKREICH'],['ch','SCHWEIZ']],
 en:[['us','USA'],['gb','UK'],['ph','PHILIPPINES'],['mx','MEXICO'],['gh','GHANA'],['ke','KENYA'],['bd','BANGLADESH'],['my','MALAYSIA'],['sg','SINGAPORE'],['tt','TRINIDAD'],['ca','CANADA'],['in','INDIA']],
 es:[['mx','MÉXICO'],['es','ESPAÑA'],['co','COLOMBIA'],['ar','ARGENTINA'],['pe','PERÚ'],['ve','VENEZUELA'],['cl','CHILE'],['ec','ECUADOR'],['gt','GUATEMALA'],['cu','CUBA'],['bo','BOLIVIA'],['do','REP. DOMINICANA']],
 pt:[['br','BRASIL'],['pt','PORTUGAL'],['ao','ANGOLA'],['mz','MOÇAMBIQUE'],['cv','CABO VERDE'],['ar','ARGENTINA'],['us','EUA'],['gb','REINO UNIDO'],['de','ALEMANHA'],['it','ITÁLIA'],['jp','JAPÃO'],['ca','CANADÁ']],
 fr:[['fr','FRANCE'],['be','BELGIQUE'],['ma','MAROC'],['dz','ALGÉRIE'],['ml','MALI'],['gn','GUINÉE'],['bf','BURKINA FASO'],['tg','TOGO'],['bj','BÉNIN'],['mg','MADAGASCAR'],['ga','GABON'],['lu','LUXEMBOURG']]};
const UI={
 de:{watch:['LASS ES NICHT','AUS DEN AUGEN!'],shut:['JETZT SEHEN ALLE','GLEICH AUS'],go:'NICHT BLINZELN!',faster:'SCHNELLER!',cm:['SCHREIB DIE','NUMMER!'],sol:'DIE LÖSUNG',dbl:'TIPPE DOPPELT!',lock:'MERKEN!'},
 en:{watch:["DON'T TAKE YOUR",'EYES OFF IT!'],shut:['NOW THEY ALL','LOOK THE SAME'],go:"DON'T BLINK!",faster:'FASTER!',cm:['COMMENT','ITS NUMBER!'],sol:'THE ANSWER',dbl:'DOUBLE TAP!',lock:'LOCK IN!'},
 es:{watch:['¡NO LO PIERDAS','DE VISTA!'],shut:['AHORA TODOS SE','VEN IGUALES'],go:'¡NO PARPADEES!',faster:'¡MÁS RÁPIDO!',cm:['¡ESCRIBE','SU NÚMERO!'],sol:'LA SOLUCIÓN',dbl:'¡TOCA DOS VECES!',lock:'¡MEMORIZA!'},
 pt:{watch:['NÃO O PERCAS','DE VISTA!'],shut:['AGORA SÃO','TODOS IGUAIS'],go:'NÃO PISQUES!',faster:'MAIS RÁPIDO!',cm:['ESCREVE','O NÚMERO!'],sol:'A SOLUÇÃO',dbl:'TOCA DUAS VEZES!',lock:'MEMORIZA!'},
 fr:{watch:['NE LE QUITTE','PAS DES YEUX !'],shut:['MAINTENANT, ILS SE','RESSEMBLENT TOUS'],go:'NE CLIGNE PAS !',faster:'PLUS VITE !',cm:['ÉCRIS','SON NUMÉRO !'],sol:'LA SOLUTION',dbl:'TAPE DEUX FOIS !',lock:'RETIENS-LE !'}};
const T={
 zodiac:{bg:'night',seed:7,title:{de:['WÄHLE DEIN','STERNZEICHEN'],en:['PICK YOUR','STAR SIGN'],es:['ELIGE TU','SIGNO'],pt:['ESCOLHE O','TEU SIGNO'],fr:['CHOISIS','TON SIGNE']},ask:{de:['WO IST DEIN','STERNZEICHEN?'],en:['WHERE IS YOUR','STAR SIGN?'],es:['¿DÓNDE ESTÁ','TU SIGNO?'],pt:['ONDE ESTÁ','O TEU SIGNO?'],fr:['OÙ EST','TON SIGNE ?']},end:{de:'WELCHES BIST DU?',en:'WHICH ONE ARE YOU?',es:'¿CUÁL ERES TÚ?',pt:'QUAL ÉS TU?',fr:'ET TOI, TU ES QUOI ?'}},
 month:{bg:'party',seed:23,title:{de:['WÄHLE DEINEN','GEBURTSMONAT'],en:['PICK YOUR','BIRTH MONTH'],es:['ELIGE TU MES','DE NACIMIENTO'],pt:['ESCOLHE O MÊS','EM QUE NASCESTE'],fr:['CHOISIS TON MOIS','DE NAISSANCE']},ask:{de:['WO IST','DEIN MONAT?'],en:['WHERE IS','YOUR MONTH?'],es:['¿DÓNDE ESTÁ','TU MES?'],pt:['ONDE ESTÁ','O TEU MÊS?'],fr:['OÙ EST','TON MOIS ?']},end:{de:'WANN HAST DU GEBURTSTAG?',en:"WHEN'S YOUR BIRTHDAY?",es:'¿CUÁNDO ES TU CUMPLE?',pt:'QUANDO FAZES ANOS?',fr:"C'EST QUAND TON ANNIV ?"}},
 flag:{bg:'sea',seed:41,title:{de:['WÄHLE','DEINE FLAGGE'],en:['PICK','YOUR FLAG'],es:['ELIGE','TU BANDERA'],pt:['ESCOLHE A','TUA BANDEIRA'],fr:['CHOISIS','TON DRAPEAU']},ask:{de:['WO IST','DEINE FLAGGE?'],en:['WHERE IS','YOUR FLAG?'],es:['¿DÓNDE ESTÁ','TU BANDERA?'],pt:['ONDE ESTÁ A','TUA BANDEIRA?'],fr:['OÙ EST','TON DRAPEAU ?']},end:{de:'SCHREIB DEIN LAND!',en:'COMMENT YOUR COUNTRY!',es:'¡COMENTA TU PAÍS!',pt:'COMENTA O TEU PAÍS!',fr:'COMMENTE TON PAYS !'}}};
T.zodiac2={...T.zodiac,bg:'sea'};T.month2={...T.month,bg:'night'};T.flag2={...T.flag,bg:'party'};
const items=(th,l)=>th.startsWith('zodiac')?zod[l].map((n,i)=>({n,g:Z[i]+'\uFE0E',c:ZC[i]})):th.startsWith('month')?mon[l].map((n,i)=>({n,g:String(i+1),c:MC[i]})):(th==='flag2'?flags2:flags)[l].map(([c,n])=>({n,flag:c}));
export {T,UI,items};
