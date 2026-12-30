# Brandts Raetselshow Folge 3: Zeitplan + Ton -> w/show_f3.json, w/show_f3.wav
import sys,json,os;sys.path.insert(0,'/home/claude/content-maschine/produktion/hq3d');from lib import *;import lib,random
lib.B=f'{H}/../stimmen_bib/de/serie/';N=int(620*SR);vo=np.zeros(N,np.float32);fx=np.zeros(N,np.float32);mu=np.zeros(N,np.float32)
exec(open('/home/claude/show/folge3_text.py').read().split("if __name__")[0]);TX=dict(T)
def add(b,x,t,g=1.):
    i=max(0,int(t*SR));b[i:i+len(x)]+=(x*g).astype(np.float32);return t+len(x)/SR
S=[];Z={};FEHLT=[]
def v(k,t,p=.12):
    p0=f'{lib.B}sh3_{k}.flac'
    if os.path.exists(p0): x=lev(trim(load('sh3_'+k)))
    else: FEHLT.append(k);x=np.zeros(int((len(TX[k])*.062+.3)*SR),np.float32)   # noch keine Stimme: geschaetzte Laenge, still
    S.append([k,round(t,3),round(t+len(x)/SR,3)]);return add(vo,x,t)+p
def wh(t,g=.35): add(fx,whoosh(.65,900),t,g)
def ding(t,g=.2):
    for i,f in enumerate((784,988,1319)): add(fx,bell(f,1.),t+i*.07,g)
def pop(t,f=520,g=.16): add(fx,pluck(f,.16),t,g)
def punkt(t): 
    for i,f in enumerate((1047,1319,1568,2093)): add(fx,bell(f,.7),t+i*.055,.11)
def tick(a,b):   # Denkzeit: Uhr, letzte 3 s deutlicher
    t=a
    while t<b-.05:
        r=b-t;add(fx,pluck(1500 if int((t-a)*2)%2 else 1150,.05),t,.09 if r>3.05 else .2)
        if r<=3.05 and abs((r*1)%1-0)<.02 or (r<=3.05 and int((t-a)*2)%2==0): add(fx,pluck(660,.2),t,.16)
        t+=.5
def bett(a,b,art=0):   # Musikbett, 100 bpm; art 0 = Studio, 1 = Spannung
    st=.3;k=0;CH=[(110,[220,262,330]),(87.3,[175,220,262]),(130.8,[196,262,330]),(98,[196,247,294])] if art==0 else [(110,[220,262,330]),(110,[208,262,330]),(98,[196,247,294]),(103.8,[208,247,330])]
    rn=random.Random(int(a*10))
    while a+k*st<b-.2:
        t=a+k*st;c=CH[(k//8)%4]
        if k%4==0 or (art==1 and k%2==0): add(mu,pluck(c[0],.5),t,.2 if art==0 else .15)
        if art==0:
            if k%2==1 or k%8==4: add(mu,pluck(c[1][(k//2)%3]*(2 if k%8>5 else 1),.38),t,.085)
            if k%4==2: add(mu,rg.standard_normal(900)*np.exp(-np.arange(900)/160),t,.05)
        else:
            if k%8 in(3,6): add(mu,pluck(c[1][(k//3)%3]*2,.3),t,.05)
            add(mu,rg.standard_normal(500)*np.exp(-np.arange(500)/90),t,.022)
        k+=1
R={}
# ---- Einstieg: Ente weg, 7 Verdaechtige
t=.25;R['h0']=t;add(fx,thud(70,.5),.05,.7);add(fx,whoosh(.9,500),.0,.3)
t=v('h0',t,.2);R['h1']=t;wh(t,.3);t=v('h1',t+.05);R['h2']=t+.05;t=v('h2',t+.05,.25)
R['v1']=t;wh(t,.35)
for i in range(7): pop(t+.35+i*.16,392*1.0595**(i*2),.16)
t=v('v1',t+.25,.3);R['v2']=t;t+=1.1
def runde(n,denk,voll=.55,vor=0.):
    global t
    r=R.setdefault(str(n),{});r['a']=t;wh(t,.3);add(fx,thud(80,.3),t+.1,.4);pop(t+.12,440,.2);pop(t+.24,660,.2)
    e=v(f'r{n}',t+.28,0);r['zoom']=t+.28+(e-t-.28)*voll;wh(r['zoom']-.1,.35);r['ansage']=e;r['go']=max(e,r['zoom']+.7)+.05+vor;r['end']=r['go']+denk;return r
def loesung(n,k,zusatz=None,p=.35):
    global t
    r=R[str(n)];r['sol']=t;ding(t+.05);wh(t-.05,.3);e=v(k,t+.12,.1)
    if zusatz: r['zs']=e+.05;e=v(zusatz,e+.05,.1)
    r['pkt']=e-.1;punkt(r['pkt']);t=e+.85+p-.35;r['raus']=t-.05;return r
def spur(k,n,weg,vor=0.,p=.5):   # Spur: Fundstueck gross, danach Tafel mit den Verdaechtigen; weg = Zeitpunkte der Stempel
    global t
    r=R.setdefault('sp'+str(n),{});r['a']=t;add(fx,bell(196,1.6),t,.3);add(fx,bell(293.7,1.6),t+.16,.24);wh(t,.35);e=v(k,t+vor+.35,.15);L=e-r['a'];r['tafel']=r['a']+vor+.35+(e-r['a']-vor-.35)*weg;wh(r['tafel']-.1,.3);r['stempel']=[]
    return r,e
def stempeln(r,z,anz,d=.24):
    for i in range(anz): r['stempel'].append(round(z+i*d,3));add(fx,thud(95,.22),z+i*d,.75);add(fx,pluck(150,.12),z+i*d,.25)
# 1 Kueche
r=runde(1,15,.45);tick(r['go'],r['end']);t=r['end'];loesung(1,'s1',p=1.0)
r=runde(2,9,.3);tick(r['go'],r['end']);t=r['end'];loesung(2,'s2a','s2b',p=.8)
r=runde(3,8,.4);tick(r['go'],r['end']);t=r['end'];r=loesung(3,'s3',p=-.1);r['klick']=r['sol']+.55;add(fx,thud(200,.1),r['klick'],.7);add(fx,pluck(900,.1),r['klick'],.3)
r,e=spur('c1',1,.62);t=e;stempeln(r,max(e-.9,r['tafel']+.5),4);t=max(t,r['stempel'][-1]+1.3)
# 2 Bibliothek
r=runde(4,4,.42);r['q']=[r['go']];tick(r['go'],r['end']);t=r['end'];L4=[]
for i,k in enumerate(('s4a','s4b')):
    r[f'l{i+1}']=t;ding(t+.05);e=v(k,t+.12,.05);r[f'g{i+1}']=e;tick(e,e+4);r[f'e{i+1}']=e+4;t=e+4
r['l3']=t;ding(t+.05);e=v('s4c',t+.12,.1);r['sol']=r['l3'];r['pkt']=e-.1;punkt(r['pkt']);t=e+.9;r['raus']=t-.05
r=runde(5,0,.2,0);r['merk']=r['zoom']+.7;r['dunkel']=max(r['ansage']+.35,r['merk']+6.5);tick(r['ansage']+.3,r['dunkel']);r['hell']=r['dunkel']+1.35;add(fx,thud(60,.5),r['dunkel'],.8);add(fx,whoosh(.8,700),r['dunkel']+.35,.25);add(fx,thud(130,.12),r['dunkel']+.95,.4);add(fx,thud(150,.12),r['hell'],.5);wh(r['hell'],.25);t=v('q5',r['hell']+.15);r['frage']=t;tick(t,t+7);r['end2']=t+7;t+=7;loesung(5,'s5',p=.7)
r=runde(6,6,.35);tick(r['go'],r['end']);t=r['end'];loesung(6,'s6',p=.5)
r,e=spur('c2',2,.72);r['weg']=1;stempeln(r,r['tafel']+.45,2,.3);t=e+.1
R['c3']=t;add(fx,bell(784,1.2),t,.2);add(fx,bell(988,1.2),t+.12,.2);t=v('c3',t+.05,.2);R['c3e']=t;t+=1.0
# 3 Dachboden
r=runde(7,9,.72);tick(r['go'],r['end']);t=r['end'];loesung(7,'s7',p=.8)
r=runde(8,10,.35);tick(r['go'],r['end']);t=r['end'];loesung(8,'s8a','s8b',p=.9)
r=runde(9,11,.45);tick(r['go'],r['end']);t=r['end'];loesung(9,'s9',p=.6)
r,e=spur('c4',3,.97);add(fx,whoosh(1.0,350),r['a']+.1,.3);t=e+.15
R['c5']=t;wh(t,.3);r['tafel']=t;e=v('c5',t+.05,.2);stempeln(r,t+(e-t)*.52,1);add(fx,bell(147,2.),t+(e-t)*.55,.3);t=e+.5
# Aufloesung
r=R['x']={'a':t};wh(t,.3);e=v('q10',t+.1,.1);r['go']=e;r['end']=e+7;tick(e,e+7);t=e+7;r['sol']=t;add(fx,thud(60,.6),t,.9);add(fx,bell(131,2.2),t+.02,.35);t=v('x1',t+.7,.35);r['x2']=t;t=v('x2',t,.35);r['x3']=t;wh(t,.4);ding(t+.3);t=v('x3',t+.1,.4);r['raus']=t+.5;t+=.6
for i in range(12): pop(r['x3']+.6+i*.09,392*1.0595**i,.12)
R['e0']=t;wh(t,.3);t=v('e0',t+.1,.25);R['e1']=t;t=v('e1',t,.3);R['e2']=t;t=v('e2',t,.2);R['ende']=t;dur=round((t+3.4)*30)/30
gr=[(0,R['1']['go'],0)];K=[str(i) for i in range(1,10)]
for i,k in enumerate(K):
    q=R[k];gr.append((q['go'],q['sol'],1));nx=R[K[i+1]]['go'] if i<8 else R['x']['a'];gr.append((q['sol'],nx,0))
gr+=[(R['x']['a'],R['x']['sol'],1),(R['x']['x2'],dur,0)]
for a,b,ar in gr: bett(a,b,ar)
n=int(dur*SR);ma=np.minimum(1,(np.arange(n)/SR-0)/.6)*np.minimum(1,(dur-np.arange(n)/SR)/1.5);fx[:n]+=mu[:n]*ma*.95
finish('show_f3',vo[:n],fx[:n],dur)
ve=np.sqrt(np.add.reduceat(vo[:n]**2,np.arange(0,n,SR//30))/(SR//30));ve=np.clip((ve-.012)/.2,0,1)**.7
if FEHLT: ve=np.array([(.35+.3*np.sin(i*1.9))*any(a<=i/30<b for _,a,b in S) for i in range(len(ve))]);print('OHNE STIMME:',len(FEHLT))
json.dump(dict(dur=dur,S=S,R=R,TX=TX,env=[round(float(x),2) for x in ve]),open(W+'show_f3.json','w'));print(dur,{k:round(x['a'],1) for k,x in R.items() if isinstance(x,dict)})
