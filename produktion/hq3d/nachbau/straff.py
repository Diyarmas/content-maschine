# straff.py: Sprechpausen in Aufnahmen kuerzen (nur Stille herausschneiden, NIE dehnen/stauchen). x,sr -> x. Benutzt von erz_takt/erz_audio fuer die Filme in STRAFF
import numpy as np,soundfile as sf
STRAFF={'mw','tu','se','ta','mo','sc','ga','ju','so','kl','te','er','jg','zi','td'}
def straff(x,s,mx=.12,lim=.17,th=.018):
    x=x if x.ndim==1 else x.mean(1);h=int(.01*s);n=len(x)//h;e=np.array([np.sqrt((x[i*h:(i+1)*h]**2).mean()) for i in range(n)]);p=np.abs(x).max()+1e-9;laut=e>th*p*.55
    I=np.where(laut)[0]
    if not len(I): return x
    a,b=max(0,I[0]-3),min(n,I[-1]+6);out=[];i=a;f=int(.006*s);ra=np.linspace(0,1,f)
    while i<b:
        j=i
        while j<b and laut[j]==laut[i]: j+=1
        if laut[i] or (j-i)*.01<=lim or i==a or j==b: out.append(x[i*h:j*h].copy())
        else:
            k=int(mx/2/.01);u=x[i*h:(i+k)*h].copy();v=x[(j-k)*h:j*h].copy();u[-f:]*=ra[::-1];v[:f]*=ra;out+=[u,v]
        i=j
    return np.concatenate(out)
def lade(p,k):
    x,s=sf.read(p);x=x if x.ndim==1 else x.mean(1);return (straff(x,s,.075,.1,.03) if k[:2]=='er' else straff(x,s,.07,.1) if k[:2]=='td' else straff(x,s) if k[:2] in STRAFF else x),s
