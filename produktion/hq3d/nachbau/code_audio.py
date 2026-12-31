# „Knackst du den Code?“ (Vorlage 31.12. 02:40, 5 Hinweise auf einen dreistelligen Code). v1 = 1:1 (ohne Aufloesung, Countdown 10, Antwort in die Kommentare), v2 = eigene Version (anderer Code, 3-2-1, Hinweise bleiben stehen, mit Loesung)
# python3 code_audio.py 1,2 ; Sprecher stimmen_bib/<l>/serie/code<v>_<key>.flac (h z q e k gemeinsam aus code1); fehlt eine Datei, bleibt sie stumm und der Takt nutzt die Schaetzung
import sys;import soundfile as sf;A=sys.argv[:];sys.argv=[A[0],'__leer__'];import os,json;HN=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HN)
exec(open(HN+'/pick_audio.py').read().split("ME={k:0 for k in K}")[0])
SG=dict(h=2.3,z=1.9,c1=4.2,c2=4.2,c3=4.3,c4=3.6,c5=4.2,q=3.2,e=1.1,l=3.2,k=5.0);LG='de en es pt fr'.split()
def st(l,n):
    p=HN+f'/../../stimmen_bib/{l}/serie/{n}.flac'
    if not os.path.exists(p): return None
    r=subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout;return lev(trim(np.frombuffer(r,np.float32).astype(float).copy()))
def pausen(x,mx):  # nur stille Luecken kuerzen, Sprache bleibt unveraendert
    n=int(.01*SR);e=np.sqrt(np.convolve(x*x,np.ones(n*2)/(n*2),'same'));st=e<max(.012*np.abs(x).max(),.0022);out=[];i=0;N=len(x);k=int(mx*SR);f=int(.006*SR)
    ch=np.flatnonzero(np.diff(np.r_[0,st.astype(int),0]));last=0
    for b,c in zip(ch[::2],ch[1::2]):
        if c-b>k and b>0 and c<N:
            q=x[last:b+k//2].copy();q[-f:]*=np.linspace(1,0,f);out.append(q);r=x[c-k//2:c].copy();r[:f]*=np.linspace(0,1,f);out.append(r);last=c
    return np.concatenate(out+[x[last:]])
def nzb(d): return np.random.default_rng(3).normal(size=int(d*SR))
def tief(x,k): return np.convolve(x,np.ones(k)/k,'same')
for v in A[1].split(','):
    KY=[k for k in SG if not(v=='1' and k=='l')];ST={l:{k:(lambda y:None if y is None else pausen(y,.13 if k[0]=='c' else .2))(st(l,f"code{v if k[0] in 'cl' or (k=='k' and v=='2') else 1}_{k}")) for k in KY} for l in LG}
    print('fehlende Sprecherdateien',sum(x is None for l in LG for x in ST[l].values()));M={k:max([len(ST[l][k])/SR for l in LG if ST[l][k] is not None] or [SG[k]]) for k in KY};r2=lambda x:round(float(x),3)
    T=dict(h=.15);T['z']=r2(max(2.9,.15+M['h']+.2));t=max(T['z']+1.9,T['z']+M['z']+.15);T['c']=[]
    for i in range(1,6): T['c'].append(r2(t));t+=max(M[f'c{i}']+.14,3.9)
    T['q']=r2(t);t+=M['q']+.1;S=[1.15,1.1,1.05,1.,.92,.86,.8,.74,.68,.62] if v=='1' else [.8,.75,.7];T['cd']=[]
    for s in S: T['cd'].append(r2(t));t+=s
    T['e']=r2(t);t+=M['e']+.35
    if v=='2': T['l']=r2(t);t+=M['l']+1.0
    T['k']=r2(t);T['dur']=round((t+M['k']+(1.3 if v=='1' else .8))*30)/30;json.dump(T,open(W+f'code_{v}.json','w'));print(T)
    for l in LG:
        N=int(T['dur']*SR);vo=np.zeros(N);fx=np.zeros(N)
        def add(b,x,t,g=1.):
            if x is None or t<0: return
            i=int(t*SR);x=x[:max(0,len(b)-i)];b[i:i+len(x)]+=x*g
        V=ST[l];[add(vo,V[k],T[k]) for k in ('h','z','q','e','k')];[add(vo,V[f'c{i+1}'],a) for i,a in enumerate(T['c'])]
        if v=='2': add(vo,V['l'],T['l'])
        B=.46;CH=((110,220,262,330),(87.3,175,220,262),(98,196,247,294),(82.4,165,196,247))
        def bett(t0,t1,g=1.):  # treibende Elektronik bis zum Countdown
            for k in range(int((t1-t0)/B)):
                t=t0+k*B;q=CH[(k//8)%4];x=tt(.2);add(fx,np.sin(6.283*np.cumsum(48+95*np.exp(-30*x))/SR)*np.exp(-12*x),t,.34*g);add(fx,nzb(.06)*np.exp(-60*tt(.06)),t+B/2,.05*g)
                for j in range(2): x=tt(.2);add(fx,np.tanh(1.7*np.sin(6.283*q[0]*x))*np.exp(-8*x)*np.minimum(1,x*300),t+j*B/2,.12*g)
                for j in range(4): add(fx,pluck(q[1+(k*2+j)%3]*(2 if j==3 else 1),.18),t+j*B/4,.065*g)
        bett(0,T['cd'][0]-.1)
        def tick(t,g,f): x=tt(.05);add(fx,np.sin(6.283*f*x)*np.exp(-95*x)+.5*nzb(.05)[:len(x)]*np.exp(-190*x),t,g)
        ce=T['cd']+[T['e']]
        for i,c in enumerate(T['cd']):
            tick(c,.75,1900);d=ce[i+1]-c;tick(c+d/2,.5,1350)
            if i>=len(T['cd'])-3: tick(c+d/4,.36,1350);tick(c+3*d/4,.36,1350)
        for j in range(2): x=tt(.13);add(fx,np.sin(6.283*1320*x)*np.minimum(1,x*200)*np.minimum(1,(.13-x)*100),T['e']-.42+j*.2,.42)
        for a in (0.02,T['z']): add(fx,whoosh(.45,900),a,.4)
        x=tt(.35);add(fx,np.sin(6.283*np.cumsum(46+120*np.exp(-26*x))/SR)*np.exp(-9*x),T['z'],.6)
        for i,a in enumerate(T['c']): add(fx,whoosh(.3,1500),a-.05,.3);[tick(a+.75+j*.36,.4,1000+j*160) for j in range(3)];add(fx,pluck((784,587,587,330,587)[i],.4),a+2.05,.3)
        add(fx,whoosh(.5,800),T['q']-.05,.45)
        if v=='2':
            for j in range(3): tick(T['l']+.35+j*.4,.6,1100+j*200);add(fx,pluck((659,784,1046)[j],.5),T['l']+.35+j*.4,.34)
            [add(fx,pluck(f,.8),T['l']+1.75+j*.06,.32) for j,f in enumerate((784,1046,1318,1568))];bett(T['k'],T['dur'],.55)
        else: [tick(T['k']+j*.5,.16,1350) for j in range(int((T['dur']-T['k'])/.5))]
        [add(fx,pluck(f,.4),T['k']+.1+j*.08,.24) for j,f in enumerate((784,988,1318))]
        S=np.abs(vo);e=np.convolve(S,np.ones(2205)/2205,'same');du=1-.5*np.clip(e/(e.max()+1e-9)*4,0,1) if S.max()>0 else 1.
        m=vo+fx*.55*du if S.max()>0 else fx*.8;m=np.tanh(m*1.05);m[-1200:]*=np.linspace(1,0,1200);sf.write(W+f'code_{v}_{l}.wav',m/max(1e-9,np.abs(m).max())*.89,SR)
