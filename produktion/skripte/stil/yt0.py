# yt0.py <clip> <datum>: Seil-Posts ohne YouTube im Ledger kennzeichnen
import json,sys
L=json.load(open('/home/claude/hq/jahr/ledger.json'));n=0
for v in L.values():
    if v['n']==sys.argv[1] and v['t'][:10]==sys.argv[2]: v['net']='fit';v['yt']=0;n+=1
json.dump(L,open('/home/claude/hq/jahr/ledger.json','w'),ensure_ascii=False);print('ohne YT',n)
