const fs=require('fs');
const bw=process.argv[2]==='bw';
const pages=+process.argv[3]||118;const VAR='A';const LG=process.argv[4]||'de';const C=JSON.parse(fs.readFileSync('/home/claude/bk/lang/cover_'+LG+'.json','utf8'));const fz=(w,n,max)=>Math.min(max,Math.floor(w/(n*0.78)));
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
<div class="back"><h2>${C.h2}</h2>
<p>${C.p1}</p>
${VAR==='B'?'<div class="mini"><div class="ml">PROBIER ES AUS</div><div class="mq">Eine Torte, drei gerade Schnitte, acht gleich große Stücke. Wie geht das?</div><div class="ma">Die Lösung findest du im Buch, Fall 44.</div></div>':'<p>'+C.p2+'</p>'}
<p>${C.p3}</p>
<p class="fin">${C.fin}</p>
<div class="soc">${C.soc}</div></div>
<div class="logo2"><svg viewBox="0 0 840 300" xmlns="http://www.w3.org/2000/svg"><g transform="rotate(-4 420 150)"><rect x="38" y="34" width="780" height="240" rx="14" fill="#B8860B" opacity=".55"/><rect x="22" y="20" width="780" height="240" rx="14" fill="#1E1E1E"/><rect x="34" y="32" width="756" height="216" rx="8" fill="none" stroke="#F6C431" stroke-width="3"/><text x="412" y="132" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="${fz(720,C.L1.length,124)}" fill="#fff" letter-spacing="6">${C.L1}</text><text x="412" y="238" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="${fz(720,C.L2.length,124)}" fill="#F6C431" letter-spacing="${C.L2.length>6?6:24}">${C.L2}</text></g></svg></div><div class="age">${C.age}</div>
<div class="spine"><div class="sp">${C.L1}<b>${C.L2sp||C.L2}</b> &nbsp;·&nbsp; ${C.spine}</div></div>
<div class="front" id="front"></div></div>
<script>window.BW=${bw};window.CV=${JSON.stringify(C)};window.fz=(w,n,max)=>Math.min(max,Math.floor(w/(n*0.78)));</script><script>${S('figs2.js')}</script><script>${S('bg.js')}</script><script>${S('scenes.js')}</script>
<script>
const s='<svg viewBox="0 0 1000 1446" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><image href="file:///home/claude/content-maschine/knobelzeit/buch/bilder_neu/batch3/cover_front_B.jpg" x="0" y="0" width="1000" height="1446" preserveAspectRatio="xMidYMid slice"/>'
+T(500,92,CV.kicker,{s:25,w:700,font:'Poppins',ls:4,c:'#1E1E1E'})
+'<g transform="rotate(-4 500 255)"><rect x="98" y="132" width="820" height="270" rx="14" fill="#B8860B" opacity=".55"/><rect x="80" y="118" width="820" height="270" rx="14" fill="#1E1E1E"/><rect x="92" y="130" width="796" height="246" rx="8" fill="none" stroke="#F6C431" stroke-width="3"/>'+T(490,248,CV.L1,{s:fz(760,CV.L1.length,140),w:700,font:'Poppins',c:'#fff',ls:6})+T(490,368,CV.L2,{s:fz(760,CV.L2.length,140),w:700,font:'Poppins',c:'#F6C431',ls:CV.L2.length>6?6:26})+'</g>'
+'<rect x="40" y="1258" width="920" height="126" rx="18" fill="#1E1E1E" opacity=".88"/>'+T(500,1312,CV.sub,{s:CV.subs||40,font:'Lora',italic:1,w:600,c:'#fff'})+T(500,1358,CV.sub2,{s:CV.sub2s||23,font:'Poppins',w:500,c:'#F6C431'})
+'<g transform="rotate(-8 880 470)"><circle cx="880" cy="470" r="82" fill="#fff" stroke="#1E1E1E" stroke-width="8"/><text x="880" y="439" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="28" fill="#1E1E1E">${C.b1}</text><text x="880" y="494" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="64" fill="#D8503F">10</text><text x="880" y="521" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="${C.b3s||20}" fill="#1E1E1E">${C.b3}</text></g>'+'</svg>';
document.getElementById('front').innerHTML=s;
</script></body></html>`;
if(bw)html=grey(html);
fs.writeFileSync('/home/claude/bk/out/cover_'+LG+(bw?'_bw':'')+'.html',html);
console.log('spine',spine,'W',W,'H',H);
