# „Stell dein Team auf“ (vereinfacht 01.01. 01:04: nur anhalten + Team kommentieren; frueher „Pause-Spiel mit Spielerkarten“) (Vorlage 01.01.2027 00:38, 42,4 s): Stadion in Pixel-Art, fuenfmal anhalten, Punkte zaehlen. python3 kader_audio.py
# Sprecher stimmen_bib/<l>/serie/kader_<key>.flac ; fehlt eine Datei, bleibt sie stumm und der Takt bleibt wie im Original
import os,sys;HN=os.path.dirname(os.path.abspath(__file__));_s=open(HN+'/code_audio.py').read().split("for v in A[1].split(',')")[0].replace("LG='de","A=A+['1'];LG='de");exec(_s.replace('SG=dict(','SGX=dict('))
KY='h i g v m w s t k'.split();ST={l:{k:(lambda y:None if y is None else pausen(y,.2))(st(l,'kader_'+k)) for k in KY} for l in LG};M={k:max([len(ST[l][k])/SR for l in LG if ST[l][k] is not None] or [0]) for k in KY}
print('fehlende Sprecherdateien',sum(x is None for l in LG for x in ST[l].values()),{k:round(x,2) for k,x in M.items()})
T={};t=0
for n,b,mi in [('stop',2.2,M['h']+.15),('p5',1.9,M['i']+.2)]+[q for x in 'gvmws' for q in((x+'R',1.0,M[x]*.9),(x,3.0,0))]+[('com',6.0,M['t']+M['k']+1.5)]: T[n]=round(t,3);t=round((t+max(b,mi))*30)/30
T['dur']=t;P=json.load(open(HN+'/kader_plan.json'));seq=[]
for i,n in enumerate('gvmws'):
    b=T[('v','m','w','s','com')[i]+('R' if i<4 else '')];a_=T[n];j=0
    while a_<b-.02: seq.append([round(a_,3),P['rad'][i][j%len(P['rad'][i])]]);a_+=.2;j+=1
T['seq']=seq;json.dump(T,open(W+'kader_1.json','w'));print({k:v for k,v in T.items() if k!='seq'},len(seq),'Karten')
VT=dict(h=.08,i=T['p5']+.03,t=T['com']+.1,k=T['com']+.1+M['t']+.12,**{x:T[x+'R']+.03 for x in 'gvmws'})
for l in LG:
    N=int(T['dur']*SR);vo=np.zeros(N);fx=np.zeros(N)
    def add(b,x,t,g=1.):
        if x is None or t<0: return
        i=int(t*SR);x=x[:max(0,len(b)-i)];b[i:i+len(x)]+=x*g
    [add(vo,ST[l][k],a) for k,a in VT.items()]
    B=60/148;CH=((110,220,262,330),(130.8,262,330,392),(98,196,247,294),(87.3,175,220,262));k=0;tm=0.
    while tm<T['dur']-.1:  # treibende Elektronik, eigene Melodie
        q=CH[(k//8)%4];x=tt(.2);add(fx,np.sin(6.283*np.cumsum(50+110*np.exp(-32*x))/SR)*np.exp(-12*x),tm,.4)
        if k%2: x=tt(.14);add(fx,(nzb(.14)[:len(x)]-tief(nzb(.14),6)[:len(x)])*np.exp(-28*x),tm,.07)
        for j in range(4): x=tt(.12);add(fx,np.tanh(2*np.sin(6.283*q[0]*(2 if j==3 else 1)*x))*np.exp(-13*x)*np.minimum(1,x*300),tm+j*B/4,.13);add(fx,pluck(q[1+(k*3+j*2)%3]*(2 if (k+j)%5==0 else 1),.16),tm+j*B/4,.075)
        add(fx,nzb(.05)*np.exp(-70*tt(.05)),tm+B/2,.05);k+=1;tm+=B
    def pfiff(t,d=.34): x=tt(d);f=2350+70*np.sign(np.sin(6.283*34*x));add(fx,(np.sin(6.283*np.cumsum(f)/SR)+.25*nzb(d)[:len(x)]*.4)*np.minimum(1,x*120)*np.minimum(1,(d-x)*40),t,.3)
    for n in 'gvmws': pfiff(T[n]-.02);add(fx,whoosh(.35,1200),T[n]-.2,.5)
    pfiff(.02,.5);[add(fx,whoosh(.3,1500),T[n]-.08,.35) for n in('p5','gR','vR','mR','wR','sR','com')]
    for a,_ in T['seq']: x=tt(.03);add(fx,np.sin(6.283*1700*x)*np.exp(-140*x),a,.22)
    jub=tief(nzb(3.2),9);x=tt(3.2);[add(fx,jub[:len(x)]*np.minimum(1,x*3)*np.minimum(1,(3.2-x)*1.2)*(1+.3*np.sin(6.283*5*x)),a,.5) for a in(T['com'],)]
    [add(fx,pluck(f,.7),T['com']+.05+j*.08,.28) for j,f in enumerate((523,659,784,1046))]
    S=np.abs(vo);du=1.
    if S.max()>0: e=np.convolve(S,np.ones(2205)/2205,'same');du=1-.55*np.clip(e/(e.max()+1e-9)*4,0,1)
    m=vo+fx*.55*du if S.max()>0 else fx*.8;m=np.tanh(m*1.05);m[-2400:]*=np.linspace(1,0,2400);sf.write(W+f'kader_1_{l}.wav',m/max(1e-9,np.abs(m).max())*.89,SR)
