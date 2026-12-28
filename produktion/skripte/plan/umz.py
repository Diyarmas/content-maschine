# umz.py <uuid> <id> <YYYY-MM-DDTHH:MM> … : verschobene Posts im Logbuch nachziehen
import json,sys;p='ledger.json';L=json.load(open(p));A=sys.argv[1:]
for u,i,t in zip(A[::3],A[1::3],A[2::3]): L[u]['id']=int(i);L[u]['t']=t+L[u]['t'][16:]
json.dump(L,open(p,'w'),ensure_ascii=False);print(len(A)//3,'verschoben')
