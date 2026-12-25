# mitter3_audio.py: Stimme+Musik + Regen, Donner (Blitze 0.22/4.1/8.2/12.1), Uhrticken, Zeitraffer, Glockenschlag
import numpy as np,json
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
W='/home/claude/hq/w/';rng=np.random.default_rng(23)
for l in ['de','en','es','pt','fr']:
    Z=json.load(open(f'{W}gesch_mitternacht_{l}.json'));sr,x=wavfile.read(f'{W}gesch_mitternacht_{l}.wav');x=x.astype(np.float32)/(32768 if x.dtype==np.int16 else 1)
    if x.ndim==1:x=np.stack([x,x],1)
    n=len(x);t=np.arange(n)/sr;lo=Z['loes'];f=lambda s,a,b:sosfilt(butter(2,[a,b],'band',fs=sr,output='sos'),s);fx=np.zeros(n)
    re=np.where(t<lo+.1,1,np.clip(1-(t-lo-.1)/.7,0,1))
    fx+=f(rng.standard_normal(n),1200,9000)*.016*re+f(rng.standard_normal(n),180,900)*.011*re
    tr=(rng.random(n)>.9992)*rng.standard_normal(n)*6;fx+=f(tr,1500,6000)*.10*re
    def put(a,s):
        i=int(a*sr);k=min(len(s),n-i)
        if k>0 and i>=0: fx[i:i+k]+=s[:k]
    for b in (.22,4.1,8.2,12.1):
        if b<lo-.5:
            m=int(2.6*sr);u=np.arange(m)/sr;d=sosfilt(butter(2,[35,240],'band',fs=sr,output='sos'),rng.standard_normal(m))*np.exp(-u*1.7)*(1+.7*np.sin(2*np.pi*3.1*u+1));c=sosfilt(butter(2,[400,3000],'band',fs=sr,output='sos'),rng.standard_normal(m))*np.exp(-u*16);put(b+(.04 if b<1 else .25),d*.20+c*.10)
    m=int(.05*sr);u=np.arange(m)/sr
    for k in range(int(Z['end'])+1):
        if not (lo-.05<k<lo+2.3): put(k,(np.sin(2*np.pi*(2300 if k%2 else 1900)*u)*.5+rng.standard_normal(m)*.3)*np.exp(-u*150)*.075)
    q=lo+.12
    while q<lo+2.2:
        put(q,np.sin(2*np.pi*2600*u)*np.exp(-u*220)*.035);v=(q-lo-.12)/2.15;q+=.12-.085*np.sin(np.pi*min(1,v))
    m=int(2.4*sr);u=np.arange(m)/sr;put(lo+2.27,sum(np.sin(2*np.pi*a*u)*np.exp(-u*d)*g for a,d,g in((220,1.5,.075),(441,2.2,.045),(663,3,.028),(1108,4.5,.016))))
    y=x*.97+fx[:,None];y=np.tanh(y*1.02)/1.02;pk=np.abs(y).max();y=y/pk*.96 if pk>.96 else y
    wavfile.write(f'{W}mitter3_x_{l}.wav',sr,(y*32767).astype(np.int16));print(l,round(n/sr,2),Z,round(float(pk),2))
