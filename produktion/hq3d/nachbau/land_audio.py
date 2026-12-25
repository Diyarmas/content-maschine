import sys,subprocess;sys.argv=['x','none'];exec(open(__file__.replace('land_audio','nb_audio')).read().split("if w=='1':")[0])
S=json.loads(subprocess.run(['node','--input-type=module','-e',f"import {{C,D,TE}} from '{os.path.dirname(os.path.abspath(__file__))}/land_plan.js';console.log(JSON.stringify({{T:C.map(c=>c.t),R:C.map(c=>c.r),D,TE}}))"],capture_output=True,text=True).stdout);D=S['D'];o=buf(D);q=np.random.default_rng(4)
def schnitt(k):
    x=tt(.13);n=np.diff(rg.standard_normal(len(x)+1));y=n*np.exp(-((x-.03)/.026)**2)*.9+np.sin(6.283*(3100+900*q.random())*x)*np.exp(-x*46)*.22;return y+np.r_[np.zeros(int(.035*SR)),thud(150+60*q.random(),.12)][:len(x)]*.9
for i,a in enumerate(S['T']): add(o,schnitt(i),max(0,a-.03),.5 if i<30 else .3)
t=0;k=0
while t<S['TE']: add(o,pluck([131,165,196,247,220,196,165,147][k%8],.35),t,.15);(k%2) and add(o,hat(.03),t,.06);k+=1;t+=.26-.08*t/S['TE']
for i,f in enumerate((294,330,440,494,587,659,880)): add(o,bell(f*1.5,1.6),26.9+i*.07,.26)
add(o,thud(52,.5),26.9,.7);t=27.9;k=0
while t<D-.3: add(o,pluck([294,330,440,494,440,330][k%6],.4),t,.16);k+=1;t+=.26
out('la',o,D)
