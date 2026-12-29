# planwacht.py : traegt alle noch nicht eingeplanten Clips aus plan_neu.txt vorlaeufig ins Ledger ein (Sicherung vorher!) und meldet Kollisionen < 150 min
import json,ast,sys
import datetime as D
B=dict(de='7925556',en='8100147',es='8382915',pt='8441257',fr='8586907')
d=json.load(open('ledger.json'));raus=set(sys.argv[1:])
for k in [k for k,e in d.items() if str(e['id']) in raus]:d.pop(k)
g={(str(v['n']).replace('stm_',''),v['b']) for v in d.values()};F=lambda s:D.datetime.fromisoformat(s[:16]);kol={};n=0
for z in open('plan_neu.txt'):
    if '{' not in z: continue
    c,p=z.split(' ',1);p=ast.literal_eval(p)
    for l,t in p.items():
        if (c,B[l]) in g: continue
        T='2027-'+t;x=[v['n'] for v in d.values() if v['b']==B[l] and not v.get('draft') and v['t'][:10]==T[:10] and abs((F(v['t'])-F(T)).total_seconds())<9000]
        if x: kol.setdefault(c,{})[l]=(t,x);continue
        d[f'vor_{c}_{l}']={'b':B[l],'t':T,'n':c+'_vor','txt':c,'id':'0','net':'fity'};n+=1
for c,k in kol.items():print('KOLLISION',c,k)
print('vorlaeufig',n);json.dump(d,open('ledger.json','w'),ensure_ascii=False)
