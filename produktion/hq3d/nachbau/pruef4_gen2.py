# pruef4_gen.py : Folgen aa–az der Reihe „5 Pruefungen“ (je genau eine Loesung), haengt an pruef4_folgen.json an
import json,random,os
H=os.path.dirname(os.path.abspath(__file__));p=H+'/pruef4_folgen.json';F=json.load(open(p));rd=random.Random(4419)
BG=[['#0f5f6e','#03161c'],['#6a1f4a','#18040f'],['#234a9c','#050d24'],['#7a5a10','#1c1402'],['#3a1f86','#0b0524'],['#0f6a44','#03180e'],['#8a3a1a','#1f0b04'],['#1a3f6a','#040e1a'],['#5a1a6a','#14041a'],['#2a6a1f','#081a04'],['#7a1f2f','#1c0408'],['#1f5a7a','#04141c'],['#4a3a8a','#0e0a22'],['#0a5a5a','#021616']]
TI=[None,[70,52,70],[52,70,84],[110,74,50],[60,60,72],[84,60,40]]
OB=['krone','ente','pilz','kerze','donut','geschenk','pokal','kaktus','ball','tasse','wecker','apfel'];BC=['#e8304a','#2a6cf0','#25b85a','#ff8a1f','#8a4dff','#12b5b0','#ff5aa8']
used=set(json.dumps(s,sort_keys=True) for x in F.values() for s in x['st']);LO={}
def becher():
    b=rd.randrange(3);k=rd.choice([7,8]);sw=[]
    while len(sw)<k:
        q=sorted(rd.sample(range(3),2))
        if not sw or q!=sw[-1]: sw.append(q)
    c=b
    for a,d in sw: c=d if c==a else a if c==d else c
    return {'b':b,'c':rd.choice(BC),'sw':sw},f'Becher {c+1}'
def wuerfel():
    while 1:
        h=[sorted([rd.randint(0,3) for _ in range(3)],reverse=True) for _ in range(3)]
        if all(h[i][j]>=h[i+1][j] for i in range(2) for j in range(3)) and h[2][0]>=1 and 12<=sum(map(sum,h))<=19 and h[0][0]<=3: return {'h':h},f'Wuerfel {sum(map(sum,h))}'
def simon():
    while 1:
        s=[rd.randrange(4) for _ in range(5 if rd.random()<.4 else 4)]
        if all(a!=b for a,b in zip(s,s[1:])) and len(set(s))>=3: f=rd.choice([2,3]);return {'seq':s,'frage':f},['Rot','Blau','Gelb','Gruen'][s[f-1]]
def stroop():
    while 1:
        w=[[rd.randrange(5),rd.randrange(5)] for _ in range(6)]
        g=[i for i,(a,b) in enumerate(w) if a==b]
        if len(g)==1 and g[0]>0 and len(set(map(tuple,w)))==6 and max([a for a,_ in w].count(k) for k in range(5))<=2 and max([b for _,b in w].count(k) for k in range(5))<=2: return {'w':w},f'Wort {g[0]+1}'
def fehlt(): o=rd.sample(OB,6);w=rd.choice(o);return {'o':o,'weg':w},f'weg {w}'
def anders(): i=rd.randrange(1,9);o=rd.choice(['ente','tasse','pilz','donut']);return {'o':o,'i':i},f'anders {i+1} ({o})'
def gold(): n=rd.randint(7,13);return {'n':n,'m':rd.randint(14,20)},f'gold {n}'
def rot(): n=rd.randint(7,12);return {'n':n,'m':rd.randint(15,20)},f'rot {n}'
G=dict(becher=becher,wuerfel=wuerfel,simon=simon,stroop=stroop,fehlt=fehlt,anders=anders,gold=gold,rot=rot)
def zieh(t):
    while 1:
        q,l=G[t]();k=json.dumps([t,q],sort_keys=True)
        if k not in used: used.add(k);LO.setdefault(cur,[]).append(l);return [t,q]
P=[('aa', 'stroop', 0), ('ab', 'fehlt', 0), ('ac', 'rot', 0), ('ad', 'becher', 0), ('ae', 'emoji', 1), ('af', 'wuerfel', 0), ('ag', 'anders', 0), ('ah', 'simon', 0), ('ai', 'stroop', 0), ('aj', 'fehlt', 0), ('ak', 'emoji', 1), ('al', 'becher', 0), ('am', 'gold', 0), ('an', 'wuerfel', 0), ('ao', 'anders', 0), ('ap', 'simon', 0), ('aq', 'emoji', 1), ('ar', 'fehlt', 0), ('as', 'rot', 0), ('at', 'becher', 0), ('au', 'gold', 0), ('av', 'wuerfel', 0), ('aw', 'emoji', 1), ('ax', 'simon', 0), ('ay', 'stroop', 0), ('az', 'fehlt', 0)]
za={k:0 for k in G}
for n,(v,a,em) in enumerate(P):
    cur=v
    if v in F: continue
    st=[];za[a]=za.get(a,0)+1
    if a=='emoji': st=[['emoji',{}]]
    elif a=='pause': st=[['pause',{}],['emoji',{}]]
    else: st=[zieh(a),['emoji',{}]]
    def naechst(ex):
        t=min([k for k in G if k not in ex and not (k in('gold','rot') and {'gold','rot'}&set(ex))],key=lambda k:(za[k],rd.random()));za[k0:=t]+=1;return t
    ex=[s[0] for s in st]
    if a=='emoji': t=naechst(ex);ex.append(t);st.append(zieh(t))
    t=naechst(ex);ex.append(t);st.append(zieh(t));st.append(['teilen',{}]);t=naechst(ex);st.append(zieh(t))
    F[v]={'bg':BG[(n*5+3)%len(BG)],'st':st,'ende':'ende2' if n%2==0 else 'ende3'}
    if TI[n%6]: F[v]['tisch']=TI[n%6]
    print(v,[s[0] for s in st],LO.get(v))
json.dump(F,open(p,'w'),ensure_ascii=False)
open(H+'/../pruef4_loesungen_gen2.txt','w').write('\n'.join(v+': '+' · '.join(LO[v]) for v in LO))
