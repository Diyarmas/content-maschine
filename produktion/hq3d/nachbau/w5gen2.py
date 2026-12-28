# w5gen2.py: Riesenrad (w) und Regal (s) je Welt, haengt an; aus w5gen.py -> wandel5_extra.json + ../wandel5_loesungen_gen.json. Farbsprung aus Bildern gemessen (OKLab), damit er so leicht ist wie bei den bewaehrten Folgen
import sys,json,re,os,random,colorsys;sys.path.insert(0,'/tmp/hx' if os.path.exists('/tmp/hx/farb.py') else os.path.dirname(__file__))
import numpy as np;from farb import *
H=os.path.dirname(os.path.abspath(__file__))+'/';s5=open(H+'wandel5.html').read();s4=open(H+'wandel4.html').read()
alt={};
for m in re.finditer(r'(\w+):\{sd:\d+[^{}]*?z:\[((?:\[[^\]]*\],?)+)\]',s5+s4):
    w=m[1] if os.path.isdir(P+m[1]) else m[1][:-1]
    for z in re.findall(r'\[(\d+), ?(\d+), ?0, ?(-?\d+)\]',m[2]): alt.setdefault(w,set()).add(int(z[1]))
da=set(re.findall(r'(\w+[kr]):\{sd',s5))
W=[w for w in sorted(os.listdir(P)) if w not in('auto','boot','leser','kuerbis','spuk','schnee') and not re.match(r'x\d',w)];rd=random.Random(2811);sd=1301;n=0
E=json.load(open(H+'wandel5_extra.json'));LO=json.load(open(H+'../wandel5_loesungen_gen.json'));[E.pop(k) for k in list(E) if k[-1] in 'ws']
for a in LO.values():
    pass
ART=dict(mgrusel='s',mwinter='s',mgeschenk='s');erst='w'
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
    ab=ART.get(w,erst);erst='s' if ab=='w' else 'w'
    for ab in (ab,):
        v=w+ab
        if not K: print('zu wenig',v);continue
        q=K[0];n+=1;sd+=rd.choice((6,10,14))+1;a=rd.randrange(0,10) if ab=='w' else rd.randrange(1,15)
        E[v]=dict(sd=sd,h=n%3+1,f=rd.choice((205,215,225,235,250,190)),z=[[a,q[2],0,q[3]]])
        LO[v]=[('Gondel' if ab=='w' else f'R{a//4+1}/{a%4+1}')+f' Figur {q[2]} {q[4]}->{q[5]} ({q[6]})']
json.dump(E,open(H+'wandel5_extra.json','w'));json.dump(LO,open(H+'../wandel5_loesungen_gen.json','w'),indent=0,ensure_ascii=False);print(len(E));[print(k,*v,sep=' | ') for k,v in LO.items() if k[-1] in 'ws']
