# Vorlage 22: Paletten je Variante; Ausreisser so berechnet, dass CIEDE2000 (sRGB, D65) die Zielreihe trifft. Schreibt nachbau/farb_plan.js
import numpy as np,json
def s2l(c): c=np.array(c)/255;return np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
M=np.array([[.4124564,.3575761,.1804375],[.2126729,.7151522,.0721750],[.0193339,.1191920,.9503041]]);WP=np.array([.95047,1,1.08883])
def lab(c):
    x=M@s2l(c)/WP;f=np.where(x>.008856,np.cbrt(x),7.787*x+16/116);return np.array([116*f[1]-16,500*(f[0]-f[1]),200*(f[1]-f[2])])
def unlab(L):
    fy=(L[0]+16)/116;f=np.array([fy+L[1]/500,fy,fy-L[2]/200]);x=np.where(f**3>.008856,f**3,(f-16/116)/7.787)*WP;r=np.linalg.inv(M)@x
    if r.min()<-.003 or r.max()>1.003: return None
    r=np.clip(r,0,1);r=np.where(r<=.0031308,12.92*r,1.055*r**(1/2.4)-.055);return [int(round(v)) for v in r*255]
def de00(a,b):
    L1,a1,b1=a;L2,a2,b2=b;C1=np.hypot(a1,b1);C2=np.hypot(a2,b2);Cm=(C1+C2)/2;G=.5*(1-np.sqrt(Cm**7/(Cm**7+25**7)));a1*=1+G;a2*=1+G;C1=np.hypot(a1,b1);C2=np.hypot(a2,b2);h1=np.degrees(np.arctan2(b1,a1))%360;h2=np.degrees(np.arctan2(b2,a2))%360
    dL=L2-L1;dC=C2-C1;dh=(h2-h1+180)%360-180;dH=2*np.sqrt(C1*C2)*np.sin(np.radians(dh/2));Lm=(L1+L2)/2;Cm=(C1+C2)/2;hm=(h1+h2)/2 if abs(h1-h2)<=180 else ((h1+h2+360)/2)%360
    T=1-.17*np.cos(np.radians(hm-30))+.24*np.cos(np.radians(2*hm))+.32*np.cos(np.radians(3*hm+6))-.2*np.cos(np.radians(4*hm-63));Sl=1+.015*(Lm-50)**2/np.sqrt(20+(Lm-50)**2);Sc=1+.045*Cm;Sh=1+.015*Cm*T;Rt=-np.sin(np.radians(60*np.exp(-((hm-275)/25)**2)))*2*np.sqrt(Cm**7/(Cm**7+25**7))
    return float(np.sqrt((dL/Sl)**2+(dC/Sc)**2+(dH/Sh)**2+Rt*(dC/Sc)*(dH/Sh)))
ZIEL=[18.1,14.2,11.0,8.8,7.0,5.3,4.1,3.4,2.5,1.9];N=[4,4,5,5,6,6,7,8,8,9];ART='LHSLHSLHSL'
# Farbfolge (h in Lab-Grad, L, C): magenta gruen violett ocker tuerkis magenta limette blau rot gruen
B=[(345,48,60),(142,62,52),(305,50,58),(75,66,58),(195,68,34),(350,58,58),(118,80,64),(280,52,50),(30,52,62),(148,60,48)]
def odd(h,L,C,art,z,sg):
    best=None
    for k in np.linspace(.2,75,3000):
        if art=='L': q=(h,L+sg*k,C)
        elif art=='H': q=(h+sg*k,L,C)
        else: q=(h,L,C-k)
        if q[2]<4: break
        c=unlab([q[1],q[2]*np.cos(np.radians(q[0])),q[2]*np.sin(np.radians(q[0]))])
        if c is None: continue
        d=de00(lab(base),lab(c));
        if best is None or abs(d-z)<best[0]: best=(abs(d-z),c,d)
        if d>z+1.5: break
    return best
V={};names=['original','sonne','ozean','beere','wald','neon','pastell','herbst','juwel','zirkus']
for vi,nm in enumerate(names):
    r=np.random.default_rng(100+vi);lv=[];pr=(-1,-1)
    for i in range(10):
        h,L,C=B[i] if vi==0 else B[(i*[1,3,7,9,3,7,1,9,3][vi-1]+vi)%10]
        if nm=='pastell': L,C=80,min(C,30)
        if vi: h+=int(r.integers(-9,10))
        art=ART[i] if vi==0 or i==9 else ART[(i+vi)%9]
        while True:
            base=unlab([L,C*np.cos(np.radians(h)),C*np.sin(np.radians(h))])
            if base: break
            C-=2
        sg=1 if (L<70 if art=='L' else r.random()<.5) else -1
        if vi==0 and i==0:
            sg=1
            for C in range(60,20,-2):
                base=unlab([L,C*np.cos(np.radians(h)),C*np.sin(np.radians(h))])
                if base and odd(h,L,C,'L',ZIEL[0],1)[0]<.1: break
        b=odd(h,L,C,art,ZIEL[i],sg)
        if b[0]>.12:
            b2=odd(h,L,C,art,ZIEL[i],-sg);b=min(b,b2)
        if b[0]>.12 and art!='L': art='L';b=min(odd(h,L,C,'L',ZIEL[i],1),odd(h,L,C,'L',ZIEL[i],-1))
        n=N[i];pos=(1,0) if i==0 and vi==0 else (int(r.integers(0,n)),int(r.integers(0,n)))
        while pos==pr or (i>5 and pos[0] in(0,) and pos[1]==0): pos=(int(r.integers(0,n)),int(r.integers(0,n)))
        pr=pos;lv.append(dict(n=n,c='#%02x%02x%02x'%tuple(base),o='#%02x%02x%02x'%tuple(b[1]),d=round(b[2],1),a=art,p=pos))
    V[nm]=lv;print(nm,[x['d'] for x in lv],''.join(x['a'] for x in lv))
if __name__=='__main__': open('nachbau/farb_plan.js','w').write('// automatisch aus farb_plan.py; d = echte CIEDE2000 der gerundeten sRGB-Farben; a: L Helligkeit, H Farbton, S Saettigung\nexport const FV='+json.dumps(V)+';\n')
