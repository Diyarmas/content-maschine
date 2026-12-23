# Vorlage 15: gedaempfter Club, voller Sound nur beim Treffer; Klick links/rechts als Taktgeber
import sys;A=sys.argv[1:];sys.argv=['x','none'];exec(open(__file__.replace('dj_audio','nb_audio')).read().split("if w=='1':")[0])
F=206;HS=[13,39,65,90,116,142,168,193];D=F/30
DV=json.loads(open(__file__.replace('dj_audio.py','dj_varianten.js')).read().split('export const DV=')[1].rstrip().rstrip(';'))
L=[('santa',0,1),('hund',3,0),('alien',-4,0),('affe',5,0)]+[(k,x['root'],0) for k,x in DV.items()]
H0=HS
for v,root,bells in [x for x in L if not A or x[0] in A]:
    HS=(DV.get(v)or{}).get('hs') or H0
    bpm=60*16/D;full=party(D,bpm,root)[:int(D*SR)]
    if bells:
        b=buf(D)
        for k in range(32): add(b,bell(2093 if k%2 else 1760,.12),k*D/32,.25)
        full=full+b[:len(full)]
    full/=abs(full).max();mu=lp(full,190)*.25;e=np.zeros(len(full))
    for h in HS: e[int(h/30*SR):int((h+3)/30*SR)]=1
    e=np.convolve(np.r_[e[-300:],e,e[:300]],np.ones(300)/300,'same')[300:-300];o=buf(D);o[:len(full)]=mu*(1-e)+full*e
    for i,h in enumerate(HS):
        add(o,bell(1175*2**(root/12),.3),h/30,.14);m=(h+(HS[i+1] if i<7 else HS[0]+F))/60;add(o,pluck(660 if i%2 else 880,.1),m if m<D else m-D,.2);add(o,whoosh(.4,700+100*(i%2)),h/30-.42 if h/30>.42 else h/30-.42+D,.07)
    o=wrap(o,D);o=o/abs(o).max();o=np.tanh(o*2.4);out('dj_'+v,o,D)
