# zeile.sh <clip>… : ps-Zeilen mit neuen shas + aktuelle ids
cd /home/claude/hq/jahr; python3 - "$@" <<'P'
import json,sys,subprocess as sp
L=json.load(open('ledger.json'));B={'de':'7925556','en':'8100147','es':'8382915','pt':'8441257','fr':'8586907'}
for c in sys.argv[1:]:
    for l,b in B.items():
        for u,e in L.items():
            if e['b']==b and e['n']==c and e['t']>'2026-12-28T07': print(e['id'],u,e.get('net'),sp.run(['python3','ps.py',c,l,e['t'][:16]],capture_output=True,text=True).stdout.strip().replace('\n',' ⏎ '))
P
