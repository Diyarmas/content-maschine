# tlog.py <id> <uuid> … : nach Stimmtausch neue IDs eintragen, stumm=False
import json,sys
p='/home/claude/hq/jahr/ledger.json';L=json.load(open(p));a=sys.argv[1:]
for i,u in zip(a[::2],a[1::2]): L[u]['id']=int(i);L[u]['stumm']=False
json.dump(L,open(p,'w'),ensure_ascii=False);print(len(a)//2,'ok, stumm noch',sum(1 for x in L.values() if x.get('stumm') and not x.get('draft')))
