# Weihnachtsgruss: jeder Kontakt spielt den naechsten Ton von „Jingle Bells“ (Pierpont 1857, gemeinfrei). python weihnacht_audio.py [l]
import sys,subprocess,os;LG=sys.argv[1:] or ['de','en','es','pt','fr'];sys.argv=['x','none'];exec(open(__file__.replace('weihnacht_audio','nb_audio')).read().split("if w=='1':")[0])
p=os.path.dirname(os.path.abspath(__file__));S=json.loads(subprocess.run(['node','--input-type=module','-e',f"import {{plan,TB,D}} from '{p}/weihnacht_plan.js';const q=plan();console.log(JSON.stringify({{H:q.H.map(h=>h.t),ST:q.ST,TB,D,V:q.P.filter((_,i)=>i%25==0).map(a=>a[1]),T:q.T.filter((_,i)=>i%25==0)}}))"],capture_output=True,text=True).stdout)
M=dict(C=523.25,D=587.33,E=659.26,F=698.46,G=783.99,g=392.0,A=880.0)
J='EEEEEEEGCDEFFFFFEEEEDDEDGEEEEEEEGCDEFFFFFEEEGGFDC';assert 2*len(J)==98 or print(len(J))
def schelle(d=.16):
    x=tt(d);y=sum(np.sin(6.283*f*x+i)*np.exp(-x*(34+4*i)) for i,f in enumerate((5200,6350,7480,8620)));return y*.3+rg.standard_normal(len(x))*np.exp(-x*60)*.12
D=S['D'];TB=S['TB'];o=buf(D)
# Rollgeraeusch: Tempo aus der Hoehe, leise
r=lp(rg.standard_normal(int(TB*SR)),420);r/=abs(r).max();h=np.interp(np.arange(len(r))/SR,S['T'],np.gradient(np.array(S['T'])));h=h.max()/np.maximum(h,1e-4)*0+ .5+.5*(1-(h-h.min())/(h.max()-h.min()));add(o,r*h,0,.10)
# Schellen im Takt, dichter
t=0.;k=0
while t<TB-.1: add(o,schelle(),t,.10+.05*(k%2==0)+.05*t/TB);t+=.3 if t<4.9 else .24 if t<9.2 else .19 if t<13 else .15;k+=1
CH=[(130.8,196),(130.8,196),(174.6,220),(98,196)]
t=0.;k=0
while t<TB-.2: c=CH[k%4];add(o,pluck(c[0],.8),t,.32);add(o,pluck(c[1],.6),t+.02,.14);t+=1.2 if t<9 else .95;k+=1
for i,a in enumerate(S['H']):
    f=M[(J*3)[i]];add(o,bell(f,.75),a,.42);add(o,pluck(f*2,.18),a,.16);add(o,thud(190+(i%5)*22,.06),a,.22);add(o,rg.standard_normal(900)*np.exp(-np.arange(900)/160),a,.05)
for i,a in enumerate(S['ST']):
    for j,f in enumerate((523,659,784,1047,1319)): add(o,bell(f*2**(i*2/12),.8),a+j*.05,.26)
    add(o,whoosh(.4,900+300*i),a-.1,.22)
add(o,whoosh(.8,1500),TB-.8,.3);add(o,thud(48,.8),TB,1.0);add(o,glass(),TB,.12)
q=np.random.default_rng(3)
for i in range(120): a=TB+.15+1.75*(i/120)**.9;add(o,pluck([1047,1175,1319,1568,1760,2093][q.integers(6)],.12),a,.05+.03*q.random())
T2=TB+2.0
for i,f in enumerate((261.6,329.6,392,523.3,659.3,784,1046.5)): add(o,bell(f,2.8),T2+i*.045,.34)
add(o,thud(65,.5),T2,.5)
for i in range(9): add(o,schelle(.2),T2+i*.3,.16*(1-i/12))
for i,(b,n) in enumerate(((.95,'E'),(1.25,'G'),(1.55,'C'))): add(o,bell(M[n]*(2 if n=='C' else 1),1.6),T2+b,.26)
e=np.ones(len(o));m=int((D-.6)*SR);e[m:]=np.linspace(1,0,len(e)-m)**.5 if len(e)>m else 1;x=np.arange(len(o))/SR;e=np.clip((D-x)/.7,0,1);o*=e
out('xm_'+LG[0],o,D)
for l in LG[1:]: subprocess.run(['cp',W+'xm_'+LG[0]+'.wav',W+'xm_'+l+'.wav'])
print('ok',D,len(S['H']))
