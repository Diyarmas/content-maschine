import json,sys
a,b=sys.argv[1:3];L=json.load(open('ledger.json'));LB={'7925556':'de','8100147':'en','8382915':'es','8441257':'pt','8586907':'fr'}
R={}
for m in ('02','03'):
    for bl in LB:
        try: d=json.load(open(f'roh/m{m}_{bl}.json'))
        except Exception as e: print(e);continue
        d=d if isinstance(d,list) else d.get('data',d)
        for p in d: R[str(p.get('uuid') or p.get('id'))]=p;R[str(p.get('id'))]=p
O={}
for u,e in sorted(L.items(),key=lambda x:x[1]['t']):
    if e.get('stumm') and a<=e['t']<b:
        p=R.get(u) or R.get(str(e['id']));med=(p or {}).get('media',['?'])
        O.setdefault(e['t'][:10],[]).append((LB[str(e['b'])],e['t'][11:],e['id'],u,med[0].split('content-maschine/')[-1] if med else '?'))
if __name__=='__main__':
    for d,x in O.items():
        for z in x: print(d,*z)
