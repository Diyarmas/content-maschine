import sys;A=sys.argv[1:] or ['damen','springer'];sys.argv=['x','none'];exec(open(__file__.replace('brett_audio','nb_audio')).read().split("if w=='1':")[0])
import json as j2
for v in A:
    E=j2.load(open(W+f'br_{v}.json'));D=E['end'];o=buf(D);lt=-9;S=[0,2,4,7,9,12,14,16]
    for t,k,r in E['ev']:
        if k in('konflikt','fest'):
            lang=k=='fest' or any(abs(t-x)<.01 for x in E.get('lang',[]))
            if lang: add(o,thud(70,.35),t,.8);add(o,bell(196,.7),t,.4);add(o,bell(185,.7),t+.05,.35)
            elif t-lt>.05: add(o,pluck(170,.06),t,.16)
        elif k=='pruefen' and t-lt>.045: add(o,pluck(880,.04),t,.14);lt=t
        elif k=='setzen': add(o,pluck(392*2**(S[r]/12),.22),t,.3)
        elif k=='zurueck': add(o,pluck(247,.12),t,.22);add(o,pluck(196,.12),t+.04,.18)
        elif k=='hopp' and t-lt>.04: add(o,pluck(330+r*7,.07),t,.2);lt=t
        elif k=='hopp2': add(o,pluck(294*2**((S[r%8]+12*(r//24))/12),.16),t,.28)
        elif k=='fertig': pass
    F=E['ev'][-1][0] if v=='damen' else 26.3
    for i,f in enumerate((523,659,784,1047,1319)): add(o,bell(f,1.4),F+.05+i*.07,.35)
    t=.05;q=0
    while t<D-.3:
        add(o,pluck([110,110,131,98][(q//8)%4],.32),t,.2)
        if q%2: add(o,hat(.03),t,.1)
        if q%4==0: add(o,thud(55,.2),t,.32)
        q+=1;t+=.25
    out('br_'+v,o,D)
