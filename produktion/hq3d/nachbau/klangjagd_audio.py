# Takte (Periode, erster Treffer) + Ton fuer klangjagd: man hoert NUR die Treffer der gesuchten Figur, bildgenau
import sys,os,json;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))+'/..');from lib import *
def nz(d,lo,hi):
    n=int(d*SR);f=np.fft.rfft(rg.standard_normal(n));q=np.fft.rfftfreq(n,1/SR);f[(q<lo)|(q>hi)]=0;y=np.fft.irfft(f,n);return y/np.abs(y).max()
V={1:(8,[(.6,.01),(.8,.38),(.5,.25),(1.0,.12),(.75,0),(1.05,.805),(.55,.03),(.8,.2),(.95,.12),(.65,.1),(.85,.3),(.7,.58)]),
   2:(11,[(.85,.2),(.55,.1),(.9,.33),(.7,.05),(1.05,.6),(.6,.27),(.75,.31),(.95,.5),(.5,.12),(1.0,.44),(.7,.4),(.8,.02)]),
   3:(4,[(0.9, 0.79), (0.85, 0.34), (1.05, 0.85), (0.7, 0.57), (0.5, 0.15), (0.8, 0.66), (1.0, 0.3), (0.75, 0.1), (0.65, 0.19), (0.6, 0.18), (0.55, 0.1), (0.95, 0.35)])}
for v,(k,T) in V.items():
    P,p=T[k-1];json.dump(dict(loes=k,takt=T),open(f'/home/claude/hq/w/klangjagd_{v}.json','w'));y=np.zeros(int(20*SR));t=p;n=0;x=tt(.16)
    H=[t0 for i,(a,b) in enumerate(T) if i!=k-1 for t0 in [sum(1 for m in range(int(20/P)) if abs(((p+m*P-b)/a+.5)%1-.5)*a<.06)/int(20/P)]]
    while t<19.95:
        s=np.sin(6.283*(620*x-900*x*x))*np.exp(-42*x)+.6*np.sin(6.283*1480*x)*np.exp(-70*x)+.5*np.sin(6.283*210*x)*np.exp(-30*x);s[:int(.012*SR)]+=.5*nz(.012,1500,9000)[:int(.012*SR)]*np.exp(-200*x[:int(.012*SR)])
        i=int(t*SR);s=s[:len(y)-i];y[i:i+len(s)]+=s*(.9+.1*rg.random());n+=1;t+=P
    print(v,'Figur',k,'Treffer',n,'groesste zufaellige Uebereinstimmung einer anderen Figur %.0f %%'%(100*max(H)))
    y*=.8/np.abs(y).max();w=wave.open('/tmp/hx/kj.wav','wb');w.setparams((1,2,SR,0,'NONE',''));w.writeframes((y*32000).astype('<i2').tobytes());w.close()
    for l in ('de','en','es','pt','fr'): subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/hx/kj.wav','-ac','2',f'/home/claude/hq/w/klangjagd_{v}_{l}.wav'],check=True)
