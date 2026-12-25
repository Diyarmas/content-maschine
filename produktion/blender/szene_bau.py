# Allgemein: Blender-Bilder -> Remotion. python szene_bau.py <ordner> <name> <zieldatei.png> <posx> <posy>
import numpy as np,json,base64,os,sys,io
from PIL import Image,ImageDraw,ImageFilter
M,NAME,ZN=sys.argv[1]+'/',sys.argv[2],sys.argv[3];PX,PY=int(sys.argv[4]),int(sys.argv[5]);FA=float(sys.argv[6]) if len(sys.argv)>6 else 1  # FA = Staerke der Aenderung (Ziel dE 20-25)
R=os.path.dirname(os.path.abspath(__file__))+'/../remotion/';os.makedirs(R+'public/'+NAME,exist_ok=True)
rd=lambda f:np.asarray(Image.open(M+f).convert('RGB')).astype(np.float32)
v=rd('voll.png');a0=rd('a0.png');d=(rd('a1.png')-a0)*FA;g=abs(d).max(2);ys,xs=np.where(g>14);x0,x1,y0,y1=xs.min()-26,xs.max()+27,ys.min()-26,ys.max()+27
m=Image.new('L',(1080,1920),0);ImageDraw.Draw(m).rounded_rectangle((x0+13,y0+13,x1-13,y1-13),16,fill=255);m=np.asarray(m.filter(ImageFilter.GaussianBlur(5))).astype(np.float32)/255
w=np.clip(v+d*m[...,None],0,255);rgba=np.dstack([w[y0:y1,x0:x1],255*np.clip(m[y0:y1,x0:x1]*1.6,0,1)]).astype('uint8');Image.fromarray(rgba,'RGBA').save(R+f'public/{NAME}/{ZN}')
Image.fromarray(v.astype('uint8')).save(R+f'public/{NAME}/voll.jpg',quality=96,subsampling=0)
def uri(im,q=90): b=io.BytesIO();im.save(b,'JPEG',quality=q,subsampling=0);return 'data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode()
J={'phone':uri(Image.fromarray(v.astype('uint8')).resize((540,960),Image.LANCZOS)),**{f'k{i}':uri(Image.fromarray(np.clip(rd('k0.png')+i*FA*(rd('k1.png')-rd('k0.png')),0,255).astype('uint8'))) for i in(0,1)},'box':[int(x0),int(y0),int(x1-x0),int(y1-y0)],'pos':[PX,PY]}
json.dump(J,open(R+f'src/wvn/{NAME}.json','w'))
import cv2
lab=lambda a:cv2.cvtColor((a/255).astype(np.float32),cv2.COLOR_RGB2LAB);k=g>40*FA;D=np.sqrt(((lab(v)[k]-lab(w)[k])**2).sum(1)).mean();print('box',J['box'],'dE76',round(float(D),1),'Randfehler',round(float(abs(v-a0)[y0:y1,x0:x1].mean()),2))
