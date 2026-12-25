import sys;L=sys.argv[1:] or ['x'];sys.argv=['x','none'];exec(open(__file__.replace('tuer_audio','nb_audio')).read().split("if w=='1':")[0])
D=45.2;o=buf(D);_add=add
def add(b,x,t,g=1.): return _add(b,x,t-1 if t>3.9 else t,g)
for _q in (.22,1.09,1.96): [_add(o,thud(110-_j*12,.1),_q+_j*.09,.7) for _j in range(3)]
Q=[9.6,15.4,20.8,26.2,31.2];A=[14,19.6,25,30.2,36.6]
add(o,whoosh(.4,1300),0,.4);[(add(o,pluck(660,.15),4+i*.96,.6),add(o,thud(90,.12),4+i*.96,.5)) for i in range(3)]
s=tt(.45);add(o,np.sin(6.283*np.cumsum(180+260*s/.45)/SR)*np.sin(6.283*31*s)*.5,6.85,.3);add(o,bell(1047,1.2),7.3,.4);add(o,bell(1319,1.2),7.4,.3);add(o,thud(60,.4),9.36,1.2)
for q in Q: add(o,whoosh(.35,1200),q-.05,.4);[add(o,pluck(520+j*130,.12),q+.3+j*.13,.4) for j in range(3)]
for q,a in zip(Q,A):
    t=q+.9;d=(a-q-.9)/3
    for j in range(3): add(o,pluck(880,.07),t+j*d,.45);add(o,pluck(660,.07),t+(j+.5)*d,.25)
for a in A[:4]: [add(o,bell(h,.9),a+i*.08,.36) for i,h in enumerate((659,784,1047))]
if L[0]=='b': [add(o,bell(h,1.1),36.6+i*.08,.4) for i,h in enumerate((523,659,784,1047))]
else:
    add(o,pluck(196,.5),36.6,.6);add(o,pluck(185,.5),36.8,.6);add(o,pluck(147,.8),37,.6);add(o,thud(55,.6),36.6,.8);add(o,whoosh(.8,900),38.7,.4)
add(o,whoosh(.4,1300),42.15,.4);[add(o,bell(523*2**(i*4/12),.8),42.45+i*.22,.4) for i in range(3)]
add=_add
t=.05;q=0
while t<D-.3:
    if not 6.7<t<7.2 and not 9.2<t<9.6:
        add(o,pluck([147,175,220,175,131,165,196,165][q//2%8],.2),t,.22)
        if q%2: add(o,hat(.03),t,.1)
        if q%8==0: add(o,thud(80,.12),t,.3)
    q+=1;t+=.21
for l in L: out('tu_'+l,o,D)
