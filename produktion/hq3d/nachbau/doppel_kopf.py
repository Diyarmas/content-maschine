# Kopf-/Sieg-Bilder je Sprache fuer doppel.html (liegen in marke/, damit r3.mjs sie als Textebene behandelt)
import os;from PIL import Image,ImageDraw,ImageFont,ImageFilter
H=os.path.dirname(os.path.abspath(__file__));F='/usr/share/fonts/truetype/google-fonts/ofl/archivoblack/ArchivoBlack-Regular.ttf';Y=(255,206,58);W=(255,255,255);P=(164,112,255)
T=dict(de=('1 GELBE','500 LILA','GELB VERDOPPELT SICH ALLE 4 SEKUNDEN','GELB GEWINNT!','50,6 % gegen 49,4 %'),en=('1 YELLOW','500 PURPLE','YELLOW DOUBLES EVERY 4 SECONDS','YELLOW WINS!','50.6% vs 49.4%'),es=('1 AMARILLA','500 MORADAS','LA AMARILLA SE DUPLICA CADA 4 SEGUNDOS','¡GANA LA AMARILLA!','50.6 % vs 49.4 %'),pt=('1 AMARELA','500 ROXAS','A AMARELA DUPLICA A CADA 4 SEGUNDOS','A AMARELA GANHA!','50,6 % vs 49,4 %'),fr=('1 JAUNE','500 VIOLETTES','LA JAUNE DOUBLE TOUTES LES 4 SECONDES','LA JAUNE GAGNE !','50,6 % vs 49,4 %'))
import sys;Z=sys.argv[1] if len(sys.argv)>1 else None   # Anteil Gelb am Ende, z.B. 50.6
fo=lambda n:ImageFont.truetype(F,n)
def pas(s,b,m):
    while fo(m).getlength(s)>b: m-=1
    return m
def zeile(im,teile,y,m):
    f=fo(m);g=sum(f.getlength(s) for s,_ in teile);x=(im.width-g)/2;gl=Image.new('RGBA',im.size);t=Image.new('RGBA',im.size);a=ImageDraw.Draw(gl);b=ImageDraw.Draw(t)
    for s,c in teile: a.text((x,y),s,font=f,fill=c+(255,),anchor='lm');b.text((x,y),s,font=f,fill=c+(255,),anchor='lm',stroke_width=5,stroke_fill=(6,8,26,255));x+=f.getlength(s)
    for r in (26,11): im.alpha_composite(gl.filter(ImageFilter.GaussianBlur(r)))
    im.alpha_composite(t)
for l,(a,b,r,w,q) in T.items():
    if Z: z=float(Z);u=lambda x:f'{x:.1f}'.replace('.', '.' if l in('en','es') else ',');k='%' if l=='en' else ' %';q=f"{u(z)}{k} {'gegen' if l=='de' else 'vs'} {u(100-z)}{k}"
    im=Image.new('RGBA',(1080,260));s=f'{a} vs {b}';m=pas(s,930,90);zeile(im,[(a,Y),(' vs ',W),(b,P)],86,m)
    d=ImageDraw.Draw(im);n=pas(r,860,40);g=fo(n).getlength(r);d.rounded_rectangle((540-g/2-34,170,540+g/2+34,238),34,fill=(255,255,255,255));d.text((540,204),r,font=fo(n),fill=(12,14,34,255),anchor='mm');im.save(f'{H}/../marke/doppel_{l}.png')
    im=Image.new('RGBA',(1080,330));zeile(im,[(w,Y)],120,pas(w,920,112));zeile(im,[(q,W)],250,58);im.save(f'{H}/../marke/doppelw_{l}.png')
