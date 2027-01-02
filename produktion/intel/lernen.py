#!/usr/bin/env python3
"""Lernschritt des Tageslaufs: Was macht Videos stark, was bringt Follower, was aendern wir?
Aufruf: python3 lernen.py <intel.db> <zuordnung.json>
Hit = mindestens 5-fach normal (Median desselben Kontos im Umkreis von 5 Tagen). Jede Regel wird in zwei Zeithaelften geprueft:
HAELT = in beiden Haelften auf derselben Seite vom Durchschnitt, WACKELT = nur in einer. Nur HAELT darf zu Aenderungen im Plan fuehren.
Keine Ergebnisse ins Repo (oeffentlich), nur in die Dashboard-Datenbank."""
import sqlite3,json,sys,collections,statistics as st,datetime as dt
c=sqlite3.connect(sys.argv[1]);zu=json.load(open(sys.argv[2]));zu=zu.get('zuordnung',zu)
if isinstance(zu,str):zu=json.loads(zu)
V={}
for r in c.execute('select id,netz,sprache,veroeffentlicht,laenge,format,hook_art,text from videos'):
    V[r[0]]=dict(id=r[0],n=r[1],s=r[2],t=dt.datetime.fromisoformat(r[3])+dt.timedelta(hours=1),L=r[4],f=zu.get(r[0],r[5]),h=r[6],x=(r[7] or '').replace('\n',' '),m=[])
for r in c.execute('select id,alter_h,views,skiprate from messpunkte order by messzeit'):
    if r[0] in V and r[2] is not None:V[r[0]]['m'].append(r[1:])
NEU=max(v['t'] for v in V.values());AB=NEU-dt.timedelta(days=45);G=collections.defaultdict(list)
for v in V.values():
    if v['m'] and v['t']>=AB:v['v']=max(m[1] for m in v['m']);v['alt']=v['m'][-1][0] or 0;v['sk']=v['m'][-1][2];G[v['n'],v['s']].append(v)
B=[]
for L in G.values():
    for v in L:
        if v['alt']<(72 if v['n']=='FB' else 48):continue
        u=[w['v'] for w in L if w is not v and abs((w['t']-v['t']).total_seconds())<5*86400 and w['alt']>=40]
        if len(u)>=6 and st.median(u)>=50:v['r']=v['v']/st.median(u);B.append(v)
if not B:sys.exit('zu wenig Daten')
hit=lambda L:100*sum(v['r']>=5 for v in L)/len(L) if L else 0
B.sort(key=lambda v:v['t']);mi=B[len(B)//2]['t'];H1=[v for v in B if v['t']<mi];H2=[v for v in B if v['t']>=mi];b0,b1,b2=hit(B),hit(H1),hit(H2)
print(f'GRUNDLAGE {len(B)} gewertete Posts seit {AB:%d.%m.%Y}, Hits {b0:.1f} % (Haelften {b1:.1f} / {b2:.1f})')
def tab(name,key,mn=24,S=None):
    q=collections.defaultdict(list)
    for v in S or B:
        k=key(v)
        if k is not None:q[k].append(v)
    print('\n##',name)
    for k,L in sorted(q.items(),key=lambda a:-hit(a[1])):
        if len(L)<mn:continue
        a=[v for v in L if v['t']<mi];b=[v for v in L if v['t']>=mi]
        u='zu frisch' if min(len(a),len(b))<8 else 'HAELT' if (hit(a)-b1)*(hit(b)-b2)>0 and abs(hit(L)-b0)>=3 else 'WACKELT' if (hit(a)-b1)*(hit(b)-b2)<=0 else 'normal'
        print(f'{str(k)[:34]:34} n={len(L):4} Hits {hit(L):4.0f} %  ({hit(a):.0f}/{hit(b):.0f})  {u}')
W='Mo Di Mi Do Fr Sa So'.split();la=lambda v:None if not v['L'] else 'unter 15 s' if v['L']<15 else '15-25 s' if v['L']<25 else '25-35 s' if v['L']<35 else '35-50 s' if v['L']<50 else 'ueber 50 s'
tab('FORMAT',lambda v:v['f']);tab('EINSTIEG',lambda v:v['h']);tab('LAENGE',la);tab('WOCHENTAG',lambda v:W[v['t'].weekday()])
# Wochentag ohne Einfluss von Format und Plattform
print('\n## WOCHENTAG bereinigt um Format und Plattform (beobachtet / erwartet)')
for w in range(7):
    q=collections.defaultdict(lambda:[[],[]])
    for v in B:q[v['f'],v['n']][v['t'].weekday()==w].append(v['r']>=5)
    P=[(a,b) for a,b in q.values() if a and b];print(W[w],sum(sum(b) for _,b in P),'/',round(sum(len(b)*sum(a)/len(a) for a,b in P),1))
# Muster, jeweils gegen dasselbe Format auf derselben Plattform gerechnet (beobachtet / erwartet, auch je Zeithaelfte)
import re
C=re.compile(r'(Wähl|Such|Merk|Stopp|Find|Tipp|Zähl|Pick|Stop|Tap|Choose|Count|Elige|Busca|Para|Pausa|Cuenta|Escolhe|Pára|Conta|Choisis|Arrête|Mets|Trouve|Compte|Encuentra|Encontra)')
K=collections.defaultdict(list);ab={};nh={};N=collections.defaultdict(list)
for L in G.values():
    for v in L:K[v['n'],v['s'],v['f']].append(v)
for L in K.values():
    L.sort(key=lambda v:v['t'])
    for a,b in zip(L,L[1:]):ab[b['id']]=(b['t']-a['t']).total_seconds()/86400
for v in B:N[v['n'],v['s']].append(v)
for L in N.values():
    for a,b in zip(L,L[1:]):nh[b['id']]=a['r']>=5 and (b['t']-a['t']).days<2
def ber(name,ja,S=None,mn=20):
    Z=[]
    for T in(S or B,[v for v in S or B if v['t']<mi],[v for v in S or B if v['t']>=mi]):
        q=collections.defaultdict(lambda:[[],[]])
        for v in T:
            k=ja(v)
            if k is not None:q[v['f'],v['n']][bool(k)].append(v['r']>=5)
        P=[(a,b) for a,b in q.values() if a and b];Z.append((sum(len(b) for _,b in P),sum(sum(b) for _,b in P),sum(len(b)*sum(a)/len(a) for a,b in P)))
    if Z[0][0]<mn:return
    u='HAELT' if (Z[1][1]-Z[1][2])*(Z[2][1]-Z[2][2])>0 and abs(Z[0][1]-Z[0][2])>=max(4,1.5*Z[0][2]**.5) else 'unklar'
    print(f'{name:42} n={Z[0][0]:4} {Z[0][1]:3} / {Z[0][2]:5.1f}   ({Z[1][1]}/{Z[1][2]:.1f} ; {Z[2][1]}/{Z[2][2]:.1f})  {u}')
print('\n## MUSTER bereinigt (Hits beobachtet / erwartet)')
ber('Text beginnt mit Aufforderung',lambda v:bool(C.match(v['x'])))
ber('Frage im ersten Satz',lambda v:'?' in re.split(r'(?<=[.!?])',v['x'])[0])
ber('Text ab 150 Zeichen',lambda v:len(v['x'])>=150)
ber('Zahl in den ersten 40 Zeichen',lambda v:bool(re.search(r'\d',v['x'][:40])))
ber('gleiches Format vor hoechstens 1 Tag',lambda v:ab[v['id']]<1.5 if v['id'] in ab else None)
ber('gleiches Format vor 2-3 Tagen',lambda v:1.5<=ab[v['id']]<3.5 if v['id'] in ab else None)
ber('direkt nach einem Hit im selben Konto',lambda v:nh.get(v['id']))
for s in('de','en','es','pt','fr'):
    for lab,a,b in(('00-04',0,5),('05-08',5,9),('09-12',9,13),('13-16',13,17),('17-20',17,21)):ber(f'{s} {lab} Uhr (ohne YouTube)',lambda v:a<=v['t'].hour<b,[v for v in B if v['s']==s and v['n']!='YT'])
# Wegwischen nur innerhalb desselben Formats vergleichen (Formate haben sehr verschiedene Normalwerte)
I=[v for v in B if v['n']=='IG' and v['sk'] is not None];q=collections.defaultdict(list)
for v in I:q[v['f'],v['s']].append(v)
lo,ho=[],[]
for L in q.values():
    if len(L)>=4:
        m=st.median(v['sk'] for v in L);lo+=[v for v in L if v['sk']<m];ho+=[v for v in L if v['sk']>m]
print(f'\n## WEGWISCHEN (Instagram, gleiches Format und gleiche Sprache): seltener als ueblich {hit(lo):.0f} % Hits (n={len(lo)}), haeufiger {hit(ho):.0f} % (n={len(ho)})')
fs=collections.defaultdict(list)
for v in I:fs[v['f']].append(v['sk'])
print('Ueblich je Format:',', '.join(f'{k} {st.median(x):.0f}' for k,x in sorted(fs.items(),key=lambda a:st.median(a[1])) if len(x)>=8))
print('\n## EINSTIEGE, DIE AM SCHNELLSTEN WEGGEWISCHT WURDEN (letzte 7 Tage, gegen Format) -> Einstieg gleicher geplanter Videos umbauen')
X=sorted([v for v in I if v['t']>=NEU-dt.timedelta(days=9)],key=lambda v:v['sk']-st.median(fs[v['f']]),reverse=True)
for v in X[:8]:print(f"+{v['sk']-st.median(fs[v['f']]):.0f}",v['s'],v['f'],'|',v['x'][:80])
print('\n## EINSTIEGE, DIE AM BESTEN HIELTEN (letzte 7 Tage)')
for v in X[-8:][::-1]:print(f"{v['sk']-st.median(fs[v['f']]):.0f}",v['s'],v['f'],'|',v['x'][:80])
# Follower
F={'TK':'TKEV07','IG':'IGEV01','YT':'YTEV01','FB':'FBEV17'};print('\n## FOLLOWER: Aufrufe je neuem Follower (28 Tage)')
S={}
for n,f in F.items():
    for s in('de','en','es','pt','fr'):
        d=dict(c.execute('select datum,wert from konto_tage where netz=? and feld=? and sprache=?',(n,f,s)).fetchall());S[n,s]=d
        z=[x for x in sorted(d) if x>=(NEU-dt.timedelta(days=28)).date().isoformat()]
        if len(z)>5 and d[z[-1]]-d[z[0]]>=20:
            a=sum(v['v'] for v in G[n,s] if v['t']>=NEU-dt.timedelta(days=28));print(n,s,round(a/(d[z[-1]]-d[z[0]])),f'(+{d[z[-1]]-d[z[0]]:.0f})')
print('\n## FOLLOWER JE FORMAT (Naeherung: Zuwachs vom Vortag bis 4 Tage nach dem Post, nach Aufrufen auf alle Videos des Fensters verteilt)')
q=collections.defaultdict(lambda:[0,0,0])
for (n,s),L in G.items():
    d=S.get((n,s),{})
    for v in L:
        if v['v']<3000:continue
        t=v['t'].date();a,b=[(t+dt.timedelta(days=i)).isoformat() for i in(-1,4)]
        if a in d and b in d:
            ges=sum(w['v'] for w in L if -1<=(w['t'].date()-t).days<=4);e=q[v['f'],n];e[0]+=(d[b]-d[a])*v['v']/ges;e[1]+=v['v'];e[2]+=1
for (f,n),(g,a,k) in sorted(q.items(),key=lambda x:-x[1][0]/x[1][1]):
    if k>=3:print(f'{f[:28]:28} {n} {1000*g/a:5.1f} je 1.000 Aufrufe (n={k})')
