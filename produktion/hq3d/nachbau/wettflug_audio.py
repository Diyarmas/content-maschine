# „Wer gewinnt?“ – Wettflug der vier Teams (Vorlage 30.12. 20:36: Wettrennen mit Hausfarben; bei uns eigene Teams Feuer/Wald/Eis/Blitz auf Raketen).
# python3 wettflug_audio.py <v,…> : Takt fuer alle 5 Sprachen + Ton. Sprecher: stimmen_bib/<l>/serie/wf<v>_<h|a1…a7|e>.flac (Instinct); fehlt eine Datei, bleibt sie stumm (Entwurf) und der Takt nutzt die Schaetzung.
import sys;import soundfile as sf;A=sys.argv[:];sys.argv=[A[0],'__leer__'];import os,json;HN=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HN)
exec(open(HN+'/pick_audio.py').read().split("ME={k:0 for k in K}")[0])
SG=dict(h=4.3,a1=2.0,a2=2.4,a3=2.2,a4=3.2,a5=1.3,a6=2.4,a7=3.3,e=6.3);KY=list(SG);LG='de en es pt fr'.split()
def st(l,n):
    p=HN+f'/../../stimmen_bib/{l}/serie/{n}.flac'
    if not os.path.exists(p): return None
    r=subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout;return lev(trim(np.frombuffer(r,np.float32).astype(float).copy()))
def nzb(d): return np.random.default_rng(3).normal(size=int(d*SR))
def tief(x,k): return np.convolve(x,np.ones(k)/k,'same')
for v in A[1].split(','):
    ST={l:{k:st(l,f'wf{v}_{k}') for k in KY} for l in LG};fehl=sum(x is None for l in LG for x in ST[l].values());print('fehlende Sprecherdateien',fehl)
    M={k:max([len(ST[l][k])/SR for l in LG if ST[l][k] is not None] or [SG[k]]) for k in KY};r2=lambda x:round(float(x),3)
    T=dict(h=.12);T['go']=r2(max(4.4,.12+M['h']+.12));T['cd']=[r2(T['go']-1.35+.45*i) for i in range(3)];t=T['go']+.12;T['a']=[]
    for i in range(1,8): T['a'].append(r2(t));t+=max(M[f'a{i}'],1.25)+.22
    T['ziel']=r2(T['a'][6]+max(1.9,M['a7']*.62));T['end']=r2(max(t,T['ziel']+1.5));T['tap']=r2(T['end']+.9);T['dur']=round((T['end']+.1+M['e']+.5)*30)/30
    json.dump(T,open(W+f'wettflug_{v}.json','w'));print(T)
    for l in LG:
        N=int(T['dur']*SR);vo=np.zeros(N);fx=np.zeros(N)
        def add(b,x,t,g=1.):
            if x is None or t<0: return
            i=int(t*SR);x=x[:max(0,len(b)-i)];b[i:i+len(x)]+=x*g
        V=ST[l];add(vo,V['h'],T['h']);[add(vo,V[f'a{i+1}'],a) for i,a in enumerate(T['a'])];add(vo,V['e'],T['end']+.1)
        B=.4;CH=((110,220,277,330),(98,196,247,294),(87.3,175,220,262),(98,196,247,330))  # treibendes Bett, ab Start voll
        for k in range(int(T['dur']/B)):
            t=k*B;q=CH[(k//8)%4];r=T['go']<=t<T['end'];L=1. if r else .45
            x=tt(.2);add(fx,np.sin(6.283*np.cumsum(48+95*np.exp(-30*x))/SR)*np.exp(-12*x),t,.34*L)
            if r: add(fx,nzb(.09)*np.exp(-45*tt(.09)),t+B/2,.045)
            for j in range(2): x=tt(.19);add(fx,np.tanh(1.6*np.sin(6.283*q[0]*x))*np.exp(-8*x)*np.minimum(1,x*300),t+j*B/2,.12*L)
            for j in range(4): add(fx,pluck(q[1+(k*3+j)%3]*(2 if (k+j)%4==3 else 1),.2),t+j*B/4,.075*L)
        for c in T['cd']: add(fx,pluck(523,.28),c,.42)
        add(fx,pluck(1046,.55),T['go'],.5);add(fx,whoosh(.9,700),T['go']-.05,.55)
        x=tt(T['ziel']-T['go']);ro=tief(nzb(len(x)/SR),60)[:len(x)];ro/=np.abs(ro).max();add(fx,ro*np.minimum(1,x*3)*np.minimum(1,(x[-1]-x)*3)*(.8+.2*np.sin(6.283*7*x)),T['go'],.10)  # Raketenrauschen
        a=T['a'];add(fx,whoosh(.8,1100),a[0]+.3,.5)
        for i,f in enumerate((784,988,1175,1568)): add(fx,pluck(f,.5),a[1]+.35+i*.07,.3)
        def donner(t):
            y=tt(1.1);n=tief(nzb(1.1),110)[:len(y)];n/=np.abs(n).max();add(fx,n*np.exp(-3.4*y)*np.minimum(1,y*60),t,.62);y=tt(.5);add(fx,np.sin(6.283*np.cumsum(620*np.exp(-3*y))/SR)*np.minimum(1,(.5-y)*12),t+.12,.16)
        donner(a[2]+.45);donner(a[5]+.35)
        for i,f in enumerate((330,392,330,440,494,587)): add(fx,pluck(f,.16),a[3]+.15+i*.13,.34)  # Schleichen
        add(fx,whoosh(.55,1500),a[3]+1.05,.5);y=tt(.85);add(fx,np.sin(6.283*np.cumsum(980*np.exp(-2.1*y))/SR)*np.minimum(1,(.85-y)*10),a[4]+.1,.2)
        add(fx,whoosh(.7,900),a[5]+1.1,.45);y=tt(T['ziel']-a[6]);add(fx,np.sin(6.283*np.cumsum(180+520*(y/y[-1])**2)/SR)*(y/y[-1])**2,a[6],.13)
        for i,f in enumerate((523,659,784,1046,1318)): add(fx,pluck(f,.9),T['ziel']+i*.07,.4)
        y=tt(.4);add(fx,np.sin(6.283*np.cumsum(46+130*np.exp(-26*y))/SR)*np.exp(-8*y),T['ziel'],.8);y=tt(1.5);j=nzb(1.5)[:len(y)]*np.minimum(1,y*6)*np.exp(-2*y);add(fx,j-tief(j,8),T['ziel']+.05,.10)  # Jubel
        for i in range(3): add(fx,pluck((784,988,1318)[i],.4),T['tap']+i*.08,.26)
        S=np.abs(vo);e=np.convolve(S,np.ones(2205)/2205,'same');du=1-.5*np.clip(e/(e.max()+1e-9)*4,0,1) if S.max()>0 else 1.  # Musik unter der Stimme leiser
        m=vo*1.0+fx*.55*du if S.max()>0 else fx*.8;m=np.tanh(m*1.05);m[-1200:]*=np.linspace(1,0,1200);sf.write(W+f'wettflug_{v}_{l}.wav',m/max(1e-9,np.abs(m).max())*.89,SR)
