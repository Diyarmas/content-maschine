# Ton zu vier.html: Musik (Lage/Tempo je Folge), kurzes Zupfen wenn einer passt, Fanfare beim Treffer. Werte aus /home/claude/hq/w/vier_<v>.json (window.Z)
import sys,json;AR=sys.argv[1:];sys.argv=['x','none'];exec(open(__file__.replace('vier_audio','nb_audio')).read().split("if w=='1':")[0])
A=420;tri=lambda p:(4*abs((p%1)-.5)-1)*A;D=432/30
MEL=[(196,233,294,233,196,262,311,262),(262,330,392,330,294,349,440,349),(220,262,330,392,330,262,247,294),(247,294,370,294,247,330,392,330)]
for v in map(int,AR):
    J=json.load(open(f'/home/claude/hq/w/vier_{v}.json'));Z=J['z'];o=buf(D);k=2**([0,2,-2,3,-3,1,4,-1][v%8]/12);st=[.2,.18,.2,.15,.2,.18][v%6]
    tune(o,0,D,st,.12,tuple(q*k for q in MEL[v%4]),tuple(q*k for q in (131,110,87,98)))
    for t in range(int(D/(st*4))): add(o,thud(58,.2),t*st*4,.55)
    for i,z in enumerate(Z):
        pr=None
        for f in range(432):
            s=abs((360*z['k']*(f-99)/144+180)%360-180)<=z['w'] if 'ph' not in z else abs(tri(z['ph']+z['k']*(f-99)/144)-z['c'])<=z['w']/2
            if s and pr is False: add(o,pluck([523,659,784,988][i]*k,.14),f/30,.12)
            pr=s
    for f in(98,242,386):
        for n,q in enumerate((784,988,1175,1568)): add(o,bell(q*k,.9),f/30+n*.02,.3)
        add(o,thud(90,.3),f/30,.6)
    o=wrap(o,D);o=np.tanh(o/abs(o).max()*2.0)
    out(f'vier_{v}',o,D);print('ton vier',v)
