# luecken.py <JJJJ-MM> : freie Standardzeiten je Tag (alle 5 Sprachen gleichzeitig frei, 150 min Abstand); Reihen: M Morgen, N Mittag, A 17er, E Abend, X Nachmittag-Zusatz
import json,sys,datetime as D
d=json.load(open('/home/claude/hq/jahr/ledger.json'));B=dict(de='7925556',en='8100147',es='8382915',pt='8441257',fr='8586907')
R=dict(M=('07:00','02:00','03:00','08:00','07:30'),N=('12:00','07:00','12:00','13:00','12:00'),A=('17:00','19:00','17:00','17:30','17:00'),E=('21:00','13:00','21:00','21:00','21:00'),X=('14:30','16:00','14:30','10:30','14:30'))
P={l:sorted(D.datetime.fromisoformat(v['t'][:16]) for v in d.values() if str(v['b'])==b and not v.get('draft')) for l,b in B.items()}
def frei(tag):
    o=[]
    for r,z in R.items():
        ok=all(min((abs((x-D.datetime.fromisoformat(f'{tag}T{t}')).total_seconds()) for x in P[l]),default=1e9)>=150*60 for l,t in zip(B,z))
        if ok:o.append(r)
    return o
if __name__=='__main__':
    m=sys.argv[1];t=D.date.fromisoformat(m+'-01')
    while t.isoformat()[:7]==m:
        k=t.isoformat();n=[len({x for x in P[l] if x.date()==t}) for l in B];F=[str(v['n']).replace('stm_','')[:20] for v in sorted(d.values(),key=lambda v:v['t']) if v['t'][:10]==k and v['b']==B['de'] and not v.get('draft')]
        print(k[8:],n,'frei',''.join(frei(k)),'|',', '.join(F));t+=D.timedelta(1)
