# „Von welcher Fahne kam der Golfball?“ (golf): Bahnen von 10 Baellen. Boden flach, Kamera Hoehe 3, 8° nach unten (golf.html). x = quer, d = Abstand zur Kamera.
# Geprueft: Baelle durchdringen sich nie; nur EINER kommt ans Loch; der Loch-Ball bleibt im Bild immer sichtbar und verfolgbar. python3 golf_plan.py <v> <fahne> -> golf_plan.json
import sys,json,math,random;v,F=sys.argv[1],int(sys.argv[2])-1
Hc,P,f=3.,math.radians(8),960/math.tan(math.radians(20));R=.27;DF=39.8;SP=1.48;HD=(.385,9.95)
def bild(x,d,y=R):
    yc=(y-Hc);z=d*math.cos(P)-yc*math.sin(P);u=yc*math.cos(P)+d*math.sin(P);return 540+f*x/z,960-f*u/z,f*R/z
X0=[(i-4.5)*SP for i in range(10)];N=int((7.9-2.3)*30)+1;TT=[2.3+k/30 for k in range(N)]
def bahn(i,r,ziel):
    t0=2.38+r.random()*.3
    if ziel: xe,de,te=HD[0],HD[1],7.42
    else:
        xe=r.choice((-1,1))*r.uniform(2.,5.2);de=5.6;te=r.uniform(6.75,7.6)
    a=[r.uniform(-1,1)*k for k in(3.1,1.9,.8)];o=[];vz=.45
    for t in TT:
        u=(t-t0)/(te-t0)
        if u<=0: o.append((X0[i],DF-.35));continue
        if ziel and u>=1: o.append((xe,de));continue
        k=.07;s=(u*u/(2*k) if u<k else u-k/2)/(1-k/2);d=(DF-.35)+(de-(DF-.35))*s
        # Schlenker: an beiden Enden null
        w=sum(a[j]*math.sin((j+1)*math.pi*min(1,s)) for j in range(3));o.append((X0[i]+(xe-X0[i])*s+w*min(1,s*6),d))
    return o
def sicht(p): return -80<p[0]<1160 and p[1]-p[2]<1920
def frei(A,B):
    for a,b in zip(A,B):
        if math.hypot(a[0]-b[0],a[1]-b[1])<2*R+.03: return False
    return True
best=None
for s in range(30000):
    r=random.Random(s*7+int(v));Z=bahn(F,r,1);b=[bild(*p) for p in Z]
    if any(not 70<q[0]<1010 for q in b): continue
    hin=max(abs(Z[k+1][0]-Z[k][0]) for k in range(N-1))*30
    if hin>5: continue
    # nicht hinter/vor Brandt (x 230–500, Boden y 1390), Endstueck frei
    if any(q[1]>1000 and q[0]-q[2]<515 and k<N-16 for k,q in enumerate(b)): continue
    if any(975<q[1]+q[2] and q[1]-q[2]<1135 and 690<q[0]+q[2] and q[0]-q[2]<880 for q in b): continue   # nicht hinter dem roten Wimpel
    weg=max(q[0] for q in b)-min(q[0] for q in b)
    if weg<380: continue
    B={F:Z}
    for i in random.Random(s).sample([j for j in range(10) if j!=F],9):
        for _ in range(160):
            q=bahn(i,r,0)
            if not all(frei(q,o) for o in B.values()): continue
            pb=[bild(*p) for p in q]
            if any(math.hypot(a-HD[0],d-HD[1])<1.0 for a,d in q): continue   # keiner rollt uebers Loch
            if any(TT[k]>7.36 and sicht(pb[k]) for k in range(N)): continue
            ok=1;ue=0
            for k in range(1,N):
                D=math.hypot(pb[k][0]-b[k][0],pb[k][1]-b[k][1])
                if D<pb[k][2]+b[k][2] and sicht(pb[k]):
                    nah=q[k][1]<Z[k][1];ue+=nah*(D<1.2*b[k][2])
                    vx=(pb[k][0]-pb[k-1][0])-(b[k][0]-b[k-1][0])
                    if abs(vx)<.14*b[k][2] and D<b[k][2]: ok=0;break
            if not ok or ue>4: continue
            B[i]=q;break
        else: break
    if len(B)<10: continue
    kreuz=0;tausch=0
    for i,q in B.items():
        if i==F: continue
        pb=[bild(*p) for p in q];m=min(math.hypot(pb[k][0]-b[k][0],pb[k][1]-b[k][1])/(b[k][2]+pb[k][2]) for k in range(15,N-20));kreuz+=m<1.6
        z=[(pb[k][0]>b[k][0]) for k in range(N) if sicht(pb[k])];tausch+=sum(z[k]!=z[k+1] for k in range(len(z)-1))
    links=sum(1 for i,q in B.items() if i!=F and q[-1][0]<0)
    if not 3<=links<=6: continue
    w=kreuz*2+min(tausch,9)+weg/400
    if best is None or w>best[0]: best=(w,s,B,kreuz,tausch,weg)
w,s,B,k,ta,weg=best;print('Startwert',s,'nahe Begegnungen',k,'Seitenwechsel',ta,'Weg',round(weg));p=__file__.replace('.py','.json')
try:J=json.load(open(p))
except Exception:J={}
J[v]=dict(ziel=F+1,t0=2.3,bahn=[[[round(a,3),round(d,3)] for a,d in B[i]] for i in range(10)]);json.dump(J,open(p,'w'))
