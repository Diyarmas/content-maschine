import sys,subprocess;sys.argv=['x','none'];exec(open(__file__.replace('fibo_audio','nb_audio')).read().split("if w=='1':")[0])
S=json.loads(subprocess.run(['node','--input-type=module','-e',f"import {{L,R,T,D}} from '{os.path.dirname(os.path.abspath(__file__))}/fibo_plan.js';console.log(JSON.stringify({{L:L.map(c=>c.t),R:R.map(c=>c.t),T,D}}))"],capture_output=True,text=True).stdout);D=S['D'];o=buf(D);T=S['T']
t=0;k=0
while t<14.2:
    add(o,pluck([110,110,131,98][(k//8)%4]*(2 if k%2 else 1),.3),t,.2)
    if k%4==0: add(o,thud(56,.25),t,.4)
    if k%2: add(o,hat(.03),t,.09)
    t+=.21;k+=1
for a in S['L']:
    if a>0: add(o,thud(300,.05),a+.2,.12)
for i,a in enumerate(S['R']):
    if a>0 and (i<90 or i%3==0): add(o,thud(230,.05),a+.2,.12)
for n in range(2,15): add(o,bell(392*2**(min(n,12)/12),.6),T[n],.3);add(o,pluck(784*2**(min(n,12)/12),.2),T[n],.15)
for i,f in enumerate((440,554,659)): add(o,bell(f,1.4),T[12]+i*.03,.3)
add(o,whoosh(.9,900),T[13]-.9,.35);add(o,thud(46,.7),T[13],.9);add(o,whoosh(.9,1300),T[14]-1.0,.35);add(o,thud(42,.8),T[14],1.0)
for i,f in enumerate((523,659,784,1047,1319)): add(o,bell(f,1.8),T[14]+.1+i*.08,.3)
t=T[14]+1.4;k=0
while t<D-.3: add(o,pluck([262,330,392,523][k%4],.3),t,.13);t+=.21;k+=1
out('fi',o,D)
