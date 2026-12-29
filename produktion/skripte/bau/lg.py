# lg.py <clip> <datum> es:uuid:id en:.. pt:.. de:.. fr:.. (5. Platz, Standardzeiten)
import json,sys
B=dict(es='8382915',de='7925556',en='8100147',pt='8441257',fr='8586907');T=dict(de='14:30',en='10:00',es='07:30',pt='10:30',fr='14:30')
d=json.load(open('ledger.json'));A=sys.stdin.read().split('\n')
for z in A:
    if not z.strip(): continue
    n,day,*r=z.split()
    pass
    for x in r:
        l,u,i=x.split(':');d[u]={'b':B[l],'t':day+'T'+T[l],'id':int(i),'n':n,'net':'ity','draft':False,'txt':n,'stimme':True}
json.dump(d,open('ledger.json','w'),ensure_ascii=False);print(len(d))
