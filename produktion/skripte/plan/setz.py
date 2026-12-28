# setz.py <clip> … [--ab YYYY-MM-DD] : bester freier Platz (alle 5 Sprachen) je Clip: Abstand gleiche Reihe >= 2 Tage, gleiche Figurenwelt >= 6 Tage. Gibt fertige neu.sh-Zeilen aus
import json,sys,re,datetime as D
L=json.load(open('/home/claude/hq/jahr/ledger.json'));BL={'7925556':'de','8100147':'en','8382915':'es','8441257':'pt','8586907':'fr'};O=('de','en','es','pt','fr')
R=dict(M=('07:00','02:00','03:00','08:00','07:30'),N=('12:00','07:00','12:00','13:00','12:00'),A=('17:00','19:00','17:00','17:30','17:00'),E=('21:00','13:00','21:00','21:00','21:00'))
a=[x for x in sys.argv[1:] if not x.startswith('--')];ab='2027-03-01'
if '--ab' in sys.argv: ab=sys.argv[sys.argv.index('--ab')+1];a.remove(ab)
m=lambda t:int(t[:2])*60+int(t[3:5])
P={}
for v in L.values():
    if v.get('draft'): continue
    d,h=v['t'].split('T');P.setdefault((BL[str(v['b'])],d),[]).append((m(h),v['n'].replace('stm_','')))
fam=lambda c:'wandel' if c.startswith('wandel') else c.split('_')[0]
def welt(c): 
    x=c.split('_')
    return re.sub(r'\d|(?<=\w)[kr]$','',x[1]) if x[0] in('lebt3','wandel4','wandel5','pick3w') and len(x)>1 else None
F={};W={}
for (l,d),x in P.items():
    if l!='de': continue
    for _,n in x: F.setdefault(fam(n),set()).add(d);w=welt(n);w and W.setdefault(w,set()).add(d)
A=dict(lebt3=2,wandel=2,pick3w=3,pruef4=5,runde=5);T=lambda s:D.date.fromisoformat(s)
for c in a:
    d=T(ab)
    while d.year<2028:
        s=d.isoformat();ok=None
        for r,z in R.items():
            if all(len(P.get((l,s),[]))<4 and all(abs(m(z[i])-q)>=150 for q,_ in P.get((l,s),[])) for i,l in enumerate(O)): ok=r;break
        w0=welt(c)
        if w0 in('kuerbis','spuk','mgrusel') and not '09-15'<=s[5:]<='11-03': d+=D.timedelta(1);continue # Saison
        if w0 in('schnee','mwinter') and '03-01'<=s[5:]<='11-15': d+=D.timedelta(1);continue
        if w0=='mgeschen' or c.startswith(('wandel5_mgeschenk','pick3w_mgeschenk')):
            if not '12-01'<=s[5:]<='12-24': d+=D.timedelta(1);continue
        near=lambda S,k:any(abs((T(x)-d).days)<k for x in S)
        if ok and not near(F.get(fam(c),()),A.get(fam(c),10)) and not near(W.get(welt(c),()),6): break
        d+=D.timedelta(1)
    for i,l in enumerate(O): P.setdefault((l,s),[]).append((m(R[ok][i]),c))
    F.setdefault(fam(c),set()).add(s);w=welt(c);w and W.setdefault(w,set()).add(s);print('bash neu.sh',c,s,*R[ok])
