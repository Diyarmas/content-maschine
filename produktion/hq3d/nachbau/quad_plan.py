# Vierfach-Stopp lang (40 s: 0-15 fast unmoeglich, 15-25 schwer, 25-40 leichter) und kurz (7 s, 1 Bild)
import numpy as np,json
A=420;tri=lambda p:(4*np.abs((p%1)-.5)-1)*A;rg=np.random.default_rng(5)
def runs(m):
    d=np.diff(np.r_[0,m.astype(int),0]);a=np.where(d==1)[0];b=np.where(d==-1)[0];return list(zip(a.tolist(),(b-a).tolist()))
def find(n,W,V,L,cnt,first,gap,last,tries=400000):
    f=np.arange(n);best=None
    for _ in range(tries):
        sp=[rg.uniform(*v)*rg.choice([-1,1]) for v in V];ph=rg.random(4);c=[rg.uniform(-A+w/2+6,A-w/2-6) for w in W]
        I=[np.abs(tri(ph[i]+sp[i]*f/(4*A))-c[i])<=W[i]/2 for i in range(4)];r=runs(I[0]&I[1]&I[2]&I[3])
        if not(cnt[0]<=len(r)<=cnt[1]) or any(not L[0]<=q[1]<=L[1] for q in r) or r[0][0]<first or r[-1][0]+r[-1][1]>n-last: continue
        if any(b[0]-a[0]<gap for a,b in zip(r,r[1:])): continue
        near=int(((sum(i.astype(int) for i in I))==3).sum());col=len({round(x/170) for x in c});sc=near*.4+col*12+len(r)*6
        if best is None or sc>best[0]: best=(sc,dict(n=n,W=list(W),sp=sp,ph=ph.tolist(),c=c,hits=r),near)
    print(n,best and (best[1]['hits'],'fast',best[2]));return best[1]
def per():   # leichte Phase: alle 3 s ein Treffer von 5 Bildern
    P=90;f=np.arange(450);W=(340,230,190,94);K=(1,2,2,1);best=None
    for _ in range(40000):
        t0=rg.integers(35,60);ph=rg.random(4);sg=rg.choice([-1,1],4);sp=[4*A*k/P*q for k,q in zip(K,sg)];c=[float(tri(ph[i]+sp[i]*t0/(4*A))) for i in range(4)]
        if any(abs(c[i])>A-W[i]/2-6 for i in range(4)): continue
        I=[np.abs(tri(ph[i]+sp[i]*f/(4*A))-c[i])<=W[i]/2 for i in range(4)];r=runs(I[0]&I[1]&I[2]&I[3])
        if len(r)!=5 or any(q[1]!=5 for q in r) or r[-1][0]>435: continue
        sc=len({round(x/170) for x in c})
        if best is None or sc>best[0]: best=(sc,dict(n=450,W=list(W),sp=[float(x) for x in sp],ph=ph.tolist(),c=c,hits=r))
    print('leicht',best and best[1]['hits']);return best[1]
Lg=[find(450,(210,120,74,36),((18,30),(26,40),(34,48),(37,46)),(1,1),(3,4),100,70,15,60000),
    find(300,(250,150,90,50),((12,20),(20,30),(26,36),(25,30)),(2,2),(2,3),50,60,15,60000),
    per()]
S=[find(210,(210,120,74,36),((18,30),(26,40),(34,48),(37,46)),(1,1),(2,2),50,70,20,60000)]
json.dump({'L':Lg,'S':S},open('/home/claude/hq/w/nb3b.json','w'))
