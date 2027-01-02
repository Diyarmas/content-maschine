# „Wer hat mein Handy durchsucht?“ (handyspion): nur Musik + Effekte, kein Sprecher. 6 s = 12 Schlaege, laeuft als Schleife durch
import os,sys;HN=os.path.dirname(os.path.abspath(__file__));_s=open(HN+'/code_audio.py').read().split("for v in A[1].split(',')")[0].replace("LG='de","A=A+['1'];LG='de");exec(_s)
N=6*SR;fx=np.zeros(N)
def add(x,t,g=1.):
    i=int(t*SR);
    for k,q in((i,x[:max(0,N-i)]),(0,x[max(0,N-i):])): fx[k:k+len(q)]+=q[:N-k]*g   # Ausklang laeuft in den Anfang
M=(0,3,7,10,7,3,8,7);B=.5
for k in range(12):
    t=k*B;w=(0,5,3)[k//4];x=tt(.22);add(np.sin(6.283*np.cumsum(50+90*np.exp(-30*x))/SR)*np.exp(-11*x),t,.3 if k%2==0 else .14);x=tt(.3);add(np.sin(6.283*110*2**(w/12)*x)*np.exp(-6*x)*np.minimum(1,x*200),t,.2)
    for j in range(2): add(pluck(523.25*2**((w+M[(k*2+j)%8])/12),.26),t+j*B/2,.13);
    add(nzb(.05)*np.exp(-70*tt(.05)),t+B/2,.06)
# Gleiten: bei jedem Umkehrpunkt ein Woosh; Treffer 1,9 s und 4,9 s: Klick + heller Glockenton
for t in(.02,1.1,2.6,4.1,5.6): add(whoosh(.42,900),t,.42)
for t in(1.9,4.9):
    add(whoosh(.3,1800),t-.27,.5);x=tt(.09);add(nzb(.05)*np.exp(-80*tt(.05)),t-.03,.5)
    for i,f in enumerate((1046.5,1568,2093)): add(pluck(f,.55),t-.03+i*.035,.34)
    x=tt(.35);add(np.sin(6.283*(70*x+60*(1-np.exp(-14*x))/14))*np.exp(-9*x),t-.03,.6)
m=np.tanh(fx*1.05)
for l in LG: sf.write(W+f'handyspion_1_{l}.wav',m/np.abs(m).max()*.85,SR)
