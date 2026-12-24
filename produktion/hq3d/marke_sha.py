# traegt gestempelte/neu gerenderte Versionen in plan27.json ein (m=1 -> mit Markenzeichen); danach node posts27.mjs
import json
M={tuple(l.split('\t')[:2]):l.strip().split('\t')[2] for l in open('marke.tsv')}; O={tuple(l.strip().split('\t')) for l in open('ohne_marke.txt')}
P=json.load(open('plan27.json')); n=0
for p in P:
    k=(p['f'],p['v'])
    if k in M: p['sha']=M[k]; p['m']=1
    elif k not in O: p['m']=1
    n+=p.get('m',0)
json.dump(P,open('plan27.json','w'),ensure_ascii=False); print(n,'von',len(P),'mit Markenzeichen; ohne ab 14.07.:',[p['d'] for p in P if p['d']>='2027-07-14' and not p.get('m')][:3])
