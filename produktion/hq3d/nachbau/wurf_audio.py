# Wurf: Landeton hoeher = weiter; gleiche Weite = gleicher Ton
import sys;sys.argv=['x','none'];exec(open(__file__.replace('wurf_audio','nb_audio')).read().split("if w=='1':")[0])
D=16;o=buf(D);t=0;k=0
while t<D-.2:
    add(o,pluck([131,165,196,165][k%4],.4),t,.16)
    if k%2: add(o,hat(.03),t,.06)
    t+=.335;k+=1
for i in range(33):
    a=round(10+2.5*i);s=.12+i*.335;x=np.sin(2*np.radians(a));add(o,whoosh(.16,1200),s-.05,.10);add(o,bell(330*2**(x*1.5),.5),s+1.05*np.sin(np.radians(a)),.34);add(o,thud(120,.08),s+1.05*np.sin(np.radians(a)),.2)
for j,f in enumerate((523,659,784,1047)): add(o,bell(f,1.0),12.1+j*.09,.22)
add(o,whoosh(1.3,700),14.2,.25)
out('wu',o,D)
