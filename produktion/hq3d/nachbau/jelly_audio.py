import sys;sys.argv=['x','none'];exec(open(__file__.replace('jelly_audio','nb_audio')).read().split("if w=='1':")[0])
D=14.4;o=buf(D);ST=[1.2,3.1,4.8,6.3,7.5,9.1,10.3];q=np.random.default_rng(2)
def quetsch(d=.34,f=210):
    x=tt(d);ph=6.283*np.cumsum(f*(1+1.6*np.exp(-x*9))*(1+.10*np.sin(6.283*17*x)))/SR;n=lp(rg.standard_normal(len(x)),1500);return (np.sin(ph)*.7+np.sin(ph*2.01)*.25)*np.exp(-x*8)+n*np.exp(-x*12)*.35
def boing(): x=tt(.5);return np.sin(6.283*np.cumsum(240+130*np.sin(6.283*9*x)*np.exp(-x*5))/SR)*np.exp(-x*7)*.5
t=0;k=0
while t<D-.2: add(o,pluck([98,147,196,147,117,175,233,175][k%8],.3),t,.17);(k%2) and add(o,hat(.03),t,.07);k+=1;t+=.24
for i,a in enumerate(ST):
    add(o,whoosh(.55,700+120*i),a-.55,.28);add(o,thud(70+6*i,.2),a,.75);add(o,quetsch(.34,190+22*i),a+.01,.42);add(o,bell(2100+130*i,.18),a,.12);add(o,boing(),a+.16,.22 if i<5 else .1);add(o,bell(392*2**(i*2/12),.5),a+.05,.2)
for i,f in enumerate((392,494,587,784,988)): add(o,bell(f,1.5),10.95+i*.06,.32)
add(o,thud(55,.5),10.95,.8)
for i in range(4): add(o,pluck(700-110*i,.1),12.98+.28*i,.25)
out('je',o,D)
