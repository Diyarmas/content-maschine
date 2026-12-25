# pruef3_ton.py : gemeinsame Zeitleiste + Ton der 5 Pruefungen (3D) -> /home/claude/hq/w/pruef3_zeit.json, pruef3_x_<l>.wav ; --zeit nur Zeiten (fehlende Clips geschaetzt)
import sys,json,os,subprocess,numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
SR=44100;W='/home/claude/hq/w/';B='/home/claude/content-maschine/produktion/stimmen_bib/';LX=['de','en','es','pt','fr'];est=[2.5,5.4,3.6,2.4,3.8,2.,4.2,3.8,2.,3.2]
def rd(p): return np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).copy()
def trim(x): e=np.abs(x)>.012;i=np.flatnonzero(e);return x[max(0,i[0]-400):i[-1]+1500]
C={(l,i):trim(rd(f'{B}{l}/serie/p3_{i}.flac')) for l in LX for i in range(10) if os.path.exists(f'{B}{l}/serie/p3_{i}.flac')}
D=[max([len(C[l,i])/SR for l in LX if (l,i) in C]+([] if all((l,i) in C for l in LX) else [est[i]])) for i in range(10)];r=lambda x:round(x*30)/30
Z={};Z['t1b']=r(.05+D[0]+.03);Z['t1p']=r(Z['t1b']+D[1]*.42);Z['s2']=r(Z['t1b']+D[1]+.12)
Z['t2z']=r(Z['s2']+1.35);Z['t2a']=r(max(Z['t2z']+.5,Z['s2']+D[2]-.5));Z['t2b']=r(Z['t2a']+3.3);Z['t2q']=Z['t2b'];Z['t2c']=r(Z['t2q']+D[3]+.02);Z['t2r']=r(Z['t2c']+1.5);Z['s3']=r(Z['t2r']+1.25)
Z['t3a']=r(Z['s3']+.1+D[4]+.4);Z['t3b']=r(Z['t3a']+.55);Z['t3q']=r(Z['t3b']+.05);Z['t3c']=r(Z['t3q']+D[5]+.02);Z['t3r']=r(Z['t3c']+1.5);Z['s4']=r(Z['t3r']+1.3);Z['s5']=r(Z['s4']+.1+D[6]+.3)
Z['t5a']=r(Z['s5']+D[7]*.72);Z['t5b']=r(Z['t5a']+5.0);Z['t5q']=Z['t5b'];Z['t5c']=r(Z['t5q']+D[8]+.02);Z['t5r']=r(Z['t5c']+1.5);Z['s6']=r(Z['t5r']+1.15);Z['end']=r(Z['s6']+.1+D[9]+.6);Z['gold']=9;Z['bx']=330
json.dump(Z,open(W+'pruef3_zeit.json','w'));print([round(d,2) for d in D]);print(Z)
if '--zeit' in sys.argv: sys.exit()
T0=[.05,Z['t1b'],Z['s2']+.1,Z['t2q'],Z['s3']+.1,Z['t3q'],Z['s4']+.1,Z['s5']+.1,Z['t5q'],Z['s6']+.1]
rng=np.random.default_rng(3);n=int(Z['end']*SR);f=lambda s,a,b:sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),s);u=lambda d:np.arange(int(d*SR))/SR
fx=np.zeros(n)
def put(a,s,x=None):
    x=fx if x is None else x;i=int(a*SR);m=min(len(s),n-i)
    if m>0 and i>=0:x[i:i+m]+=s[:m]
ton=lambda a,fr,d,g,dec:put(a,np.sin(2*np.pi*fr*u(d))*np.exp(-u(d)*dec)*g)
ger=lambda a,lo,hi,d,g,dec:put(a,f(rng.standard_normal(int(d*SR)),lo,hi)*np.exp(-u(d)*dec)*g)
def wisch(a): v=u(.45);put(a,f(rng.standard_normal(len(v)),300,3500)*np.sin(np.pi*v/.45)**2*.16)
for k in('s2','s3','s4','s5','s6'): wisch(Z[k]-.36);ton(Z[k]+.05,880,.35,.06,12);ton(Z[k]+.12,1318,.4,.05,11)
ton(Z['t1p'],620,.12,.12,40)
for i in range(5): ton(Z['t1p']+.35+i*.12,700+i*150,.18,.07,22)
ger(Z['t2z']+.36,120,900,.2,.20,22)
for i in range(7): ger(Z['t2a']+3.3/7*i+.05,500,2600,.40,.08,6);ger(Z['t2a']+3.3/7*(i+1)-.03,120,700,.14,.10,28)
for a in('t2c','t3c','t5c'):
    for j in range(3): ton(Z[a]+j*.5,[660,660,880][j],.16,.13,18)
for a in('t2r','t3r','t5r'):
    for j,q in enumerate((784,988,1318)): ton(Z[a]+j*.07,q,.7,.085,6)
ger(Z['t2r'],600,3000,.3,.08,10);ton(Z['t3a'],95,.4,.22,7);ton(Z['t3b'],520,.1,.08,30);ger(Z['t3r']+.33,100,800,.2,.16,20)
for i in range(5): v=u(1.2);put(Z['s4']+.45+i*.42,f(rng.standard_normal(len(v)),500,2400)*np.sin(np.pi*v/1.2)**2*.07)
NK=Z['gold']+17;DD=Z['t5b']-Z['t5a']-1.25
for i in range(NK): a=Z['t5a']+DD*i/(NK-1)+.79;ger(a,200,1500,.10,.10,45);ton(a,420+40*(i%5),.10,.05,40)
for i in range(5): ton(Z['s6']+.3+i*.16,784*2**([0,2,4,7,12][i]/12),.5,.07,8)
# leise Musik: Bass + Zupf
bpm=112;b=60/bpm;mu=np.zeros(n);AK=[(110,[440,523,659]),(87.3,[349,440,523]),(130.8,[523,659,784]),(98,[392,494,587])];k=0;t=0
while t<Z['end']-.1:
    ba,ch=AK[(k//8)%4];v=u(b*.9)
    if k%2==0: put(t,np.sin(2*np.pi*ba*v)*np.exp(-v*5)*.22,mu)
    w=u(.30);q=ch[k%3]*(2 if k%8==7 else 1);put(t,(np.sin(2*np.pi*q*w)+.35*np.sin(4*np.pi*q*w))*np.exp(-w*13)*.055,mu)
    h=u(.05);put(t+b/2,f(rng.standard_normal(len(h)),6000,12000)*np.exp(-h*90)*.05,mu);k+=1;t+=b
for l in LX:
    vo=np.zeros(n)
    for i in range(10):
        c=C[l,i];e=np.sqrt(np.convolve(c**2,np.ones(882)/882,'same'));c=c*(.16/np.sqrt((c[e>e.max()*.2]**2).mean()));put(T0[i],c,vo)
    e=np.convolve((np.abs(vo)>.01).astype(float),np.ones(int(.12*SR))/int(.12*SR),'same');d=1-.72*np.clip(e*3,0,1);y=vo+(mu*.75)*d+fx*(1-.45*np.clip(e*3,0,1));y[-int(.25*SR):]*=np.linspace(1,0,int(.25*SR));pk=np.abs(y).max();y=np.tanh(y*1.05);y=y/np.abs(y).max()*.9
    wavfile.write(f'{W}pruef3_x_{l}.wav',SR,(np.stack([y,y],1)*32767).astype(np.int16))
print('ok')
