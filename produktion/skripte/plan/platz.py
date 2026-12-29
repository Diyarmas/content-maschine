# platz.py <von> <bis> <clip> … : fertige Clips auf freie Plaetze verteilen (je Sprache, alle Abstandsregeln), schreibt /tmp/platz.json
import json,sys,datetime as D
from collections import defaultdict
L=json.load(open('ledger.json'));B=dict(de='7925556',en='8100147',es='8382915',pt='8441257',fr='8586907')
R=dict(M=('07:00','02:00','03:00','08:00','07:30'),N=('12:00','07:00','12:00','13:00','12:00'),A=('17:00','19:00','17:00','17:00','17:00'),E=('20:00','13:00','20:00','20:00','20:00'))
F=lambda s:D.datetime.fromisoformat(s[:16])
P={l:[F(v['t']) for v in L.values() if v['b']==b and not v.get('draft')] for l,b in B.items()}
N={l:defaultdict(set) for l in B}
for v in L.values():
    if v.get('draft'):continue
    for l,b in B.items():
        if v['b']==b:N[l][v['t'][:10]].add((str(v['n']),str(v.get('txt',''))[:60]))
def fam(n,x=''):
    n=n.replace('springerl_','springer_').replace('pingul_','pingu_').replace('altkueche','wandel').replace('altpick','pick3w').replace('altfisch','pick3w').replace('altkueken','pick3w').replace('altkizi','wandel').replace('fangfeld','versteck').replace('zaehltrick','versteck').replace('wegtrick','versteck').replace('mixstopp','vier').replace('finger_','versteck_')
    s=(n+' '+x).lower()
    if 'flagge' in n: return 'flagge'
    if n.startswith('raus'): return 'raus'
    if n.startswith('lebt3'): return 'lebt'
    if n.startswith('wandel') or 'eränd' in s or 'changing' in s: return 'wandel'
    if n.startswith('pick3w') or any(k in s for k in('wähle einen','pick one','elige uno','escolhe um','choisis-en','aber wo ist dein','but where is your','dónde está','onde está o t','où est le t')): return 'pick'
    if n.startswith('zahn') or '⚙' in s: return 'zahn'
    if n.startswith('zaehlweise'): return 'fakt'
    return n.split('_')[0]
MIN=dict(versteck=8,echo=9,leben=10,kiste=12,oder=12,fehlt=8,folge=8,fakt=10,stoppwas=12,eins=10,regen=6,zweimal=6,blind=12,mix=9,vier=6,goldjagd=14,errate=10,wandel=2,lebt=2,pick=3,bahn=12,balken=10,blase=10,springer=10,handy=10,leser=10,spirale=10,gemaelde=12,taucht=9,starr=9,kinder=20,zahn=11,raus=8,huepf=5,pruef4=5,flagge=8,seil=8)
V0,V1=map(D.date.fromisoformat,sys.argv[1:3]);C=[a.split(':')[0] for a in sys.argv[3:]];NUR={a.split(':')[0]:a.split(':')[1].split(',') for a in sys.argv[3:] if ':' in a}
import os as _os
_WE=set(_os.listdir('/home/claude/content-maschine/produktion/hq3d/nachbau/p3'))
WS=lambda x:x if x in _WE and x!='eis' or x=='eis' and x in _WE else x[:-1] if x[:-1] in _WE and x[-1] in 'krws' else x
W=lambda n:WS(''.join(c for c in n.split('_')[-1] if c.isalpha())) if fam(n) in('wandel','lebt','taucht','starr','mix','zweimal','regen','fehlt','folge') else None
# Jahreszeiten: Welt -> erlaubte Zeit (MM-TT)
SAISON=dict(kuerbis=('09-15','11-03'),spuk=('09-15','11-03'),mgrusel=('09-15','11-03'),mgeschenk=('12-01','12-24'),ei=('03-01','04-20'))
def ok(l,c,t):
    w=W(c);w='ei' if w=='eis' and c.startswith('wandel5') else w;x=t.strftime('%m-%d')
    if w in SAISON and not SAISON[w][0]<=x<=SAISON[w][1]: return False
    if w in('schnee','mwinter') and '03-01'<=x<='11-15': return False
    if min(abs((t-x).total_seconds()) for x in P[l])<150*60: return False
    if fam(c)=='flagge' and any(fam(n,x) in('wandel','lebt') for n,x in N[l][t.date().isoformat()]): return False
    f=fam(c);m=MIN.get(f,5)
    for k in range(-max(10,m-1),max(10,m-1)+1):
        d=(t.date()+D.timedelta(k)).isoformat()
        for n,x in N[l][d]:
            if abs(k)<m and fam(n,x)==f: return False
            if {fam(n,x),f}=={'taucht','starr'} and abs(k)<3: return False
            if {fam(n,x),f}=={'wandel','lebt'} and k==0: return False
            if {fam(n,x),f}=={'raus','pick'} and k==0: return False
            if c.startswith('pruef4') and k==0 and n.startswith('runde'): return False
            if W(c) and len(W(c))>=3 and abs(k)<6 and (W(c) if W(c).startswith('schne') else W(c)[:5]) in n: return False
    return True
S=[];d=V0
while d<=V1:
    for r in 'MNAE': S.append((d,r))
    d+=D.timedelta(1)
O=[]
_DA={str(v['n']).replace('stm_','') for v in L.values()}
for c in C:
    if c.replace('stm_','') in _DA: print('SCHON GEPLANT',c);continue
    best=None
    for d,r in S:
        ls=[l for i,l in enumerate(B) if l in NUR.get(c,B) and len([x for x in P[l] if x.date()==d])<4 and ok(l,c,D.datetime.combine(d,D.time.fromisoformat(R[r][i])))]
        if ls and (best is None or len(ls)>len(best[2])): best=(d,r,ls)
        if len(ls)==len(NUR.get(c,B)): break
    if not best: print('kein Platz',c);continue
    d,r,ls=best;Z={}
    for l in ls: Z[l]=D.datetime.combine(d,D.time.fromisoformat(R[r][list(B).index(l)]))
    for l in [x for x in NUR.get(c,B) if x not in ls]:
        for d2,r2 in S:
            t=D.datetime.combine(d2,D.time.fromisoformat(R[r2][list(B).index(l)]))
            if len([x for x in P[l] if x.date()==d2])<4 and ok(l,c,t): Z[l]=t;break
    for l,t in Z.items(): P[l].append(t);N[l][t.date().isoformat()].add((c,''))
    O.append((c,{l:t.isoformat()[:16] for l,t in Z.items()}));print(c,{l:t.isoformat()[5:16] for l,t in Z.items()})
json.dump(O,open('/tmp/platz.json','w'))
