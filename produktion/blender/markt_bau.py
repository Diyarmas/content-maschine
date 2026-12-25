# Setzt die Blender-Bilder fuer Remotion zusammen: Vollbild (orange), Ausschnitt Tasse rot (weich maskiert), Kacheln, Telefonbild
import numpy as np,json,base64,os,sys
from PIL import Image,ImageDraw,ImageFilter
import io
M='/home/claude/markt/';R=os.path.dirname(os.path.abspath(__file__))+'/../remotion/';os.makedirs(R+'public/markt3d',exist_ok=True)
rd=lambda f:np.asarray(Image.open(M+f).convert('RGB')).astype(float)
v=rd('voll.png');a0=rd('a0b.png') if os.path.exists(M+'a0b.png') else rd('a0.png');a1=rd('a1.png');d=a1-a0;d0=a0-rd('a0.png')
g=abs(d).max(2);ys,xs=np.where(g>18);x0,x1,y0,y1=xs.min()-26,xs.max()+27,ys.min()-26,ys.max()+27;print('Aenderung',x0,x1,y0,y1)
m=Image.new('L',(1080,1920),0);ImageDraw.Draw(m).rounded_rectangle((x0+13,y0+13,x1-13,y1-13),16,fill=255);m=np.asarray(m.filter(ImageFilter.GaussianBlur(5))).astype(float)/255
v=np.clip(v+d0*m[...,None],0,255);w=np.clip(v+d*m[...,None],0,255);px=np.dstack([w,m*0+255])[y0:y1,x0:x1].copy()
# Alpha weich am Rand, Farbe = Endbild
rgba=np.dstack([w[y0:y1,x0:x1],255*np.clip(m[y0:y1,x0:x1]*1.6,0,1)]).astype('uint8');Image.fromarray(rgba,'RGBA').save(R+'public/markt3d/tasse.png')
Image.fromarray(v.astype('uint8')).save(R+'public/markt3d/voll.jpg',quality=96,subsampling=0)
def uri(im,q=90): b=io.BytesIO();im.save(b,'JPEG',quality=q,subsampling=0);return 'data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode()
k=[Image.open(M+f'k{i}.png').convert('RGB') for i in(0,1)]
J={'phone':uri(Image.fromarray(v.astype('uint8')).resize((540,960),Image.LANCZOS)),'k0':uri(k[0]),'k1':uri(k[1]),'box':[int(x0),int(y0),int(x1-x0),int(y1-y0)],'pos':[463,1094],'lat':json.loads(sys.argv[1]),'tassen':json.loads(sys.argv[2])}
json.dump(J,open(R+'src/wvn/markt3d.json','w'));print(J['box'],J['pos'])
