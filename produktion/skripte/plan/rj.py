# rj.py <clip…> : Update-Angaben fuer reparierte Serien-Clips aus lokalen Texten (nur fuer Termine ab 10.01.2027: alle 4 Netze)
import json,sys;from post import info,LB
L=json.load(open('ledger.json'));R={v:k for k,v in LB.items()}
for c in sys.argv[1:]:
    for u,e in L.items():
        if e['n'].replace('stm_','')==c and not e.get('draft'):
            l=R[str(e['b'])]
            if e['t']<'2027-01-10' and l=='en': print('VOR 10.01. -> rep_json',c,l,e['t'],u);continue
            i=info(c,l,e['t']);print(c,l,'| id',e['id'],'| uuid',u,'| blog',e['b'],len(i['text']));print(json.dumps(i,ensure_ascii=False,separators=(',',':')))
