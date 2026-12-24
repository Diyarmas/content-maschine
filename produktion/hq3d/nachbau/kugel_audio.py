import sys;sys.argv=['x','none'];exec(open(__file__.replace('kugel_audio','nb_audio')).read().split("if w=='1':")[0])
D=55.3;o=buf(D);tune(o,.05,4.6,.26,.15);add(o,whoosh(1,900),4.7,.4);add(o,pluck(262,.6),5.2,.3)
for a,b,st in ((7,15,.25),(15,23,.21),(23,31.6,.18)):
    k=0;t=a
    while t<b-.03:
        c=[(262,311,392),(233,294,349),(208,262,311),(196,247,294)][(k//16)%4]
        add(o,pluck(c[[0,1,2,1][k%4]],.25),t,.15)
        if k%4==0: add(o,pluck(c[0]/2,.5),t,.28);add(o,thud(56,.2),t,.45)
        if k%2: add(o,hat(.03),t,.16)
        k+=1;t+=st
    add(o,bell(880,.5),a,.25);add(o,whoosh(.4,1500),a-.15,.35)
add(o,thud(60,.5),32,.7);add(o,whoosh(.5,1300),32.3,.4)
for i in range(5): add(o,bell(700+i*70,.3),34.2+i,.35);add(o,thud(90,.15),34.2+i,.4);add(o,pluck(147,.3),34.7+i,.2)
for i,f in enumerate((523,659,784,1047)): add(o,bell(f,1.2),39.5+i*.07,.33)
tune(o,40.2,43.2,.26,.13)
add(o,pluck(147,.8),43.4,.5);add(o,pluck(139,.8),43.9,.5);add(o,pluck(131,1),44.4,.5);add(o,whoosh(.9,700),45.6,.4)
for i in range(10): add(o,pluck(1500-90*i,.05),46.3+i*.05,.25)
k=0;t=46.9
while t<51: # watschelnder Schritt
    add(o,pluck([392,330][k%2],.12),t,.25);add(o,thud(150,.06),t,.35);k+=1;t+=.27
tune(o,51.2,D-.3,.24,.15)
for i,f in enumerate((659,784,1047)): add(o,bell(f,1),51.3+i*.07,.3)
k=int(3.9*SR);o=o[k:].copy();n=600;o[:n]*=np.linspace(0,1,n) if o.ndim==1 else np.linspace(0,1,n)[:,None];out('kugel',o,D-3.9)
