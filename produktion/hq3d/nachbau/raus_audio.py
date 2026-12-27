# „Such dir einen aus – drei fliegen raus“ (Rausflug, 27.12.): python3 raus_audio.py <welt,…|alle-liste> ; ein Takt fuer alle 5 Sprachen
import sys;A=sys.argv[:];sys.argv=[A[0],'__leer__'];import os,json;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import importlib;PA=None
exec(open(os.path.dirname(os.path.abspath(__file__))+'/pick_audio.py').read().split("ME={k:0 for k in K}")[0])
def st(l,n): r=subprocess.run(['ffmpeg','-v','error','-i',os.path.dirname(os.path.abspath(__file__))+f'/../../stimmen_bib/{l}/serie/{n}.flac','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout;return lev(trim(np.frombuffer(r,np.float32).astype(float).copy()))
ST={};LG='de en es pt fr'.split()
for z in LG:
    setlang(z);c=dict(zip(K,C[z].split()));ST[z]=dict(h=st(z,'h_merk_0'),gl=lev(trim(load(c['gl']))),los=lev(trim(load(c['los']))),**{f'r{i}':st(z,f'v43_{i}') for i in range(4)})
MX={k:max(len(ST[z][k]) for z in LG)/SR for k in ST['de']};print({k:round(x,2) for k,x in MX.items()})
for v in A[1].split(','):
    q=MU.get(v) or [(147,175,220,262),(196,247,294,392),(165,208,247,330),(175,220,262,349),(131,165,196,262),(220,277,330,440)][sum(map(ord,v))%6]
    r2=lambda x:round(x,3);T={};e=.1+MX['h'];T['th']=r2(e+.25);T['hi']=r2(T['th']+1.05);a=T['hi']+.7;b=a+MX['gl']+.08;T['go']=r2(b+MX['los']+.05)
    T['s']=[];T['o']=[];T['g']=[T['go']];t=T['go']
    for i,d in enumerate((3.5,2.9,2.4)):
        s=t+d;o=s+max(1.05,MX[f'r{i}']*.8);T['s'].append(r2(s));T['o'].append(r2(o));t=o+3*.32+.5
        if i<2: T['g'].append(r2(t))
    T['rv']=r2(T['o'][2]+3*.32+.75);T['fr']=r2(T['rv']+1.3);T['dur']=round((T['fr']+MX['r3']+.9)*30)/30;json.dump(T,open(W+f'raus_{v}.json','w'))
    for l in LG:
        V=ST[l];N=int(T['dur']*SR);vo=np.zeros(N);fx=np.zeros(N)
        def add(b,x,t,g=1.): i=int(t*SR);x=x[:max(0,len(b)-i)];b[i:i+len(x)]+=x*g
        add(vo,V['h'],.1);add(vo,V['gl'],a);add(vo,V['los'],b);[add(vo,V[f'r{i}'],T['s'][i]+.05) for i in range(3)];add(vo,V['r3'],T['fr']+.05)
        add(fx,whoosh(.9,300),T['th']-.1,1.);add(fx,thud(52,.8),T['th']+.35,1.);x=tt(.9);add(fx,np.sin(6.283*np.cumsum(180+60*np.sin(6.283*9*x))/SR)*np.exp(-2*x),T['th']+.3,.22)
        for k in range(12): add(fx,thud(150-k*4,.12),T['hi']+.24+k*.028,.4)
        for i in range(3):
            k=0;t=T['g'][i]
            while t<T['s'][i]-.3: add(fx,whoosh(.42,700+(k%4)*220),t,.4);t+=.5-.05*i;k+=1
            n=int((T['o'][i]-T['s'][i])/.085) # Ring huscht ueber die Figuren
            for k in range(n): add(fx,pluck(620+(k%3)*90,.05),T['s'][i]+k*.085,.16)
            for k in range(3):
                t=T['o'][i]+k*.32;add(fx,thud(70,.35),t,.8);add(fx,whoosh(.7,500),t+.05,.55);x=tt(.38);add(fx,np.sin(6.283*np.cumsum(620*np.exp(-2.6*x))/SR)*np.exp(-5*x),t+.03,.2)
        x=tt(.7);add(fx,rg.standard_normal(len(x))*(x/.7)**2*.5,T['rv']-.72,.18)
        for i,f in enumerate((523,659,784,1047,1319)): add(fx,bell(f,1.),T['rv']+i*.06,.24)
        add(fx,thud(48,.6),T['rv'],.8);k=0;tb=.1
        hot=lambda t:any(a<=t<b for a,b in zip(T['g'],T['s']))
        while tb<T['dur']-.4:
            h=hot(tb);still=any(a<=tb<b for a,b in zip(T['s'],T['o']));add(fx,pluck(q[[0,2,1,3,2,1,3,2][k%8]],.35),tb,.12 if h else .04 if still else .1)
            if k%4==0 and not still: add(fx,pluck(q[0]/2,.5),tb,.2)
            if h and k%2==0: add(fx,thud(60,.18),tb,.4)
            k+=1;tb+=.1375 if h else .275
        finish(f'raus_{v}_{l}',vo,fx,T['dur'])
    print(v,T)
