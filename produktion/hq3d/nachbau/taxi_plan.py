# „Verlier das Taxi nicht“ (taxi): 12 Plaetze (3 Spalten x 4 Reihen), 22 s Tauschrunden. Masse in Bildpunkten: Spalte 290, Reihe 292, Auto 100x180. Prueft: keine Durchdringung, Endplatz. python3 taxi_plan.py <v> <ende>
import sys,json,random,math
v,E=sys.argv[1],int(sys.argv[2])-1;SX,SY,W,H=290,292,100,180
pos=lambda p:((p%3-1)*SX,(p//3)*SY)
PA=[(a,a+1,'h') for a in range(12) if a%3<2]+[(a,a+3,'v') for a in range(9)]
# Runden: Start ab 1,9 s, Dauer/Pause werden kuerzer, dann wieder ruhiger
RU=[];t=1.95
for k in range(22):
    d=[.92,.84,.76,.7,.66,.62][min(5,k//3)] if k<17 else .74;RU.append((round(t*30),round(d*30)));t+=d+(.16 if k<17 else .30)
print('Ende der Runden',round(t,2))
def weg(a,b,art,s,u):  # s = +/-1 Seite; liefert (x,y,winkel) fuer beide
    e=u*u*u*(u*(6*u-15)+10);de=30*u*u*(u-1)**2;o=[]
    for (p,q,z) in((a,b,s),(b,a,-s)):
        (x0,y0),(x1,y1)=pos(p),pos(q);bo=math.sin(math.pi*e);bd=math.pi*math.cos(math.pi*e)*de
        if art=='h': x,y,dx=x0+(x1-x0)*e,y0+z*106*bo,(x1-x0)*de
        else:
            si=math.sin(math.pi*e);x,y,dx=x0+z*86*si*(1.35-.35*si),y0+(y1-y0)*e,z*86*math.pi*math.cos(math.pi*e)*(1.35-.7*si)*de
        o.append((x,y,max(-.3,min(.3,dx*.00055))))
    return o
def ecken(x,y,w):
    c,s=math.cos(w),math.sin(w);return [(x+c*a-s*b,y+s*a+c*b) for a in(-W/2,W/2) for b in(-H/2,H/2)]
def trennt(A,B):
    for (w) in(A[2],A[2]+math.pi/2,B[2],B[2]+math.pi/2):
        ax=(math.cos(w),math.sin(w));p=[c[0]*ax[0]+c[1]*ax[1] for c in ecken(*A)];q=[c[0]*ax[0]+c[1]*ax[1] for c in ecken(*B)]
        if max(p)<min(q)+2 or max(q)<min(p)+2:return True
    return False
def frei(Z):
    be={};[be.update({a:0,b:0}) for a,b,_,_ in Z]
    for j in range(1,20):
        C=[]
        for a,b,art,s in Z:C+=weg(a,b,art,s,j/20)
        C+=[(*pos(p),0) for p in range(12) if p not in be]
        for i in range(len(C)):
            for k in range(i):
                if abs(C[i][0]-C[k][0])<260 and abs(C[i][1]-C[k][1])<260 and not trennt(C[i],C[k]):return False
    return True
for a,b,art in PA[:1]+PA[-1:]:print(art,[frei([(a,b,art,s)]) for s in(1,-1)])
for sa in range(4000):
    r=random.Random(sa);o=list(range(12));R=[];tx=0;ok=1;lz=None
    for k in range(22):
        n=1 if k==0 else r.choice((2,2,3,3,4)) if k<17 else r.choice((1,2));tp=o.index(4)
        for _ in range(60):
            L=PA[:];r.shuffle(L);Z=[];be=set();will=k in(0,1) or r.random()<.68
            if will:
                c=[q for q in L if tp in q[:2] and set(q[:2])!=lz];
                if c:Z=[(*c[0],r.choice((1,-1)))];be=set(c[0][:2])
            for q in L:
                if len(Z)>=n:break
                if not be&set(q[:2]) and (will or tp not in q[:2]):Z.append((*q,r.choice((1,-1))));be|=set(q[:2])
            if len(Z)==n and frei(Z):break
        else:ok=0;break
        t2=[q for q in Z if tp in q[:2]]
        if t2:tx+=1;lz=set(t2[0][:2])
        R.append(Z)
        for a,b,_,_ in Z:o[a],o[b]=o[b],o[a]
    if ok and o.index(4)==E and 13<=tx<=17:break
else:sys.exit('nichts gefunden')
print('Saat',sa,'Taxi faehrt',tx,'von 22, endet auf Platz',o.index(4)+1)
p=__file__.replace('.py','.json')
try:J=json.load(open(p))
except Exception:J={}
J[v]=dict(ziel=E+1,runden=[dict(f=f,d=d,z=Z) for (f,d),Z in zip(RU,R)]);json.dump(J,open(p,'w'))
