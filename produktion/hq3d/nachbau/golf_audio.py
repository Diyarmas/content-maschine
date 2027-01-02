# „Von welcher Fahne kam der Golfball?“ (golf): nur froehliche Musik wie in der Vorlage (keine Ballgeraeusche, kein Sprecher). Eigene Melodie, 126 bpm, 11,4 s
import os,sys;HN=os.path.dirname(os.path.abspath(__file__));_s=open(HN+'/code_audio.py').read().split("for v in A[1].split(',')")[0].replace("LG='de","A=A+['1'];LG='de");exec(_s)
D=11.4;N=int(D*SR);m=np.zeros(N)
def add(x,t,g=1.):
    i=int(t*SR);x=x[:max(0,N-i)];m[i:i+len(x)]+=x*g
B=D/24;f=lambda n:440*2**((n-69)/12)
CH=[(48,(64,67,72)),(55,(62,67,71)),(57,(64,69,72)),(53,(65,69,72)),(55,(62,67,71)),(48,(64,67,72))]   # C G Am F G C, je 4 Schlaege
MEL=[(0,76),(.5,79),(1,84),(2,79),(2.5,76),(3,79), (4,74),(4.5,79),(5,83),(6,79),(7,74), (8,76),(8.5,81),(9,84),(10,83),(10.5,81),(11,76), (12,77),(12.5,81),(13,84),(14,86),(14.5,84),(15,81), (16,79),(16.5,83),(17,86),(18,83),(19,79), (20,84),(20.5,79),(21,76),(22,79),(23,84)]
def pfeif(n,d):  # weiche Pfeifstimme
    x=tt(d);v=1+.006*np.sin(6.283*5.5*x)*np.minimum(1,x*6);p=6.283*np.cumsum(f(n)*v)/SR;return (np.sin(p)+.12*np.sin(2*p))*np.minimum(1,x*40)*np.minimum(1,(d-x)*18).clip(0)
for k,(b,c) in enumerate(CH):
    for s in range(4):
        t=(k*4+s)*B;x=tt(.3);add(np.sin(6.283*f(b if s%2==0 else b+7 if s==2 else b-5)*x)*np.exp(-7*x)*np.minimum(1,x*150),t,.34 if s%2==0 else .2)
        for j,g in((0,.10 if s%2==0 else .2),(.5,.15)):
            for i,n in enumerate(c if j==0 else c[::-1]): add(pluck(f(n),.34),t+j*B+i*.012,g)
        if s%2==0: x=tt(.16);add(np.sin(6.283*np.cumsum(52+80*np.exp(-34*x))/SR)*np.exp(-15*x),t,.42)
        else: add(nzb(.07)*np.exp(-48*tt(.07)),t,.05)
        add(nzb(.03)*np.exp(-110*tt(.03)),t+B/2,.045)
for i,(q,n) in enumerate(MEL):
    nx=MEL[i+1][0] if i+1<len(MEL) else 24;add(pfeif(n,(nx-q)*B*.92),q*B,.17);add(pluck(f(n),.4),q*B,.16)
m=np.tanh(m*1.1);m[-int(.12*SR):]*=np.linspace(1,0,int(.12*SR));m=m/np.abs(m).max()*.74
for l in LG: sf.write(W+f'golf_1_{l}.wav',m,SR)
