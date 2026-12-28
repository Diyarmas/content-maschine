# schachjagd_sim.py: 33 Springer (0), 33 Tuerme (1), 33 Laeufer (2) auf 20x22 Feldern. 0 faengt 1, 1 faengt 2, 2 faengt 0; Gefangene wechseln zum Faenger. Zaehlerstaende sind am Vorbild abgelesen (alle 0,25 s) und werden exakt getroffen.
import json,random,math
R=random.Random(1907);C,Z=20,22
K="33/33/33 33/33/33 33/33/33 33/33/33 32/34/33 32/34/33 28/34/37 28/34/37 27/36/36 23/38/38 23/38/38 16/42/41 16/42/41 17/42/40 20/44/35 20/44/35 21/41/37 21/41/37 21/38/40 26/32/41 26/32/41 26/33/40 26/33/40 32/29/38 33/27/39 33/27/39 36/24/39 35/28/36 38/27/34 33/29/37 28/31/40 27/32/40 26/32/41 28/28/43 31/23/45 32/22/45 32/22/45 31/25/43 35/27/37 34/27/38 32/28/39 28/32/39 28/37/34 29/36/34 33/38/28 36/35/28 38/32/29 38/35/26 38/33/28 38/34/27 33/34/32 31/30/38 31/26/42 28/24/47 30/25/44 29/28/42 31/30/38 33/31/35 32/37/30 35/39/25 42/34/23 51/25/23 56/17/26 56/17/26 61/12/26 66/6/27 66/6/27 65/3/31 65/3/31 65/3/31 65/3/31 62/4/33 61/4/34 61/4/34 61/4/34 52/6/41 41/7/51 41/7/51 36/7/56 29/10/60 22/11/66 12/12/75 8/16/75 8/16/75 5/20/74 2/26/71 1/31/67 1/31/67 1/31/67 1/31/67 1/42/56 1/42/56 1/42/56 1/42/56 1/49/49 2/51/46 2/51/46 2/51/46 2/63/34 2/63/34 2/63/34 3/70/26 3/71/25 3/79/17 3/80/16 6/82/11 8/86/5 13/85/1 19/80/0 26/73/0 33/66/0 38/61/0 47/52/0 55/44/0 55/44/0 60/39/0 62/37/0 64/35/0 66/33/0 70/29/0 76/23/0 84/15/0 93/6/0 95/4/0 98/1/0 98/1/0 99/0/0".split()
K=[tuple(map(int,k.split('/'))) for k in K];assert all(sum(k)==99 for k in K),[ (i,k) for i,k in enumerate(K) if sum(k)!=99]
EV=[] # (t, faengertyp)
for i in range(1,len(K)):
    dk,dr,db=[K[i][j]-K[i-1][j] for j in range(3)];a=max(0,dk,-dr);c=a-dk;b=a+dr;q=[0]*a+[1]*b+[2]*c;R.shuffle(q)
    v=1 # laengere Plateaus in der Abtastung gleichmaessig fuellen
    while i-v-1>=0 and K[i-v]==K[i-v-1] and v<4: v+=1
    for n,x in enumerate(q): EV.append((i*.25-.25*v+(n+.3+.4*R.random())*.25*v/max(1,len(q)),x))
EV.sort();blob=lambda cx,cy:sorted(((x,y) for x in range(C) for y in range(Z)),key=lambda p:math.hypot(p[0]-cx,p[1]-cy))[:33]
P=[];occ={}
for ty,(cx,cy) in enumerate(((10.2,4.4),(4.4,16.4),(15.6,16.4))):
    for x,y in blob(cx,cy): occ[(x,y)]=len(P);P.append(dict(ty=ty,x=x,y=y,frei=.2+R.random()*1.0,m=[],w=[[0,ty]],l=0))
BEUTE={0:1,1:2,2:0};FEIND={0:2,1:0,2:1}
L=[(1,2),(2,1),(-1,2),(-2,1),(1,-2),(2,-1),(-1,-2),(-2,-1)]
def zuege(p,n=4):
    o=[]
    if p['ty']==0: o=[(p['x']+a,p['y']+b) for a,b in L]
    else:
        for a,b in (((1,0),(-1,0),(0,1),(0,-1)) if p['ty']==1 else ((1,1),(1,-1),(-1,1),(-1,-1))):
            for k in range(1,n+1): o.append((p['x']+a*k,p['y']+b*k))
    return [q for q in o if 0<=q[0]<C and 0<=q[1]<Z and q not in occ]
def zieh(i,q,t0,t1):
    p=P[i];p['m'].append([round(t0,3),round(t1,3),p['x'],p['y'],q[0],q[1]]);del occ[(p['x'],p['y'])];p['x'],p['y']=q;occ[q]=i;p['frei']=t1+.03
di=lambda a,b:math.hypot(a['x']-b['x'],a['y']-b['y'])
T=0;dt=.05;n=0;legal=0;held=None;D=37.4;FA=[];offen=[]
while T<31.4:
    # Faenge mit 0,26 s Vorlauf ansetzen
    while n<len(EV) and EV[n][0]-.26<=T:
        te,x=EV[n];n+=1;te=max(te,T+.2);best=None
        for i,p in enumerate(P):
            if p['ty']!=x or p['frei']>te-.17 or p.get('bald',0)>T: continue
            zz=set(zuege(p,7))
            for j,o in enumerate(P):
                if o['ty']!=BEUTE[x] or o.get('bald',0)>T or o['frei']>te or (held is not None and j==held): continue
                e=di(p,o)
                if best and e*.8>best[0]+3: continue
                for a in (-1,0,1):
                    for b in (-1,0,1):
                        q=(o['x']+a,o['y']+b)
                        if (a or b) and 0<=q[0]<C and 0<=q[1]<Z and q not in occ:
                            f=math.hypot(p['x']-q[0],p['y']-q[1]);s=f+(0 if q in zz else 2.6)+(.3 if a and b else 0)+(-3 if i==held else 0)
                            if best is None or s<best[0]: best=(s,i,j,q,q in zz)
        if not best: EV.insert(n,(te+.06,x));continue
        s,i,j,q,g=best;legal+=g;zieh(i,q,max(P[i]['frei'],te-.24),te);P[j]['bald']=te+.12;P[j]['frei']=max(P[j]['frei'],te+.16);P[i]['bald']=te+.1;offen.append((te,j,x,i));FA.append([round(te,3),x,j,i])
    for o in [o for o in offen if o[0]<=T+dt]: P[o[1]]['ty']=o[2];P[o[1]]['w'].append([round(o[0],3),o[2]]);offen.remove(o)
    kn=[i for i,p in enumerate(P) if p['ty']==0]
    if held is None and len(kn)==1 and T>21: held=kn[0];tH=T
    if T>.75:
        for i in R.sample(range(99),99):
            p=P[i]
            if p['frei']>T or p.get('bald',0)>T: continue
            if R.random()>(.13 if i!=held else .05): continue
            be=[o for o in P if o['ty']==BEUTE[p['ty']]];fe=[o for o in P if o['ty']==FEIND[p['ty']]];zz=zuege(p,4)
            if not zz: p['frei']=T+.3;continue
            b0=min(be,key=lambda o:di(p,o)) if be else None;f0=min(fe,key=lambda o:di(p,o)) if fe else None
            def wert(q):
                s=R.random()*1.6
                if b0: s-=.9*math.hypot(q[0]-b0['x'],q[1]-b0['y'])
                if f0 and di(p,f0)<6: s+=.75*min(6,math.hypot(q[0]-f0['x'],q[1]-f0['y']))
                return s-.02*math.hypot(q[0]-9.5,q[1]-10.5)
            q=max(zz,key=wert);l=math.hypot(q[0]-p['x'],q[1]-p['y']);zieh(i,q,T,T+.2+.03*l);p['frei']+=.18+R.random()*.5
    T+=dt
# Probe: Zaehler aus den Wechseln
def zahl(t): return tuple(sum(1 for p in P if [w for w in p['w'] if w[0]<=t][-1][1]==k) for k in range(3))
ab=[max(abs(a-b) for a,b in zip(zahl(i*.25+.05),K[i])) for i in range(len(K))]
print('Faenge',len(FA),'regelgerechte Zuege %.0f %%'%(100*legal/len(FA)),'Zaehler groesste Abweichung',max(ab),'im Mittel %.2f'%(sum(ab)/len(ab)),'Ende',zahl(33),'Held',held,round(tH,2),'letzter Fang',FA[-1][0])
json.dump(dict(D=D,held=held,tH=round(tH,2),P=[dict(m=p['m'],w=p['w']) for p in P],F=FA),open('/home/claude/hq/w/schachjagd_1.json','w'))
