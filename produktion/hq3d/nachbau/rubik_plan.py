# Nr. 28: EINE legale Zugfolge. Mischung -> weisse Schicht -> weitergedreht (kaputt) -> Schichtmethode in Phasen. Eigenes Cubie-Modell (nur Seitenzuege, Mittelsteine fest), Loeser: rubik-cube (pip). -> w/rubik.json
import json,random,numpy as np
from rubik.cube import Cube; from rubik.solve import Solver
SOL='WWWWWWWWWGGGRRRBBBOOOGGGRRRBBBOOOGGGRRRBBBOOOYYYYYYYYY'
def rot(ax,q):  # q Viertel rechtshaendig
    c,s=[(1,0),(0,1),(-1,0),(0,-1)][q%4];M=np.eye(3,dtype=int);i,j=[(1,2),(2,0),(0,1)][ax];M[i,i]=c;M[j,j]=c;M[i,j]=-s;M[j,i]=s;return M
# Bibliothek: x rechts, y oben, z vorn; Buchstabe = im Uhrzeigersinn von aussen
FA=dict(R=(0,1),L=(0,-1),U=(1,1),D=(1,-1),F=(2,1),B=(2,-1))
class W:
    def __init__(s): s.p=np.array([(x,y,z) for x in(-1,0,1) for y in(-1,0,1) for z in(-1,0,1) if (x,y,z)!=(0,0,0)]);s.h=s.p.copy();s.o=np.array([np.eye(3,dtype=int)]*26)
    def zug(s,ax,la,q):
        M=rot(ax,q)
        for i in range(26):
            if s.p[i][ax]==la: s.p[i]=M@s.p[i];s.o[i]=M@s.o[i]
    def ok(s,i): return abs(s.h[i]).sum()==1 or (s.p[i]==s.h[i]).all() and (s.o[i]==np.eye(3,dtype=int)).all()
def lib2(name,G):  # Bibliothekszug -> Seitenzuege im festen Rahmen, neues G (Bibliothek->fest)
    inv=name.endswith('i');n=name[0];s=-1 if inv else 1
    def fest(ax,la,q):
        v=np.zeros(3,int);v[ax]=la;w=G@v;a=int(np.flatnonzero(w)[0]);la2=int(w[a]);e=np.zeros(3,int);e[ax]=1;sg=int((G@e)[a]);return (a,la2,q*sg)
    if n in FA: ax,la=FA[n];return [fest(ax,la,-la*s)],G
    ax,q={'X':(0,-1),'Y':(1,-1),'Z':(2,-1),'M':(0,1),'E':(1,1),'S':(2,-1)}[n];q*=s
    if n in 'XYZ': return [],G@rot(ax,-q)
    return [fest(ax,1,-q),fest(ax,-1,-q)],G@rot(ax,-q)
def mix(L):
    o=[]
    for ax,la,q in L:
        q%=4
        if o and o[-1][0]==ax and o[-1][1]==la: r=(o[-1][2]+q)%4;o.pop();q=r
        elif len(o)>1 and o[-1][0]==ax and o[-2][0]==ax and o[-2][1]==la: r=(o[-2][2]+q)%4;o.pop(-2);q=r
        if q: o.append((ax,la,q))
    return [(a,b,-1 if c==3 else c) for a,b,c in o]
NM={v:k for k,v in FA.items()}
def zu_lib(L,G):  # feste Zuege -> Bibliotheksnamen
    o=[]
    for ax,la,q in L:
        v=np.zeros(3,int);v[ax]=la;w=G.T@v;a=int(np.flatnonzero(w)[0]);l=int(w[a]);e=np.zeros(3,int);e[a]=1;sg=int((G@e)[ax]);qq=(q*sg)%4;n=NM[(a,l)];o+= [n]*((-qq*l)%4)
    return ' '.join(o)
G0=np.array([[1,0,0],[0,0,1],[0,-1,0]])  # Bibliothek z(vorn, gruen?) -> fest y oben
class S2(Solver):
    def phasen(s):
        P=[]
        for f in ('cross','cross_corners','second_layer','back_face_edges','last_layer_corners_position','last_layer_corners_orientation','last_layer_edges'): getattr(s,f)();P.append(len(s.moves))
        return P
def loese(mischung):
    c=Cube(SOL);n=zu_lib(mischung,G0)
    if n: c.sequence(n)
    s=S2(c);P=s.phasen();assert c.is_solved();G=G0;ph=[];a=0
    for b in P:
        L=[]
        for m in s.moves[a:b]: z,G=lib2(m,G);L+=z
        ph.append(mix(L));a=b
    return ph
def zufall(r,n):
    L=[]
    while len(L)<n:
        z=(r.randrange(3),r.choice((-1,1)),r.choice((1,-1,2)))
        if L and L[-1][0]==z[0]: continue
        L.append(z)
    return L
best=None
for sd in range(4000):
    r=random.Random(sd);M1=zufall(r,20);p1=loese(M1);A=M1+p1[0]+p1[1]
    BR=[(0,1,-1),(1,1,1),(2,1,1),(1,-1,-1),(0,-1,2),(2,-1,1),(1,1,-1),(0,1,1)];
    p2=loese(A+BR);n=[len(x) for x in p2]
    if min(len(x) for x in (p2[0],p2[1],p2[2],p2[3],p2[6]))<3: continue
    k=sum(n)
    if best is None or k<best[0]: best=(k,sd,A,BR,p2,n)
    if sd>400 : break
k,sd,A,BR,p2,n=best;w=W()
for z in A: w.zug(*z)
weiss=[i for i in range(26) if w.h[i][1]==1];assert all(w.ok(i) for i in weiss)
for z in BR: w.zug(*z)
assert sum(w.ok(i) for i in weiss)<6
Z=[]
def test(f,name): 
    I=[i for i in range(26) if f(w.h[i])];assert all(w.ok(i) for i in I),name
for j,(L,(name,f)) in enumerate(zip(p2,[('kreuz',lambda h:h[1]==1 and abs(h).sum()<=2),('schicht1',lambda h:h[1]==1),('schicht2',lambda h:h[1]>=0),('gelbkreuz',None),('eckpos',None),('ecken',lambda h:h[1]>=0),('fertig',lambda h:True)])):
    for z in L: w.zug(*z)
    if f: test(f,name)
    if name=='gelbkreuz': 
        for i in range(26):
            if w.h[i][1]==-1 and abs(w.h[i]).sum()==2: assert w.p[i][1]==-1 and (w.o[i]@np.array([0,-1,0])==[0,-1,0]).all()
    if name=='ecken':
        for i in range(26):
            if abs(w.h[i]).sum()==3: assert w.ok(i) or (w.o[i]@np.array([0,-1,0])==[0,-1,0]).all()
# letzte Zuege vor der weissen Seite als sichtbarer Anlauf
json.dump(dict(vor=A[:-9],anlauf=A[-9:],kaputt=BR,ph=[list(map(list,x)) for x in p2]),open('/home/claude/hq/w/rubik.json','w'));print('Saat',sd,'Zuege',n,'Summe',k)
