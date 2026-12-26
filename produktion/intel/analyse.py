#!/usr/bin/env python3
"""analyse.py -> /home/claude/intel/analyse.json + bericht.md : Index, Formate, Hooks, Plattformen, Lebenszyklus, Hypothesen (automatisch neu geprueft), Fruehwarnung/Schnellreaktion"""
import sqlite3,json,math,random,collections,statistics as S,datetime as D,os,re
from intel import db,NETZ,DIR
c=db();NOW=D.datetime.fromisoformat(c.execute('SELECT max(messzeit) FROM messpunkte').fetchone()[0]);JZ=NOW.strftime('%Y-%m-%d %H:%M')
med=lambda x:S.median(x) if x else None
V=[dict(r) for r in c.execute('SELECT * FROM videos')];M=collections.defaultdict(list)
for r in c.execute('SELECT * FROM messpunkte ORDER BY messzeit'): M[r['id']].append({k:r[k] for k in r.keys() if r[k] is not None})
for v in V:
    m=M[v['id']];z={}
    for p in m: z.update({k:x for k,x in p.items() if k not in('id','quelle')})   # letzter bekannter Wert je Kennzahl
    v.update({k:z.get(k) for k in ('views','reichweite','likes','kommentare','shares','saves','watch_s','watch_ges','completion','skiprate','retention','q_foryou','q_suche','alter_h')});v['t']=D.datetime.fromisoformat(v['veroeffentlicht']);v['m']=m
    if v['netz']=='TK' and v['views'] and v['watch_ges']: v['watch_s']=v['watch_ges']/v['views']
    v['ant']=min(1.6,v['watch_s']/v['laenge']) if v['watch_s'] and v['laenge'] and v['laenge']>4 else None
# Index = Views / Median gleicher Sprache+Plattform im 9-Tage-Fenster; nur Videos >= 48 h alt
R=[v for v in V if v['views'] and v['alter_h']>=48 and v['t']>=D.datetime(2026,11,28)]
B=collections.defaultdict(list);w=lambda t:(t-D.datetime(2026,11,28)).days//9
for v in R: B[v['sprache'],v['netz'],w(v['t'])].append(v['views'])
for v in R: v['i']=v['views']/max(1,S.median(B[v['sprache'],v['netz'],w(v['t'])]))
def ci(x,n=600):  # Bootstrap 80 % des Medians
    if len(x)<4: return None
    r=random.Random(1);q=sorted(S.median(r.choices(x,k=len(x))) for _ in range(n));return round(q[int(n*.1)],2),round(q[int(n*.9)],2)
def grp(key,L=R,mi=6):
    G=collections.defaultdict(list);[G[key(v)].append(v) for v in L if key(v) is not None];o=[]
    for k,x in G.items():
        if len(x)<mi: continue
        sk=[v['skiprate'] for v in x if v['skiprate']];wa=[v['watch_s'] for v in x if v['watch_s'] and v['netz']=='IG'];sh=[1000*(v['shares'] or 0)/v['views'] for v in x if v['views']>=200]
        o.append(dict(k=k,n=len(x),raetsel=len({v['beitrag'] for v in x}),index=round(med([v['i'] for v in x]),2),ci=ci([v['i'] for v in x]),hits=sum(v['i']>=5 for v in x),hitquote=round(100*sum(v['i']>=5 for v in x)/len(x)),anteil_posts=round(100*len(x)/len(L),1),anteil_views=round(100*sum(v['views'] for v in x)/sum(v['views'] for v in L),1),skip=round(med(sk),1) if sk else None,watch=round(med(wa),1) if wa else None,shares1000=round(S.mean(sh),2) if sh else None,netz={n:round(med([v['i'] for v in x if v['netz']==n]),2) for n in NETZ if any(v['netz']==n for v in x)},spr={l:round(med([v['i'] for v in x if v['sprache']==l]),2) for l in('de','en','es','pt','fr') if sum(v['sprache']==l for v in x)>=3}))
    return sorted(o,key=lambda d:(-d['hitquote'],-d['index']))
A=dict(stand=JZ,videos=len(V),messpunkte=sum(map(len,M.values())))
A['kopf']={f"{l}/{n}":dict(n=len(x),views=int(sum(v['views'] or 0 for v in x)),median=med([v['views'] for v in x if v['views'] and v['alter_h']>=48])) for l in('de','en','es','pt','fr') for n in NETZ for x in [[v for v in V if v['sprache']==l and v['netz']==n]]}
A['basis_hitquote']=round(100*sum(v['i']>=5 for v in R)/len(R),1);A['gewertet']=len(R);A['formate']=grp(lambda v:v['format']);A['hooks']=grp(lambda v:v['hook_art'])
LB=lambda x:None if not x else '<20 s' if x<20 else '20–30 s' if x<30 else '30–45 s' if x<45 else '45–60 s' if x<60 else '60–90 s' if x<90 else '>90 s'
A['laenge']=grp(lambda v:LB(v['laenge']));A['je_sprache']={l:[dict(k=d['k'],n=d['n'],hit=d['hitquote'],anteil=d['anteil_views'],index=d['index']) for d in grp(lambda v:v['format'],[v for v in R if v['sprache']==l],6)][:6] for l in('de','en','es','pt','fr')};A['je_netz']={NETZ[n]:[dict(k=d['k'],n=d['n'],hit=d['hitquote'],anteil=d['anteil_views'],index=d['index']) for d in grp(lambda v:v['format'],[v for v in R if v['netz']==n],6)][:6] for n in NETZ};A['stunde']=grp(lambda v:f"{v['sprache']} {v['t'].hour:02d}",mi=12)
A['beschreibung']=grp(lambda v:None if v['netz']=='YT' else '<100' if len(v['text'])<100 else '100–200' if len(v['text'])<=200 else '201–300' if len(v['text'])<=300 else '>300')
# Lebenszyklus: Anteil des heutigen Stands je Alter (Videos >= 7 Tage, mehrere Messungen)
LZ={}
for n in NETZ:
    K=collections.defaultdict(list)
    for v in V:
        if v['netz']!=n or not v['views'] or v['alter_h']<150 or v['views']<50: continue
        for p in v['m']:
            for a,b,k in((6,18,'12 h'),(18,30,'24 h'),(36,60,'48 h'),(60,84,'72 h'),(110,130,'5 Tage')):
                if a<=p['alter_h']<b and p.get('views') is not None: K[k].append(p['views']/v['views'])
    LZ[NETZ[n]]={k:[round(100*med(x)),len(x)] for k,x in K.items() if len(x)>=8}
A['lebenszyklus']=LZ
def rang(x): 
    o=sorted(range(len(x)),key=lambda i:x[i]);r=[0]*len(x)
    for j,i in enumerate(o): r[i]=j
    return r
def rho(a,b):
    if len(a)<12: return None
    a,b=rang(a),rang(b);n=len(a);return round(1-6*sum((x-y)**2 for x,y in zip(a,b))/(n*(n*n-1)),2)
def frueh(n,a,b):
    X=[(p['views'],v['views']) for v in V if v['netz']==n and v['alter_h']>=110 and v['views'] for p in v['m'] if a<=p['alter_h']<b and p.get('views') is not None];return rho([x[0] for x in X],[x[1] for x in X]),len(X)
A['frueh']={NETZ[n]:frueh(n,14,32) for n in NETZ}
# Plattformvergleich gleicher Raetsel
Q=collections.defaultdict(dict)
for v in R: Q[v['beitrag']][v['netz']]=v
A['kreuz']={f'{NETZ[a]}–{NETZ[b]}':[rho([q[a]['i'] for q in Q.values() if a in q and b in q],[q[b]['i'] for q in Q.values() if a in q and b in q]),sum(a in q and b in q for q in Q.values())] for a,b in(('IG','TK'),('IG','FB'),('IG','YT'),('TK','FB'),('TK','YT'),('FB','YT'))}
# Was haengt mit Reichweite zusammen
kor=lambda n,f:(lambda X:[rho([x[0] for x in X],[x[1] for x in X]),len(X)])([(v[f],v['i']) for v in R if v['netz']==n and v.get(f) is not None and v['views']>=100])
A['treiber']={NETZ[n]:{f:kor(n,f) for f in fs} for n,fs in(('IG',('skiprate','watch_s','ant')),('TK',('completion','watch_s','ant')),('FB',('watch_s','ant')),('YT',('watch_s','ant')))}
kz=lambda v:dict(s=v['sprache'],n=NETZ[v['netz']],t=v['t'].strftime('%d.%m. %H:%M'),x=v['titel'][:90],f=v['format'],v=int(v['views'] or 0),i=round(v['i'],1) if 'i' in v else None,url=v['url'],skip=v['skiprate'],w=round(v['watch_s'],1) if v['watch_s'] else None)
A['top']=[kz(v) for v in sorted(R,key=lambda v:-v['views'])[:25]]
# Beitraege (Summe ueber Plattformen) fuer Top/Flop der letzten 7 Tage
P=collections.defaultdict(list);[P[v['beitrag']].append(v) for v in V if v['t']>=NOW-D.timedelta(days=8)]
ml={l:med([sum(x['views'] or 0 for x in p) for p in P.values() if p[0]['sprache']==l and p[0]['alter_h']>=24]) for l in('de','en','es','pt','fr')}
W=[dict(s=p[0]['sprache'],t=p[0]['t'].strftime('%d.%m. %H:%M'),x=p[0]['titel'][:90],f=p[0]['format'],v=int(sum(x['views'] or 0 for x in p)),i=round(sum(x['views'] or 0 for x in p)/ml[p[0]['sprache']],2),n=len(p),alter=round(p[0]['alter_h'])) for p in P.values() if p[0]['alter_h']>=24 and ml[p[0]['sprache']] and len(p)>=3]
A['woche_top']=sorted(W,key=lambda d:-d['i'])[:12];A['woche_flop']=sorted(W,key=lambda d:d['i'])[:12]
# Schnellreaktion: junge Beitraege (< 48 h), die gegen gleich alte Videos herausragen
JU=[];AG=collections.defaultdict(list)
for v in V:
    for p in v['m']:
        if p.get('views') is not None and 5<=p['alter_h']<60: AG[v['sprache'],v['netz'],int(p['alter_h']//12)].append(p['views'])
for v in V:
    p=v['m'][-1] if v['m'] else None
    if p and p['messzeit']==max(x['messzeit'] for x in v['m']) and 5<=p['alter_h']<48 and p.get('views') and (NOW-D.datetime.fromisoformat(p['messzeit'])).total_seconds()<20*3600:
        b=AG[v['sprache'],v['netz'],int(p['alter_h']//12)]
        if len(b)>=8 and p['views']>=300: v['frueh']=p['views']/max(30,med(b));JU.append(dict(kz(v),alter=round(p['alter_h']),x_normal=round(v['frueh'],1)))
A['jung_stark']=sorted(JU,key=lambda d:-d['x_normal'])[:12]
# Hypothesen: jede Runde neu geprueft
HY=[]
def h(nr,text,pr,a,b,la,lb,mi=15):
    if len(a)<mi or len(b)<mi: st,bl='offen – zu wenig Daten',f'{la}: n={len(a)}, {lb}: n={len(b)}'
    else:
        r=random.Random(2);d=sorted(math.log(S.median(r.choices(a,k=len(a)))/S.median(r.choices(b,k=len(b)))) for _ in range(800));u=S.median(a)/S.median(b);st='bestätigt' if d[40]>0 else 'widerlegt' if d[759]<0 else 'offen – kein klarer Unterschied';bl=f'{la} {S.median(a):.2f} (n={len(a)}) gegen {lb} {S.median(b):.2f} (n={len(b)}), Faktor {u:.2f}'
    HY.append((nr,text,pr,st,bl,len(a)+len(b)))
I=lambda f,L=R:[v['i'] for v in L if f(v)]
h(1,'Videos von 30–45 s bekommen mehr Aufrufe als kürzere','Index nach Länge',I(lambda v:v['laenge'] and 30<=v['laenge']<45),I(lambda v:v['laenge'] and v['laenge']<30),'30–45 s','<30 s')
h(2,'„Nur 5 % schaffen das“ bringt mehr Aufrufe','Index mit/ohne Prozent-Behauptung',I(lambda v:v['hook_art']=='Zahl/Statistik'),I(lambda v:v['hook_art']!='Zahl/Statistik'),'mit %','ohne %')
h(3,'Beschreibungen mit 100–200 Zeichen bringen mehr Aufrufe als längere','Index nach Textlänge ohne YouTube',I(lambda v:v['netz']!='YT' and 100<=len(v['text'])<=200),I(lambda v:v['netz']!='YT' and len(v['text'])>200),'100–200','>200')
h(4,'„Such dir einen aus“ schlägt alle anderen Formate','Index Format gegen Rest',I(lambda v:v['format']=='Such dir einen aus'),I(lambda v:v['format']!='Such dir einen aus'),'Format','Rest')
h(5,'„5 Prüfungen“ läuft überdurchschnittlich','Index Format gegen Rest',I(lambda v:v['format']=='5 Prüfungen'),I(lambda v:v['format']!='5 Prüfungen'),'Format','Rest')
h(6,'Mitmach-Hooks („Such dir…“, „Wähle…“) schlagen direkte Fragen','Index nach Hook-Art',I(lambda v:v['hook_art']=='Auswahl/Mitmachen'),I(lambda v:v['hook_art']=='Direkte Frage'),'Mitmachen','Frage')
h(7,'Veränderungs-Videos laufen überdurchschnittlich','Index Format gegen Rest',I(lambda v:v['format']=='Veränderung'),I(lambda v:v['format']!='Veränderung'),'Format','Rest')
h(8,'Fangfragen werden öfter geteilt','Shares je 1.000 Aufrufe (ab 200 Aufrufen) + 0,1',[.1+1000*(v['shares'] or 0)/v['views'] for v in R if v['format']=='Fangfragen' and v['views']>=200],[.1+1000*(v['shares'] or 0)/v['views'] for v in R if v['format']!='Fangfragen' and v['views']>=200],'Fangfragen','Rest')
h(9,'Split Brain läuft überdurchschnittlich','Index Format gegen Rest',I(lambda v:v['format']=='Split Brain'),I(lambda v:v['format']!='Split Brain'),'Format','Rest')
h(10,'Erzählte Klassiker laufen schwächer als Mitmach- und Suchformate','Index Klassiker gegen Rest (umgekehrt)',I(lambda v:v['format']!='Geschichte/Klassiker'),I(lambda v:v['format']=='Geschichte/Klassiker'),'Rest','Klassiker')
h(11,'Niedrige Skip-Rate bringt auf Instagram mehr Aufrufe','Index bei Skip unter/über Median',*(lambda X,m:([v['i'] for v in X if v['skiprate']<m],[v['i'] for v in X if v['skiprate']>=m]))(*(lambda X:(X,med([v['skiprate'] for v in X])))([v for v in R if v['netz']=='IG' and v['skiprate']])),'niedrig','hoch')
h(12,'Riddle Time: Posts zwischen 6 und 9 Uhr (Berlin) laufen besser','Index EN morgens gegen Rest',I(lambda v:v['sprache']=='en' and 6<=v['t'].hour<9),I(lambda v:v['sprache']=='en' and not 6<=v['t'].hour<9),'morgens','Rest',10)
def hq(nr,text,f,g,la,lb):  # Trefferquote (>= 5-faches des Normalwerts)
    x=[v['i']>=5 for v in R if f(v)];y=[v['i']>=5 for v in R if g(v)]
    if len(x)<25 or len(y)<25: return HY.append((nr,text,'Trefferquote (≥5× normal)','offen – zu wenig Daten',f'{la} n={len(x)}, {lb} n={len(y)}',len(x)+len(y)))
    p,q=sum(x)/len(x),sum(y)/len(y);pp=(sum(x)+sum(y))/(len(x)+len(y));z=(p-q)/max(1e-9,math.sqrt(pp*(1-pp)*(1/len(x)+1/len(y))));HY.append((nr,text,'Trefferquote (≥5× normal)','bestätigt' if z>1.96 else 'widerlegt' if z<-1.96 else 'offen – kein klarer Unterschied',f'{la} {100*p:.0f} % (n={len(x)}) gegen {lb} {100*q:.0f} % (n={len(y)})',len(x)+len(y)))
fm=lambda n:(lambda v:v['format']==n,lambda v:v['format']!=n)
hq(13,'„Such dir einen aus“ bringt mehr Ausreißer nach oben',*fm('Such dir einen aus'),'Format','Rest')
hq(14,'„Was verändert sich?“ bringt mehr Ausreißer nach oben',*fm('Veränderung'),'Format','Rest')
hq(15,'„Nur einer lebt“ bringt mehr Ausreißer nach oben',*fm('Nur einer lebt/bewegt'),'Format','Rest')
hq(16,'„5 Prüfungen“ bringt mehr Ausreißer nach oben',*fm('5 Prüfungen'),'Format','Rest')
hq(17,'Mitmach-Hooks bringen mehr Ausreißer als andere Einstiege',lambda v:v['hook_art']=='Auswahl/Mitmachen',lambda v:v['hook_art']!='Auswahl/Mitmachen','Mitmachen','Rest')
hq(18,'Split Brain bringt weniger Ausreißer',lambda v:v['format']!='Split Brain',lambda v:v['format']=='Split Brain','Rest','Split Brain')
hq(19,'Erzählte Klassiker bringen weniger Ausreißer',lambda v:v['format']!='Geschichte/Klassiker',lambda v:v['format']=='Geschichte/Klassiker','Rest','Klassiker')
hq(20,'30–60 s bringt mehr Ausreißer als unter 30 s',lambda v:v['laenge'] and 30<=v['laenge']<60,lambda v:v['laenge'] and v['laenge']<30,'30–60 s','<30 s')
for nr,t,p,s,b,n in HY:
    a=c.execute('SELECT status FROM hypothesen WHERE nr=?',(nr,)).fetchone()
    c.execute('INSERT INTO hypothesen VALUES(?,?,?,?,?,?,?,?) ON CONFLICT(nr) DO UPDATE SET annahme=excluded.annahme,pruefung=excluded.pruefung,status=excluded.status,beleg=excluded.beleg,n=excluded.n,geprueft=excluded.geprueft',(nr,t,p,s,b,n,JZ,JZ))
    if not a or a[0]!=s: c.execute('INSERT INTO hyp_verlauf VALUES(?,?,?,?)',(nr,JZ,s,b))
c.commit()
A['hypothesen']=[dict(r) for r in c.execute('SELECT * FROM hypothesen ORDER BY nr')];A['hyp_verlauf']=[dict(r) for r in c.execute('SELECT * FROM hyp_verlauf ORDER BY zeit DESC LIMIT 40')]
# Konto
fo={'IG':'IGEV01','TK':'TKEV07','YT':'YTEV01','FB':'FBEV17'};A['follower']={}
for l in('de','en','es','pt','fr'):
    for n,f in fo.items():
        r=c.execute('SELECT datum,wert FROM konto_tage WHERE sprache=? AND netz=? AND feld=? AND wert>0 ORDER BY datum',(l,n,f)).fetchall()
        if r: A['follower'][f'{l}/{n}']=dict(jetzt=int(r[-1][1]),datum=r[-1][0],vor7=next((int(x[1]) for x in reversed(r) if x[0]<=(D.date.fromisoformat(r[-1][0])-D.timedelta(days=7)).isoformat()),None))
A['luecken']={f"{l}/{n}":{k:sum(v[k] is None for v in V if v['sprache']==l and v['netz']==n) for k in('views','reichweite','watch_s','laenge','shares','saves')} for l in('de','en','es','pt','fr') for n in NETZ}
A['letzte']={NETZ[n]:max(v['veroeffentlicht'] for v in V if v['netz']==n)[:16] for n in NETZ}
A['syncs']=[dict(r) for r in c.execute('SELECT messzeit,count(*) dateien,sum(zeilen) zeilen,sum(neu) neu,group_concat(NULLIF(fehler,\'\')) fehler FROM (SELECT substr(messzeit,1,13) messzeit,zeilen,neu,fehler FROM syncs) GROUP BY messzeit ORDER BY messzeit DESC LIMIT 30')]
A['empfehlungen']=[dict(r) for r in c.execute('SELECT * FROM empfehlungen ORDER BY nr DESC LIMIT 30')];A['trends']=[dict(r) for r in c.execute('SELECT * FROM trends ORDER BY nr DESC LIMIT 40')]
json.dump(A,open(DIR+'/analyse.json','w'),ensure_ascii=False,default=str)
if __name__=='__main__':
    print('STAND',JZ,'Videos',A['videos'],'Messpunkte',A['messpunkte'],'gewertet',len(R))
    for t in('formate','hooks','laenge','beschreibung'):
        print('##',t);[print(f"  {d['k']:28s} n{d['n']:4d} Hit {d['hitquote']}% Posts {d['anteil_posts']}% Views {d['anteil_views']}% Idx {d['index']:.2f} Skip {d['skip']} W {d['watch']} Sh {d['shares1000']} {d['netz']} {d['spr']}") for d in A[t]]
    [print('##',k,A[k][k2] and [(d['k'],d['n'],d['hit'],d['anteil']) for d in A[k][k2]][:5],k2) for k in('je_sprache','je_netz') for k2 in A[k]]
    print('## stunde',[(d['k'],d['n'],d['index']) for d in A['stunde']][:8])
    for k in('lebenszyklus','frueh','kreuz','treiber','follower','letzte'): print('##',k,A[k])
    for x in A['hypothesen']: print(x['nr'],x['status'],'|',x['annahme'],'|',x['beleg'])
    print('## jung');[print(' ',d['s'],d['n'],d['alter'],'h x',d['x_normal'],d['v'],d['x'][:60]) for d in A['jung_stark']]
    print('## woche top');[print(' ',d['s'],d['t'],d['v'],d['i'],d['n'],d['x'][:60]) for d in A['woche_top']]
    print('## flop');[print(' ',d['s'],d['t'],d['v'],d['i'],d['n'],d['x'][:60]) for d in A['woche_flop'][:8]]
