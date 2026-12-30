# lup.py uuid newid name txtkey…  (Ledger nach Tausch)
import json,sys
L=json.load(open('ledger.json'));a=sys.argv[1:]
for u,i,n,t in zip(a[::4],a[1::4],a[2::4],a[3::4]):
    e=L[u];e['id']=int(i);e['n']=n;e['txt']=t if t!='-' else e.get('txt')
json.dump(L,open('ledger.json','w'),ensure_ascii=False);print(len(a)//4)
