# Stand fuer die Stunden-Uebersicht
import json,collections,datetime
L=json.load(open('/home/claude/hq/jahr/ledger.json'));B={'7925556':'DE','8100147':'EN','8382915':'ES','8441257':'PT','8586907':'FR'};n=datetime.datetime.now().isoformat()[:16]
for b,l in B.items():
    s={x['t'] for x in L.values() if x['b']==b and x['t']>n and not x['draft']};d=collections.Counter(t[:10] for t in s);v=[k for k in sorted(d) if d[k]>=4]
    e=datetime.date(2026,12,26)
    while d[str(e)]>=4: e+=datetime.timedelta(1)
    print(l,'Posts',len(s),'Entwuerfe',len([1 for x in L.values() if x['b']==b and x['t']>n and x['draft']]),'letzter',max(s)[:10],'lueckenlos 4/Tag bis',e-datetime.timedelta(1),'| Tage mit 4+:',len(v),'von',len(d))
