// Innentitel (S. 1) statt Cover-Kopie. usage: NODE_PATH=$(npm root -g) node tools/titelseite.js <lang> <out.pdf>
// Seite 173.23 x 250.44 mm (170x244 + 3.2 Beschnitt). Recto: Bund links.
const fs = require('fs'), path = require('path');
const {chromium} = require('playwright');
const B = path.resolve(__dirname, '..');
const LG = process.argv[2] || 'de', OUT = process.argv[3] || `/tmp/titel_${LG}.pdf`;
const C = JSON.parse(fs.readFileSync(`${B}/lang/cover_${LG}.json`, 'utf8'));
const AUTH = 'Diyar Masyan';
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
.in{position:absolute;left:19mm;right:13mm;top:20mm;bottom:18mm;display:flex;flex-direction:column;align-items:center}
.kick{font:700 3.3mm Poppins;letter-spacing:.9mm;color:#8a7a55;text-align:center;margin-bottom:5mm}
.logo{width:112mm}
.sun{position:relative;width:96mm;height:96mm;margin-top:3mm;display:flex;align-items:flex-end;justify-content:center}
.sun:before{content:'';position:absolute;left:6mm;top:8mm;width:84mm;height:84mm;border-radius:50%;background:radial-gradient(circle,#FBE08A 0%,#F6C431 70%);opacity:.55}
.sun img{position:relative;height:94mm}
.rule{width:60mm;height:.7mm;background:#F6C431;border-radius:1mm;margin:7mm 0 6mm}
.sub{font:italic 700 6.4mm/1.25 LoraT;color:#1E1E1E;text-align:center;max-width:120mm;text-wrap:balance}
.sub2{font:500 3.6mm/1.4 Poppins;color:#555;text-align:center;margin-top:4mm;max-width:120mm;text-wrap:balance}
.auth{position:absolute;bottom:0;font:700 4.6mm Poppins;letter-spacing:.5mm;color:#1E1E1E}
</style></head><body><div class="pg"><div class="in">
<div class="kick">${C.kicker}</div>
<svg class="logo" viewBox="0 0 840 300" xmlns="http://www.w3.org/2000/svg"><g transform="rotate(-4 420 150)"><rect x="38" y="34" width="780" height="240" rx="14" fill="#B8860B" opacity=".55"/><rect x="22" y="20" width="780" height="240" rx="14" fill="#1E1E1E"/><rect x="34" y="32" width="756" height="216" rx="8" fill="none" stroke="#F6C431" stroke-width="3"/><text x="412" y="132" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="${fz(720,C.L1.length,124)}" fill="#fff" letter-spacing="6">${C.L1}</text><text x="412" y="238" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="${fz(720,C.L2.length,124)}" fill="#F6C431" letter-spacing="${C.L2.length>6?6:24}">${C.L2}</text></g></svg>
<div class="sun"><img src="${fig}"></div>
<div class="rule"></div>
<div class="sub">${C.sub}</div>
<div class="sub2">${C.sub2}</div>
<div class="auth">${AUTH}</div>
</div></div></body></html>`;
(async () => {
  const b = await chromium.launch({executablePath: '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome'});
  const p = await b.newPage();
  await p.setContent(html, {waitUntil: 'load'});
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({path: OUT, width: '173.23mm', height: '250.44mm', printBackground: true, pageRanges: '1'});
  await b.close(); console.log(OUT);
})();
