const fs=require('fs');
const bw=process.argv[2]==='bw';
const pages=+process.argv[3]||118;const VAR=process.argv[4]||'A';
const spine=+(pages*0.0572).toFixed(2); // KDP weiss s/w
const W=170*2+spine+6.4,H=244+6.4;
const grey=t=>t.replace(/#([0-9a-fA-F]{6})\b|#([0-9a-fA-F]{3})\b/g,(m,a,b)=>{let h=a||b.split('').map(c=>c+c).join('');const r=parseInt(h.slice(0,2),16),g=parseInt(h.slice(2,4),16),bl=parseInt(h.slice(4,6),16);const y=Math.round(0.2126*r+0.7152*g+0.0722*bl).toString(16).padStart(2,'0');return '#'+y+y+y});
const S=n=>fs.readFileSync('/home/claude/bk/src/'+n,'utf8');
const fonts=['400:normal:Lora-400','500:normal:Lora-500','700:normal:Lora-700','400:italic:LoraI-400','500:italic:LoraI-500','700:italic:LoraI-700'].map(x=>{const [w,st,f]=x.split(':');return `@font-face{font-family:'Lora';font-weight:${w};font-style:${st};src:url('file:///home/claude/bk/fonts/${f}.ttf')}`}).join('');
let html=`<!doctype html><html><head><meta charset="utf-8"><style>${fonts}
@page{size:${W}mm ${H}mm;margin:0}*{margin:0;padding:0;box-sizing:border-box}html,body{width:${W}mm;height:${H}mm}
#c{position:relative;width:${W}mm;height:${H}mm;background:#F6C431;overflow:hidden}
.back{background:repeating-conic-gradient(from 0deg at 50% 62%,#F6C431 0 7.5deg,#FBD65A 7.5deg 15deg);position:absolute;left:0;top:0;width:${170+3.2}mm;height:${H}mm;padding:${3.2+14}mm 15mm 0 ${3.2+15}mm}
.spine{position:absolute;left:${173.2}mm;top:0;width:${spine}mm;height:${H}mm;background:#1E1E1E}
.front{position:absolute;left:${173.2+spine}mm;top:0;width:${173.2}mm;height:${H}mm}
.front svg{width:100%;height:100%;display:block}
.sp{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(90deg);white-space:nowrap;font:700 ${Math.min(5.2,spine-3.6).toFixed(2)}mm Poppins;color:#fff;letter-spacing:.5mm}
.sp b{color:#F6C431;font-weight:700}
.back h2{font:700 8.4mm/1.15 Poppins;color:#1E1E1E;margin-bottom:5mm}.fin{font-style:normal!important;font-weight:700!important;font-family:Poppins!important;font-size:4.2mm!important}
.back p{font:italic 500 4.7mm/1.42 Lora;color:#1E1E1E;margin-bottom:4mm}
.back ul{list-style:none;margin:6mm 0 0}
.back li{font:600 3.9mm/1.38 Poppins;color:#1E1E1E;padding-left:5.5mm;position:relative;margin-bottom:2.3mm}
.back li:before{content:'';position:absolute;left:0;top:1.1mm;width:2.4mm;height:2.4mm;background:#1E1E1E;border-radius:50%}
.mini{margin:6mm 0 6mm;background:#fff;border:.8mm solid #1E1E1E;border-radius:4mm;padding:5mm 6mm}.ml{font:700 3mm Poppins;letter-spacing:.3mm;color:#E5AE1A;margin-bottom:2mm}.mq{font:700 5.4mm/1.3 Poppins;color:#1E1E1E}.ma{font:italic 500 3.8mm Lora;color:#1E1E1E;margin-top:2.5mm}.soc{margin-top:7mm;font:500 3.7mm/1.4 Poppins;color:#1E1E1E}.soc b{font-weight:700}.logo{position:absolute;left:${3.2+15}mm;bottom:${3.2+30}mm;background:#1E1E1E;border-radius:2mm;padding:2.5mm 5mm;transform:rotate(-3deg);font:700 7mm/1 Poppins;color:#fff;letter-spacing:.6mm}.logo b{color:#F6C431}.logo2{position:absolute;left:${3.2+12}mm;bottom:${3.2+20}mm;width:62mm}.logo2 svg{width:100%;display:block}.age{position:absolute;left:${3.2+15}mm;bottom:${3.2+12}mm;font:600 3.2mm Poppins;color:#1E1E1E}
.bar{position:absolute;left:${173.2-15-50.8}mm;bottom:${3.2+15}mm;width:50.8mm;height:30.5mm;background:#fff}
</style></head><body><div id="c">
<div class="back"><h2>Bist du bereit, ein echter Meisterdetektiv zu werden?</h2>
<p>In Herrn Brandts Notizbuch warten 67 spannende Krimi- und Logikrätsel auf dich. Entlarve Lügner, knacke Geheimcodes, löse mysteriöse Fälle und entdecke Hinweise, die andere übersehen.</p>
${VAR==='B'?'<div class="mini"><div class="ml">PROBIER ES AUS</div><div class="mq">Eine Torte, drei gerade Schnitte, acht gleich große Stücke. Wie geht das?</div><div class="ma">Die Lösung findest du im Buch, Fall 44.</div></div>':'<p>Doch Vorsicht: Nicht jedes Rätsel ist so einfach, wie es zunächst aussieht.</p>'}
<p>Mit zwei Tipps pro Fall, ausführlichen Lösungen, einem Punktesystem und deiner eigenen Ermittlerakte wird jede Seite zu einer neuen Herausforderung. Und am Ende wartet der große Meisterfall.</p>
<p class="fin">Für clevere Köpfe, neugierige Kinder und die ganze Familie. Schlag Herrn Brandts Notizbuch auf. Das nächste Rätsel wartet bereits!</p>
<div class="soc">Mehr Rätsel jeden Tag: <b>Knobelzeit</b> auf TikTok, YouTube und Instagram</div></div>
<div class="logo2"><svg viewBox="0 0 840 300" xmlns="http://www.w3.org/2000/svg"><g transform="rotate(-4 420 150)"><rect x="38" y="34" width="780" height="240" rx="14" fill="#B8860B" opacity=".55"/><rect x="22" y="20" width="780" height="240" rx="14" fill="#1E1E1E"/><rect x="34" y="32" width="756" height="216" rx="8" fill="none" stroke="#F6C431" stroke-width="3"/><text x="412" y="132" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="124" fill="#fff" letter-spacing="6">KNOBEL</text><text x="412" y="238" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="124" fill="#F6C431" letter-spacing="24">ZEIT</text></g></svg></div><div class="age">Für die ganze Familie · ab 10 Jahren</div>
<div class="spine"><div class="sp">KNOBEL<b>ZEIT</b> &nbsp;·&nbsp; 67 Krimi- und Logikrätsel</div></div>
<div class="front" id="front"></div></div>
<script>window.BW=${bw}</script><script>${S('figs2.js')}</script><script>${S('bg.js')}</script><script>${S('scenes.js')}</script>
<script>
const s='<svg viewBox="0 0 1000 1446" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><image href="file:///home/claude/content-maschine/knobelzeit/buch/bilder_neu/batch3/cover_front_B.jpg" x="0" y="0" width="1000" height="1446" preserveAspectRatio="xMidYMid slice"/>'
+T(500,92,'DAS RÄTSELBUCH ZUM KANAL KNOBELZEIT',{s:25,w:700,font:'Poppins',ls:4,c:'#1E1E1E'})
+'<g transform="rotate(-4 500 255)"><rect x="98" y="132" width="820" height="270" rx="14" fill="#B8860B" opacity=".55"/><rect x="80" y="118" width="820" height="270" rx="14" fill="#1E1E1E"/><rect x="92" y="130" width="796" height="246" rx="8" fill="none" stroke="#F6C431" stroke-width="3"/>'+T(490,248,'KNOBEL',{s:140,w:700,font:'Poppins',c:'#fff',ls:6})+T(490,368,'ZEIT',{s:140,w:700,font:'Poppins',c:'#F6C431',ls:26})+'</g>'
+'<rect x="40" y="1258" width="920" height="126" rx="18" fill="#1E1E1E" opacity=".88"/>'+T(500,1312,'67 Krimi- und Logikrätsel für die ganze Familie',{s:40,font:'Lora',italic:1,w:600,c:'#fff'})+T(500,1358,'+ 1 großer Meisterfall · mit Tipps, Lösungen und Ermittlerakte',{s:23,font:'Poppins',w:500,c:'#F6C431'})
+'<g transform="rotate(-8 880 470)"><circle cx="880" cy="470" r="82" fill="#fff" stroke="#1E1E1E" stroke-width="8"/><text x="880" y="439" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="28" fill="#1E1E1E">AB</text><text x="880" y="494" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="64" fill="#D8503F">10</text><text x="880" y="521" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="20" fill="#1E1E1E">JAHREN</text></g>'+'</svg>';
document.getElementById('front').innerHTML=s;
</script></body></html>`;
if(bw)html=grey(html);
fs.writeFileSync('/home/claude/bk/out/coverV3'+VAR+(bw?'_bw':'')+'.html',html);
console.log('spine',spine,'W',W,'H',H);
