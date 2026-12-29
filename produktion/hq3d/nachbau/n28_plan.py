# Zustandslisten fuer Nr. 35 (blase) und 38 (balken): Wert je Bild und Feld, 453 Bilder (15,1 s), nahtlos; prueft Eindeutigkeit. -> /home/claude/hq/w/<name>.json
import numpy as np,json,sys
W='/home/claude/hq/w/';F=453
ea=lambda u:u*u*(3-2*u)
def segs(L,off):  # L=[(Bilder,von,bis)] zyklisch, um off verschoben
    y=np.concatenate([a+(b-a)*ea(np.linspace(0,1,n,endpoint=False)) if n else [] for n,a,b in L]);assert len(y)==F,len(y);return np.roll(y,off)
def teile(r,n,k,mi):  # n in k Teile >=mi
    w=r.random(k)+.6;t=np.floor((n-k*mi)*w/w.sum()).astype(int)+mi;t[-1]+=n-t.sum();return t
def blase(v,ziel,seed):
    r=np.random.default_rng(seed);A=np.zeros((35,F));pops=[]
    for c in range(35):
        if c==ziel:
            k=4;ph=[];lo=[.27,.36,.24,.33]
            for i,n in enumerate(teile(r,F,k,92)): a=int(n*r.uniform(.5,.6));ph+=[(a,lo[i],1.),(n-a,1.,lo[(i+1)%k])]
            A[c]=segs(ph,int(r.integers(F)));continue
        k=int(r.choice([3,4,4,5]));L=[];P=[];s=0
        for n in teile(r,F,k,74):
            gap=int(r.integers(9,16));m=n-gap
            if m>92 and r.random()<.6: a=int(m*.38);b=int(m*.27);L+=[(a,0.02,r.uniform(.78,.98))];q=r.uniform(.34,.6);L+=[(b,L[-1][2],q),(m-a-b,q,1.)]
            else: L+=[(m,.02,1.)]
            P.append(s+m);L+=[(gap,0,0)];s+=n
        o=int(r.integers(F));A[c]=segs(L,o);pops+=[(int((p+o)%F),c) for p in P]
    A=np.round(A,3)
    nie=[c for c in range(35) if A[c].min()>.1];assert nie==[ziel],nie
    for c in range(35):
        if c!=ziel: assert sum(1 for p in pops if p[1]==c)>=3 and sum(1 for p,x in pops if x==c and 15<p<F-15)>=2
    json.dump(dict(w=A.tolist(),pops=sorted(pops),ziel=ziel),open(W+f'blase_{v}.json','w'));print('blase',v,'ABCDE'[ziel%5]+str(ziel//5+1),len(pops))
def balken(v,ziel,seed):
    r=np.random.default_rng(seed);A=np.zeros((40,F));voll=[]
    for c in range(40):
        z=c==ziel;k=4 if z else int(r.choice([3,4,4,5]));L=[];P=[];s=0
        for n in teile(r,F,k,84):
            h=int(r.integers(14,22));t0=int(r.integers(3,12));m=n-h-t0;a=int(m*r.uniform(.6,.72));top=r.uniform(.77,.83) if z else 1.
            if z: h2=2;L+=[(a+h-h2,0.,top),(h2,top,top),(m-a,top,0.),(t0,0.,0.)]
            else: L+=[(a,0.,1.),(h,1.,1.),(m-a,1.,0.),(t0,0.,0.)];P.append(s+a)
            s+=n
        o=int(r.integers(F));A[c]=segs(L,o);voll+=[(int((p+o)%F),c) for p in P]
    A=np.round(A,3);nie=[c for c in range(40) if A[c].max()<.995];assert nie==[ziel],nie
    for c in range(40):
        if c!=ziel: assert (A[c][10:F-10]>=.999).sum()>=28,c
    json.dump(dict(w=A.tolist(),pops=sorted(voll),ziel=ziel),open(W+f'balken_{v}.json','w'));print('balken',v,'ABCD'[ziel%4]+str(ziel//4+1),len(voll))
for v,(a,b) in {'1':(21,3501),'2':(13,3502),'3':(29,3503),'4':(7,3504),'5':(18,3505),'6':(11,3506),'7':(27,3507),'8':(5,3508),'9':(17,3509),'10':(28,3510),'11':(9,3511),'12':(19,3512),'13':(6,3513),'14':(24,3514),'15':(10,3515),'16':(23,3516),'17':(12,3517),'18':(3,3518),'19':(14,3519)}.items(): blase(v,a,b)
for v,(a,b) in {'1':(26,3801),'2':(9,3802),'3':(19,3803),'4':(32,3804),'5':(22,3805),'6':(13,3806),'7':(29,3807),'8':(16,3808),'9':(6,3809),'10':(35,3810),'11':(25,3811),'12':(14,3812),'13':(31,3813),'14':(20,3814),'15':(33,3815),'16':(17,3816),'17':(21,3817),'18':(24,3818),'19':(30,3819)}.items(): balken(v,a,b)
def springer(v,ziel,seed):
    r=np.random.default_rng(seed);ring=[(0,0),(2,1),(0,2),(1,0),(2,2),(0,1),(2,0),(1,2)]
    kn=lambda a,b:sorted((abs(a[0]-b[0]),abs(a[1]-b[1])))==[1,2];assert all(kn(ring[i],ring[(i+1)%8]) for i in range(8))
    Z=[]
    for c in range(30):
        if c==ziel:
            feld=[p for p in ring]
            while 1:
                p=[feld[r.integers(8)]];art=[]
                for k in range(8):
                    a=p[-1];w=k in(2,6);q=[b for b in feld if b!=a and (not kn(a,b) if w else kn(a,b)) and (not w or (k==2 and sorted((abs(a[0]-b[0]),abs(a[1]-b[1])))==[0,2]) or (k==6 and abs(a[0]-b[0])==1==abs(a[1]-b[1])))]
                    if not q: break
                    p.append(q[r.integers(len(q))])
                if len(p)==9 and p[0]==p[8] and len(set(p))>=6: break
        else:
            s=[1]*8 if r.random()<.35 else [-1]*8 if r.random()<.5 else list(r.permutation([1]*4+[-1]*4));i=int(r.integers(8));p=[ring[i]]
            for d in s: i=(i+int(d))%8;p.append(ring[i])
        Z.append(dict(p=[list(map(int,x)) for x in p[:8]],o=int(r.integers(30))))
    bad=[[k for k in range(8) if not kn(z['p'][k],z['p'][(k+1)%8])] for z in Z];assert [i for i,b in enumerate(bad) if b]==[ziel] and len(bad[ziel])==2,bad
    json.dump(dict(z=Z,ziel=ziel),open(W+f'springer_{v}.json','w'));print('springer',v,'abcde'[ziel%5]+str(ziel//5+1),'falsch bei Bild',[ (k*30+Z[ziel]['o'])%240 for k in bad[ziel]])
for v,(a,b) in {'1':(17,3201),'2':(6,3202),'3':(23,3203),'4':(12,3204),'5':(9,3205),'6':(21,3206),'7':(14,3207),'8':(19,3208),'9':(3,3209),'10':(25,3210),'11':(8,3211),'12':(27,3212),'13':(13,3213),'14':(22,3214),'15':(16,3215),'16':(11,3216),'17':(4,3217),'18':(7,3218)}.items(): springer(v,a,b)
