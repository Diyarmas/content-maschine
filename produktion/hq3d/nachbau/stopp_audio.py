# Musik nur beim Treffer, je Thema eigene Tonlage/Tempo
import sys;sys.argv=['x','none'];exec(open(__file__.replace('stopp_audio','nb_audio')).read().split("if w=='1':")[0])
F=206;hs=[];f=0
for n in P['plug']['n']: hs.append(f+n//2);f+=n
D=F/30
for i,v in enumerate('krone herz pizza korb schluessel rakete brille puzzle mond uhr ei burger hut birne zahn blume'.split()):
    beats=[14,12,13,15,14,16,12,13,11,14,12,15,13,14,16,12][i];root=[0,-3,2,4,-1,5,1,3,-5,2,-2,6,0,4,-4,1][i]
    full=party(D,60*beats/D,root)[:int(D*SR)];full/=abs(full).max();mu=lp(full,170)*.22;e=np.zeros(len(full))
    for h in hs: e[int(h/30*SR):int((h+3)/30*SR)]=1
    e=np.convolve(np.r_[e[-300:],e,e[:300]],np.ones(300)/300,'same')[300:-300];o=buf(D);o[:len(full)]=mu*(1-e)+full*e
    for h in hs: add(o,bell(1175*2**(root/12),.3),h/30,.16);add(o,whoosh(.35,600+i*70),h/30-.45 if h>14 else h/30-.45+D,.06);add(o,thud(150,.08),h/30,.25)
    o=wrap(o,D);o=o/abs(o).max();o=np.tanh(o*2.6);out('st_'+v,o,D)
