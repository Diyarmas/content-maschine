# „Pause-Spiel mit Spielerkarten“ (Vorlage 01.01.2027 00:38, 42,4 s): Stadion in Pixel-Art, fuenfmal anhalten, Punkte zaehlen. python3 kader_audio.py
# Sprecher stimmen_bib/<l>/serie/kader_<key>.flac ; fehlt eine Datei, bleibt sie stumm und der Takt bleibt wie im Original
import os,sys;HN=os.path.dirname(os.path.abspath(__file__));_s=open(HN+'/code_audio.py').read().split("for v in A[1].split(',')")[0].replace("LG='de","A=A+['1'];LG='de");exec(_s.replace('SG=dict(','SGX=dict('))
KY='h i r g d v m w s t k x e'.split();ST={l:{k:(lambda y:None if y is None else pausen(y,.2))(st(l,'kader_'+k)) for k in KY} for l in LG};M={k:max([len(ST[l][k])/SR for l in LG if ST[l][k] is not None] or [0]) for k in KY}
print('fehlende Sprecherdateien',sum(x is None for l in LG for x in ST[l].values()))
PH=[('stop',1,0),('p5',1,0),('team',1,M['h']+M['i']+.1-2),('rar',2,0),('myst',2,M['r']+.1-2),('gR',1,M['g']*.6),('g',3,1+M['d']+.1),('vR',1,M['v']*.6),('v',3,0),('mR',1,M['m']*.6),('m',3,0),('w',4,M['w']+1),('sR',2,M['s']*.7),('s',2,0),('who',2,M['t']+.1),('com',2,M['k']+.1),('dave',1,0),('sorry',1,M['x']-1+.15)]
T={};t=0
for n,b,mi in PH: T[n]=round(t,3);t+=max(b,mi)
T['end']=round(t,3);T['dur']=round(max(42.4,t+M['e']+1.2)*30)/30
P=json.load(open(HN+'/kader_plan.json'));seq=[];EN=dict(g='vR',v='mR',m='w',w='sR',s='who')
for i,n in enumerate('gvmws'):
    a=T[n];b=T[EN[n]];j=0
    while a<b-.02: k=P['rad'][i][j%len(P['rad'][i])];d=P['d'][P['k'][k][1]];seq.append([round(a,3),k]);a+=round(d*30)/30;j+=1
T['seq']=seq;json.dump(T,open(W+'kader_1.json','w'));print({k:v for k,v in T.items() if k!='seq'},len(seq),'Karten')
VT=dict(h=.08,i=.08+M['h']+.12,r=T['rar']+.05,g=T['gR'],d=T['g']+1,v=T['vR'],m=T['mR'],w=T['w'],s=T['sR'],t=T['who']+.05,k=T['com']+.05,x=T['dave']+.05,e=T['end']+.3)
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
    pfiff(.02,.5);[add(fx,whoosh(.3,1500),T[n]-.08,.35) for n in('p5','team','rar','myst','gR','vR','mR','sR','who','com','dave','end')]
    for a,_ in T['seq']: x=tt(.03);add(fx,np.sin(6.283*1700*x)*np.exp(-140*x),a,.22)
    for j,f in enumerate((392,330,262,196)): add(fx,pluck(f,.5),T['dave']+j*.16,.3)
    jub=tief(nzb(3.2),9);x=tt(3.2);[add(fx,jub[:len(x)]*np.minimum(1,x*3)*np.minimum(1,(3.2-x)*1.2)*(1+.3*np.sin(6.283*5*x)),a,.5) for a in(T['who'],T['end'])]
    [add(fx,pluck(f,.7),T['end']+.05+j*.08,.28) for j,f in enumerate((523,659,784,1046))]
    S=np.abs(vo);du=1.
    if S.max()>0: e=np.convolve(S,np.ones(2205)/2205,'same');du=1-.55*np.clip(e/(e.max()+1e-9)*4,0,1)
    m=vo+fx*.55*du if S.max()>0 else fx*.8;m=np.tanh(m*1.05);m[-2400:]*=np.linspace(1,0,2400);sf.write(W+f'kader_1_{l}.wav',m/max(1e-9,np.abs(m).max())*.89,SR)
