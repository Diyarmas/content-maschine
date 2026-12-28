# ytid.py alteID neueID …: ID nachziehen und als "ohne YouTube" merken
import json,sys
L=json.load(open('/home/claude/hq/jahr/ledger.json'));a=sys.argv[1:];n=0
for o,i in zip(a[::2],a[1::2]):
    for e in L.values():
        if str(e['id'])==o: e['id']=int(i);e['yt']=0;n+=1
json.dump(L,open('/home/claude/hq/jahr/ledger.json','w'),ensure_ascii=False);print(n,'von',len(a)//2)
