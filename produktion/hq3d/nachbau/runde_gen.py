# runde_gen.py <anzahl je Typ> <anzahl gemischt> : haengt neue geprüfte Folgen an runde_folgen.json an (bestehende bleiben) ; Loesungen -> ../runde_loesungen_gen.json
import json,random,sys
FN='runde_folgen.json';D=json.load(open(FN));A,M=int(sys.argv[1]),int(sys.argv[2]);R=random.Random(20270301+len(D))
OBJ='krone geschenk kaktus ente pokal kerze tasse apfel donut wecker ball pilz'.split()
BG=[["#0f5a5c","#04181f"],["#1c4a8c","#050f26"],["#7a2450","#1c0616"],["#0d5a3a","#03160d"],["#33465e","#0a1019"],["#7a4514","#1e0d03"],["#1a2a5e","#040814"],["#8a3a5c","#200a14"],["#7a1c22","#1c0405"],["#0c6a7a","#02161b"],["#5a5a14","#151503"],["#3a2a86","#0c0828"],["#8a5a10","#1f1202"],["#4a2a6e","#120720"],["#2f6b2a","#081a06"]]
BL=["#17303a","#3b1230","#1c2635","#141d3f","#2b0d10","#3a1526","#3a2208","#0f2c1e","#222c3a","#2c1a45","#103038"];TI=[[96,60,46],[120,82,50],[70,42,30],[60,40,30],[88,60,44]]
CF=[('#ff7a1f','#ffd23f'),('#22a7e0','#ffd23f'),('#34b85a','#ffd23f'),('#e8304a','#ffffff'),('#8a3dff','#ffd23f'),('#ff5fa8','#fff3c4'),('#2a6cf0','#ff7a1f'),('#1f1f2b','#ffd23f')]
seen=set();
def neu(ty,p):
    k=ty+json.dumps(p,sort_keys=True)
    if k in seen: return False
    seen.add(k);return True
for f in D.values():
    for ty,p in f['st']: neu(ty,p)
sieht={}  # letzte Loesungen je Typ, damit sich Zahlen nicht wiederholen
def becher(s):
    n=3+s
    for _ in range(999):
        k=[6,8,10][s]+R.randint(0,1);b=R.randrange(n);sw=[];pos=b;hit=0
        while len(sw)<k:
            a=sorted(R.sample(range(n),2))
            if sw and a==sw[-1]: continue
            if pos in a: hit+=1;pos=a[0] if pos==a[1] else a[1]
            sw.append(a)
        if pos!=b and hit>=k*.5 and pos in sw[-1]+sw[-2]: return {'n':n,'b':b,'sw':sw,'d':[3.0,3.2,3.5][s]},pos+1
def wuerfel(s):
    lo,hi,n,mx=[(8,13,3,3),(14,20,R.choice([3,4]),3),(21,30,4,4)][s]
    while 1:
        h=[[0]*n for _ in range(n)]
        for z in range(n):
            for x in range(n):
                o=min(h[z-1][x] if z else mx,h[z][x-1] if x else mx);h[z][x]=max(0,o-R.choice([0,0,1,1,2]))
        t=sum(map(sum,h))
        if lo<=t<=hi and h[0][0]>=2 and len({x for r in h for x in r})>=3: return {'h':h},t
def objs(n): return R.sample(OBJ,n)
def doppelt(s):
    n=[6,9,12][s];o=objs(n-1);d=R.choice(o);sp=2 if n<=4 else 3 if n<=9 else 4
    while 1:
        q=o+[d];R.shuffle(q);i,j=[k for k,x in enumerate(q) if x==d]
        if abs(i//sp-j//sp)+abs(i%sp-j%sp)>=[2,2,3][s]: return {'o':q},f'{i+1}+{j+1}'
def fehlt(s): n=[4,R.choice([6,8]),R.choice([9,12])][s];o=objs(n);i=R.randrange(n);return {'o':o,'i':i},o[i]
def neues(s): n=[6,R.choice([8,9]),12][s];o=objs(n);i=R.randrange(n);return {'o':o,'i':i},f'{i+1}:{o[i]}'
def tausch(s): n=[4,R.choice([6,8]),R.choice([9,12])][s];o=objs(n);t=sorted(R.sample(range(n),2));return {'o':o,'t':t},f'{t[0]+1}+{t[1]+1}'
def simon(s):
    n=4+s
    while 1:
        q=[R.randrange(4) for _ in range(n)]
        if all(a!=b for a,b in zip(q,q[1:])) and len(set(q))>=3: break
    f=R.choice([2,3,n]);return {'seq':q,'frage':f,'d':[.6,.52,.45][s]},q[f-1]
AO=[]
def anders(s):
    n=[6,9,12][s];c=[x for x in('tasse','ente','pilz','donut') if x not in AO[-2:]];o=R.choice(c);AO.append(o);i=R.randrange(n);return {'o':o,'n':n,'i':i},i+1
def band(s):
    n=[4,5,R.choice([6,7])][s];o=objs(n);w=[2]+R.sample([k for k in range(n) if k!=2],[2,3,3][s]);R.shuffle(w)
    if s==0: w=w[:3]
    return {'o':o,'w':w,'d':[1.0,.70,.57][s]},f'{w.index(2)+1}:{o[2]}'
def zaehl(s): n=[R.randint(6,9),R.randint(9,12),R.randint(12,15)][s];return {'n':n,'m':[n+1,n+4,20][s]+R.randint(0,1),'d':4.4},n
def stroop(s):
    ok=R.randrange(6);w=[]
    for i in range(6):
        a=R.randrange(5);b=a if i==ok else R.choice([x for x in range(5) if x!=a]);w.append([a,b])
    return {'w':w},ok+1
T={'be':('becher',becher),'do':('doppelt',doppelt),'wu':('wuerfel',wuerfel),'ta':('tausch',tausch),'fe':('fehlt',fehlt),'ne':('neu',neues),'si':('simon',simon),'ba':('band',band),'an':('anders',anders),'go':('gold',zaehl),'st':('stroop',stroop)}
L={};NEU=[]
def folge(v,tys):
    n=len(D);cf=R.choice(CF);st=[];lo=[]
    while 1:
        st=[];lo=[]
        for s,k in enumerate(tys):
            ty,fn=T[k]
            if k=='go': ty=folge.go
            p,x=fn(s)
            if ty=='becher': p.update(c=cf[0],k=cf[1])
            st.append([ty,p]);lo.append(x)
        eq=[str(x) for x in lo]
        if len(set(eq))==3 and all(neu(a,b) for a,b in st) and (tys[0]!=tys[1] or tys[0] not in('wu','go') or lo==sorted(lo)): break
    f={'bg':BG[(n*4+1)%len(BG)],'st':st,'ende':['e3','e3b'][n%2]}
    if n%2: f['belag']=BL[(n//2)%len(BL)]
    else: f['tisch']=TI[(n//2)%len(TI)]
    D[v]=f;L[v]=[[a,x] for (a,_),x in zip(st,lo)];NEU.append(v)
nr={k:max([0]+[int(v[2:]) for v in D if v[:2]==k]) for k in [*T,'mx']};R0=list(T)
for i in range(A):
    for k in R0: nr[k]+=1;folge.go=['gold','rot'][nr['go']%2];folge(f'{k}{nr[k]}',[k]*3)
# gemischt: drei verschiedene Typen; Eroeffnung reihum, erst leicht erkennbar
ER=['be','do','an','go','si','wu','ta','ba','fe','st','ne'];GR=[{'fe','ne','ta'},{'go','be'},{'do','an'},{'si','ba'}]
for i in range(M):
    nr['mx']+=1;a=ER[(nr['mx']-1)%len(ER)]
    while 1:
        b,c=R.sample([x for x in ER if x!=a],2)
        if not any(len(g&{a,b,c})>1 for g in GR): break
    folge.go=['gold','rot'][i%2];folge(f"mx{nr['mx']}",[a,b,c])
json.dump(D,open(FN,'w'),ensure_ascii=False,indent=0);
try: X=json.load(open('../runde_loesungen_gen.json'))
except: X={}
X.update(L);json.dump(X,open('../runde_loesungen_gen.json','w'),ensure_ascii=False);print(' '.join(NEU))
