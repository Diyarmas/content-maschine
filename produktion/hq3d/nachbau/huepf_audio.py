# „Alle huepfen, nur einer nicht“ (27.12. nachts, Format „Frosch springt nicht“ in 3D): python3 huepf_audio.py <welt,…> ; Plan (Spruenge, Loesung) + ein Takt fuer alle 5 Sprachen -> W/huepf_<v>.json
import sys;A=sys.argv[:];sys.argv=[A[0],'__leer__'];import os,json;HN=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HN)
exec(open(HN+'/pick_audio.py').read().split("ME={k:0 for k in K}")[0])
def st(l,n): r=subprocess.run(['ffmpeg','-v','error','-i',HN+f'/../../stimmen_bib/{l}/serie/{n}.flac','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout;return lev(trim(np.frombuffer(r,np.float32).astype(float).copy()))
CA=dict(de=('schreib_die_koordinate_in_die_kommentare','die_losung','hattest_du_ihn','dann_tippe_doppelt'),en=('comment_the_coordinate','the_answer','did_you_get_it','then_double_tap'),es=('escribe_la_coordenada_en_los_comentarios','la_solucion','lo_encuentras','entonces_toca_dos_veces'),pt=('escreve_a_coordenada_nos_comentarios','a_solucao','acertaste',None),fr=('ecris_la_coordonnee_en_commentaire','la_solution','tu_l_avais','alors_tape_deux_fois'))
LG='de en es pt fr'.split();ST={}
def cnt3():
    c=load('countdown_3_2_1');e=env(c);o=np.where(e>e.max()*.07)[0];s=[(s[0],s[-1]+1) for s in np.split(o,np.where(np.diff(o)>14)[0]+1) if len(s)>7][:3];R=[]
    for a,b in s: x=lev(c[max(0,a*441-700):b*441+1500].copy());x[-500:]*=np.linspace(1,0,500);R.append(x)
    return R
for z in LG: setlang(z);ST[z]=dict(h=st(z,'v45_0'),n=st(z,'v45_1'),c=cnt3(),**{k:(lev(trim(load(n))) if n else None) for k,n in zip(('q','s','e','d'),CA[z])})
MX={k:max(len(ST[z][k]) for z in LG if ST[z][k] is not None)/SR for k in 'hnqsed'};print({k:round(x,2) for k,x in MX.items()})
DJ=.56
for v in A[1].split(','):
    r2=lambda x:round(float(x),3);sd=sum(ord(c)*(i*7+3) for i,c in enumerate(v));R=np.random.default_rng(sd)
    T=dict(lab=1.0);T['ask']=r2(.1+MX['h']+5.7);t=T['ask']+MX['q']+.12;T['cd']=[]
    for k in range(3): T['cd'].append(r2(t));t+=max(.66,max(len(ST[z]['c'][k]) for z in LG)/SR+.05)
    T['sol']=r2(t);T['zoom']=r2(t+.35);T['nie']=r2(t+MX['s']+.15);T['tap']=r2(T['nie']+MX['n']+.12);T['dur']=round((T['tap']+MX['e']+MX['d']+.55)*30)/30
    z=int(R.choice([5,6,9,10,13,14,4,7,8,11,12,15,17,18]));bi=[*range(10)]*2;R.shuffle(bi);F=[]
    import re as _re;gl=_re.match(r'.+g(\d)$',v);bi=[int(gl[1])]*20 if gl else bi  # „…g3“: alle 20 dieselbe Figur (Nr. 3 der Welt)
    for i in range(20):
        J=[]
        if i!=z:
            t=-1.2+R.uniform(0,1.9)
            while t<T['dur']+1: J.append([r2(t),int(R.integers(54,80))]);t+=DJ+R.uniform(.85,2.25)
        F.append(dict(b=int(bi[i]),s=int(R.choice([-1,1])),p=r2(R.uniform(0,6.28)),j=J))
    mi=min(sum(1 for a,_ in f['j'] if a>.05 and a+DJ<T['cd'][0]) for i,f in enumerate(F) if i!=z);assert mi>=3,(v,mi)
    T.update(z=z,f=F,d=[r2(x) for x in (2.6+R.uniform(0,1),6+R.uniform(0,1.4))]);json.dump(T,open(W+f'huepf_{v}.json','w'))  # d = nur Zucken, kein Sprung
    q=[(147,175,220,262),(196,247,294,392),(165,208,247,330),(175,220,262,349),(131,165,196,262),(220,277,330,440)][sd%6]
    for l in LG:
        V=ST[l];N=int(T['dur']*SR);vo=np.zeros(N);fx=np.zeros(N)
        def add(b,x,t,g=1.):
            if x is None or t<0: return
            i=int(t*SR);x=x[:max(0,len(b)-i)];b[i:i+len(x)]+=x*g
        add(vo,V['h'],.1);add(vo,V['q'],T['ask']);[add(vo,x,t) for x,t in zip(V['c'],T['cd'])];add(vo,V['s'],T['sol']+.02);add(vo,V['n'],T['nie']);add(vo,V['e'],T['tap']);add(vo,V['d'],T['tap']+len(V['e'])/SR+.08)
        for i,f in enumerate(F):
            for k,(a,h) in enumerate(f['j']):
                if a>.05 and a<T['sol'] and (i+k)%3==0: x=tt(.16);add(fx,np.sin(6.283*np.cumsum(260+i*14+900*x)/SR)*np.exp(-16*x),a,.10)
        for t in T['cd']: add(fx,pluck(520,.2),t,.26)
        add(fx,whoosh(.6,1000),T['zoom']-.1,.4)
        for i,f in enumerate((784,988,1319)): add(fx,bell(f,1.),T['zoom']+.55+i*.07,.22)
        k=0;tb=.05
        while tb<T['dur']-.4:
            add(fx,pluck(q[[0,2,1,3,2,1,3,2][k%8]],.3),tb,.11)
            if k%4==0: add(fx,pluck(q[0]/2,.5),tb,.22);add(fx,thud(58,.2),tb,.35)
            k+=1;tb+=.215
        finish(f'huepf_{v}_{l}',vo,fx,T['dur'])
    print(v,'ABCD'[z%4]+str(z//4+1),'min Spruenge',mi,T['dur'])
