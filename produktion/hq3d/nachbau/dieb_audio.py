import sys;sys.argv=['x','none'];exec(open(__file__.replace('dieb_audio','nb_audio')).read().split("if w=='1':")[0])
S=[(220,262,330,262),(196,233,294,277),(247,294,349,330),(262,330,392,349),(175,208,262,233),(165,196,247,220),(208,247,311,294),(233,277,349,311),(185,233,277,247),(247,311,370,330),(262,294,392,349),(220,277,330,294),(165,208,247,233),(233,294,349,330),(196,247,294,262),(208,262,311,277)]
for n,s in zip('torte krone pokal eis teddy bild schoko ballon diamant gitarre ball geschenk buch blume fisch kaktus'.split(),S):
    D=8;o=buf(D);x=tt(D);o[:len(x)]+=(np.sin(6.283*s[0]/4*x)+.5*np.sin(6.283*s[0]*3/8*x))*.10*(1+.3*np.sin(6.283*x/2))
    for k in range(32): add(o,pluck(s[[0,2,1,3][k%4]]*(.5 if (k//8)%2 else 1),.28),k*.25,.15 if k%2==0 else .09);add(o,hat(.03),k*.25+.125,.10)
    for k in range(8): add(o,pluck(1760,.06),k,.06);add(o,thud(58,.2),k,.4)
    out('di_'+n,wrap(o,D),D)
