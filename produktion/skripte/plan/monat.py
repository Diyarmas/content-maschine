# monat.py <von> <bis> : verteilt Vorrat auf freie Slots (gleicher Clip alle Sprachen am selben Tag), Abstand je Formatfamilie -> plan_<von>.json
import glob,json,re,sys,datetime as D,collections;sys.path.insert(0,'/home/claude/hq/jahr')
from frei import frei,L,S
v,b=sys.argv[1:3];H='/home/claude/content-maschine/produktion/hq3d/';LB={'7925556':'de','8100147':'en','8382915':'es','8441257':'pt','8586907':'fr'}
G={}
for f in glob.glob(H+'posts27/2027*_de.json'):
    m=re.search(r'(?:/|neu_|stm_)([a-z]+\d?_\w+)_de\.mp4',open(f).read());G[f[-18:-8]]=re.sub('^(neu|stm)_','',m.group(1)) if m else ''
FAM=lambda n:{'murmel':'murmel','schnitt':'schnitt','flaeche':'flaeche','streu':'zahl','schulte':'zahl','ringe':'zahl','turm':'dopp','spender':'dopp','duell':'dopp','seil':'seil','pixel':'pixel','robo':'robo','sort':'sort','haus':'haus','farbe':'farbe','pick':'pick','tank':'tank','springt':'springt','pingu':'pingu','zaehl':'zaehl','kugel':'kugel'}.get(n.split('_')[0],'3d' if n.endswith('3') else n.split('_')[0])
AB=dict(murmel=5,schnitt=5,flaeche=5,zahl=5,dopp=5,seil=6,pixel=5,robo=5,sort=6,haus=6,farbe=6,pick=3,tank=6,springt=7,pingu=7,zaehl=7,**{'3d':2},kugel=6)
bel=collections.defaultdict(list);bel['kugel']+=[D.date(2027,2,5),D.date(2027,2,12)]
for y in L.values():
    if y['b']=='7925556':
        t=y['t'][:10];n=re.sub('^stm_','',y['n']);k=G.get(t,'') if y['t'][11:]=='17:00' and t in G and t>='2027-02-16' else n;bel[FAM(k) if re.match('[a-z]+\\d?_|\\w+3$',k) else 'x'].append(D.date.fromisoformat(t))
geplant={re.sub('^stm_|_x$','',y['n']) for y in L.values()}|{G[d] for d in G if d<='2027-08-26'}
P=json.load(open('/home/claude/hq/jahr/vorrat.json'));P=[c for c in P if not any(c['c']==g for g in geplant) or c.get('nur')]
d=D.date.fromisoformat(v);e=D.date.fromisoformat(b);O=[];last=collections.defaultdict(list,{k:list(x) for k,x in bel.items()})
while d<=e:
    F={b_:frei(b_,str(d)) for b_ in S};n=max(map(len,F.values()));tagf=set()
    for i in range(n):
        for c in P:
            f=FAM(c['c'])
            if f in tagf or any(abs((d-q).days)<AB.get(f,5) for q in last[f]): continue
            la=[b_ for b_ in S if len(F[b_])>i and (not c.get('nur') or LB[b_] in c['nur'])]
            if c.get('nur') and len(la)<len(c['nur']): pass
            for b_ in la: O.append([str(d),F[b_][i],LB[b_],c['c']])
            P.remove(c);tagf.add(f);last[f].append(d);break
        else: O.append([str(d),'-','alle','LEER'])
    d+=D.timedelta(1)
json.dump(O,open(f'/home/claude/hq/jahr/plan_{v}.json','w'));dd=collections.defaultdict(dict)
for a,t,l,c in O: dd[a].setdefault(c,[]).append(l+t)
for a in sorted(dd): print(a[5:],' | '.join(f"{c}:{len(x)}" for c,x in dd[a].items()))
print('Rest',[c['c'] for c in P])
