// Innentitel (S. 1) statt Cover-Kopie. usage: NODE_PATH=$(npm root -g) node tools/titelseite.js <lang> <out.pdf>
// Seite 173.23 x 250.44 mm (170x244 + 3.2 Beschnitt). Recto: Bund links.
const fs = require('fs'), path = require('path');
const {chromium} = require('playwright');
const B = path.resolve(__dirname, '..');
const LG = process.argv[2] || 'de', OUT = process.argv[3] || `/tmp/titel_${LG}.pdf`;
const C = JSON.parse(fs.readFileSync(`${B}/lang/cover_${LG}.json`, 'utf8'));
const AUTH = 'Diyar Masyan';
const G = {de:['DIESES BUCH GEHÖRT','Detektiv/in seit'],en:['THIS BOOK BELONGS TO','Detective since'],es:['ESTE LIBRO PERTENECE A','Detective desde'],pt:['ESTE LIVRO PERTENCE A','Detetive desde'],fr:['CE LIVRE APPARTIENT À','Détective depuis']}[LG];
const fz = (w, n, max) => Math.min(max, Math.floor(w / (n * 0.78)));
const fig = 'data:image/png;base64,' + fs.readFileSync(`${B}/bilder_neu/extra/figur_p4_brandt.png`).toString('base64');
const font = f => 'data:font/ttf;base64,' + fs.readFileSync(f).toString('base64');
const P = '/usr/share/fonts/truetype/google-fonts/';
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Poppins;font-weight:700;src:url(${font(P+'Poppins-Bold.ttf')})}
@font-face{font-family:Poppins;font-weight:500;src:url(${font(P+'Poppins-Medium.ttf')})}
@font-face{font-family:LoraT;font-style:italic;font-weight:700;src:url(${font(B+'/fonts/LoraI-700.ttf')})}
@page{size:173.23mm 250.44mm;margin:0}
html,body{margin:0;padding:0}
.pg{position:relative;width:173.23mm;height:250.44mm;background:#fff;overflow:hidden}
.in{position:absolute;left:21mm;right:15mm;top:24mm;bottom:22mm;display:flex;flex-direction:column;align-items:center}
.logo{width:64mm}
.badge{margin-top:16mm;width:118mm;border:.8mm solid #1E1E1E;border-radius:5mm;padding:9mm 9mm 10mm;box-sizing:border-box;position:relative}
.badge:before{content:'';position:absolute;inset:2.2mm;border:.4mm dashed #F6C431;border-radius:3.5mm}
.h{font:700 6mm Poppins;letter-spacing:.6mm;color:#1E1E1E;text-align:center}
.line{height:16mm;border-bottom:.5mm solid #1E1E1E;margin:0 2mm}
.lab{font:500 3.6mm Poppins;color:#8a7a55;margin:7mm 2mm 0}
.line2{height:9mm;border-bottom:.4mm solid #1E1E1E;margin:0 2mm}
.fig{margin-top:12mm;height:70mm;position:relative;display:flex;justify-content:center}
.fig:before{content:'';position:absolute;bottom:0;left:50%;transform:translateX(-50%);width:62mm;height:62mm;border-radius:50%;background:#FBE9A8}
.fig img{height:70mm;position:relative}
.foot{position:absolute;bottom:0;font:italic 700 4.2mm LoraT;color:#555;text-align:center}
</style></head><body><div class="pg"><div class="in">
<svg class="logo" viewBox="0 0 840 300" xmlns="http://www.w3.org/2000/svg"><g transform="rotate(-4 420 150)"><rect x="38" y="34" width="780" height="240" rx="14" fill="#B8860B" opacity=".55"/><rect x="22" y="20" width="780" height="240" rx="14" fill="#1E1E1E"/><rect x="34" y="32" width="756" height="216" rx="8" fill="none" stroke="#F6C431" stroke-width="3"/><text x="412" y="132" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="${fz(720,C.L1.length,124)}" fill="#fff" letter-spacing="6">${C.L1}</text><text x="412" y="238" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="${fz(720,C.L2.length,124)}" fill="#F6C431" letter-spacing="${C.L2.length>6?6:24}">${C.L2}</text></g></svg>
<div class="badge"><div class="h">${G[0]}</div><div class="line"></div><div class="lab">${G[1]}${LG==='fr'?'\u00a0':''}:</div><div class="line2"></div></div>
<div class="fig"><img src="${fig}"></div>
<div class="foot">${C.sub}</div>
</div></div></body></html>`;
(async () => {
  const b = await chromium.launch({executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome'});
  const p = await b.newPage();
  await p.setContent(html, {waitUntil: 'load'});
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({path: OUT, width: '173.23mm', height: '250.44mm', printBackground: true, pageRanges: '1'});
  await b.close(); console.log(OUT);
})();
