# nameneu.py <alt> <neu> … : Clipname im Ledger umbenennen (nach Videotausch), nur kuenftige Posts
import json,sys
L=json.load(open('ledger.json'));a=sys.argv[1:]
for o,n in zip(a[::2],a[1::2]):
    k=0
    for v in L.values():
        if str(v['n']).replace('stm_','')==o and v['t']>'2026-12-29T15': v['n']=n;k+=1
    print(o,n,k)
json.dump(L,open('ledger.json','w'),ensure_ascii=False)
