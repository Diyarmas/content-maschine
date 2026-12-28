# idneu.py alteID neueID … : IDs nach einem Post-Update im Ledger nachziehen (uuid und Rest bleiben)
import json,sys
L=json.load(open('/home/claude/hq/jahr/ledger.json'));a=sys.argv[1:];n=0
for o,i in zip(a[::2],a[1::2]):
    for e in L.values():
        if str(e['id'])==o: e['id']=int(i);n+=1
json.dump(L,open('/home/claude/hq/jahr/ledger.json','w'),ensure_ascii=False);print(n)
