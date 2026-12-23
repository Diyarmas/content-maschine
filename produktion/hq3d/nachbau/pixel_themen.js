// Vorlage 21: Welten, Huete (= Zielfigur) und Farben. w: Welt, h: Hut, c/d: Hauptfarbe/dunkel, b: Bart, m: gespiegelt, o: Versatz in Frames, q: Mitlaeufer-Farben
export const WELT={
wiese:{g:['#6fbf45','#63b23c','#7fcb52'],p:['#b98048','#a56f3b','#8a5a2e'],t:['#3f8fd8','#5aa8ea','#2f78c0','#cdeaff'],tree:'kahl',rock:'#9aa2ad'},
schnee:{g:['#eaf3fb','#dde9f5','#ffffff'],p:['#b9c8da','#a5b6cb','#8a9cb4'],t:['#8fd4f0','#b4e6f8','#6fbde0','#ffffff'],tree:'tanne',tc:['#2f7a5a','#ffffff'],rock:'#8494a8'},
wueste:{g:['#ecc878','#e2bb68','#f5d68c'],p:['#c98f4a','#b67d3c','#94632c'],t:['#2fb0b0','#55cccc','#1f9090','#d8fff8'],tree:'kaktus',tc:['#3f9a4a','#2c7a38'],rock:'#b5815a'},
lava:{g:['#4a3f52','#40364a','#564a60'],p:['#7a6a72','#6a5a64','#4a3d48'],t:['#ff6a1f','#ffb02a','#e0421a','#fff0a0'],tree:'kahl',tk:'#1f1826',rock:'#2f2838'},
herbst:{g:['#c98a3a','#bd7d30','#d89a48'],p:['#8a5a34','#784c2a','#5c3a1e'],t:['#3f7fae','#5a9aca','#2f6892','#d0ecff'],tree:'laub',tc:['#e8542a','#ffb02a'],rock:'#8f8a88'},
strand:{g:['#f6dfa2','#eed392','#fdebb8'],p:['#d3a868','#c39758','#a47c42'],t:['#2fa8e8','#58c4f8','#1f8ccc','#ffffff'],tree:'palme',tc:['#3fae4a','#2c8a38'],rock:'#c9b08a'},
pilzwald:{g:['#5a4a9a','#50418c','#6857ac'],p:['#9a7ac0','#8868ae','#6a4c90'],t:['#3fd0c0','#70ead8','#2aa89a','#e0fff8'],tree:'pilz',tc:['#ff5da2','#ffd0e8'],rock:'#7a6ac0'},
mond:{g:['#a8acb8','#9b9fac','#b8bcc8'],p:['#747886','#656978','#4e5260'],t:['#6fe04a','#a0f878','#4fb830','#f0ffe0'],tree:'krater',rock:'#7c808e'},
candy:{g:['#ffc0dc','#ffb0d2','#ffd2e8'],p:['#fff0d8','#f4dfc0','#dfc09a'],t:['#7a4424','#96603a','#5e3218','#d8a878'],tree:'lolli',tc:['#ff4d7a','#ffffff'],rock:'#b888f0'},
friedhof:{g:['#4f6a5a','#466050','#5a7666'],p:['#8a8478','#787266','#5c574c'],t:['#5a3a8a','#7a58b0','#442a6c','#d8c0ff'],tree:'stein',tc:['#a8b0ba','#6a727e'],rock:'#7a828e'}};
const V=(w,h,c,d,b,m,o,q)=>({w,h,c,d,b,m,o,q});
export const PV={
wiese:V('wiese','magier','#a51f2b','#6e1119',1,0,0,['#4a4460','#3f7a4a','#6a3f8a','#d9822a']),
eis:V('schnee','krone','#2f62d8','#1c3f98',1,1,7,['#c8405a','#5a6a80','#2f8a6a','#8a4fd0']),
oase:V('wueste','turban','#8a3fc0','#5c2486',1,0,-6,['#b5482a','#2f8a8a','#4a5a9a','#d06a9a']),
vulkan:V('lava','teufel','#e8322a','#9a1814',0,1,12,['#5a8ad0','#7ac04a','#d8b03a','#c86ad0']),
herbst:V('herbst','cowboy','#2f7a4a','#1c5230',0,0,4,['#7a3f2a','#4a5a8a','#c04a5a','#e0c04a']),
strand:V('strand','pirat','#22242e','#0e0f16',1,1,-4,['#e8503a','#2f8ad0','#5ab04a','#a45ad0']),
pilzwald:V('pilzwald','zylinder','#ffb52e','#c47e10',0,0,9,['#d8405a','#3fa0e0','#e0e4f0','#4ac07a']),
mond:V('mond','antenne','#5a3fd0','#38248e',0,1,3,['#e86a3a','#3fb0a0','#d04a9a','#4a5268']),
candy:V('candy','kochmuetze','#3fb8a8','#22847a',0,0,-8,['#8a4fd0','#e85a3a','#3f7ad0','#5a9a3a']),
friedhof:V('friedhof','hexe','#7a2fb0','#4e1a78',0,1,6,['#c86a2a','#3f7a9a','#8a2f3a','#4f8a3a']),
ritter:V('wiese','helm','#8fa0b8','#5c6b82',0,1,10,['#c03a4a','#3a5ac0','#d8a02a','#6a3f8a']),
santa:V('schnee','weihnacht','#d8262f','#98141c',1,0,-3,['#2f8a4a','#5a6ad0','#b06a3a','#d04a9a']),
kaktus:V('wueste','cowboy','#c03a2a','#80221a',1,1,5,['#3f8a5a','#5a4a9a','#2f7ab0','#d8903a']),
drache:V('lava','krone','#f0b020','#b07808',1,0,-7,['#a83ad0','#3f9ad0','#e85a8a','#5ab05a']),
erntezeit:V('herbst','hexe','#22242e','#0e0f16',0,1,8,['#e87a2a','#6a8a3a','#8a4fb0','#3a6a9a']),
insel:V('strand','kochmuetze','#e8503a','#a82f1e',0,0,11,['#2f9a8a','#7a5ad0','#4a6a8a','#e0a02a']),
elfen:V('pilzwald','magier','#2f9a5a','#1a6638',1,1,-5,['#c03a5a','#d8a03a','#4a7ad0','#8a5a3a']),
marsmann:V('mond','helm','#e86a2a','#a8441a',0,0,2,['#3f8ad0','#8a4fc0','#4fae5a','#c04a5a']),
torte:V('candy','party','#4a6af0','#2a42b4',0,1,-2,['#e85a8a','#4aae6a','#d89a2a','#8a5ad0']),
gruft:V('friedhof','zylinder','#a81f3a','#6c0f22',1,0,13,['#4a7a5a','#4a5a8a','#a86a2a','#7a3f9a'])};
// ---- Pixelfiguren (K Umriss, H Haupt, h dunkel, S Haut, W weiss, Y gold, D dunkel)
export const HUT={
magier:['.......KK.......','......KHHK......','......KHHK......','.....KHHHHK.....','.....KHhHHK.....','....KHHhHHHK....','....KYYYYYYK....','..KKHHHHHHHHKK..','.KHHHHHHHHHHHHK.'],
hexe:['....KKK.........','...KHHHK........','....KHHHK.......','.....KHHHK......','.....KHHHHK.....','....KHHhHHHK....','....KYYWWYYK....','..KKHHHHHHHHKK..','.KHHHHHHHHHHHHK.'],
krone:['................','..KK...KK...KK..','.KYYK.KYYK.KYYK.','.KYYYKYYYYKYYYK.','.KYYYYYYYYYYYYK.','.KYRYYYBBYYYRYK.','.KYYYYYYYYYYYYK.','.KyyyyyyyyyyyyK.','..KKKKKKKKKKKK..'],
turban:['................','.......KK.......','......KYYK......','....KKKRRKKK....','..KKWWWYYWWWKK..','.KWWwWWWWWWwWWK.','.KWwWWWWWWWWwWK.','.KwWWWWwwWWWWwK.','..KKKKKKKKKKKK..'],
teufel:['.KK..........KK.','KRRK........KRRK','KRRK........KRRK','KRRRK.KKKK.KRRRK','.KRRRKHHHHKRRRK.','..KKHHHHHHHHKK..','..KHHHHHHHHHHK..','..KHHHHHHHHHHK..','..KHHHHHHHHHHK..'],
cowboy:['................','.....KK..KK.....','....KBBKKBBK....','....KBBBBBBK....','....KBBBBBBK....','....KYYYYYYK....','KKK.KBBBBBBK.KKK','KBBKBBBBBBBBKBBK','.KBBBBBBBBBBBBK.'],
pirat:['................','......KKKK......','....KKHHHHKK....','...KHHHWWHHHK...','..KHHHWKKWHHHK..','.KHHHHHWWHHHHHK.','KHHHHHWHHWHHHHHK','KYYYYYYYYYYYYYYK','.KKKKKKKKKKKKKK.'],
zylinder:['....KKKKKKKK....','....KDDDDDDK....','....KDDDDDDK....','....KDDDDDDK....','....KDDDDDDK....','....KRRRRRRK....','....KDDDDDDK....','.KKKKDDDDDDKKKK.','.KDDDDDDDDDDDDK.'],
antenne:['...KK......KK...','..KYYK....KYYK..','...KK......KK...','....K......K....','....KKKKKKKK....','..KKHHHHHHHHKK..','..KHHHHHHHHHHK..','.KHHHHHHHHHHHHK.','.KhhhhhhhhhhhhK.'],
kochmuetze:['....KK.KK.KK....','..KKWWKWWKWWKK..','.KWWWWWWWWWWWWK.','.KWWWWWWWWWWWWK.','.KWWWWWWWWWWWWK.','..KWWWWWWWWWWK..','...KWwWwWwWwK...','...KWwWwWwWwK...','...KKKKKKKKKK...'],
helm:['.......KK.......','......KRRK......','.....KRRRRK.....','....KKKKKKKK....','...KHHHHHHHHK...','..KHHHHHHHHHHK..','..KHHHHHHHHHHK..','..KhKKKKKKKKhK..','..KHHHHHHHHHHK..'],
weihnacht:['.........KKKK...','......KKKHHHHK..','....KKHHHHHKWWK.','...KHHHHHHHKWWK.','...KHHHHHHHHKK..','..KHHHHHHHHHHK..','.KWWWWWWWWWWWWK.','.KWWWWWWWWWWWWK.','..KKKKKKKKKKKK..'],
party:['.......KK.......','......KYYK......','......KYYK......','......KHHK......','.....KHWWHK.....','.....KWHHWK.....','....KHHWWHHK....','....KWWHHWWK....','...KHHHHHHHHK...']};
export const KOPF=['..KKKSSSSSSKKK..','...KSSKSSKSSK...','...KSSKSSKSSK...'],BART=['...KWWWWWWWWK...','..KHKWWWWWWKHK..','..KHHKWWWWKHHK..','..KHHHKWWKHHHK..'],GLATT=['...KSSSKKSSSK...','..KHKSSSSSSKHK..','..KHHKKKKKKHHK..','..KHHYYHHYYHHK..'],RUMPF=['..KHHHHHHHHHHK..','..KhHHHHHHHHhK..','..KhhHHHHHHhhK..','...KKKKKKKKKK...'];
export const PILZ=['....KKKKKK....','..KKHHHHHHKK..','.KHHWWHHHHHHK.','.KHHWWHHHWWHK.','KHHHHHHHHWWHHK','KHWHHHHHHHHHHK','KHHHHHWWHHHHHK','.KKKKKKKKKKKK.','..KCCKCCKCCK..','..KCCKCCKCCK..','..KCCCCCCCCK..','..KCCRKKRCCK..','...KCCCCCCK...','....KKKKKK....'];
export const MONST=['.K..........K.','KHK.KKKKKK.KHK','KHHKHHHHHHKHHK','.KHHHHHHHHHHK.','.KHWWHHHHWWHK.','.KHWKHHHHKWHK.','.KHHHHHHHHHHK.','.KHKWKWWKWKHK.','.KHHKKKKKKHHK.','..KHHHHHHHHK..','..KHhKKKKhHK..','...KK....KK...'];
export const KAPU=['.....KKKK.....','...KKHHHHKK...','..KHHHHHHHHK..','.KHHHKKKKHHHK.','.KHHKDDDDKHHK.','.KHKDYDDYDKHK.','.KHKDYDDYDKHK.','.KHHKDDDDKHHK.','.KHHHKKKKHHHK.','..KHHHHHHHHK..','.KHHhHHHHhHHK.','.KHhhHHHHhhHK.','KHHhHHHHHHhHHK','KHHhHHHHHHhHHK','KhhhhhhhhhhhhK','.KKKKKKKKKKKK.'];
export const WASSER=['...KKKKKK...','.KKbbbbbbKK.','KbbbbbbbbbbK','KbWWbbbbWWbK','KbWKbbbbKWbK','KbbbbbbbbbbK','KbbKWWWWKbbK','.KbbKKKKbbK.','..WWbbbbWW..'];
