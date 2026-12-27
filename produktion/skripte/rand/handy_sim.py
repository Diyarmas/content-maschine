# sim.py <aus.jpg> <name=url|datei[@sek]>... : zeigt Bilder so, wie sie auf langen Handys (19,5:9) in TikTok/Facebook aussehen (seitlich je 50 px weg, Suchleiste/Knoepfe/Text)
import sys,subprocess,io
from PIL import Image,ImageDraw,ImageFont
def frame(q,s):
    p=subprocess.run(['ffmpeg','-v','error','-ss',str(s),'-i',q,'-frames:v','1','-f','image2pipe','-c:v','mjpeg','-'],capture_output=True).stdout
    return Image.open(io.BytesIO(p)).convert('RGB').resize((1080,1920)) if p else None
K=[]
for a in sys.argv[2:]:
    n,u=a.split('=',1);u,s=(u.rsplit('@',1)+['3'])[:2] if '@' in u else (u,'3')
    for t in s.split(','):
        i=frame(u,float(t))
        if i is None: print('leer',n);continue
        i=i.crop((50,0,1030,1920));d=ImageDraw.Draw(i,'RGBA')
        d.rectangle((0,150,980,245),outline=(255,0,0,255),width=5) # Suchleiste
        d.rectangle((0,0,980,95),fill=(255,0,0,70)) # Uhr/Akku
        d.rectangle((845,820,980,1500),outline=(255,0,0,255),width=5) # Knoepfe
        d.rectangle((0,1530,860,1920),fill=(0,0,0,60));i=i.resize((245,480));ImageDraw.Draw(i).text((4,464),n,fill='white',stroke_width=2,stroke_fill='black');K.append(i)
c=8;r=-(-len(K)//c);B=Image.new('RGB',(c*250,r*485));[B.paste(k,(j%c*250,j//c*485)) for j,k in enumerate(K)];B.save(sys.argv[1],quality=85);print(len(K))
