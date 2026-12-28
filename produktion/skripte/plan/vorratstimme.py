# vorratstimme.py : fertige Clips mit Stimme, die je Sprache noch nirgends eingeplant sind; plus: wo steht die stumme Fassung
import json,re,collections
N=dict(zip(['7925556','8100147','8382915','8441257','8586907'],['de','en','es','pt','fr']))
s=json.load(open('/home/claude/voice/shas.json'));L=json.load(open('ledger.json'))
kn=lambda n:re.sub(r'(_x|_n)$','',re.sub(r'^((stm|nt|neu)_)+','',n))
U=collections.defaultdict(list)
for x in L.values(): U[N[x['b']],kn(x['n'])].append((x['t'][5:16],'stumm' if x.get('stumm') else ''))
F=collections.defaultdict(set)
for k in s:
    m=re.match(r'(.+)_(de|en|es|pt|fr)\.mp4$',k)
    if m and not k.startswith('ohne'): F[m[1]].add(m[2])
for f,l in sorted(F.items()):
    r={x:U[x,kn(f)] for x in sorted(l)}
    fr=[x for x in r if not r[x]]; st={x:[z[0] for z in v if z[1]] for x,v in r.items() if any(z[1] for z in v)}
    if fr: print('FREI ',f,''.join(fr))
    elif st: print('STUMM',f,list(st.items())[:1],len(st))
