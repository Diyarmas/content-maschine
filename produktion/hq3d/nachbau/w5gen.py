# w5gen.py: neue Aufbauten fuer wandel5 (k/r je Welt) -> wandel5_extra.json + ../wandel5_loesungen_gen.json. Farbsprung aus Bildern gemessen (OKLab), damit er so leicht ist wie bei den bewaehrten Folgen
import sys,json,re,os,random,colorsys;sys.path.insert(0,'/tmp/hx' if os.path.exists('/tmp/hx/farb.py') else os.path.dirname(__file__))
import numpy as np;from farb import *
H=os.path.dirname(os.path.abspath(__file__))+'/';s5=open(H+'wandel5.html').read();s4=open(H+'wandel4.html').read()
alt={};
for m in re.finditer(r'(\w+):\{sd:\d+[^{}]*?z:\[((?:\[[^\]]*\],?)+)\]',s5+s4):
    w=m[1] if os.path.isdir(P+m[1]) else m[1][:-1]
    for z in re.findall(r'\[(\d+), ?(\d+), ?0, ?(-?\d+)\]',m[2]): alt.setdefault(w,set()).add(int(z[1]))
da=set(re.findall(r'(\w+[kr]):\{sd',s5))
W=[w for w in sorted(os.listdir(P)) if w!='schnee'];rd=random.Random(2027);E={};LO={};sd=443;n=0
def pal(h):
    c=lambda dh,l,s:'#%02x%02x%02x'%tuple(int(255*v) for v in colorsys.hls_to_rgb(((h+dh)%360)/360,l,s));return [c(0,.10,.5),c(0,.36,.42),c(0,.43,.42),c(38,.45,.40),c(38,.53,.40),c(0,.20,.45)]
for w in W:
    kand=[]
    for i in range(10):
        p=px(w,i);d,c=dom(p)
        if d is None or c<.82: continue
        o=lab(np.array([d]))[0]
        if o[0]>.93 or o[0]<.35: continue
        for h in (-24,24,-30,30,-36,36,-42,42,-48,48):
            e=dE(p,h)
            if 4.7<=e<=6.6:
                a,b=name(d),name(np.clip(d@M(h).T,0,1))
                if a!=b: kand.append((i in alt.get(w,()),rd.random(),i,h,a,b,round(e,1)))
    kand.sort();seen=[];K=[]
    for q in kand:
        if q[2] not in seen: seen.append(q[2]);K.append(q)
    for ab in 'kr':
        v=w+ab
        if v in da: continue
        need=1 if ab=='k' else 2
        if len(K)<need: print('zu wenig',v,len(K));continue
        T=K[:need];K=K[need:]+T;n+=1;sd+=rd.choice((6,10,14))+1
        pl=[rd.randrange(1,11)] if ab=='k' else rd.sample([rd.randrange(7,20),rd.randrange(0,7)],2)
        E[v]=dict(sd=sd,h=n%3+1,z=[[a,q[2],0,q[3]] for a,q in zip(pl,T)])
        if ab=='k': E[v]['bg']=f'hue-rotate({rd.randrange(-150,180,10)}deg)'
        else: E[v]['d']=pal(rd.randrange(0,360,15))
        LO[v]=[(f'R{a//3+1}/{a%3+1}' if ab=='k' else ('innen' if a<7 else 'aussen'))+f' Figur {q[2]} {q[4]}->{q[5]} ({q[6]})' for a,q in zip(pl,T)]
json.dump(E,open(H+'wandel5_extra.json','w'));json.dump(LO,open(H+'../wandel5_loesungen_gen.json','w'),indent=0,ensure_ascii=False);print(len(E));[print(k,*v,sep=' | ') for k,v in LO.items()]
