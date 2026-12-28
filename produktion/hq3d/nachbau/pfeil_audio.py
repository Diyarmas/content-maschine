# pfeil_audio.py : eigene Musik im gemessenen Takt (Schlag alle 1,25 s, Treffer 7,0 und Glocke 10,6), stumm = keine Sprache. python3 pfeil_audio.py <v,…>
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))+'/..');from lib import *
D=13.0;N=int(D*SR);TN={'1':(49,98,147,196,233),'2':(55,110,165,220,262),'3':(44,87,131,175,208),'4':(52,104,156,208,247)}
def bass(f,d): x=tt(d);return np.tanh(1.8*np.sin(6.283*f*x))*np.exp(-2.6*x)*np.minimum(1,x*200)
for v in sys.argv[1].split(','):
    q=TN[v];fx=np.zeros(N)
    def add(x,t,g=1.): i=int(t*SR);x=x[:max(0,N-i)];fx[i:i+len(x)]+=x*g
    x=np.arange(N)/SR;pad=sum(np.sin(6.283*f*2*x+k)*(1+.3*np.sin(6.283*.4*x+k)) for k,f in enumerate(q[1:4]))/3;fx+=.055*pad*np.minimum(1,x*4)*np.minimum(1,(D-x)*3)
    for k in range(11):
        t=k*1.25;add(thud(62,.34),t,1.1);add(bass(q[0] if k%2==0 else q[0]*1.19,1.2),t,.62);add(pluck(q[4 if k%2 else 3]*2,.6),t+.02,.2)
        for j in (1,2,3): add(pluck(q[[0,3,2,4][(j+k)%4]]*2,.25),t+j*.3125,.13);h=tt(.05);add(rg.standard_normal(len(h))*np.exp(-90*h),t+j*.3125,.07)
    add(thud(80,.4),6.98,1.2);add(whoosh(.5,1400),6.6,.35)
    for t,f in ((7.12,520),(8.6,520),(9.6,620)): add(pluck(f,.3),t,.3)
    for k in range(7): add(pluck(880,.06),7.12+k*.5,.09)
    for k,f in enumerate((784,988,1175)): add(bell(f,1.2),10.6+k*.06,.24)
    for l in ('de','en','es','pt','fr'): finish(f'pfeil_{v}_{l}',np.zeros(N),fx.copy(),D)
    print(v,'ok')
