import sys;A=sys.argv[1:];sys.argv=['x','none'];exec(open(__file__.replace('farbe_audio','nb_audio')).read().split("if w=='1':")[0])
ST=[0,2.3,4.5,6.8,9.15,11.4,13.7,16,18.9,22.4,25.1];RV=[1.8]+[s-(.75 if i==8 else .5) for i,s in enumerate(ST[2:])];D=29.6
def sq(f,d,du=.5): x=tt(d);return np.where((x*f)%1<du,1.,-1.)*np.exp(-x*(5/d))*.5
for v in A:
    o=buf(D);m=2**((sum(map(ord,v))%7-3)/12);t=0.02;k=0;S=[110,110,131,98]
    while t<ST[10]-.1:
        i=max(j for j in range(10) if ST[j]<=t)
        if t<RV[i]-.02: add(o,sq(S[(k//8)%4]*m*(2 if k%2 else 1),.11),t,.2);add(o,hat(.02),t,.25);
        if k%4==0: add(o,thud(55,.15),t,.5)
        k+=1;t+=.15-.004*i
    for i,r in enumerate(RV):
        for j,f in enumerate((523,659,784)): add(o,sq(f*m*2**(i/12),.12,.25),r+j*.05,.3)
        for j in range(3): add(o,pluck(1200,.04),r-.6+j*.2,.2)
        add(o,whoosh(.2,2000),ST[i],.2)
    for i in range(10): add(o,sq(440*m*2**(i/12),.07,.25),ST[10]+.08+i*.07,.22)
    for j,f in enumerate((523,659,784,1047)): add(o,bell(f*m,.9),ST[10]+1+j*.08,.25)
    add(o,sq(110*m,.3),29,.3);out('fa_'+v,o,D)
