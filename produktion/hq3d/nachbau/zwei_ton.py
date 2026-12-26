# zwei_ton.py <v>… [langs]: Ton + Zeiten „In beiden Kreisen“ -> /home/claude/hq/w/zwei_<v>_<l>.json/.wav
import sys,json,os,subprocess,numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
SR=44100;W='/home/claude/hq/w/';H=os.path.dirname(os.path.abspath(__file__));B=H+'/../../stimmen_bib/';FO=json.load(open(H+'/zwei_folgen.json'));LX=['de','en','es','pt','fr']
def rd(p): return np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).copy()
def cl(l,k): x=rd(f'{B}{l}/serie/{k}.flac');i=np.flatnonzero(np.abs(x)>.012);x=x[max(0,i[0]-400):i[-1]+1500].copy();x[-700:]*=np.linspace(1,0,700);e=np.sqrt(np.convolve(x**2,np.ones(882)/882,'same'));return x*(.16/np.sqrt((x[e>e.max()*.2]**2).mean()))
f=lambda s,a,b:sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),s);u=lambda d:np.arange(int(d*SR))/SR;r=lambda x:round(x*30)/30
AR=[a for a in sys.argv[1:] if a not in LX];LS=[a for a in sys.argv[1:] if a in LX] or LX
for v in AR:
  sd=sum(ord(c)*(i+3) for i,c in enumerate(v))
  for l in LS:
    Fv=FO[v];C=[cl(l,k) for k in (Fv['hook'],'p5_r2s','p5_r3','p5_e3')];V=[];Z={'r':[]};t=0.
    for i,q in enumerate(Fv['r']):
        a=r(t);V.append((a+(.05 if i==0 else .12),C[i]));s=r(a+(.1 if i==0 else .25));e=r(s+np.ceil((len(C[i])/SR+(2.6,3.4,3.4)[i])*2)/2);t=r(e+1.75);Z['r'].append(dict(a=a,s=s,e=e,z=t))
    Z['fin']=r(t);V.append((t+.05,C[3]));Z['dur']=r(t+.05+len(C[3])/SR+.7);n=int(Z['dur']*SR);fx=np.zeros(n);mu=np.zeros(n);vo=np.zeros(n);g=np.random.default_rng(sd)
    def put(a,s,x):
        i=int(a*SR);m=min(len(s),n-i)
        if m>0: x[i:i+m]+=s[:m]
    ton=lambda a,fr,d,q,dc:put(a,np.sin(2*np.pi*fr*u(d))*np.exp(-u(d)*dc)*q,fx)
    def wi(a,q=.16,d=.5): w=u(d);put(max(0,a),f(g.standard_normal(len(w)),300,3500)*np.sin(np.pi*w/d)**2*q,fx)
    for a,x in V: put(a,x,vo)
    for i,z in enumerate(Z['r']):
        if i: wi(z['a']-.25)
        D=z['e']-z['s'];T0=[z['e']-j for j in range(int(D),0,-1)]
        for k,ts in enumerate(T0): h=k>=len(T0)-3;ton(ts,880 if h else 1500,.16 if h else .05,.13 if h else .06,18 if h else 60)
        [ton(z['e']+j*.07,q,.7,.09,6) for j,q in enumerate((784,988,1318))];wi(z['e']-.05,.1,.4);ton(z['e']+.42,196,.3,.16,12)
    [ton(Z['fin']+.3+i*.16,784*2**([0,4,7][i]/12),.5,.07,8) for i in range(3)]
    bp=60/(116+sd%4*4)/2;AK=[[(110,[440,523,659]),(87.3,[349,440,523]),(130.8,[392,523,659]),(98,[392,494,587])],[(98,[392,494,587]),(82.4,[330,392,494]),(130.8,[392,523,659]),(146.8,[440,587,740])],[(87.3,[349,440,523]),(98,[392,494,587]),(110,[440,523,659]),(130.8,[392,523,659])]][sd%3];k=0;t=0
    while t<Z['dur']-.1:
        ba,ch=AK[(k//8)%4]
        if k%4==0: w=u(.5);put(t,np.sin(2*np.pi*ba*w)*np.exp(-w*4)*.2,mu)
        w=u(.32);q=ch[(k*2)%3]*(2 if k%8 in(3,6) else 1);put(t,(np.sin(2*np.pi*q*w)+.3*np.sin(4*np.pi*q*w))*np.exp(-w*12)*.05,mu);h=u(.05)
        if k%2: put(t,f(g.standard_normal(len(h)),6000,12000)*np.exp(-h*90)*.04,mu)
        k+=1;t+=bp
    e=np.convolve((np.abs(vo)>.01).astype(float),np.ones(5300)/5300,'same');y=vo+mu*.8*(1-.72*np.clip(e*3,0,1))+fx*(1-.4*np.clip(e*3,0,1));y[-9000:]*=np.linspace(1,0,9000);y=np.tanh(y*1.05);y=y/np.abs(y).max()*.9
    wavfile.write(f'{W}zwei_{v}_{l}.wav',SR,(np.stack([y,y],1)*32767).astype(np.int16));json.dump(Z,open(f'{W}zwei_{v}_{l}.json','w'));print(v,l,Z['dur'])
