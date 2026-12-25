# ok.py <clip> <zeit> <blogId> <id> <uuid> …  -> Ledger
import sys,json
L=json.load(open('/home/claude/hq/jahr/ledger.json'));A=sys.argv[1:]
for c,t,b,i,u in zip(A[::5],A[1::5],A[2::5],A[3::5],A[4::5]): L[u]=dict(b=b,t=t,id=int(i),n=c,net='fity',draft=False,txt=c)
json.dump(L,open('/home/claude/hq/jahr/ledger.json','w'),ensure_ascii=False,indent=0);print(len(L))
