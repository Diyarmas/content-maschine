# frage3_audio.py <schluessel> : Ton der Kurz-Fangfrage + kleine Szene-Geraeusche -> <k>3_x_<l>.wav
import sys,numpy as np,json
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
W='/home/claude/hq/w/';rng=np.random.default_rng(5)
for k in sys.argv[1:]:
    for l in ['de','en','es','pt','fr']:
        Z=json.load(open(f'{W}gesch_f_{k}_{l}.json'));sr,x=wavfile.read(f'{W}gesch_f_{k}_{l}.wav');x=x.astype(np.float32)/(32768 if x.dtype==np.int16 else 1)
        if x.ndim==1:x=np.stack([x,x],1)
        n=len(x);t=np.arange(n)/sr;lo=Z['loes'];fx=np.zeros(n);f=lambda s,a,b:sosfilt(butter(2,[a,b],'band',fs=sr,output='sos'),s)
        def put(a,s):
            i=int(a*sr);m=min(len(s),n-i)
            if m>0 and i>=0: fx[i:i+m]+=s[:m]
        u=lambda d:np.arange(int(d*sr))/sr
        def ton(a,fr,d,g,dec): v=u(d);put(a,np.sin(2*np.pi*fr*v)*np.exp(-v*dec)*g)
        def ger(a,lo_,hi,d,g,dec): v=u(d);put(a,f(rng.standard_normal(len(v)),lo_,hi)*np.exp(-v*dec)*g)
        if k=='kilo':
            q=.3
            while q<lo:
                for a in (2850,3720,5210): ton(q,a*rng.uniform(.98,1.02),.5,.010,11)
                q+=rng.uniform(.45,.9)
            for i in range(5): ton(lo+.1+i*.25,3100+i*90,.6,.014*(.7**i),9)
        if k=='tuch':
            fx+=f(rng.standard_normal(n),500,3800)*.010*(t<lo);q=.2
            while q<Z['end']-.2: ton(q,rng.uniform(900,1700),.12,.022,40);q+=rng.uniform(.18,.4)
        if k=='schwamm':
            q=.2
            while q<Z['end']-.2: ton(q,rng.uniform(800,1500),.12,.024,38);q+=rng.uniform(.2,.45)
            ger(lo+.25,400,3000,.7,.05,4)
        if k=='kamm':
            for j in range(26): ton(.15+j*.045,900+j*40,.10,.020,60)
            for j in range(22): ton(lo+.25+j*.04,1000+j*45,.10,.020,60)
        if k=='holz':
            ger(.05,1500,8000,.5,.10,7);ger(lo+.15,1500,8000,.7,.14,5);fx+=f(rng.standard_normal(n),200,1200)*.008*(t>lo+.3)
        if k=='zug':
            v=np.where(t<lo,1,1);ph=2*np.pi*np.cumsum(92+18*np.sin(2*np.pi*.12*t))/sr;fx+=(np.sin(ph)+.5*np.sin(2*ph)+.25*np.sin(5*ph))*.014+f(rng.standard_normal(n),200,2200)*.014
            q=.1
            while q<Z['end']-.3: ger(q,120,900,.12,.07,40);ger(q+.13,120,900,.12,.05,40);q+=.72
        if k in('karte','kamm','schwamm','tuch','alter','schnupfen'):
            ger(lo,250,2600,.75,.16,3.6)
            for b in(.05,1.7,3.6,5.2):
                if b<lo-.6: ger(b,90,500,.16,.10,16);ger(b+.13,90,500,.14,.06,18)
        if k=='alter':
            for j in range(12): ger(lo+.55+j*.045,900,5000,.10,.045,30);ton(lo+.6+j*.06,784*2**([0,4,7,12][j%4]/12),.5,.018,8)
        if k=='schnupfen': ger(lo+.35,1500,7000,.5,.06,7);ton(lo+1.0,2100,.14,.03,14);ton(lo+1.2,2100,.14,.03,14)
        if k=='hand':
            q=.2
            while q<lo: ton(q,2650*rng.uniform(.97,1.03),.35,.018,14);q+=.42
        if k=='apfel':
            for j in range(3): ger(.05+j*.16,90,700,.18,.12,24)
            for j in range(2): ger(lo+.25+j*.3,300,2500,.25,.05,12)
        y=x*.97+fx[:,None];y=np.tanh(y*1.02)/1.02;pk=np.abs(y).max();y=y/pk*.96 if pk>.96 else y
        wavfile.write(f'{W}{k}3_x_{l}.wav',sr,(y*32767).astype(np.int16))
    print(k,'ok')
