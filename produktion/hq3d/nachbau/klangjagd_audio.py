# Takte (Periode, erster Treffer) + Ton fuer klangjagd: man hoert NUR die Treffer der gesuchten Figur, bildgenau
import sys,os,json;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))+'/..');from lib import *
def nz(d,lo,hi):
    n=int(d*SR);f=np.fft.rfft(rg.standard_normal(n));q=np.fft.rfftfreq(n,1/SR);f[(q<lo)|(q>hi)]=0;y=np.fft.irfft(f,n);return y/np.abs(y).max()
V={1:(8,[(.6,.01),(.8,.38),(.5,.25),(1.0,.12),(.75,0),(1.05,.805),(.55,.03),(.8,.2),(.95,.12),(.65,.1),(.85,.3),(.7,.58)]),
   2:(11,[(.85,.2),(.55,.1),(.9,.33),(.7,.05),(1.05,.6),(.6,.27),(.75,.31),(.95,.5),(.5,.12),(1.0,.44),(.7,.4),(.8,.02)]),
   3:(4,[(0.9, 0.79), (0.85, 0.34), (1.05, 0.85), (0.7, 0.57), (0.5, 0.15), (0.8, 0.66), (1.0, 0.3), (0.75, 0.1), (0.65, 0.19), (0.6, 0.18), (0.55, 0.1), (0.95, 0.35)]),
   4:(9,[(0.7, 0.11), (1.05, 0.64), (0.55, 0.41), (0.6, 0.4), (0.75, 0.19), (1.0, 0.59), (0.5, 0.25), (0.65, 0.14), (0.85, 0.68), (0.95, 0.23), (0.9, 0.25), (0.8, 0.5)]),
   5:(6,[(.95,.4),(.6,.22),(.75,.61),(.5,.31),(.85,.05),(.65,.47),(1.05,.2),(.7,.36),(.9,.74),(.55,.14),(1.0,.53),(.8,.09)]),
   6:(10,[(0.5, 0.21), (0.55, 0.31), (0.7, 0.57), (0.65, 0.36), (1.0, 0.75), (0.95, 0.21), (0.6, 0.33), (0.8, 0.52), (0.85, 0.48), (0.75, 0.39), (1.05, 0.26), (0.9, 0.69)]),
   7:(3,[(0.9, 0.56), (0.5, 0.4), (0.75, 0.23), (0.95, 0.3), (1.05, 0.6), (1.0, 0.6), (0.85, 0.32), (0.8, 0.06), (0.55, 0.15), (0.6, 0.02), (0.7, 0.06), (0.65, 0.11)]),
   8:(7,[(0.7, 0.14), (1.05, 0.57), (0.5, 0.34), (1.0, 0.35), (0.65, 0.35), (0.95, 0.75), (0.75, 0.23), (0.55, 0.34), (0.6, 0.45), (0.9, 0.72), (0.8, 0.7), (0.85, 0.62)])}
for v,(k,T) in V.items():
    P,p=T[k-1];json.dump(dict(loes=k,takt=T),open(f'/home/claude/hq/w/klangjagd_{v}.json','w'));DU=20 if v==1 else 21;y=np.zeros(int(DU*SR));t=p;n=0;x=tt(.16)
    H=[t0 for i,(a,b) in enumerate(T) if i!=k-1 for t0 in [sum(1 for m in range(int(20/P)) if abs(((p+m*P-b)/a+.5)%1-.5)*a<.06)/int(20/P)]]
    while t<DU-.05:
        s=np.sin(6.283*(620*x-900*x*x))*np.exp(-42*x)+.6*np.sin(6.283*1480*x)*np.exp(-70*x)+.5*np.sin(6.283*210*x)*np.exp(-30*x);s[:int(.012*SR)]+=.5*nz(.012,1500,9000)[:int(.012*SR)]*np.exp(-200*x[:int(.012*SR)])
        i=int(t*SR);s=s[:len(y)-i];y[i:i+len(s)]+=s*(.9+.1*rg.random());n+=1;t+=P
    print(v,'Figur',k,'Treffer',n,'groesste zufaellige Uebereinstimmung einer anderen Figur %.0f %%'%(100*max(H)))
    if v>1:
        def zu(b,t0,a):
            i=int(t0*SR);b=b[:len(y)-i];y[i:i+len(b)]+=b*a
        m=np.abs(y).max()
        for i in range(3): zu(pluck((440,554,659)[i],.25),14.4+i*.7,.35*m)
        zu(whoosh(.7,700),16.4,.3*m)
        for i,q in enumerate((523,659,784,1047)): zu(bell(q,1.2),16.5+i*.06,.22*m)
    y*=.8/np.abs(y).max();w=wave.open('/tmp/hx/kj.wav','wb');w.setparams((1,2,SR,0,'NONE',''));w.writeframes((y*32000).astype('<i2').tobytes());w.close()
    for l in ('de','en','es','pt','fr'): subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/hx/kj.wav','-ac','2',f'/home/claude/hq/w/klangjagd_{v}_{l}.wav'],check=True)
