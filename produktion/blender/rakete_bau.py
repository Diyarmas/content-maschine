# rakete_bau.py <bilderordner> <ton.wav> <aus.mp4> [sprache] : Zaehler + Aufforderung + Markenzeichen auf die Blender-Bilder. Zaehler: 0,00..4,97 | ab 5,00 verdeckt | 7,80 (Bild 234) und danach wieder echt
import sys,subprocess,os
from PIL import Image,ImageDraw,ImageFont,ImageFilter
D,TON,AUS=sys.argv[1:4];l=sys.argv[4] if len(sys.argv)>4 else 'de';W,H,N=1080,1920,252
T={'de':'Drück Pause bei genau 7,80','en':'Hit pause at exactly 7.80','es':'Pausa justo en 7.80','pt':'Pausa mesmo aos 7,80','fr':'Mets pause pile à 7,80'}[l];K=',' if l in('de','pt','fr') else '.'
def F(z):
    f=ImageFont.truetype('/root/.fonts/Fredoka.ttf',z);f.set_variation_by_axes([700,100]) if len(f.get_variation_axes())>1 else f.set_variation_by_axes([700]);return f
NA=(26,20,64);S=2
def ebene():
    e=Image.new('RGBA',(W*S,620*S),(0,0,0,0));d=ImageDraw.Draw(e);f=F(74*S);x=W*S/2;y=318*S
    g=Image.new('RGBA',e.size,(255,255,255,0));ImageDraw.Draw(g).text((x,y),T,font=f,fill=(255,255,255,255),anchor='mm',stroke_width=9*S);e.alpha_composite(g.filter(ImageFilter.GaussianBlur(7*S)))
    d.text((x,y),T,font=f,fill=NA,anchor='mm',stroke_width=5*S,stroke_fill='white');b=(W/2-160)*S,374*S,(W/2+160)*S,506*S
    s=Image.new('RGBA',e.size,(0,0,0,0));ImageDraw.Draw(s).rounded_rectangle([b[0],b[1]+8*S,b[2],b[3]+8*S],34*S,fill=(20,40,70,70));e.alpha_composite(s.filter(ImageFilter.GaussianBlur(9*S)))
    ImageDraw.Draw(e).rounded_rectangle(b,34*S,fill='white');return e
BASE=ebene();fz=F(112*S);ZW=max(fz.getlength(c) for c in '0123456789?');KW=fz.getlength(K)*1.05;C={}
def zahl(s):
    if s in C:return C[s]
    e=BASE.copy();d=ImageDraw.Draw(e);w=3*ZW+KW;x=W*S/2-w/2
    for c in s:
        b=KW if c in ',.' else ZW;d.text((x+b/2,481*S),c,font=fz,fill=NA,anchor='ms');x+=b
    C[s]=e.resize((W,620),Image.LANCZOS);return C[s]
MK=Image.open(f'{os.path.dirname(os.path.abspath(__file__))}/../hq3d/marke/{l}_88.png').convert('RGBA')
p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','30','-i','-','-i',TON,'-vf','eq=contrast=1.07:saturation=1.13:gamma=.97,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p'if 0 else 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','slow','-crf','17','-maxrate','14M','-bufsize','28M','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','192k','-t','8.4','-movflags','+faststart',AUS],stdin=subprocess.PIPE)
from PIL import ImageEnhance
for f in range(N):
    q=f'{D}/{f:04d}.jpg'
    if not os.path.exists(q):N=f;break
    i=Image.open(q).convert('RGB');i=i if i.size==(W,H) else i.resize((W,H),Image.LANCZOS);i=ImageEnhance.Contrast(ImageEnhance.Brightness(i).enhance(.965)).enhance(1.07);i=ImageEnhance.Color(i).enhance(1.14)
    s='?'+K+'??' if 150<=f<234 else f'{round(f*100/30)/100:.2f}'.replace('.',K);z=zahl(s);i.paste(z,(0,0),z);i.paste(MK,(84,H-MK.height-90),MK);p.stdin.write(i.tobytes())
p.stdin.close();p.wait();print(AUS,'Bilder',N)
