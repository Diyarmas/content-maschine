# unbenutzt.py : fertige Clips (shas.json), die in einer Sprache noch nirgends im Plan stehen -> clip:sprachen
import json,re
S=json.load(open('/home/claude/voice/shas.json'));L=json.load(open('ledger.json'));B={'7925556':'de','8100147':'en','8382915':'es','8441257':'pt','8586907':'fr'}
U={}
for v in L.values(): U.setdefault(re.sub('^stm_','',str(v['n'])),set()).add(B[str(v['b'])])
H={}
for k in S:
    m=re.match(r'stm_(.+)_(de|en|es|pt|fr)\.mp4$',k)
    if m: H.setdefault(m[1],set()).add(m[2])
for c in sorted(H):
    f=H[c]-U.get(c,set())
    if f and c in U: print(c,'',','.join(sorted(f)))
print('--- gar nicht im Plan:',' '.join(sorted(c for c in H if c not in U)))
