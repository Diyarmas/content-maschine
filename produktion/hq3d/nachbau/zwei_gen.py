# zwei_gen.py <anzahl>: Folgen „In beiden Kreisen“ -> zwei_folgen.json; Loesungen ../zwei_loesungen.txt. Genau EINE Figur liegt in beiden Kreisen.
import json,random,sys,os
H=os.path.dirname(os.path.abspath(__file__));W='auto ball boot ei eis falter herz hut kater koffer monster pilz planet rakete stein trank'.split()
SN=dict(auto=['Auto rot-weiß','Taxi gelb','Auto blau','Auto grün','Krankenwagen','Auto lila Sterne','Auto rosa','Auto schwarz','Auto orange Gepäck','Auto türkis'],ball=['Fußball','Basketball','Tennisball','Wasserball gelb-blau','Bowlingkugel','Billard 8','Volleyball','Smiley','Discokugel','Golfball'])
BG=['planet','herz','monster','ball','pilz','trank','kater','stein','eis','falter','rakete','hut'];F={};O=[];used=set()
for e in range(int(sys.argv[1])):
    r=random.Random(9100+e);R=[]
    for k,(n,d,t) in enumerate([(7,0,5),(9,1,5),(11,2,6)]):
        w=W[:];r.shuffle(w);A,B=w[:8],w[8:]
        a=[(x,i) for x in A for i in range(10)];b=[(x,i) for x in B for i in range(10)]
        def zieh(p,m): # moeglichst viele verschiedene Welten
            r.shuffle(p);o=[];z={}
            for g in range(3):
                for x in p:
                    if len(o)<m and x not in o and z.get(x[0],0)==g: o.append(x);z[x[0]]=g+1
            return o
        pa,pb=zieh(a,n),zieh(b,n-1)
        while True:
            s=r.choice(pa)
            if s not in used: used.add(s) if len(used)<150 else used.clear();break
            if all(x in used for x in pa): used-=set(pa)
        for j in range(d): # Koeder: gleiche Welt, andere Farbe im anderen Kreis
            x=r.choice([q for q in pa if q!=s]);pb[j]=r.choice([(x[0],i) for i in range(10) if (x[0],i) not in pa and (x[0],i) not in pb])
        pb.append(s);r.shuffle(pa);r.shuffle(pb);assert len(set(pa)&set(pb))==1 and len(set(pa))==n==len(set(pb))
        if r.random()<.5: pa,pb=pb,pa
        R.append(dict(a=pa,b=pb,s=s,t=t,sd=r.randrange(1,10**6)))
    v=f'k{e+1}';F[v]=dict(bg=BG[e%len(BG)],hook=['zw_0','h_zw1'][e%2],r=R);O.append(v+': '+' | '.join(f"{x['s'][0]} {x['s'][1]}" for x in R))
json.dump(F,open(H+'/zwei_folgen.json','w'),separators=(',',':'));open(H+'/../zwei_loesungen.txt','w').write('\n'.join(O)+'\n');print('\n'.join(O[:12]))
