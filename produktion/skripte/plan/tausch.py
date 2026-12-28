# tausch.py <clip> l neueID … : Post im Ledger auf neuen Clip umstellen (alte ID aus swap_2812.json)
import json,sys
O=json.load(open('swap_2812.json'));L=json.load(open('ledger.json'));LL=L if isinstance(L,list) else list(L.values());a=sys.argv[1:];c=a[0];n=0
for l,i in zip(a[1::2],a[2::2]):
    for e in LL:
        if e['id']==O[c+' '+l][0]: e.update(id=int(i),n=c,txt=c);n+=1
json.dump(L,open('ledger.json','w'),ensure_ascii=False);print(c,n)
