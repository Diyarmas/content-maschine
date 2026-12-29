# verschieb.py <uuid> <neue id> <YYYY-MM-DDTHH:MM> … : verschobene Beitraege im Ledger nachtragen
import json,sys
d=json.load(open('ledger.json'));a=sys.argv[1:]
for u,i,t in zip(a[::3],a[1::3],a[2::3]):
    e=d.get(u)
    if not e: print('FEHLT',u);continue
    print(e['n'],e['b'],e['t'],'->',t);e['id']=int(i);e['t']=t
json.dump(d,open('ledger.json','w'),ensure_ascii=False)
