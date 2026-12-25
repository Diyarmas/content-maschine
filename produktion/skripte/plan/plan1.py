import json,sys,subprocess
sys.path.insert(0,'/home/claude/content-maschine/produktion/hq3d')
from texte_brief import X;from texte_var import XV
P='''2027-01-16 EN goldfisch
2027-01-16 ES goldfisch
2027-01-16 PT goldfisch
2027-01-19 DE versteck
2027-01-19 EN versteck
2027-01-19 ES versteck
2027-01-19 PT versteck
'''
T={20:['kamm3','springt_ente','wurf','schatten'],21:['kaffee_saft','zaehl_panda','tuer_b'],22:['kilo3','tuer_b'],23:['pingu'],24:['zug3','flaschen','saug','schatten'],25:['zaehl_katze','damen'],26:['schwamm3','wandel_all3','springt_fuchs'],27:['pingu_ente','springer'],28:['holz3','plus','kaffee_mond'],29:['goldfisch','blick','schatten'],30:['tuch3','wandel_riff3','springt_huhn'],31:['zaehl_grund','pingu_baer']}
R={'de':['07:00','12:00','17:00','21:00'],'en':['02:00','07:00','13:00','19:00'],'es':['03:00','12:00','17:00','21:00'],'pt':['08:00','13:00','17:30','21:00'],'fr':['07:30','12:00','17:00','21:00']}
B={'de':'7925556','en':'8100147','es':'8382915','pt':'8441257','fr':'8586907'}
L=json.load(open('ledger.json'));m=lambda t:int(t[:2])*60+int(t[3:5])
used={l:set(x['n'] for x in L.values() if x['b']==B[l]) for l in B};O=[]
for l in used: used[l].add('fibo')
def frei(l,d):
    q=[m(x['t'][11:]) for x in L.values() if x['b']==B[l] and x['t'][:10]==d and not x['draft']];r=[]
    for s in R[l]:
        if len(q)<4 and all(abs(m(s)-k)>=150 for k in q): r.append(s);q.append(m(s))
    return r
over={l:[] for l in B}
for z in P.strip().split('\n'):
    d,l,c=z.split();l=l.lower();f=frei(l,d)
    if f: O.append((d,f[0],l,c));used[l].add(c)
for day,C in T.items():
    d=f'2027-01-{day:02d}'
    for l in B:
        F=frei(l,d);K=[c for c in C if c not in used[l] and not(c=='saug' and l=='es') ]
        for s in F:
            c=K.pop(0) if K else None
            if not c: O.append((d,s,l,'??'));continue
            O.append((d,s,l,c));used[l].add(c)
        over[l]+=[c for c in K]
json.dump(O,open('plan1.json','w'));
for d in sorted(set(o[0] for o in O)): print(d[5:],' | '.join(f'{l} '+', '.join(f'{s} {c}' for D,s,k,c in O if D==d and k==l) for l in B))
print(over,len(O))
