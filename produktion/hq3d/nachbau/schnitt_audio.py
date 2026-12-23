import sys;sys.argv=['x','none'];exec(open(__file__.replace('schnitt_audio','nb_audio')).read().split("if w=='1':")[0])
import subprocess,json as j2,os
T=j2.loads(subprocess.run(['node','--input-type=module','-e',f"import {{times}} from '{os.path.dirname(os.path.abspath(__file__))}/schnitt_plan.js';console.log(JSON.stringify(times))"],capture_output=True,text=True).stdout)
D=54
def chop(i,n):
    x=tt(.16);r=np.random.default_rng(i);f=170+40*r.random()+n*.25
    k=np.sin(6.283*f*x*(1+.5*np.exp(-x*60)))*np.exp(-x*42)*.9                 # Holz-Tock
    c=r.standard_normal(len(x));c=c-lp(c,1800);k+=c*np.exp(-x*120)*.55           # Knack
    return k
def slide(i,d=.12):
    x=tt(d);r=np.random.default_rng(1000+i);c=r.standard_normal(len(x));c=lp(c,6500)-lp(c,2200);return c*np.sin(np.pi*x/d)**2*.5
def ring(i): x=tt(.35);return (np.sin(6.283*2900*x)+.6*np.sin(6.283*4350*x))*np.exp(-x*26)*.09
for v,r in (('esel',0),('fuchs',1),('kuh',2)):
    o=buf(D)
    for i,t in enumerate(T):
        gap=(T[i+1] if i<253 else 49.3)-t;g=.95 if gap>.25 else .75 if gap>.12 else .55
        add(o,slide(i+r*300,min(.14,max(.04,gap*.5))),max(0,t-.09),.55*g);add(o,chop(i+r*300,i),t,g)
        if gap>.2: add(o,ring(i),t+.01,.8)
    # leiser warmer Grundton
    n=np.arange(int(D*SR))/SR;pad=sum(np.sin(6.283*f*n+p) for f,p in((110,0),(165,1),(220.6,2)))*.012*(1+.3*np.sin(n*.8));o[:len(pad)]+=pad
    for i,f in enumerate((523,659,784,1047)): add(o,bell(f*2**(r/12),1.6),49.45+i*.08,.3)
    add(o,whoosh(.5,1300),53.05,.3)
    out('sc_'+v,o,D)
