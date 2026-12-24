// Vorlage 23: k = gesuchte Sache, p = [Zeile,Spalte] ab 0 (Loesung), h = Haarfarbe der gesuchten Person
const S={abend:['#5a62b8','#b98ad0','#ffb3b8','#ffd9b0'],rosa:['#7a5ab0','#e88ab8','#ffc2a8','#ffe6b8'],blau:['#2a3a7a','#5a7ac8','#9ac0e8','#ffd8c0'],mint:['#2f6a8a','#6ac0b8','#c8ecc0','#fff0c0'],lila:['#3a2a6a','#7a4ab0','#d07ac0','#ffb8a0'],gold:['#6a4a8a','#d8788a','#ffb070','#ffe08a']};
const H=(k,r,c,s,sky,wall,sk,h,mx,zeit)=>({k,p:[r,c],s,sky:S[sky],wall,sk,h,mx,zeit});
export const HV={
buch_n:H('buch',5,5,11,'abend','#e88a6a','#6a68a8','#5a2f1c',900),
buch:H('buch',7,1,11,'abend','#e88a6a','#6a68a8','#9b5cff',900),
katze:H('katze',5,8,23,'rosa','#5a9ac8','#8a5a98','#e0506a',170),
pizza:H('pizza',8,4,37,'blau','#d8b06a','#3f5a98','#3fae6a',880),
blume:H('blume',3,7,41,'mint','#c8708a','#3f7a88','#ff9f1c',200),
schlaf:H('schlaf',6,2,53,'lila','#6ab0a0','#5a3a8a','#ffd23f',880),
buch2:H('buch',4,8,67,'gold','#7a7ad0','#a05a7a','#e8506a',190),
katze2:H('katze',8,3,71,'abend','#d8c08a','#6a68a8','#3f8bff',890),
pizza2:H('pizza',2,5,83,'lila','#e0785a','#5a3a8a','#9b5cff',180),
blume2:H('blume',6,0,97,'blau','#8ab86a','#3f5a98','#e0506a',900),
schlaf2:H('schlaf',4,6,101,'rosa','#4a7ab0','#8a5a98','#ff8a1f',170),
buch3:H('buch',8,6,113,'mint','#e0a05a','#3f7a88','#3f8bff',880),
katze3:H('katze',3,2,127,'gold','#5a8a9a','#a05a7a','#2fae7a',880)};
HV.buch_n.neu=1;// Ueberarbeitung 24.12.: eigene Silhouette + anderes Fenster
