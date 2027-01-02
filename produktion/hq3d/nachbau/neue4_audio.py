# Musik + Spielgeraeusche fuer orbit (12 s), murmelloch (6,4 s), einfrier (8,6 s), taxi (28,4 s). Eigene Stuecke, kein Sprecher. Schleifen laufen nahtlos (Nachklang wird vorn angesetzt)
import os,sys,json;HN=os.path.dirname(os.path.abspath(__file__));_s=open(HN+'/code_audio.py').read().split("for v in A[1].split(',')")[0].replace("LG='de","A=A+['1'];LG='de");exec(_s)
f=lambda n:440*2**((n-69)/12)
class M:
    def __init__(s,D):s.N=int(D*SR);s.m=np.zeros(s.N);s.D=D
    def a(s,x,t,g=1.,rund=1):
        i=int(round(t*SR))
        if not rund:x=x[:max(0,s.N-i)];s.m[i:i+len(x)]+=x*g;return
        for k in range(0,len(x),s.N):
            y=x[k:k+s.N];j=(i+k)%s.N;e=min(len(y),s.N-j);s.m[j:j+e]+=y[:e]*g;s.m[:len(y)-e]+=y[e:]*g
    def raus(s,n,lo=.72,blende=0):
        m=np.tanh(s.m*1.05)
        if blende:q=int(blende*SR);m[-q:]*=np.linspace(1,0,q)
        m=m/np.abs(m).max()*lo
        for l in LG:sf.write(W+f'{n}_1_{l}.wav',m,SR)
        print(n,len(m)/SR,'RMS dB',round(20*np.log10(np.sqrt((m**2).mean())),1))
def kick():x=tt(.2);return np.sin(6.283*np.cumsum(50+95*np.exp(-34*x))/SR)*np.exp(-13*x)
def klatsch():x=tt(.14);return nzb(.14)*np.exp(-30*x)*.5
def hh(d=.04):x=tt(d);y=nzb(d);return (y-tief(y,5))*np.exp(-90*x)
def bass(n,d):x=tt(d);p=6.283*f(n)*x;return (np.sin(p)+.35*np.sin(2*p)+.15*np.sin(3*p))*np.minimum(1,x*200)*np.exp(-3.2*x)*np.minimum(1,(d-x)*60).clip(0)
def chip(n,d,k=.25):x=tt(d);q=(x*f(n))%1;y=np.where(q<k,1.,-1.)*.5;return tief(y,7)*np.minimum(1,x*250)*np.exp(-5*x)*np.minimum(1,(d-x)*80).clip(0)
def glocke(n,d=.9):x=tt(d);return (np.sin(6.283*f(n)*x)+.4*np.sin(6.283*f(n)*2.76*x)*np.exp(-8*x))*np.exp(-5*x)*np.minimum(1,x*600)
def klack(h=900):x=tt(.06);return (np.sin(6.283*h*x)+.5*np.sin(6.283*h*2.1*x))*np.exp(-75*x)+.3*nzb(.06)*np.exp(-160*x)
def wusch(d=.5):x=tt(d);y=nzb(d);return (tief(y,9)-tief(y,70))*np.sin(np.pi*x/d)**2*3
def takt(m,B,n,CH,MEL,g=1.,art=chip):
    for s in range(n):
        b,c=CH[(s//4)%len(CH)];t=s*B;m.a(kick() if s%2==0 else klatsch(),t,.5*g if s%2==0 else .36*g)
        for h in(0,.5):m.a(bass(b if h==0 else b+12,B*.46),t+h*B,.3*g);m.a(hh(),t+(h+.25)*B,.16*g);m.a(hh(),t+h*B,.08*g)
        for i,q in enumerate(c):m.a(pluck(f(q),.3),t+B*.5+i*.008,.13*g)
    for q,nn,d in MEL:m.a(art(nn,d*B*.95),q*B,.15*g)
def mel(CH,n,muster,ho=12):   # Melodie aus Akkordtoenen
    o=[]
    for s in range(n):
        c=CH[(s//4)%len(CH)][1]
        for (q,i,d) in muster[s%len(muster)]:o.append((s+q,c[i%3]+ho+12*(i//3),d))
    return o
Am=(45,(69,72,76));F_=(41,(69,72,77));C_=(48,(67,72,76));G_=(43,(67,71,74));Dm=(50,(69,74,77));E_=(40,(68,71,76))
# 1) orbit: 12 s, 120 bpm = 24 Schlaege
m=M(12);CH=[Am,F_,C_,G_,Am,G_];takt(m,.5,24,CH,mel(CH,24,[[(0,0,.5),(.5,1,.5)],[(0,2,.5),(.5,3,.5)],[(0,2,.75)],[(0,1,.5),(.5,2,.5)]]),.8)
U=[2,-3,4,-5];PH=[103,338,157,195];AR=[(130,155),(-105,133),(0,127),(92,118)];st=[[((PH[i]+U[i]*k-AR[i][0])%360)<AR[i][1] for i in range(4)] for k in range(360)]
for k in range(360):
    for i in range(4):
        if st[k][i]!=st[k-1][i]:m.a(klack(1250 if st[k][i] else 620),k/30,.20)
h=[k for k in range(360) if all(st[k])];print('Treffer Bild',h[0],'-',h[-1])
for i,n in enumerate((84,88,91,96)):m.a(glocke(n,.8),h[0]/30+i*.05,.22)
m.raus('orbit')
# 2) murmelloch: 6,4 s, 150 bpm = 16 Schlaege
m=M(6.4);CH=[C_,G_,Am,F_];takt(m,.4,16,CH,mel(CH,16,[[(0,2,.5),(.5,3,.5)],[(0,4,.9)],[(0,3,.5),(.5,2,.5)],[(0,1,.9)]],12),.8,lambda n,d:glocke(n,max(.3,d)))
for i,k in enumerate((1,2,3,5)):
    for j in range(2*k):m.a(klack([520,700,900,1150][i]),((56+j*96/k)%192)/30,.34)
m.raus('murmelloch')
# 3) einfrier: 8,6 s, Aufprall alle 21,5 Bilder = ein Schlag, 12 Schlaege
m=M(8.6);B=8.6/12;CH=[Am,F_,G_];takt(m,B/2,24,CH,mel(CH,24,[[(0,0,.5),(.5,2,.5)],[(0,1,.9)],[(0,3,.5),(.5,2,.5)],[]]),.75)
for j in range(12):m.a(klack(760 if j%2 else 980),j*B,.55)
m.raus('einfrier')
# 4) taxi: 28,4 s, 128 bpm, Spannung am Ende
m=M(28.4);B=60/128;n=int(22.9/B);CH=[Am,F_,C_,G_];g0=[]
mu=[[(0,0,.5),(.5,2,.5)],[(0,3,.5)],[(0,2,.5),(.5,1,.5)],[(.5,2,.5)]];T0=.0
takt(m,B,n,CH,mel(CH,n,mu),.8)
for i,nn in enumerate((76,81,84)):m.a(glocke(nn,.9),.05+i*.09,.3,0)
m.a(wusch(.7),1.0,.5,0);J=json.load(open(HN+'/taxi_plan.json'))['1']
for q in J['runden']:m.a(wusch(q['d']/30*.95),q['f']/30,.26,0)
for s in range(5):m.a(klack(1400),18+s,.5,0)
for i,nn in enumerate((57,64,69,76)):m.a(glocke(nn,1.6),23.05+i*.04,.3,0)
for p in range(12):m.a(klack(800+p*55),23.25+p*.05,.34,0)
for k,(b,c) in enumerate([Am,F_]):
    for s in range(4):
        t=24.1+(k*4+s)*B
        m.a(bass(b,B*.9),t,.26,0)
        for i,q in enumerate(c):m.a(pluck(f(q),.4),t+i*.012,.2,0)
        m.a(hh(),t+B/2,.12,0)
m.raus('taxi',.74,.35)
