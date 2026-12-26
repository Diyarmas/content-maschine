# Ton fuer die Vorlagen 28-38 (26.12.). python3 n28_audio.py <seite> [l …]
import sys,json,os,subprocess;H0=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H0+'/..');from lib import *
def st(l,n): 
    r=subprocess.run(['ffmpeg','-v','error','-i',f'{H0}/../../stimmen_bib/{l}/serie/{n}.flac','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout;return lev(trim(np.frombuffer(r,np.float32).copy()))
def add(b,x,t,g=1.):
    i=int(t*SR);x=x[:max(0,len(b)-i)];b[i:i+len(x)]+=x*g;return t+len(x)/SR
def wadd(b,x,t,g,D):  # Loop: ueber das Ende hinaus vorn wieder rein
    n=int(D*SR);i=int(t*SR)%n
    for k in range(0,len(x),n): pass
    idx=(i+np.arange(len(x)))%n;np.add.at(b,idx,x*g)
def jahr27(l):
    F=243;D=F/30;v=np.zeros(int(D*SR));fx=v.copy();hs=[];f=14
    for n in (30,31,30,30,31,30,30,31): hs.append(f/30);f+=n
    add(v,st(l,'v37_0'),.12)
    B=D/16;ch=[(196,247,294,392),(165,196,247,330),(131,165,196,262),(147,185,220,294)]
    for i in range(16):
        c=ch[i//4];wadd(fx,thud(58,.2),i*B,.5,D);wadd(fx,pluck(c[0]/2,.45),i*B,.32,D)
        for k in range(2): wadd(fx,pluck(c[[1,3,2,3][(2*i+k)%4]]*2,.3),i*B+k*B/2,.13,D)
        wadd(fx,rg.standard_normal(1500)*np.exp(-np.arange(1500)/260),i*B+B/2,.05,D)
    for i,h in enumerate(hs):
        wadd(fx,whoosh(.5,700),h-.42,.18,D)
        for k,q in enumerate((784,988,1175,1568)): wadd(fx,bell(q,.7),h+k*.025,.12,D)
        b=tt(.9);n=np.convolve(rg.standard_normal(len(b)),np.ones(24)/24,'same');wadd(fx,n*np.exp(-5*b),h,.55,D);wadd(fx,thud(48,.45),h,.8,D)
        for k in range(14): wadd(fx,rg.standard_normal(260)*np.exp(-np.arange(260)/60),h+.15+rg.random()*.55,.10,D)
    finish('jahr27_'+l,v,fx,D)
def gitter(l,art):
    for v in '1234':
        J=json.load(open(W+f'{art}_{v}.json'));D=453/30;vo=np.zeros(int(D*SR));fx=vo.copy();add(vo,st(l,'v35_0' if art=='blase' else 'v38_0'),.12)
        R0=[196,220,174.6,233][int(v)-1];sc=[1,9/8,5/4,3/2,5/3,2,9/4,5/2,3];B=D/32
        for i in range(32): c=R0*[1,.75,.8409,.667][(i//4)%4];wadd(fx,pluck(c/2,.6),i*B,.26,D);wadd(fx,pluck(c*[1,1.5,2,1.5][i%4],.3),i*B+B/2,.09,D);wadd(fx,thud(60,.14),i*B,.22,D)
        for p,c in J['pops']:
            f=R0*2*sc[c%9]
            if art=='blase': x=tt(.09);wadd(fx,np.sin(6.283*np.cumsum(f*(1+1.6*x/.09))/SR)*np.exp(-28*x)+.3*rg.standard_normal(len(x))*np.exp(-160*x),p/30,.24,D)
            else: wadd(fx,bell(f*2,.35),p/30,.085,D)
        finish(f'{art}_{v}_{l}',vo,fx,D)
blase=lambda l:gitter(l,'blase');balken=lambda l:gitter(l,'balken')
def springer(l):
    for v in '123':
        J=json.load(open(W+f'springer_{v}.json'));D=8.;vo=np.zeros(int(D*SR));fx=vo.copy();add(vo,st(l,'v32_0'),.12)
        R0=[146.8,164.8,130.8][int(v)-1];B=.5
        for i in range(16): c=R0*[1,1.189,.8909,.75][i//4];wadd(fx,pluck(c,.6),i*B,.3,D);wadd(fx,pluck(c*[2,3,2.378,3][i%4],.3),i*B+B/2,.12,D);wadd(fx,thud(62,.16),i*B,.32,D)
        for z in J['z']:
            for k in range(8):
                x=tt(.035);wadd(fx,np.sin(6.283*(700+37*(z['o']%9))*x)*np.exp(-120*x),((k*30+z['o']+13)%240)/30,.06,D)
        finish(f'springer_{v}_{l}',vo,fx,D)
def mat(m,k=0):
    if m=='H': x=tt(.22);return 1.1*(np.sin(6.283*430*x)*np.exp(-38*x)+.8*np.sin(6.283*1010*x)*np.exp(-60*x)+.5*np.sin(6.283*1730*x)*np.exp(-90*x)+.35*rg.standard_normal(len(x))*np.exp(-220*x))
    if m=='M': x=tt(1.0);return .55*sum(a*np.sin(6.283*f*x)*np.exp(-d*x) for f,a,d in((1480,1,4.2),(2390,.8,5),(3870,.6,7),(5300,.35,10)))+.2*np.exp(-300*x)*rg.standard_normal(len(x))
    x=tt(.75);n=rg.standard_normal(len(x));hp=n-np.convolve(n,np.ones(9)/9,'same');y=.9*np.sin(6.283*np.cumsum(330+900*np.minimum(1,x/.11)**2)/SR)*np.exp(-17*x)*(x<.4)+.55*hp*np.minimum(1,x/.012)*np.exp(-7*x)
    for t0,f in((.16,760),(.25,1050),(.33,880)): q=tt(.07);i=int(t0*SR);y[i:i+len(q)]+=.42*np.sin(6.283*np.cumsum(f*(1+.9*q/.07))/SR)*np.exp(-45*q)
    return y
def bahn(l):
    for v,folge in {'1':'MWH','2':'HMW','3':'WMH'}.items():
        D=352/30;R=D/2;vo=np.zeros(int(D*SR));fx=vo.copy();e=add(vo,st(l,'v30_0'),.08);assert e<3.3,e
        for r in range(2):
            for k,h in enumerate((101,130,159)): add(fx,mat(folge[k]),r*R+h/30,.62)
            for a,b in ((40/30,92/30),(113/30,121/30),(142/30,150/30)):  # leises Rollen
                n=int((b-a)*SR);y=np.convolve(rg.standard_normal(n),np.ones(30)/30,'same')*np.sin(np.linspace(0,np.pi,n));add(fx,y,r*R+a,.10)
        finish(f'bahn_{v}_{l}',vo,fx,D)
def gemaelde(l):
    for v in '12':
        D=12.;vo=np.zeros(int(D*SR));fx=vo.copy();add(vo,st(l,'v36_0'),.12);B=.75;R0={'1':110,'2':98}[v]
        ch=[(2,2.378,3,3.564),(1.782,2.245,2.67,3.564),(1.587,2,2.378,3.175),(1.888,2.245,2.83,3.775)]
        for i in range(16):
            c=ch[(i//2)%4];add(fx,pluck(R0*c[0]/2,.7),i*B,.30)
            for k in range(3): add(fx,pluck(R0*c[[0,2,3][k]]*2,.4),i*B+k*B/3,.10+.02*(k==0))
            add(fx,rg.standard_normal(700)*np.exp(-np.arange(700)/120),i*B+B/2,.10)
        x=tt(D);pad=sum(np.sin(6.283*R0*f*x+f) for f in(1,1.189,1.498))*(.5+.5*np.sin(6.283*x/6))*.018;fx+=pad[:len(fx)]
        for t in np.arange(.5,11.5,1.55): add(fx,whoosh(1.3,420),t,.10)
        for k,f in enumerate((R0*4,R0*4.757,R0*5.993)): add(fx,bell(f,1.2),9.75+k*.09,.14)
        finish(f'gemaelde_{v}_{l}',vo,fx,D)
if __name__=='__main__':
    for l in sys.argv[2:] or 'de en es pt fr'.split(): globals()[sys.argv[1]](l);print(sys.argv[1],l)
