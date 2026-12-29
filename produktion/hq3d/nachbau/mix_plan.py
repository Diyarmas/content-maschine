# mix_plan.py <welt> … : „Stopp! Was hast du gebaut?“ (29.12.): drei Streifen einer Figur laufen verschieden schnell durch 10 Figuren. Plan + Ton (textfrei, fuer alle Sprachen gleich) -> hq/w/mix_<welt>.json/.wav
import sys,json,numpy as np,soundfile as sf
SR=44100;FPS=30;N=450;ST=(12,15,20) # Bilder je Schritt (oben, Mitte, unten)
W=['monster','robo','kater','dino','tasse','spuk','schnee','eule','kaktus','eis','rakete','kuerbis']
def plan(w):
    rg=np.random.default_rng(700+W.index(w));n=[N//s for s in ST];best=None
    # vier perfekte Momente: Stellen, an denen alle drei Streifen lange gemeinsam stehen
    U=sorted({0}|{i for q in ST for i in range(0,N+1,q)});L0=[(a,b-a) for a,b in zip(U,U[1:]) if b-a>=9];PT=[(min(L0,key=lambda x:abs(x[0]/FPS-z-rg.uniform(-.5,.5)))[0]/FPS+.01,0) for z in (3.4,6.7,9.9,12.7)]
    for v in range(4000):
        S=[]
        for r in range(3):
            q=[int(rg.integers(10))]
            while len(q)<n[r]:
                z=int(rg.integers(10))
                if z!=q[-1] and (len(q)<2 or z!=q[-2]): q.append(z)
            S.append(q)
        FG=rg.permutation(10)[:4]
        for (t,_),f in zip(PT,FG):
            for r in range(3): S[r][min(n[r]-1,int(t*FPS)//ST[r])]=int(f)
        if any(a==b for q in S for a,b in zip(q,q[1:]+q[:1])): continue
        z=[len({S[r][min(n[r]-1,i//ST[r])] for r in range(3)}) for i in range(N)]
        L=[];i=0
        while i<N:
            if z[i]==1:
                j=i
                while j<N and z[j]==1: j+=1
                L.append((i,j-i));i=j
            else: i+=1
        if len(L)!=4 or min(x[1] for x in L)<9 or z[0]!=3: continue
        g=-abs(z.count(2)/N-.38)
        if best is None or g>best[0]: best=(g,S,L)
    g,S,L=best;return dict(st=ST,n=N,s=S,p=[[a/FPS,(a+d)/FPS] for a,d in L],fast=round(1+0-abs(g),2))
tt=lambda d:np.arange(int(d*SR))/SR
def ton(J,w):
    D=N/FPS;o=np.zeros(int(D*SR)+SR);rg=np.random.default_rng(5)
    def add(x,t,g):
        i=int(t*SR);o[i:i+len(x)]+=x[:len(o)-i]*g
    holz=lambda f:np.sin(6.283*f*tt(.07))*np.exp(-70*tt(.07))+.35*rg.normal(size=int(.07*SR))*np.exp(-240*tt(.07))
    for r,(s,f) in enumerate(zip(ST,(1180,880,620))):
        for k in range(N//s): add(holz(f*(1+.02*(J['s'][r][k]-5))),k*s/FPS,.20)
    AK=[(220,277,330),(196,247,330),(175,220,262),(196,247,294)];B=.5
    for k in range(int(D/B)):
        q=AK[(k//4)%4];t=k*B;add(np.sin(6.283*np.cumsum(50+90*np.exp(-30*tt(.2)))/SR)*np.exp(-12*tt(.2)),t,.34)
        if k%2: add(rg.normal(size=int(.1*SR))*np.exp(-40*tt(.1)),t,.05)
        for j in range(4): y=tt(.3);f=q[(k*4+j)%3]*(2 if j%2 else 1);add((np.sin(6.283*f*y)+.4*np.sin(12.566*f*y))*np.exp(-13*y),t+j*B/4,.055)
        y=tt(.42);add(np.tanh(1.8*np.sin(6.283*q[0]/2*y))*np.exp(-4*y)*np.minimum(1,y*200),t,.13)
    for a,b in J['p']:
        for i,f in enumerate((1047,1319,1568,2093)): y=tt(.8);add((np.sin(6.283*f*y)+.3*np.sin(6.283*2.76*f*y))*np.exp(-6*y),a+i*.045,.13)
    o=o[:int(D*SR)];e=int(.01*SR);o[:e]*=np.linspace(0,1,e);o[-e:]*=np.linspace(1,0,e);o/=np.abs(o).max()/.8;sf.write(f'/home/claude/hq/w/mix_{w}_1.wav',np.stack([o,o],1),SR)
for w in sys.argv[1:] or W:
    J=plan(w);json.dump(J,open(f'/home/claude/hq/w/mix_{w}.json','w'));ton(J,w);print(w,J['p'],J['fast'])
