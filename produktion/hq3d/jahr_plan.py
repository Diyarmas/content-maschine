#!/usr/bin/env python3
"""Fuellt freie Slots (ledger/frei.py) mit fertigen Videos: abwechselnde Formate, Abstand je Format >=3 Tage, kurze Formate morgens. python3 jahr_plan.py <von> <bis>"""
import json,sys,datetime as D;sys.path.insert(0,'/home/claude/hq/jahr');import frei
P=json.load(open('plan27.json'));SAIS={'herbst','erntezeit','eis_x','santa','elfen','wichtel','o_wichtel','o_schneemann','kuerbisgeist','friedhof','gruft','o_geist','o_vampir','vampir','marsmann'}
T={tuple(l.split('\t')[:2]):l.split('\t')[2].strip() for l in open('fabrik.tsv')};M={tuple(l.split('\t')[:2]) for l in open('marke.tsv')}
gepl={(x['f'],x['v']) for x in P if x['d']<'2027-08-23'}
AUS={'dj','raum','stau2'};pool={};OM={tuple(l.strip().split('\t')) for l in open('ohne_marke.txt')};ok=lambda f,v:(f,v) in M or (f,v) not in OM
for (f,v),s in T.items():
    if (f,v) in gepl or f in AUS or v in SAIS or v in('x','original','katze','gorilla','katze_n','gorilla2','buch_n','esel2') or (f=='pick' and v in('krake','alien','koala','elch','schneemann')): continue
    pool.setdefault(f,[]).append(v)
for f in pool: pool[f].sort(key=lambda v:not ok(f,v))
kurz={'schnitt','murmel','pixel','haus','spender','robo','farbe'}
if __name__=='__main__':
    print({k:len(v) for k,v in pool.items()},sum(map(len,pool.values())))
    a,e=map(D.date.fromisoformat,sys.argv[1:3]);last={};out=[]
    d=a
    while d<=e:
        n=max(len(frei.frei(b,str(d))) for b in frei.S);heute=set()
        for i in range(min(n,3)):
            c=[(f in kurz)==(i==0) and 5 or 0 for f in pool];best=None
            for f,vs in pool.items():
                if not vs or f in heute: continue
                g=(d-last[f]).days if f in last else 9
                if g<2: continue
                s=min(g,9)+(6 if (f in kurz)==(i==0) else 0)+len(vs)*.12
                if best is None or s>best[0]: best=(s,f)
            if not best: break
            f=best[1];v=pool[f].pop(0);last[f]=d;heute.add(f);out.append(dict(d=str(d),i=i,f=f,v=v,m=ok(f,v)))
        d+=D.timedelta(1)
    json.dump(out,open('/home/claude/hq/jahr/jan.json','w'),indent=0);print(len(out),'ohne Marke',sum(not x['m'] for x in out))
    for x in out: print(x['d'][5:],x['i'],x['f'],x['v'],'' if x['m'] else '(!)',end=' · ')
