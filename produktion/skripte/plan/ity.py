import json,sys
a,b=int(sys.argv[1]),int(sys.argv[2]);L=json.load(open('ledger.json'));n=0
for v in L.values():
    if str(v['id']).isdigit() and a<=int(v['id'])<=b: v['net']='ity';n+=1
json.dump(L,open('ledger.json','w'),ensure_ascii=False);print(n)
