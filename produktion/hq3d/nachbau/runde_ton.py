# runde_ton.py <v>… [--zeit]: Zeitleiste + Ton der Reihe „3 Runden“ (aus runde_ton.py abgeleitet) -> /home/claude/hq/w/runde_<v>.json, runde_<v>_<l>.wav (Zeiten fuer alle Sprachen gleich)
import sys,json,os,subprocess,numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
SU=lambda v:sum(ord(c)*(i+3) for i,c in enumerate(v));SR=44100;W='/home/claude/hq/w/';H=os.path.dirname(os.path.abspath(__file__));B=H+'/../../stimmen_bib/';LX=['de','en','es','pt','fr'];FO=json.load(open(H+'/runde_folgen.json'));NUR='--zeit' in sys.argv
def rd(p): return np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).copy()
def trim(x): i=np.flatnonzero(np.abs(x)>.012);x=x[max(0,i[0]-400):i[-1]+1500].copy();x[-700:]*=np.linspace(1,0,700);return x
CA={}
ALT={'wo':'p3_3','was':'p3_5','viele':'p3_8','intro':'p3_0','ende1':'p3_9'}
def clip(l,k):
    if (l,k) not in CA:
        p=f"{B}{l}/serie/{(k if k.startswith('h_') else ALT.get(k,'p5_'+k))}.flac";c=trim(rd(p)) if os.path.exists(p) else (None if not NUR else np.zeros(int(2.4*SR)))
        assert c is not None,p;CA[l,k]=c
    return CA[l,k]
du=lambda *ks:max(sum(len(clip(l,k))/SR for k in ks)+.10*(len(ks)-1) for l in LX);r=lambda x:round(x*30)/30
f=lambda s,a,b:sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),s);u=lambda d:np.arange(int(d*SR))/SR
for v in [a for a in sys.argv[1:] if not a.startswith('-')]:
    F=FO[v];Z={'st':[]};V=[];t=0.;Z['intro']=0
    if F.get('intro'): ik=F['intro'] if isinstance(F['intro'],str) else 'intro';V.append((.05,[ik]));Z['intro']=r(.05+du(ik)+.03)
    N=len(F['st'])
    for i,(ty,p) in enumerate(F['st']):
        SCH={'becher','gold','rot'};ein=[['r1',{'tausch':'fehlt','neu':'neu'}.get(ty,ty)],['r2' if ty in SCH else 'r2s'],['r3']][i];wahl=ty in('doppelt','anders','wuerfel','stroop')
        if i and (F['st'][i-1][0]!=ty): ein=ein+[{'tausch':'fehlt'}.get(ty,ty)]
        q={'s':r(t)};a0=(Z['intro'] or .05) if i==0 else q['s']+.1;T=du(*ein);V.append((a0,ein));e0=a0+T
        def frage(k): V.append((q['q'],[k]));q['c']=r(q['q']+du(k)+.02);q['r']=r(q['c']+1.5)
        if ty=='becher': q['z']=r(q['s']+(1.2 if i==0 else .9));q['a']=r(max(q['z']+.5,e0-.7 if i==0 else e0-1.0));q['b']=r(q['a']+p.get('d',3.0));q['q']=q['b'];frage('wo');q['e']=r(q['r']+1.2)
        elif ty in('fehlt','neu','tausch'): q['a']=r(max(e0+.5,q['s']+2.6+.28*max(0,len(p['o'])-6)));q['b']=r(q['a']+.55);q['q']=r(q['b']+.05);frage({'fehlt':'was','neu':'q_neu','tausch':'q_tausch'}[ty]);q['e']=r(q['r']+(1.35 if ty!='tausch' else 1.6))
        elif ty=='band': q['a']=r(max(q['s']+.5,e0+.25-(1.9+p.get('d',.80)*(len(p['o'])-1)))) if i or Z['intro'] else -.4;q['b']=r(q['a']+1.9+p.get('d',.80)*(len(p['o'])-1)+.1);q['q']=q['b'];frage('q_band');q['e']=r(q['r']+1.25)
        elif ty in('gold','rot'): q['a']=r(a0+T*.78);q['b']=r(q['a']+p.get('d',4.6));q['q']=q['b'];frage('viele');q['e']=r(q['r']+1.15)
        elif ty=='simon': q['a']=r(e0+.05);q['b']=r(q['a']+p.get('d',.62)*len(p['seq']));q['q']=q['b'];frage('q_letzte' if p['frage']==len(p['seq']) else 'q_dritte' if p['frage']==3 else 'q_zweite');q['e']=r(q['r']+1.15)
        else: q['c']=r(max(e0+.6,q['s']+2.3+.35*i));q['r']=r(q['c']+1.5);q['e']=r(q['r']+(1.9 if ty=='wuerfel' else 1.25))
        Z['st'].append(q);t=q['e']
    Z['se']=r(t);V.append((Z['se']+.1,[F['ende']]));Z['end']=r(Z['se']+.1+du(F['ende'])+.6)
    json.dump(Z,open(f'{W}runde_{v}.json','w'));print(v,'Dauer',Z['end'],[(s[0],q['s']) for s,q in zip(F['st'],Z['st'])])
    if NUR: continue
    rng=np.random.default_rng(SU(v));n=int(Z['end']*SR);fx=np.zeros(n)
    def put(a,s,x=None):
        x=fx if x is None else x;i=int(a*SR);m=min(len(s),n-i)
        if m>0 and i>=0:x[i:i+m]+=s[:m]
    ton=lambda a,fr,d,g,dec:put(a,np.sin(2*np.pi*fr*u(d))*np.exp(-u(d)*dec)*g);ger=lambda a,lo,hi,d,g,dec:put(a,f(rng.standard_normal(int(d*SR)),lo,hi)*np.exp(-u(d)*dec)*g)
    def wisch(a,g=.16,d=.45): w=u(d);put(a,f(rng.standard_normal(len(w)),300,3500)*np.sin(np.pi*w/d)**2*g)
    for (ty,p),q in zip(F['st'],Z['st']):
        if q['s']>0: wisch(q['s']-.36);ton(q['s']+.05,880,.35,.06,12);ton(q['s']+.12,1318,.4,.05,11)
        if ty=='emoji':
            ton(q['p'],620,.12,.12,40)
            for i in range(5): ton(q['p']+.35+i*.12,700+i*150,.18,.07,22)
        if ty=='teilen':
            for i in range(5): wisch(q['s']+.45+i*.42,.07,1.2)
        if ty=='becher':
            ger(q['z']+.36,120,900,.2,.20,22);k=len(p['sw']);D=(q['b']-q['a'])/k
            for i in range(k): ger(q['a']+D*i+.05,500,2600,.40,.08,6);ger(q['a']+D*(i+1)-.03,120,700,.14,.10,28)
            ger(q['r'],600,3000,.3,.08,10)
        if ty=='tausch': wisch(q['r']+.05,.14,.6)
        if ty=='band':
            for i in range(len(p['o'])): wisch(q['a']+(q['b']-q['a']-2.0)/(len(p['o'])-1)*i+.55,.07,.7)
        if ty in('fehlt','neu','tausch'): ton(q['a'],95,.4,.22,7);ton(q['b'],520,.1,.08,30);ger(q['r']+.33,100,800,.2,.16,20)
        if ty in('gold','rot'):
            NK=p['n']+p['m'];DD=q['b']-q['a']-1.25
            for i in range(NK): a=q['a']+DD*i/(NK-1)+.79;ger(a,200,1500,.10,.10,45);ton(a,420+40*(i%5),.10,.05,40)
        if ty=='simon':
            for i,x in enumerate(p['seq']): ton(q['a']+(q['b']-q['a'])/len(p['seq'])*i+.03,[330,415,494,659][x],.42,.16,5)
            ton(q['r'],[330,415,494,659][p['seq'][p['frage']-1]],.6,.14,4)
        if ty=='pause':
            for j in range(1,40):
                import math
                y=(j*math.pi) # Durchgang bei w=pi/2+k*pi -> x=0 bei f=k*pi
                a=(-2.1+math.sqrt(4.41+.64*(math.pi/2+(j-1)*math.pi)))/.32+q['s']
                if a<q['b']: ton(a,1046,.12,.09,26);wisch(a-.12,.06,.26)
        if ty=='wuerfel':
            for i in range(6): ger(q['r']+i*.10,150,1100,.12,.10,34)
        if 'c' in q:
            for j in range(3): ton(q['c']+j*.5,[660,660,880][j],.16,.13,18)
            for j,x in enumerate((784,988,1318)): ton(q['r']+j*.07,x,.7,.085,6)
    for i in range(3): ton(Z['se']+.3+i*.16,784*2**([0,4,7][i]/12),.5,.07,8)
    bpm=112+(SU(v)%4)*3;b=60/bpm;mu=np.zeros(n);AS=[[(110,[440,523,659]),(87.3,[349,440,523]),(130.8,[523,659,784]),(98,[392,494,587])],[(98,[392,494,587]),(82.4,[330,392,494]),(130.8,[523,659,784]),(146.8,[440,587,740])],[(87.3,[349,440,523]),(130.8,[392,523,659]),(110,[440,523,659]),(98,[392,494,587])]];AK=AS[SU(v)%3];k=0;t=0
    while t<Z['end']-.1:
        ba,ch=AK[(k//8)%4];w0=u(b*.9)
        if k%2==0: put(t,np.sin(2*np.pi*ba*w0)*np.exp(-w0*5)*.22,mu)
        w=u(.30);qf=ch[k%3]*(2 if k%8==7 else 1);put(t,(np.sin(2*np.pi*qf*w)+.35*np.sin(4*np.pi*qf*w))*np.exp(-w*13)*.055,mu)
        h=u(.05);put(t+b/2,f(rng.standard_normal(len(h)),6000,12000)*np.exp(-h*90)*.05,mu);k+=1;t+=b
    for l in LX:
        vo=np.zeros(n)
        for a,ks in V:
            for k in ks:
                c=clip(l,k);e=np.sqrt(np.convolve(c**2,np.ones(882)/882,'same'));c=c*(.16/np.sqrt((c[e>e.max()*.2]**2).mean()));put(a,c,vo);a+=len(c)/SR+.10
        e=np.convolve((np.abs(vo)>.01).astype(float),np.ones(int(.12*SR))/int(.12*SR),'same');d=1-.72*np.clip(e*3,0,1);y=vo+(mu*.75)*d+fx*(1-.45*np.clip(e*3,0,1));y[-int(.25*SR):]*=np.linspace(1,0,int(.25*SR));y=np.tanh(y*1.05);y=y/np.abs(y).max()*.9
        wavfile.write(f'{W}runde_{v}_{l}.wav',SR,(np.stack([y,y],1)*32767).astype(np.int16))
    print('ok',v)
