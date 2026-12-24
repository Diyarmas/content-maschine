import sys;sys.argv=['x','none'];exec(open(__file__.replace('stau_audio','nb_audio')).read().split("if w=='1':")[0])
D=19;o=buf(D);tune(o,0,15,.22,.13,(330,392,494,392,294,392,440,392,330,415,494,415,294,370,440,370),(82,98,73,87))
def hupe(f,d): x=tt(d);return (np.sin(6.283*f*x)+.7*np.sin(6.283*f*1.26*x)+.3*np.sin(6.283*2*f*x))*np.minimum(1,x*60)*np.minimum(1,(d-x)*30)*.35
r=np.random.default_rng(3)
for i,t in enumerate((7.9,9.3,10.2,11.1,11.7,12.6,13.0,13.7,14.3)): add(o,hupe(390+r.integers(-3,4)*22,.12+.1*r.random()),t,.12+.015*i)
add(o,whoosh(.5,1100),0,.4);add(o,whoosh(.5,900),14.8,.5);add(o,thud(70,.4),15,.7)
for i,f in enumerate((523,659,784,1047)): add(o,bell(f,1.2),15.3+i*.07,.3)
tune(o,16,18.8,.22,.12);out('stau',o,D)
