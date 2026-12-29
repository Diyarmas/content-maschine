# planhalt.py an <plan.json…> | aus : geplante, noch nicht angelegte Clips als Platzhalter ins Ledger (vor weiterer Planung), danach wieder herausnehmen
import json,sys
B=dict(de='7925556',en='8100147',es='8382915',pt='8441257',fr='8586907')
L=json.load(open('ledger.json'));L={k:v for k,v in L.items() if not k.startswith('PH')}
if sys.argv[1]=='an':
    da={(v['b'],v['n']) for v in L.values()};i=0
    b0={type(v['b']) for v in L.values()}
    for f in sys.argv[2:]:
        for c,z in json.load(open(f)):
            for l,t in z.items():
                if (B[l],c) in da: continue
                i+=1;L[f'PH{i}']=dict(b=B[l],t=t,id=0,n=c,net='ity',draft=False,txt='')
    print(i,'Platzhalter')
json.dump(L,open('ledger.json','w'),ensure_ascii=False);print(len(L))
