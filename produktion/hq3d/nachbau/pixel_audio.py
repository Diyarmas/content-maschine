# Chiptune-Loop 2 s x3, keine Stimme; heller Ton genau auf dem Trefferframe
import sys;A=sys.argv[1:];sys.argv=['x','none'];exec(open(__file__.replace('pixel_audio','nb_audio')).read().split("if w=='1':")[0])
import re as r2_
S=open(__file__.replace('pixel_audio.py','pixel_themen.js')).read();NM=r2_.findall(r"^(\w+):V\(.*?,[01],[01],(-?\d+),\[",S,r2_.M)
def sq(f,d,duty=.5): x=tt(d);return np.where((x*f)%1<duty,1.,-1.)*np.exp(-x*(5/d))*.5
for i,(v,o) in enumerate(NM):
    if v not in A: continue
    L=2.0;b=buf(L);m=2**([0,3,-2,5,-4,2,7,-5][i%8]/12);H=(20+int(o))/30
    P=[[262,330,392,523,392,330,294,349,440,587,440,349,247,294,392,494],[294,440,349,440,262,392,330,392,220,330,262,330,247,392,294,392],[523,392,330,392,440,349,294,349,392,330,262,330,294,349,392,494]][i%3]
    for k in range(16):
        t=k*.125;add(b,sq(P[k]*m*2,.11,.25),t,.22)
        if k%2==0: add(b,sq(P[(k//4)*4]*m/2,.2),t,.3)
        if k%4==0: add(b,thud(60,.12),t,.8)
        if k%4==2: add(b,rg.standard_normal(3000)*np.exp(-np.arange(3000)/500),t,.18)
        if k%2: add(b,hat(.02),t,.4)
    for j,f in enumerate((1047,1319,1568,2093)): add(b,sq(f*m,.09,.25),H+j*.03,.3)
    b=wrap(b,L);b=np.tanh(b/abs(b).max()*3.2);out('px_'+v,np.tile(b,3),6)
