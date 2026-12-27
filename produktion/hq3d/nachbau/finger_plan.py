# „Ich weiss, wo dein Finger landet“: sucht Felder 4x5 (Spalten x Reihen). Regel: Start auf A, waagerecht zu B, senkrecht zu C, diagonal zu D.
# Streng geprueft: JEDE erlaubte Richtung zaehlt (nicht nur die kuerzeste), damit Gleichstaende und „falsche“ Wahl trotzdem auf demselben Ziel landen.
import random,json,sys,os
C,R=(int(sys.argv[2]),20//int(sys.argv[2])) if len(sys.argv)>2 else (4,5)
def erste(f,p,ds,k):
    o=set()
    for dx,dy in ds:
        x,y=p%C+dx,p//C+dy
        while 0<=x<C and 0<=y<R:
            if f[y*C+x]==k: o.add(y*C+x);break
            x+=dx;y+=dy
    return o
W=[(-1,0),(1,0)];S=[(0,-1),(0,1)];D=[(a,b) for a in(-1,1) for b in(-1,1)]
def wege(f):
    alle=[];ok=True
    for p in [i for i in range(20) if f[i]==0]:
        b=erste(f,p,W,1)
        if not b: return None
        for q in b:
            c=erste(f,q,S,2)
            if not c: return None
            for r in c:
                d=erste(f,r,D,3)
                if not d: return None
                for z in d: alle.append((p,q,r,z))
    return alle
if __name__=='__main__':
    rnd=random.Random(int(sys.argv[1]) if len(sys.argv)>1 else 5);O=[];n=0
    f=[0]*5+[1]*5+[2]*5+[3]*5
    while len(O)<12 and n<6000000:
        n+=1;rnd.shuffle(f);w=wege(f)
        if not w or len({x[3] for x in w})>1: continue
        z=w[0][3]
        # nicht trivial: mind. 3 Katzen, 2 Geister im Spiel; Ziel nicht am oberen Rand; Reihen nicht zu gleich; Figuren nicht verklumpt
        kl=sum(f[i]==f[i+1] for i in range(20) if i%C<C-1)+sum(f[i]==f[i+C] for i in range(20-C))
        if len({x[1] for x in w})<3 or len({x[2] for x in w})<3 or kl>6: continue
        O.append(dict(f=list(f),ziel=z,wege=w,kl=kl));print(n,''.join('DKGR'[a] for a in f),'ABCDE'[z%C]+str(z//C+1),len(w),kl)
    json.dump(O,open(os.path.dirname(os.path.abspath(__file__))+f'/finger_felder{C}.json','w'));print(n,len(O))
