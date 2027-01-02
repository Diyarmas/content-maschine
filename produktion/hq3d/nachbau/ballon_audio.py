# „Du landest immer hier“ (ballon): nur Musik + Effekte, 27 s = 54 Schlaege, Schleife
import os,sys,re;HN=os.path.dirname(os.path.abspath(__file__));_s=open(HN+'/code_audio.py').read().split("for v in A[1].split(',')")[0].replace("LG='de","A=A+['1'];LG='de");exec(_s)
DU=27;N=DU*SR;fx=np.zeros(N);mu=np.zeros(N)
def add(x,t,g=1.,z=None):
    z=fx if z is None else z;i=int(t*SR);a=x[:max(0,N-i)];z[i:i+len(a)]+=a*g;b=x[max(0,N-i):];z[:len(b)]+=b*g
B=.5;W4=(0,5,7,3)
for k in range(54):
    t=k*B;w=W4[(k//4)%4];still=18<=t<19
    if still: continue
    x=tt(.22);add(np.sin(6.283*np.cumsum(48+86*np.exp(-30*x))/SR)*np.exp(-11*x),t,.28 if k%2==0 else .1,mu);x=tt(.34);add(np.sin(6.283*98*2**(w/12)*x)*np.exp(-5*x)*np.minimum(1,x*200),t,.2,mu)
    for j in range(2):add(pluck(493.9*2**((w+(0,4,7,12,9,7,4,2)[(k*2+j)%8])/12),.3),t+j*B/2,.13,mu)
    add(nzb(.04)*np.exp(-80*tt(.04)),t+B/2,.05,mu)
for t,f in((0,784),(3.6,880),(6.2,988),(10.2,1109),(14,1245)):
    add(whoosh(.35,1400),t,.35);add(pluck(f,.5),t+.08,.34);add(pluck(f*1.5,.5),t+.14,.22)
# Stopp: Schlag, dann Spannung bis zum Platzen
x=tt(.5);add(np.sin(6.283*(60*x+50*(1-np.exp(-12*x))/12))*np.exp(-6*x),17.6,.8);x=tt(1.3);add(np.sin(6.283*np.cumsum(180+420*(x/1.3)**2)/SR)*(x/1.3)**1.5*.5+nzb(1.3)*(x/1.3)**2*.25,17.75,.42)
rs=np.random.RandomState(3)
for k in range(41):
    t=19+1.25*(k/40)**.8;x=tt(.09);f=300+rs.rand()*500;add(nzb(.09)*np.exp(-75*x)*.9+np.sin(6.283*(f*x-f*1.5*x*x))*np.exp(-45*x)*.7,t,.3+.12*rs.rand())
add(whoosh(.6,1200),20.2,.5)
for i,f in enumerate((523.3,659.3,784,1046.5,1318.5)):add(pluck(f,1.),20.75+i*.07,.34)
x=tt(.7);add(np.sin(6.283*(58*x+60*(1-np.exp(-13*x))/13))*np.exp(-5*x),20.72,.7)
for k in range(14):x=tt(.12);add(np.sin(6.283*(260*x+900*x*x))*np.exp(-22*x),23.55+k*.055,.16)
add(pluck(988,.5),23.45,.34);add(pluck(1318.5,.5),24.5,.3)
m=np.tanh((fx+mu)*1.05);m=m/np.abs(m).max()*.85
for l in LG:sf.write(W+f'ballon_1_{l}.wav',m,SR)
k=SR//4;print('leiseste Viertelsekunde',min(np.abs(m[i:i+k]).max() for i in range(0,N-k,k)).round(3))
