# eigene leise Begleitung (kein Sprecher) fuer leser.html: Marimba-Muster, Kontrabass-Tupfer, Glocke zur Aufloesung
import sys,os;H0=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[H0,H0+'/..',H0+'/../../klang'];A=sys.argv[1:];v='a'
if A and A[0] in('a','b','c','d','e'): v=A.pop(0)
sys.argv=['x']
from n28_audio import *;from effekte import fx as fk
D=13.4;f=np.zeros(int(D*SR));B=60/104/2;i=0;ch=[(262,330,392,494),(220,262,330,392),(175,220,262,330),(196,247,294,349)];mu=[0,2,1,3,2,1,3,2]
if v=='c': ch=[tuple(q*.944 for q in c) for c in ch[1:]+ch[:1]];mu=mu[5:]+mu[:5]
if v=='b': ch=[tuple(q*1.122 for q in c) for c in ch[2:]+ch[:2]];mu=mu[3:]+mu[:3]
if v=='d': ch=[tuple(q*1.06 for q in c) for c in ch[::-1]];mu=mu[1:]+mu[:1]
if v=='e': ch=[tuple(q*.89 for q in c) for c in ch[3:]+ch[:3]];mu=mu[4:]+mu[:4]
while i*B<10-.05:
    c=ch[(i//8)%4];t=i*B;add(f,pluck(c[mu[i%8]]*2,.28),t,.17)
    if i%8 in(0,3,6): add(f,pluck(c[0]/2,.45),t,.30)
    if i%4==2: add(f,np.random.default_rng(i).standard_normal(900)*np.exp(-np.arange(900)/170),t,.05)
    i+=1
add(f,fk('woosh'),9.95,.30)
for j,q in enumerate((523,659,784,1047)): add(f,bell(q,1.3),10.95+j*.07,.30)
for l in A or ['de']: finish(f'leser_{v}_{l}',np.zeros(int(D*SR)),f.copy(),D)
