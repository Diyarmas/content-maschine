# rakete_ton.py <aus.wav> : eigener Ton zur Bausteinrakete: Klick je Teil (Tonhoehe steigt), leiser Fallwind, Tieftonpuls, Zuendung bei 7,80
import numpy as np,json,wave,sys,os
sr=48000;D=8.4;n=int(sr*D);L=np.zeros(n);R=np.zeros(n);rn=np.random.default_rng(4)
Z=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'rakete_zeiten.json')))
def add(x,t,g=1,p=0):
    i=int(t*sr);k0=max(0,-i);i=max(0,i);x=x[k0:k0+max(0,n-i)];L[i:i+len(x)]+=x*g*np.sqrt((1-p)/2)*1.4;R[i:i+len(x)]+=x*g*np.sqrt((1+p)/2)*1.4
def bp(x,f,q=3):  # einfacher Bandpass (Biquad)
    w=2*np.pi*f/sr;a=np.sin(w)/(2*q);b0,b2,a0,a1,a2=a,-a,1+a,-2*np.cos(w),1-a;y=np.zeros_like(x);x1=x2=y1=y2=0
    for i,v in enumerate(x):
        o=(b0*v+b2*x2-a1*y1-a2*y2)/a0;x2,x1=x1,v;y2,y1=y1,o;y[i]=o
    return y
def klick(f,sw=1.):  # Kunststoff rastet ein: zwei kurze Knacke + hohler Koerper
    m=int(.11*sr);t=np.arange(m)/sr;x=np.zeros(m);ns=rn.standard_normal(m)
    x+=bp(ns*np.exp(-t*900),3600+rn.uniform(-500,700),1.6)*2.6;s=int(.011*sr);u=np.zeros(m);u[s:]=(rn.standard_normal(m)*np.exp(-t*600))[:m-s];x+=bp(u,2300,1.6)*2.2
    x+=np.sin(2*np.pi*f*t)*np.exp(-t*75)*.5+np.sin(2*np.pi*f*2.71*t)*np.exp(-t*130)*.22;x+=np.sin(2*np.pi*(95+60*np.exp(-t*60))*t)*np.exp(-t*42)*.55*sw;return x
SK=[0,2,4,7,9,12,14,16,19,21,24]
for i,(t,a) in enumerate(sorted(Z)):
    u=t/7.8;f=196*2**((SK[min(10,int(u*10.9))]+(i%2)*(0 if t<4 else 5))/12);g=.46-.12*u
    if a=='z':continue
    pan=.45 if 6.1<t<7 and a!='p' else (-.25 if i%4 in(1,2) else .2)*min(1,.4+u)
    add(klick(f,1.9 if a=='p' else 1),t-.004,g*(1.45 if a=='p' else 1),pan)
    if t<3.3 or a=='p':
        m=int(.24*sr);tt=np.arange(m)/m;add(bp(rn.standard_normal(m)*tt**2.2,900,.9),t-.24,.10,pan)
# Puls unter dem Aufbau, wird schneller
t=0.;
while t<7.6:
    m=int(.16*sr);tt=np.arange(m)/sr;add(np.sin(2*np.pi*(52+38*np.exp(-tt*45))*tt)*np.exp(-tt*22),t,.40);t+=.5*(.30**(t/7.6))
# Anlauf 5,0-7,8
m=int(2.8*sr);tt=np.arange(m)/sr;u=tt/2.8;ph=2*np.pi*np.cumsum(110*2**(u*2.0))/sr;add((np.sin(ph)+.4*np.sin(2*ph)+.2*np.sin(3*ph))*u**2.4*np.minimum(1,(2.8-tt)*60),5.0,.13)
ns=rn.standard_normal(m);add(np.diff(ns,prepend=0)*u**3.2*np.minimum(1,(2.8-tt)*60),5.0,.07)
# Ziel: Akkord + Einrasten + Zuendung
m=int(.6*sr);tt=np.arange(m)/sr;add(klick(392,2.2),7.796,.75)
for k,f in enumerate([392,493.9,587.3,784,1174.7]):add(np.sin(2*np.pi*f*tt+.3*np.sin(2*np.pi*f*2*tt)*np.exp(-tt*9))*np.exp(-tt*(4.2+k))*(1-np.exp(-tt*900)),7.80,.17/(1+k*.25),(-1)**k*.3)
nn=np.cumsum(rn.standard_normal(m));nn-=np.convolve(nn,np.ones(900)/900,'same');nn/=abs(nn).max();add(nn*np.exp(-tt*4.5)*np.minimum(1,tt*40),7.80,.42)
x=np.stack([L,R],1);e=int(.10*sr);x[-e:]*=np.linspace(1,0,e)[:,None];x=np.tanh(x*1.25);x*=.89/abs(x).max()
w=wave.open(sys.argv[1],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((x*32767).astype('<i2').tobytes())
