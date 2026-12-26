# Brandts Raetselshow Folge 1: Zeitplan + Ton -> w/show_f1.json, w/show_f1.wav
import sys,json;sys.path.insert(0,'/home/claude/content-maschine/produktion/hq3d');from lib import *;import lib,random
lib.B=f'{H}/../stimmen_bib/de/serie/';N=int(620*SR);vo=np.zeros(N,np.float32);fx=np.zeros(N,np.float32);mu=np.zeros(N,np.float32)
exec(open('/home/claude/show/folge1_text.py').read().split('json.dump')[0].replace('import json',''));TX=dict(T)
def add(b,x,t,g=1.):
    i=max(0,int(t*SR));b[i:i+len(x)]+=(x*g).astype(np.float32);return t+len(x)/SR
S=[];Z={}
def v(k,t,p=.12):
    x=lev(trim(load('sh1_'+k)));S.append([k,round(t,3),round(t+len(x)/SR,3)]);return add(vo,x,t)+p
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
# ---- Einstieg
t=.25;R['h0']=t;
for i in range(12): pop(.35+i*.11,330*1.0595**i,.13)
t=v('h0',t);R['h1']=t;t=v('h1',t+.08);R['h2']=t+.05;wh(t,.3);t=v('h2',t+.05,.25)
def runde(n,denk,voll=.55,vor=0.):  # Ansage im Studio, Zoom bei Anteil voll, dann Denkzeit
    global t
    r=R.setdefault(str(n),{});r['a']=t;wh(t,.3);add(fx,thud(80,.3),t+.1,.4);pop(t+.12,440,.2);pop(t+.24,660,.2)
    e=v(f'r{n}',t+.28,0);r['zoom']=t+.28+(e-t-.28)*voll;wh(r['zoom']-.1,.35);r['ansage']=e;r['go']=max(e,r['zoom']+.7)+.05+vor;r['end']=r['go']+denk;return r
def loesung(n,k,zusatz=None,p=.35):
    global t
    r=R[str(n)];r['sol']=t;ding(t+.05);wh(t-.05,.3);e=v(k,t+.12,.1)
    if zusatz: e=v(zusatz,e+.05,.1)
    r['pkt']=e-.1;punkt(r['pkt']);t=e+.85+p-.35;r['raus']=t-.05;return r
r=runde(1,6);tick(r['go'],r['end']);t=r['end'];loesung(1,'s1')
r=runde(2,9.5);bz=r['go'];t=r['end'];r['frage']=t;t=v('q2',t);r['end2']=t+3;tick(t,t+3);t+=3;r=loesung(2,'s2');
for i in range(7): pop(r['sol']+.25+i*.16,440*1.0595**(i*2),.16)
r=runde(3,15);tick(r['go'],r['end']);t=r['end'];loesung(3,'s3',p=.6)
r=runde(4,6,.5);tick(r['go'],r['end']);t=r['end'];loesung(4,'s4')
r=runde(5,15);tick(r['go'],r['end']);t=r['end'];loesung(5,'s5',p=.8)
R['z6']=t;wh(t,.3)
x=lev(trim(load('sh1_z6')));c=int(1.55*SR);S.append(['z6',round(t+1.7,3),round(t+.15+len(x)/SR,3)]);add(vo,x[c:],t+1.7)  # "Halbzeit!" weggeschnitten: nach Runde 5 von 12 stimmt das nicht
for i in range(5): pop(t+.5+i*.14,523*1.0595**(i*2),.18)
TX['z6']="Wenn du jetzt noch alle Punkte hast, bist du richtig gut.";t=t+.15+len(x)/SR+.3
# 6 Hutspiel: Ansage, Huete drauf, tauschen
r=runde(6,0,.35);r['hut']=r['ansage']+.35
for i in range(8): add(fx,thud(150,.14),r['hut']+.28+i*.09,.35)
r['mix']=r['hut']+1.6;rn=random.Random(11);sw=[];tt0=r['mix'];d=1.05
P=list(range(8));letzt=None
for i in range(17):
    while 1:
        a,b=rn.sample(range(8),2)
        if (a,b)!=letzt and abs(a%4-b%4)<=2: break
    letzt=(a,b);sw.append([round(tt0,3),round(d,3),a,b]);add(fx,whoosh(d*.9,700+i*25),tt0,.13)
    if i%3==2:
        fr=[x for x in range(8) if x not in(a,b)];c,e=rn.sample(fr,2);sw.append([round(tt0,3),round(d,3),c,e])
    tt0+=d+.06;d=max(.56,d*.955)
r['sw']=sw;t=tt0+.2;r['frage']=t
for i in range(8): pop(t+i*.05,500+i*40,.12)
t=v('q6',t);tick(t,t+3.5);r['end2']=t+3.5;t+=3.5;loesung(6,'s6',p=1.0)
r=runde(7,7,.35);tick(r['go'],r['end']);t=r['end'];loesung(7,'s7',p=.6)
for i in range(16): add(fx,thud(210,.06),r['sol']+.3+i*.3,.16)
r=runde(8,15,.25);tick(r['go'],r['end']);t=r['end'];r=loesung(8,'s8a','s8b',p=.9);add(fx,thud(70,.4),r['sol']+.2,.6)
# 9 zwei Hütchenspiele gleichzeitig
r=runde(9,0,.4);r['zu']=r['ansage']+.6;add(fx,thud(140,.15),r['zu']+.3,.4);add(fx,thud(140,.15),r['zu']+.36,.4);t0=r['zu']+.9;rn=random.Random(5);sw=[];d=.95
for i in range(15):
    for s in(0,1):
        if s==1 and i==14: continue
        a,b=rn.sample(range(3),2);sw.append([round(t0+s*.22,3),round(d,3),s,a,b]);add(fx,whoosh(d*.9,650+s*260+i*20),t0+s*.22,.11)
    t0+=d+.07;d=max(.5,d*.94)
r['sw']=sw;t=t0+.35;r['frage']=t;t=v('q9',t);tick(t,t+3.5);r['end2']=t+3.5;t+=3.5;loesung(9,'s9',p=.6)
r=runde(10,26,.35);tick(r['go'],r['end']);t=r['end'];loesung(10,'s10',p=1.6)
r=runde(11,6,.12);tick(r['go'],r['end']);t=r['end'];r=loesung(11,'s11',p=.4)
# 12 Finale
r=runde(12,0,.35);r['los']=r['ansage']+.25;r['par']=15.5;x=r['los']
for i in range(34): add(fx,pluck(180+40*(i%3),.09),x+.4+i*.42,.12)
t=r['los']+r['par'];
for q in 'abc':
    r['q'+q]=t;wh(t,.25);e=v('q12'+q,t+.1);tick(e,e+4);r['a'+q]=e+4;ding(e+4.05,.17);punkt(e+4.5);t=e+4+1.9
r['sol']=t;t=v('s12',t+.05,.3);r['raus']=t
R['e0']=t;wh(t,.3);t=v('e0',t+.1,.25);R['e1']=t;t=v('e1',t,.3);R['e2']=t;t=v('e2',t,.35);R['e3']=t;t=v('e3',t,.2);R['ende']=t;dur=round((t+3.2)*30)/30
# Musik: Studio-Bett zwischen den Denkphasen, Spannung in den Denkphasen
gr=[(0,R['1']['go'],0)]
K=[str(i) for i in range(1,13)]
for i,k in enumerate(K):
    q=R[k];gr.append((q['go'],q.get('sol',q['end']),1));nx=R[K[i+1]]['go'] if i<11 else dur;gr.append((q['sol'],nx,0))
for a,b,ar in gr: bett(a,b,ar)
n=int(dur*SR);ma=np.minimum(1,(np.arange(n)/SR-0)/.6)*np.minimum(1,(dur-np.arange(n)/SR)/1.5);fx[:n]+=mu[:n]*ma*.95
finish('show_f1',vo[:n],fx[:n],dur)
e=[];
ve=np.sqrt(np.add.reduceat(vo[:n]**2,np.arange(0,n,SR//30))/(SR//30));ve=np.clip((ve-.012)/.2,0,1)**.7
json.dump(dict(dur=dur,S=S,R=R,TX=TX,env=[round(float(x),2) for x in ve]),open(W+'show_f1.json','w'));print(dur,{k:round(x['a'],1) for k,x in R.items() if isinstance(x,dict)},'max env',ve.max(),np.percentile(ve[ve>.05],50))
