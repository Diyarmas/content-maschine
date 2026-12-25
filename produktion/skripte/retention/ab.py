# ab.py: beantwortet die offenen A/B-Fragen aus dem Bestand (Index = Views/Median Sprache x Plattform x 9 Tage)
import idx,json,re,statistics as S,datetime as D,collections
V=idx.V;md=lambda L:(round(S.median(L),2),len(L)) if L else None
print('Uhrzeit (Berlin) je Sprache, Index alle Plattformen')
for l in('de','en','es','pt','fr'):
    G=collections.defaultdict(list)
    for o in V:
        if o['l']==l: G[(o['t'].hour)].append(o['i'])
    print(l,{h:md(x) for h,x in sorted(G.items()) if len(x)>=12})
print('Wochentag',{d:md([o['i'] for o in V if o['t'].weekday()==d]) for d in range(7)})
print('Prozent-Behauptung im Text ja/nein',{p:(md([o['i'] for o in V if o['p']==p and re.search(r'\d ?%',o['x'])]),md([o['i'] for o in V if o['p']==p and not re.search(r'\d ?%',o['x'])])) for p in('IG','TT','FB','YT')})
print('Textlaenge',{p:{k:md([o['i'] for o in V if o['p']==p and a<=len(o['x'])<b]) for k,a,b in(('<100',0,100),('100-200',100,201),('201-350',201,351),('>350',351,9999))} for p in('IG','TT','FB')})
O=json.load(open('all.json'));O=[o for o in O if o['v']>=100 and o['t']>'2026-11-28' and o['du']>5];M={l:S.median(o['v'] for o in O if o['l']==l) for l in('de','en','es','pt','fr')}
print('Laenge IG/TT',{k:(md([o['v']/M[o['l']] for o in O if a<=o['du']<b]),'Watch',md([o['w'] for o in O if a<=o['du']<b]),'Skip',md([o['s'] for o in O if a<=o['du']<b])) for k,a,b in(('<20',0,20),('20-30',20,30),('30-45',30,45),('45-60',45,60),('60-90',60,90),('>90',90,999))})
print('Teilen je 1000',sorted(((round(1000*sum(o['sh'] for o in L)/sum(o['v'] for o in L),1),f,len(L)) for f,L in (lambda G:[G[x['f']].append(x) for x in __import__('fmt').O] and G)(collections.defaultdict(list)).items()),reverse=True)[:10])
