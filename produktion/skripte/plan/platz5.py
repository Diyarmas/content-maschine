# platz5.py <von> <bis> [--ab MM-TT] <clip[:lang,..]> … : 5. Platz am Tag (ohne Facebook) je Sprache fuellen; alle Abstandsregeln aus platz.py. Schreibt /tmp/platz5.json [(clip,{l:zeit})]
import re
_k=open('platz.py').read().split("\nS=[];d=V0")[0];exec(_k)
if __import__('os').environ.get('REL'): MIN.update(stoppwas=8,eins=7,oder=8,blind=8,kiste=8,pick=2,echo=7,goldjagd=9,lampen=8,klangjagd=8,mix=7)  # REL=1: etwas engere Abstaende (ab Juli, 5 am Tag)
OPT=dict(de=('14:30','10:00','12:00','17:00','09:30','15:00'),en=('10:00','16:00','15:30','04:30','13:00','17:00'),es=('07:30','14:30','06:30','09:00','15:00','17:00'),pt=('10:30','15:00','05:30','15:30','17:00','13:00'),fr=('14:30','10:00','12:00','17:00','10:30','15:00'))
T5=[];d=V0
while d<=V1: T5.append(d);d+=D.timedelta(1)
def frei(l,c,d):
    if len([x for x in P[l] if x.date()==d])!=4: return None
    for z in OPT[l]:
        t=D.datetime.combine(d,D.time.fromisoformat(z))
        if ok(l,c,t): return t
O=[];_DA=defaultdict(set)
for v in L.values():
    for l,b in B.items():
        if v['b']==b: _DA[l].add(str(v['n']).replace('stm_',''))
if __name__=='__main__':
    for c in C:
        LS=[l for l in NUR.get(c,B) if __import__('os').environ.get('WDH') or c not in _DA[l]] # WDH=1: Wiederholung eigener alter Clips erlaubt
        if not LS: print('SCHON',c);continue
        best=None
        for d in T5:
            Z={l:t for l in LS if (t:=frei(l,c,d))}
            if Z and (best is None or len(Z)>len(best)): best=Z
            if best and len(best)==len(LS): break
        if not best: print('kein Platz',c);continue
        for l in LS:
            if l not in best:
                for d in T5:
                    t=frei(l,c,d)
                    if t: best[l]=t;break
        for l,t in best.items(): P[l].append(t);N[l][t.date().isoformat()].add((c,''))
        O.append((c,{l:t.isoformat()[:16] for l,t in best.items()}));print(c,{l:t.isoformat()[5:16] for l,t in best.items()})
    json.dump(O,open('/tmp/platz5.json','w'))
