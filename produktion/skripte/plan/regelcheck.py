#!/usr/bin/env python3
"""Prueft den ganzen Plan (ledger.json) gegen die maschinell erkennbaren Lernregeln (produktion/LERNREGELN.md).
python3 regelcheck.py [ab-Datum]"""
import json,re,sys,collections,datetime as D
ab=sys.argv[1] if len(sys.argv)>1 else D.datetime.now().isoformat()[:16]
B={'7925556':'de','8100147':'en','8382915':'es','8441257':'pt','8586907':'fr'}
L=json.load(open('/home/claude/hq/jahr/ledger.json'))
K=lambda v:re.sub(r'^stm_','',str(v['n']))
R=[('Verschwindet statt Farbwechsel',lambda v:re.search(r'gone|altweg|Obststand|puesto de fruta|banca de fruta|fruit stand|stand de fruits',K(v)+str(v['txt']))),
('Schachbrett frontal (QR)',lambda v:re.match(r'springer_\d',K(v))),
('Hashtag gehirntest',lambda v:'gehirntest' in str(v['txt'])),
('Seilspiel auf YouTube',lambda v:K(v).startswith('seil_') and 'y' in v['net']),
('Behauptung (Prozent/die meisten)',lambda v:re.search(r'nur \d+ ?%|only \d+ ?%|solo (el )?\d+ ?%|Viele tippen|Many guess|Muchos se equiv|enganam-se',str(v['txt']))),
('Start nach 20 Uhr',lambda v:v['t'][11:16]>'20:00'),
('revier_ball gesperrt',lambda v:'revier_ball' in K(v))]
for n,f in R:
    T=sorted([v for v in L.values() if v['t']>ab and not v['draft'] and f(v)],key=lambda v:v['t'])
    print(f'{n}: {len(T)}')
    for v in T[:40]: print('   ',v['t'],B[str(v['b'])],v['id'],K(v)[:40])
