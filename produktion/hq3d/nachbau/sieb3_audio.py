# sieb3_audio.py: Stimme+Musik aus gesch_sieb_<l>.wav plus Raum: Wasser rieselt aus, Schritte im Saal, Fackeln, Gefrieren, Truhe -> sieb3_x_<l>.wav
import numpy as np,json
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
W='/home/claude/hq/w/';rng=np.random.default_rng(11)
for l in ['de','en','es','pt','fr']:
    Z=json.load(open(f'{W}gesch_sieb_{l}.json'));sr,x=wavfile.read(f'{W}gesch_sieb_{l}.wav');x=x.astype(np.float32)/(32768 if x.dtype==np.int16 else 1)
    if x.ndim==1:x=np.stack([x,x],1)
    n=len(x);t=np.arange(n)/sr;ns=lambda:rng.standard_normal(n);f=lambda s,lo,hi:sosfilt(butter(3,[lo,hi],'band',fs=sr,output='sos'),s);lo=Z['loes'];fx=np.zeros(n)
    st=np.clip(1-.85*(t/13.5)**.8,.12,1)*(t<lo)*np.clip((lo-t)/.12,0,1);fx+=f(ns(),900,6500)*.030*st*(1+.35*np.sin(2*np.pi*7.3*t+2*np.sin(2.1*t)))
    def put(a,s):
        i=int(a*sr);k=min(len(s),n-i)
        if k>0 and i>=0: fx[i:i+k]+=s[:k]
    for q in np.sort(rng.uniform(0,lo,int(lo*17))):
        m=int(.09*sr);u=np.arange(m)/sr;a=rng.uniform(700,1900);put(q,np.sin(2*np.pi*(a*u+a*2.2*u*u))*np.exp(-u*48)*rng.uniform(.006,.022)*np.interp(q,t[::4410],np.clip(1-.8*(t[::4410]/13.5),.2,1)))
    k=.302
    while k<Z['end']-.3:
        m=int(.35*sr);u=np.arange(m)/sr;put(k,(np.sin(2*np.pi*72*u)*np.exp(-u*26)*.11+sosfilt(butter(2,[300,1500],'band',fs=sr,output='sos'),rng.standard_normal(m))*np.exp(-u*38)*.05));k+=np.pi/5.2
    fx+=f(ns()*(rng.random(n)>.9985)*9,500,5000)*.05
    m=int(1.1*sr);u=np.arange(m)/sr;put(lo,sosfilt(butter(2,[3500,11000],'band',fs=sr,output='sos'),rng.standard_normal(m))*np.exp(-u*7)*.07);[put(lo+.05*i+.02,np.sin(2*np.pi*a*u)*np.exp(-u*6)*.028) for i,a in enumerate((2093,2637,3136,4186,5274))]
    m=int(1.0*sr);u=np.arange(m)/sr;ph=np.cumsum(95+70*u+18*np.sin(2*np.pi*9*u))/sr*2*np.pi;put(lo+.5,np.sign(np.sin(ph))*np.sin(np.pi*np.clip(u,0,1))**2*.018);[put(lo+1.0+.07*i,np.sin(2*np.pi*a*u)*np.exp(-u*4.2)*.035) for i,a in enumerate((784,988,1175,1568,1976))]
    y=x*.97+fx[:,None];y=np.tanh(y*1.02)/1.02;pk=np.abs(y).max();y=y/pk*.96 if pk>.96 else y
    wavfile.write(f'{W}sieb3_x_{l}.wav',sr,(y*32767).astype(np.int16));print(l,round(n/sr,2),Z,round(float(pk),2))
