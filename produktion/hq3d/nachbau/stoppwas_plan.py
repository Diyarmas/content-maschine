# stoppwas_plan.py <satz> … : „Stopp! Was bekommst du?“ (29.12., eigenes Format): Dinge laufen durch ein Fenster, 5 Bilder je Ding. Wer pausiert, bekommt seins. Zwei Jackpots. Plan + Ton -> hq/w/stoppwas_<satz>.json/_1.wav
import sys,json,numpy as np,soundfile as sf
SR=44100;ST=5;KN=78;SA=dict(jahr=12,jahr28=12,bestie=10,urlaub=10,kraft=12,katze=9,trank=10,talent=10,morgen=9,gehirn=10,zehn=12,woche=10,essen=10,name=10,beruf=10,laune=10,film=10,sommer=10,party=10,montag=10,monster=10);JP=(19,58)
def plan(w,z=0):
    rg=np.random.default_rng(900+z+sum(map(ord,w)));q=[]
    while len(q)<KN:
        p=list(rg.permutation(SA[w]))
        if q and (p[0] in q[-3:] or p[1] in q[-2:]): continue
        q+=[int(x) for x in p]
    q=q[:KN]
    for j in JP: q[j]=SA[w] # Jackpot
    if any(a==b for a,b in zip(q,q[1:]+q[:1])): return plan(w,z+1000)
    return dict(st=ST,n=KN*ST,s=q)
tt=lambda d:np.arange(int(d*SR))/SR
def ton(J,w):
    D=J['n']/30;o=np.zeros(int(D*SR)+SR);rg=np.random.default_rng(5)
    def add(x,t,g):
        i=int(t*SR);o[i:i+len(x)]+=x[:len(o)-i]*g
    for k,z in enumerate(J['s']):
        t=k*ST/30;f=700+38*z;add(np.sin(6.283*f*tt(.05))*np.exp(-90*tt(.05))+.3*rg.normal(size=int(.05*SR))*np.exp(-260*tt(.05)),t,.16)
        if z==SA[w]:
            for i,f in enumerate((784,988,1175,1568,1976)): y=tt(1.0);add((np.sin(6.283*f*y)+.3*np.sin(6.283*2.76*f*y))*np.exp(-5*y),t+i*.035,.15)
    AK=[(220,262,330),(175,220,262),(196,247,294),(165,196,247)];B=.5
    for k in range(int(D/B)):
        q=AK[(k//4)%4];t=k*B;add(np.sin(6.283*np.cumsum(50+90*np.exp(-30*tt(.2)))/SR)*np.exp(-12*tt(.2)),t,.34)
        if k%2: add(rg.normal(size=int(.1*SR))*np.exp(-40*tt(.1)),t,.05)
        for j in range(4): y=tt(.3);f=q[(k*3+j)%3]*(2 if j%2 else 1);add((np.sin(6.283*f*y)+.4*np.sin(12.566*f*y))*np.exp(-13*y),t+j*B/4,.055)
        y=tt(.42);add(np.tanh(1.8*np.sin(6.283*q[0]/2*y))*np.exp(-4*y)*np.minimum(1,y*200),t,.13)
    o=o[:int(D*SR)];e=int(.01*SR);o[:e]*=np.linspace(0,1,e);o[-e:]*=np.linspace(1,0,e);o/=np.abs(o).max()/.8;sf.write(f'/home/claude/hq/w/stoppwas_{w}_1.wav',np.stack([o,o],1),SR)
for w in sys.argv[1:] or ['jahr']: J=plan(w);json.dump(J,open(f'/home/claude/hq/w/stoppwas_{w}.json','w'));ton(J,w);print(w,J['n']/30,[j*ST/30 for j in JP])
