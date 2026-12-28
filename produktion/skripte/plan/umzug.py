# umzug.py <uuid> <id> <YYYY-MM-DDTHH:MM> … : verschobene Posts im Ledger nachtragen
import json,sys
p='/home/claude/hq/jahr/ledger.json';L=json.load(open(p));a=sys.argv[1:]
for u,i,t in zip(a[::3],a[1::3],a[2::3]): L[u]['id']=int(i);L[u]['t']=t
json.dump(L,open(p,'w'),ensure_ascii=False);print(len(a)//3,'verschoben')
