import json, random
rnd=random.Random(23)
C,R=8,10; TYPES=['star','tree','man','heart','moon']
tgt=(2,4); K=32           # Schritte
cells=[(c,r) for c in range(C) for r in range(R)]
free=[x for x in cells if x!=tgt]; rnd.shuffle(free)
NC=38
cook=[{'t':'tree','p':[tgt]}]  # id 0 = Ziel
types=['tree']*9+[rnd.choice(['star','man','heart','moon']) for _ in range(NC-9)]
rnd.shuffle(types)
for i in range(NC): cook.append({'t':types[i],'p':[free[i]]})
still=[0]*len(cook)
for k in range(K):
    occ={c['p'][-1] for c in cook}
    order=list(range(1,len(cook)));rnd.shuffle(order)
    newpos={}
    taken=set(c['p'][-1] for c in cook)
    for i in order:
        cur=cook[i]['p'][-1]
        must=still[i]>=2
        move=must or rnd.random()<0.55
        if move:
            cand=[(c,r) for (c,r) in cells if (c,r)!=tgt and (c,r) not in taken and 1<=abs(c-cur[0])+abs(r-cur[1])<=3]
            if cand:
                dst=rnd.choice(cand); taken.discard(cur); taken.add(dst); newpos[i]=dst; still[i]=0; continue
        newpos[i]=cur; still[i]+=1
    cook[0]['p'].append(tgt)
    for i in range(1,len(cook)): cook[i]['p'].append(newpos[i])
# Prüfungen
mx=0
for c in cook[1:]:
    run=0
    for a,b in zip(c['p'],c['p'][1:]):
        run=run+1 if a==b else 0; mx=max(mx,run)
never=[i for i,c in enumerate(cook) if len(set(c['p']))==1]
coll=sum(1 for k in range(K+1) if len({c['p'][k] for c in cook})!=len(cook))
print('max still run (non-target)',mx,'never moved',never,'collisions',coll)
json.dump({'cols':C,'rows':R,'tgt':list(tgt),'step':0.7,'move':0.45,'cookies':[{'t':c['t'],'p':[list(x) for x in c['p']]} for c in cook]},open('plaetzchen_seq2.json','w'))
