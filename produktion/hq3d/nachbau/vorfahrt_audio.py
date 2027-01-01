# „Wer faehrt zuerst?“ (vorfahrt): Strassenatmosphaere, ruhige Musik, Countdown-Ticken, kein Sprecher
import os,sys;HN=os.path.dirname(os.path.abspath(__file__));_s=open(HN+'/code_audio.py').read().split("for v in A[1].split(',')")[0].replace("LG='de","A=A+['1'];LG='de");exec(_s)
N=9*SR;fx=np.zeros(N)
def add(x,t,g=1.):
    i=int(t*SR)
    if i<0: x=x[-i:];i=0
    x=x[:max(0,N-i)];fx[i:i+len(x)]+=x*g
atm=tief(nzb(9.2),60)[:N];add(atm/np.abs(atm).max(),0,.16)
B=.5625
for k in range(16):
    t=k*B;w=(0,0,-4,-2)[k//4];x=tt(.24);add(np.sin(6.283*np.cumsum(46+80*np.exp(-28*x))/SR)*np.exp(-10*x),t,.24);x=tt(.5);add(np.sin(6.283*98*2**(w/12)*x)*np.exp(-5*x)*np.minimum(1,x*200),t,.17)
    for j,h in enumerate((0,7,12)): add(pluck(392*2**((w+h)/12),.28),t+j*B/3,.085)
def wagen(t,d,f,g):  # Vorbeifahrt: gefiltertes Rauschen + Motorton, wird langsamer
    x=tt(d);u=np.minimum(1,x*4)*np.exp(-2.2*x);add(tief(nzb(d),14)[:len(x)]*u,t,g*1.6);add(np.tanh(2*np.sin(6.283*np.cumsum(f*(1.5-.6*x/d))/SR))*u,t,g*.35)
wagen(.9,1.3,92,.55);wagen(1.3,1.6,58,.5)
for q in(0,.17):  # Strassenbahn-Klingel
    x=tt(.5);add((np.sin(6.283*1480*x)+.5*np.sin(6.283*2960*x)+.3*np.sin(6.283*4010*x))*np.exp(-9*x),1.95+q,.17)
CD=6.5/7
for i in range(7):
    for q,g,f in((0,.8,1900),(CD/2,.45,1350)): x=tt(.05);add(np.sin(6.283*f*x)*np.exp(-95*x)+.5*nzb(.05)[:len(x)]*np.exp(-190*x),i*CD+q,g*(1 if i>3 else .8))
for j,f in enumerate((784,988,1318)): add(pluck(f,.6),6.5+j*.07,.34)
m=np.tanh(fx*1.05);m[-1500:]*=np.linspace(1,0,1500)
for l in LG: sf.write(W+f'vorfahrt_1_{l}.wav',m/np.abs(m).max()*.85,SR)
