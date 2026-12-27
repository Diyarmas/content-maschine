import numpy as np,json,re,os,colorsys
from PIL import Image
P='/home/claude/content-maschine/produktion/hq3d/nachbau/p3/'
def M(d):
    a=np.radians(d);c,s=np.cos(a),np.sin(a)
    return np.array([[.213+c*.787-s*.213,.715-c*.715-s*.715,.072-c*.072+s*.928],[.213-c*.213+s*.143,.715+c*.285+s*.140,.072-c*.072-s*.283],[.213-c*.213-s*.787,.715-c*.715+s*.715,.072+c*.928+s*.072]])
def lab(r):
    l=np.where(r<=.04045,r/12.92,((r+.055)/1.055)**2.4)
    A=np.array([[.4122214708,.5363325363,.0514459929],[.2119034982,.6806995451,.1073969566],[.0883024619,.2817188376,.6299787005]])
    B=np.array([[.2104542553,.7936177850,-.0040720468],[1.9779984951,-2.4285922050,.4505937099],[.0259040371,.4072456426,-.8]]);B[2]=[.0259040371,.7827717662,-.8086757660]
    return np.cbrt(np.clip(l@A.T,0,None))@B.T
def px(w,i):
    im=Image.open(P+f'{w}/i{i}.png').convert('RGBA').resize((90,84));a=np.asarray(im).reshape(-1,4)/255.;return a[a[:,3]>.8][:,:3]
def dE(p,h):
    q=np.clip(p@M(h).T,0,1);return float(np.mean(np.linalg.norm(lab(p)-lab(q),axis=1))*100)
def name(c):
    L,a,b=lab(np.array([c]))[0];C=np.hypot(a,b);H=np.degrees(np.arctan2(b,a))%360
    if C<.035:return 'schwarz' if L<.4 else 'grau' if L<.8 else 'weiss'
    if L<.55 and 20<H<80:return 'braun'
    for t,n in((12,'pink'),(38,'rot'),(72,'orange'),(108,'gelb'),(160,'gruen'),(215,'tuerkis'),(275,'blau'),(312,'lila'),(345,'magenta'),(361,'pink')):
        if H<t:return n
def dom(p):
    o=lab(p);C=np.hypot(o[:,1],o[:,2]);k=C>.06
    if k.mean()<.3:return None,k.mean()
    H=np.degrees(np.arctan2(o[k,2],o[k,1]));z=np.exp(1j*np.radians(H)).mean();return np.median(p[k],0),abs(z)
if __name__=='__main__':
    s=open(P+'../wandel5.html').read()+open(P+'../wandel4.html').read()
    r=[]
    for m in re.finditer(r'(\w+):\{sd:\d+[^{}]*?z:\[((?:\[[^\]]*\],?)+)\]',s):
        w=m[1];w=w if os.path.isdir(P+w) else w[:-1]
        for z in re.findall(r'\[(\d+), ?(\d+), ?0, ?(-?\d+)\]',m[2]): p=px(w,int(z[1]));d,c=dom(p);r.append((round(dE(p,int(z[2])),1),w,int(z[1]),int(z[2]),name(d) if d is not None else '-',name(np.clip(d@M(int(z[2])).T,0,1)) if d is not None else '-',round(c,2)))
    r.sort();print(len(r));print(r[:12]);print(r[len(r)//2-4:len(r)//2+4]);print(r[-12:])
    v=np.array([x[0] for x in r]);print(np.percentile(v,[5,25,50,75,95]))
