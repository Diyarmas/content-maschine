# effekte.py : eigene Schnitt-Effekte, komplett selbst synthetisiert (keine Fremdaufnahme, keine Lizenz noetig). Vorbild nur fuer Art/Laenge/Klangfarbe: zwei Reels von Diyar (27.12.). fx(name) -> float32 mono 44,1 kHz, Spitze 1
import numpy as np
SR=44100;_c={}
t=lambda d:np.arange(int(d*SR))/SR
def rau(n,s): return np.random.default_rng(s).standard_normal(n)
def band(x,f0,b=.5): # Rauschband um f0 (Oktavbreite b)
    F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(F*np.exp(-((np.log2(f+1)-np.log2(f0))/b)**2),len(x))
def hoch(x,f0): F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(F/(1+(f0/(f+1))**4),len(x))
def tief(x,f0): F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(F/(1+(f/f0)**4),len(x))
def gleit(x,fa,fb,b=.6,n=24): # Rauschen mit wandernder Klangfarbe
    N=len(x);y=np.zeros(N);p=np.linspace(0,1,N)
    for i in range(n): c=i/(n-1);y+=band(x,fa*(fb/fa)**c,b)*np.maximum(0,1-abs(p-c)*(n-1))
    return y
def leg(y,x,a,g=1): i=int(a*SR);x=x[:max(0,len(y)-i)];y[i:i+len(x)]+=x*g
def raum(x,d=.5,g=.25,s=9): # kurzer, dezenter Nachklang nur fuer Effekte (nie Stimme)
    n=int(d*SR);h=rau(n,s)*np.exp(-6*np.arange(n)/n)*np.r_[np.zeros(300),np.ones(n-300)];L=len(x)+n;y=np.fft.irfft(np.fft.rfft(x,L)*np.fft.rfft(h,L),L);y*=g*abs(x).max()/(abs(y).max()+1e-9);y[:len(x)]+=x;return y
def tick(f,d=.012,s=1): x=t(d);return (np.sin(6.283*f*x)*.6+band(rau(len(x),s),f*1.3,.8)*.7)*np.exp(-x/d*5)
def bau(n):
    if n=='klick': y=np.zeros(int(.13*SR));leg(y,tick(4700),0);leg(y,tick(5600,.010,2),.075,.75);return y
    if n=='woosh': x=t(.62);e=np.sin(np.pi*(x/.62)**.65)**2.2;z=rau(len(x),3);return gleit(z,240,1500,.9)*e+.35*gleit(z,2200,5200,.8)*e**2+.5*band(z,130,.7)*e
    if n=='kamera':
        y=np.zeros(int(.42*SR))
        for a,f,g in((0,6200,1),(.028,4300,.7),(.05,7400,.5),(.235,5000,.9),(.262,6900,.6)): leg(y,tick(f,.022,int(f)),a,g)
        x=t(.2);leg(y,band(rau(len(x),5),3300,.5)*np.sin(np.pi*x/.2)*.5,.04);return y
    if n=='tippen':
        r=np.random.default_rng(6);y=np.zeros(int(1.2*SR));a=0.
        while a<1.1: q=tick(2100+r.random()*900,.018,int(a*999)+7);leg(y,q,a,.55+.45*r.random());leg(y,tick(900,.02,int(a*99)),a+.004,.35);a+=.055+.09*r.random()
        return y
    if n in('nachricht','ding'): f=2093 if n=='nachricht' else 2637;x=t(1.0);y=(np.sin(6.283*f*x)+.12*np.sin(6.283*3.01*f*x)*np.exp(-14*x)+.05*np.sin(6.283*5.4*f*x)*np.exp(-25*x))*np.exp(-5.2*x)*np.minimum(1,x*900);leg(y,y.copy()*.55,.11) if n=='nachricht' else 0;return y
    if n=='glitch':
        r=np.random.default_rng(8);y=np.zeros(int(.48*SR));a=0
        while a<.45: d=.014+.05*r.random();x=t(d);z=np.sign(np.sin(6.283*(110*2**(r.integers(0,40)/8))*x))*.35+rau(len(x),int(a*1e4))*.3;k=r.integers(2,14);z=np.repeat(z[::k],k)[:len(x)];leg(y,z*(r.random()>.22),a);a+=d
        x=t(.48);return hoch(y,250)+.45*np.sin(6.283*62*x)*np.exp(-7*x)
    if n=='kratzer': # Plattenkratzer: Rauschband faehrt vor/zurueck
        x=t(.5);w=np.interp(x,[0,.09,.17,.26,.5],[1,-1.1,.9,-.6,-.15]);ph=np.cumsum(420*abs(w)+60)/SR;z=band(np.interp((np.cumsum(w)*1.0)%6000,np.arange(6000),rau(6000,11)),1700,1.2);return (z*1.2+.5*np.sign(np.sin(6.283*ph))*np.random.default_rng(3).random(len(x)))*np.minimum(1,abs(w)*2)*np.exp(-2.2*x)
    if n=='rueckspulen': x=t(1.2);u=x/1.2;f=260*2**(2.1*u**.9);ph=np.cumsum(f)/SR;y=sum(np.sin(6.283*ph*k+k)*.5/k for k in(1,1.5,2,3,4.5))*(.6+.4*np.sin(6.283*np.cumsum(9+16*u)/SR));return (y+.7*gleit(rau(len(x),12),1400,5200,.7))*np.minimum(1,u*9)*np.minimum(1,(1-u)*14)
    if n=='magie':
        y=np.zeros(int(1.5*SR))
        for i,m in enumerate((0,4,7,11,14,19,24)): x=t(.95);f=1046.5*2**(m/12);leg(y,(np.sin(6.283*f*x)+.3*np.sin(6.283*2.76*f*x)*np.exp(-9*x))*np.exp(-5.5*x)*np.minimum(1,x*700),i*.048,.9-.07*i)
        x=t(.7);leg(y,band(rau(len(x),13),9500,.4)*np.exp(-5*x)*.35,.02);return raum(y,.6,.22)
    if n.startswith('riser') or n=='aufbau':
        d=float(n[5:] or 1.6) if n.startswith('riser') else 1.6;x=t(d);u=x/d;e=u**2.2*np.minimum(1,(d-x)*70);y=gleit(rau(len(x),14),420,3800,.9)*.9
        for f in(196,294,392): y+=.35*np.sin(6.283*np.cumsum(f*2**(u*.58))/SR)
        if n=='aufbau': y*=.45+.55*(np.sin(6.283*np.cumsum(3+7*u)/SR)>0)
        return y*e
    if n in('bass','schlag'): x=t(1.5);f=34+58*np.exp(-16*x);y=np.sin(6.283*np.cumsum(f)/SR)*np.exp(-2.9*x);y+=.55*np.sin(6.283*np.cumsum(f*2)/SR)*np.exp(-5*x)+.18*np.sin(6.283*np.cumsum(f*4)/SR)*np.exp(-9*x);y+=tief(rau(len(x),15),900)*np.exp(-38*x)*(1.6 if n=='schlag' else .4);return raum(y,.7,.18) if n=='schlag' else y
    if n=='metall':
        x=t(.5);y=sum(np.sin(6.283*f*x+f)*np.exp(-(9+i*2.5)*x)/(1+.25*i) for i,f in enumerate((1180,1873,2911,4127,5404,7310)));z=hoch(rau(len(x),16),3500)*np.exp(-22*x);y+=z*.9;leg(y,y.copy()*.5,.085);return y
    if n=='papier':
        r=np.random.default_rng(17);x=t(.6);e=np.interp(x,np.linspace(0,.6,22),np.r_[0,r.random(20)**1.8,0]);y=band(rau(len(x),18),2300,.9)*e
        for k in range(26): leg(y,band(rau(260,k+40),3400,.8)*np.exp(-np.arange(260)/60),r.random()*.55,.5*r.random())
        return y
    if n=='ticktack': # rueckwaerts laufendes Ticken, schwillt an
        y=np.zeros(int(1.5*SR))
        for k in range(6): x=t(.24);z=(np.sin(6.283*(587 if k%2 else 494)*x)+.35*band(rau(len(x),k+70),2400,.6))*np.exp(-15*x);leg(y,z[::-1],.25*k,((k+1)/6)**1.7)
        return y
    raise KeyError(n)
NAMEN=['klick','woosh','kamera','tippen','nachricht','glitch','kratzer','rueckspulen','magie','riser1.6','bass','schlag','metall','aufbau','ding','papier','ticktack']
def fx(n):
    if n not in _c: y=bau(n);y=y-y.mean();k=min(200,len(y)//6);y[-k:]*=np.linspace(1,0,k);_c[n]=(y/abs(y).max()).astype(np.float32)
    return _c[n]
if __name__=='__main__': # Hoerprobe aller Effekte
    import wave,sys
    y=np.concatenate([np.r_[fx(n)*(.8 if n not in('bass','schlag') else .95),np.zeros(int(.45*SR),np.float32)] for n in NAMEN]);w=wave.open(sys.argv[1],'wb');w.setparams((1,2,SR,0,'NONE',''));w.writeframes((y*30000).astype('<i2').tobytes());w.close()
    a=0
    for n in NAMEN: print('%5.1f s  %s'%(a,n));a+=len(fx(n))/SR+.45
