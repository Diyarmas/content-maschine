# balken.py <mp4> <t1,t2,…> <strip.mkv> : Fortschrittsbalken (Diyar 27.12.): duenn, waagerecht, warmgelb mit Punkt vorn, runde Abschnitte mit Luecke an echten Abschnittswechseln, fuellt durchgehend, kein Neustart.
# Druckt die y-Position: ruhigste Stelle unten im sichtbaren Bereich, damit nichts verdeckt wird. Wird von rand.sh (BALKEN=…) benutzt.
import sys,subprocess,numpy as np
from PIL import Image,ImageDraw
f,sec,out=sys.argv[1:4];FPS=30;B,H,S=850,32,4;X0=100
N=int(subprocess.run(['ffprobe','-v','error','-count_packets','-select_streams','v','-show_entries','stream=nb_read_packets','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip(','' \n'));D=N/FPS
T=[0]+[t for t in sorted(float(x) for x in sec.split(',') if x) if .8<t<D-.8]+[D];T=[T[0]]+[b for a,b in zip(T,T[1:]) if b-a>=.6 or b==D]
G=12;R=14;w=B-2*R-G*(len(T)-2);x=R;SG=[]
for a,b in zip(T,T[1:]): q=w*(b-a)/D;SG.append((a,b,x,x+q));x+=q+G
def lage(col,rand):
    i=Image.new('RGBA',(B*S,H*S),(0,0,0,0));d=ImageDraw.Draw(i)
    for a,b,p,q in SG: d.rounded_rectangle((p*S,(H/2-7)*S,q*S,(H/2+7)*S),7*S,fill=col,outline=rand,width=int(1.6*S))
    return np.asarray(i.convert('RGBa').resize((B,H),Image.LANCZOS).convert('RGBA'))
leer=lage((14,16,30,190),(255,255,255,120));voll=lage((255,196,46,255),(120,80,0,150))
pk=Image.new('RGBA',(H*S,H*S),(0,0,0,0));ImageDraw.Draw(pk).ellipse((3*S,3*S,(H-3)*S,(H-3)*S),fill=(255,214,92,255),outline=(255,255,255,255),width=3*S)
p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgba','-s',f'{B}x{H}','-r',str(FPS),'-i','-','-c:v','ffv1','-pix_fmt','bgra',out],stdin=subprocess.PIPE)
for n in range(N):
    t=n/FPS;s=next((s for s in SG if t<s[1]),SG[-1]);xx=s[2]+(s[3]-s[2])*min(1,(t-s[0])/(s[1]-s[0]));k=int(xx);F=leer.copy();F[:,:k]=voll[:,:k]
    i=Image.fromarray(F);i.alpha_composite(pk.resize((H,H),Image.LANCZOS,box=None),(max(0,min(B-H,round(xx-H/2))),0));p.stdin.write(i.tobytes())
p.stdin.close();p.wait()
# ruhigste Zeile (Quelle 1080x1920 -> nach Rand: y=152+(q-18)*1680/1902)
r=subprocess.run(['ffmpeg','-v','error','-i',f,'-vf',f'fps={24/D},scale=270:480,format=gray','-f','rawvideo','-'],capture_output=True).stdout
A=np.frombuffer(r,np.uint8).reshape(-1,480,270).astype(float);k=lambda y:(18+(y-152)*1902/1680)/4
E=np.maximum(np.abs(np.diff(A,axis=1))[:,:,:-1],np.abs(np.diff(A,axis=2))[:,:-1]);best=None
for y in range(1470,1640,4): # Mitte des Balkens
    a,b=int(k(y-20)),int(k(y+20))+1;e=E[:,a:b,18:250];c=(e>14).mean(axis=(1,2));m=np.percentile(c,90)+.25*c.max()+abs(y-1580)/1580*.12
    if best is None or m<best[0]: best=(m,y,c.max())
import os;best=(best[0],int(os.environ.get('BALKEN_Y') or best[1]),best[2]);print(best[1]-H//2);print(f'Balken y={best[1]} Unruhe {best[0]:.3f}/{best[2]:.3f} Abschnitte {len(SG)}',file=sys.stderr)
