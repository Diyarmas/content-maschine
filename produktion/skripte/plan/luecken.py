# luecken.py : Tage 2027 mit weniger als 4 Slots je Sprache (Slots = verschiedene Uhrzeiten, Entwuerfe zaehlen nicht)
import json,datetime as D,collections
L=json.load(open('ledger.json'));B={'7925556':'de','8100147':'en','8382915':'es','8441257':'pt','8586907':'fr'}
C=collections.defaultdict(set)
for v in L.values():
    if v['t'][:4]=='2027' and not v.get('draft'): C[(v['t'][:10],B.get(v['b']))].add(v['t'][11:16])
R=collections.Counter();O=collections.defaultdict(dict)
d=D.date(2027,1,1)
while d.year==2027:
    for l in B.values():
        n=len(C[(str(d),l)])
        if n<4: R[(str(d)[:7],l)]+=4-n;O[str(d)][l]=4-n
    d+=D.timedelta(1)
print('fehlend gesamt',sum(R.values()),'von',365*20)
for m in range(1,13):
    k='2027-%02d'%m;print(k,{l:R[(k,l)] for l in B.values()})
json.dump(O,open('luecken.json','w'))
import sys
if len(sys.argv)>1:
    for t in sorted(O):
        if t[:7] in sys.argv[1:]:print(t,O[t],{l:sorted(C[(t,l)]) for l in O[t]})
