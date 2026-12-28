# nid.py <id> <uuid> … : nur neue Post-IDs ins Ledger (nach Provider-/Textaenderung), sonst nichts
import json,sys
p='/home/claude/hq/jahr/ledger.json';L=json.load(open(p));a=sys.argv[1:];n=0
for i,u in zip(a[::2],a[1::2]):
    if u in L: L[u]['id']=int(i);n+=1
json.dump(L,open(p,'w'),ensure_ascii=False);print(n,'IDs neu')
