# Takt + Ton fuer schachjagd. Aufruf: schachjagd_audio.py [sprachen]; fehlende Sprachen nehmen als Laenge die deutsche Aufnahme
import sys,os,json;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))+'/..');from lib import *
sys.path.insert(0,H+'/nachbau');from straff import lade;from scipy.signal import resample_poly
L=sys.argv[1:] or ['de'];SB=H+'/../stimmen_bib/';J=json.load(open('/home/claude/hq/w/schachjagd_1.json'));D=J['D'];KY=['jg%02d'%i for i in range(1,11)]
da=lambda l,k:os.path.exists(f'{SB}{l}/serie/e28_{k}.flac')
def st(l,k): x,s=lade(f'{SB}{l}/serie/e28_{k}.flac',k);return resample_poly(x,SR,s) if s!=SR else x
SO=dict(jg01=.35,jg02=4.9,jg03=6.6,jg04=11.0,jg05=16.3,jg06=J['tH']+.05,jg07=26.65,jg08=28.85,jg09=32.1,jg10=33.85);d={l:{k:round(len(st(l if da(l,k) else 'de',k))/SR,3) for k in KY} for l in('de','en','es','pt','fr')}
a={};t=0
for k in KY: a[k]=round(max(SO[k],t),3);t=a[k]+max(d[l][k] for l in d)+.1
print('Takt',a,'Ende',round(t,2),'von',D);json.dump(dict(a=a,d=d),open('/home/claude/hq/w/schachjagd_takt.json','w'))
def nz(q,lo,hi):
    n=int(q*SR);f=np.fft.rfft(rg.standard_normal(n));w=np.fft.rfftfreq(n,1/SR);f[(w<lo)|(w>hi)]=0;y=np.fft.irfft(f,n);return y/np.abs(y).max()
def bass(f,q): x=tt(q);return np.tanh(2*np.sin(6.283*f*x))*np.exp(-3*x)*np.minimum(1,x*200)
N=int(D*SR);fx=np.zeros(N);mu=np.zeros(N);X=np.arange(N)/SR
def add(x,t,g=1.,z=None):
    z=fx if z is None else z;i=max(0,int(t*SR));x=x[:max(0,N-i)];z[i:i+len(x)]+=x*g
def beat(a0,b,B,AK,g=1.):
    k=0;t=a0
    while t<b-.05:
        f0,q=AK[(k//4)%len(AK)];add(thud(56,.22),t,.55*g,mu);add(bass(f0/2,.35),t,.24*g,mu);add(bass(f0/2,.2),t+B*.5,.17*g,mu)
        if k%2: add(nz(.09,1200,8000)*np.exp(-35*tt(.09)),t,.1*g,mu)
        for j in range(4): add(nz(.03,7000,15000)*np.exp(-90*tt(.03)),t+j*B/4,.03*g,mu);add(pluck(q[(0,2,1,2,0,1,2,1)[(k*4+j)%8]%len(q)]*(2 if j%2 else 1),.3),t+j*B/4,.075*g,mu)
        k+=1;t=a0+k*B
AK=[(110,(440,523,659)),(87.3,(349,440,523)),(98,(392,494,587)),(82.4,(330,415,494))];B=60/132
beat(.05,J['tH'],B,AK,.95)
h=np.clip((X-J['tH'])/.4,0,1)*np.clip((26.0-X)/.4,0,1)
for j,q in enumerate((55,82.4,110,130.8)): mu+=h*.055*np.sin(6.283*q*X+j)*(1+.3*np.sin(6.283*2.2*X))
for t in np.arange(J['tH']+.3,25.8,.62): add(thud(58,.25),t,.9);add(thud(52,.25),t+.18,.6)
add(thud(44,.9),J['tH'],1.7);add(whoosh(.5,700),J['tH']-.4,.5);add(whoosh(.7,1400),25.4,.4)
beat(26.05,D-.4,B,AK,1.08)
z=0;TO=((523,.05),(330,.05),(784,.045));lt=-1
for t,x,j,i in J['F']: # Fang: kurzer Plopp in der Tonlage des Faengers, dichte Folgen ausgeduennt
    if t-lt<.045: continue
    lt=t;f,g=TO[x];y=tt(.12);add(np.sin(6.283*np.cumsum(f*(1+.7*np.minimum(1,y/.05)))/SR)*np.exp(-34*y),t,g*1.6*(.8+.4*rg.random()));add(nz(.015,1500,7000)*np.exp(-220*tt(.015)),t,.06)
MO=sorted(m[1] for p in J['P'] for m in p['m'] if len(p['m'])>1);lt=-1
for t in MO:
    if t-lt>.07: add(thud(190+60*rg.random(),.05),t,.10);lt=t
add(thud(60,.4),.03,1.2);add(whoosh(.4,1200),a['jg05']-.35,.4);add(thud(50,.5),a['jg05'],1.1);add(whoosh(.45,900),a['jg07']-.3,.35);[add(bell(q,.6),a['jg08']+i*.06,.1) for i,q in enumerate((523,659,784))]
add(whoosh(.6,800),a['jg09']-.5,.45);add(thud(48,.8),a['jg09'],1.6);[add(bell(q,1.2),a['jg09']+.02+i*.07,.16) for i,q in enumerate((523,659,784,1047,1319))];[add(bell(1500+rg.random()*1500,.15),a['jg09']+.2+rg.random()*1.3,.05) for _ in range(16)];add(bell(988,.5),a['jg10'],.12)
for l in L:
    v=np.zeros(N)
    for k in KY:
        x=st(l,k);x=x/(np.sqrt((x[np.abs(x)>.02]**2).mean())+1e-6)*.17;add(x,a[k],1.,v)
    en=np.convolve(np.abs(v),np.ones(4410)/4410,'same');du=1-.5*np.clip(en/.05,0,1);du=np.convolve(du,np.ones(4410)/4410,'same');m=mu*du*np.clip((D-X)/.35,0,1)
    finish(f'schachjagd_1_{l}',v,m*.62+fx*(.55+.45*du)*.62,D);print('ok',l)
