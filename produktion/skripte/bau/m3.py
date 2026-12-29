# m3.py <clip> ... : verkleinerte Pruefbogen (Anfang, Titelbild, Ablauf) mehrerer fertiger Clips untereinander -> /tmp/hx/m3.jpg
import sys,os
from PIL import Image
f=[f'/tmp/hx/ss_{c}.jpg' for c in sys.argv[1:] if os.path.exists(f'/tmp/hx/ss_{c}.jpg')]
B=Image.new('RGB',(1500,len(f)*860));y=0
for g in f:
    a=Image.open(g);a=a.resize((1500,int(a.height*1500/a.width)))
    B.paste(a.crop((0,30,1500,270)),(0,y));B.paste(a.crop((0,540,1500,930)).resize((540,140)),(0,y+240));B.paste(a.crop((0,930,1500,1410)),(0,y+380));y+=860
B.save('/tmp/hx/m3.jpg',quality=85);print(len(f))
