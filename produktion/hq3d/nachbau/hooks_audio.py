# hooks_1_de.wav/json: Schnittliste aus zwei Aufnahmen derselben Stimme; nur Pausen gekuerzt, nichts gestreckt; Takt wie die Vorlage; Mundhuelle 30/s
import json,sys,subprocess,numpy as np,soundfile as sf
sys.path.insert(0,'/home/claude/content-maschine/produktion/hq3d/nachbau');import hooks_text as H
SR=44100;D='/home/claude/hq/w/hooks/';A={1:sf.read(D+'roh_de.flac')[0],2:sf.read(D+'roh2_de.flac')[0],3:sf.read(D+'p1.flac')[0],4:sf.read(D+'p2.flac')[0]}
# je Punkt: Liste von (Aufnahme, von, bis)
K=[[(1,.13,2.45)],[(3,.06,1.39)],[(1,4.81,6.04)],[(3,3.32,4.76)],[(4,.15,1.41)],[(1,10.85,12.0)],[(1,12.28,13.08)],[(1,14.23,15.25)],[(2,2.64,3.63)],[(1,17.4,18.36)],[(1,18.57,19.45)],[(1,19.74,20.77)],[(1,21.07,22.02)],[(1,22.3,23.58)],[(2,3.85,4.8)],[(4,1.75,2.64)],[(1,27.56,28.64)],[(2,7.27,8.59)],[(2,8.93,10.26)],[(4,3.15,4.42)],[(4,4.89,5.69)],[(1,36.4,37.51)],[(1,37.78,38.35)],[(2,13.91,14.71)],[(1,40.27,41.37)],[(4,7.56,8.64)],[(1,43.15,44.45)],[(4,6.18,7.07)],[(1,46.39,47.39)],[(1,47.65,48.95)],[(2,14.99,16.33)],[(4,10.53,11.36)],[(1,52.54,53.49)],[(4,9.08,10.14)],[(1,55.27,56.42)],[(1,56.7,57.88)],[(1,58.15,58.82)],[(1,59.08,60.22)],[(1,60.49,61.46)],[(1,61.72,62.97)],[(1,63.23,64.45)],[(1,64.66,65.22),(1,65.5,66.25)],[(1,66.48,66.85)]]
assert len(K)==43
def stueck(k,x,z):
    q=A[k][int((x-.025)*SR):int((z+.035)*SR)].copy();f=int(.012*SR);q[:f]*=np.linspace(0,1,f);f=int(.045*SR);q[-f:]*=np.linspace(1,0,f);return q
P=[]
for L in K:
    o=stueck(*L[0])
    for a in L[1:]: o=np.concatenate([o,np.zeros(int(.03*SR)),stueck(*a)])
    P.append(o)
sp=sum(len(p) for p in P)/SR;Z=float(sys.argv[1]) if len(sys.argv)>1 else 52.9;ENDE=.5;g=np.array([1.0]*42);g[0]=1.8;g[21]=.35;g[37]=.6;g[38]=.6;g[39]=1.8;g[41]=1.4;pau=(Z-.08-ENDE-sp)/g.sum();print('Sprache',round(sp,2),'Pause',round(pau,3));assert pau>.0
out=np.zeros(int((Z+1)*SR));t=.08;T=[]
for i,p in enumerate(P):
    a=int(t*SR);out[a:a+len(p)]+=p;T.append(t+.025);t+=len(p)/SR+(g[i]*pau if i<42 else 0)
out=out[:int(Z*SR)];sf.write('/tmp/hx/hk_roh.wav',out,SR);subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/hx/hk_roh.wav','-af','loudnorm=I=-15:TP=-1.5:LRA=11','-ar','44100',D+'../hooks_1_de.wav'],check=True)
b,_=sf.read(D+'../hooks_1_de.wav');m=SR//30;h=np.sqrt((b[:len(b)//m*m].reshape(-1,m)**2).mean(1));h=np.clip(h/np.percentile(h,92),0,1)**.8;h=np.convolve(h,[.2,.6,.2],'same')
WZ=[w for w in json.load(open(D+'roh_de_w.json'))][:7];W=[[w,round(x-.13+T[0],2)] for w,(q,x,z) in zip(H.KOPF.split(),WZ)];W=[[w.strip('.,'),x,round(W[i+1][1] if i+1<len(W) else T[1]-.08,2)] for i,(w,x) in enumerate(W)]
json.dump(dict(dur=round(len(b)/SR,3),punkte=H.P,takt=[round(x,2) for x in T[1:40]],titel=H.TITEL,kopf=W,cta=round(T[40],2),ciao=round(T[42],2),ende=round(T[41],2),schluss=H.SCHLUSS,huelle=[round(float(x),3) for x in h]),open(D+'../hooks_1_de.json','w'),ensure_ascii=False);print('Dauer',len(b)/SR,'Takt',[round(x,1) for x in T],W)
