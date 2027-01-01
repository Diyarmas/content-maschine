# „Erraetst du die Zahl?“ (zahlblitz): nur Musik + Effekte, kein Sprecher. 8 s = 16 Schlaege, laeuft als Schleife durch
import os,sys;HN=os.path.dirname(os.path.abspath(__file__));_s=open(HN+'/code_audio.py').read().split("for v in A[1].split(',')")[0].replace("LG='de","A=A+['1'];LG='de");exec(_s)
N=8*SR;fx=np.zeros(N)
def add(x,t,g=1.):
    i=int(t*SR);
    for k,q in((i,x[:max(0,N-i)]),(0,x[max(0,N-i):])): fx[k:k+len(q)]+=q[:N-k]*g   # Ausklang laeuft in den Anfang
M=(0,4,7,12,7,4,9,7);B=.5
for k in range(16):
    t=k*B;w=(0,0,5,7)[k//4];x=tt(.22);add(np.sin(6.283*np.cumsum(50+90*np.exp(-30*x))/SR)*np.exp(-11*x),t,.3 if k%2==0 else .14);x=tt(.3);add(np.sin(6.283*110*2**(w/12)*x)*np.exp(-6*x)*np.minimum(1,x*200),t,.2)
    for j in range(2): add(pluck(523.25*2**((w+M[(k*2+j)%8])/12),.26),t+j*B/2,.13);
    add(nzb(.05)*np.exp(-70*tt(.05)),t+B/2,.06)
def klapp(t,g,f):
    add(nzb(.06)*np.exp(-60*tt(.06)),t,.34*g);x=tt(.1);add(np.sin(6.283*(f-f*2*x)*x)*np.exp(-28*x),t,.5*g)
for t in(1.2,4.7,6.7): klapp(t,.7,620);klapp(t+.05,.5,420)
for t in(3.2,6.1): add(whoosh(.4,1600),t-.34,.55);klapp(t,1.25,880);klapp(t+.05,1.,340);add(pluck(1568,.5),t,.3)
m=np.tanh(fx*1.05)
for l in LG: sf.write(W+f'zahlblitz_1_{l}.wav',m/np.abs(m).max()*.85,SR)
