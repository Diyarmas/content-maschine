import sys;A=sys.argv[1:];sys.argv=['x','none'];exec(open(__file__.replace('haus_audio','nb_audio')).read().split("if w=='1':")[0])
import re
Z0=[.2,.8,1.4,2.0,2.6,3.2,3.8,4.4,4.62,5.16,5.7]
for v in A:
    D=6;ZR=int(re.search(r'\b'+v+r":H\('\w+',(\d)",open(__file__.replace('haus_audio.py','haus_plan.js')).read()).group(1));Z=Z0 if ZR==7 else [.2+i*.5867-(.3667 if i>ZR else 0)+((i-ZR-1)*.3667/((9-ZR) or 1) if i>ZR else 0) for i in range(11)]
    o=buf(D);m=2**((sum(map(ord,v))%7-3)/12);S=[262,330,392,494,440,392,330,294]
    for k in range(24):
        t=k*.25;add(o,pluck(S[k%8]*m,.35),t,.17)
        if k%4==0: add(o,thud(55,.2),t,.4);add(o,pluck(S[0]*m/2,.6),t,.22)
        if k%2: add(o,hat(.03),t,.2)
    for i,z in enumerate(Z): add(o,thud(190,.05),z,.6);add(o,bell(587*m*2**(i/12),.25),z,.18)
    o=wrap(o,D);out('ha_'+v,o,D)
