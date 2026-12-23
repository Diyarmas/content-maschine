# Hoer-Serie („Welche Glocke hoerst du?“): Rhythmusplan + Ton. Genau ein Rhythmus passt zum Ton.
import sys;sys.argv=['x','none'];exec(open(__file__.replace('hoer_plan','nb_audio')).read().split("if w=='1':")[0])
import random
def dist(a,b): m=lambda p,q:sum(min(abs(x-y) for y in q)>.2 for x in p);return m(a,b),m(b,a)
def rhythm(r,n):
    while 1:
        c=sorted(round(r.uniform(.45,7.4),2) for _ in range(n))
        if min(b-a for a,b in zip(c,c[1:]))>=.3: return c
def frog():
    x=tt(.24);return sum(np.sin(6.283*f*x)*g for f,g in((190,.8),(380,.6),(760,.5),(1140,.3)))*(.5+.5*np.sign(np.sin(6.283*46*x)))*np.exp(-6*x)*np.minimum(1,x*80)
def horn(): x=tt(.2);return (np.sign(np.sin(6.283*392*x))+np.sign(np.sin(6.283*494*x)))*.28*np.minimum(1,np.minimum(x*80,(.2-x)*60))
def hammer(): x=tt(.35);return sum(np.sin(6.283*f*x)*g*np.exp(-k*x) for f,g,k in((1840,.6,18),(2990,.5,26),(4720,.35,40)))+thud(180,.35)[:len(x)]*.8
def beep(): x=tt(.2);return np.sin(6.283*(880*x+500*x*x)+2.2*np.sin(6.283*220*x))*np.minimum(1,np.minimum(x*90,(.2-x)*50))*.8
def drum(): x=tt(.4);return np.sin(6.283*(150*x-90*x*x))*np.exp(-9*x)+.5*rg.standard_normal(len(x))*np.exp(-45*x)
SN={'glocke':(lambda:bell(988,1.4),8),'trommel':(drum,3),'frosch':(frog,11),'hammer':(hammer,6),'auto':(horn,10),'roboter':(beep,2)}
for i,(v,(f,ANS)) in enumerate(SN.items()):
    r=random.Random(40+i*7)
    while 1:
        T=rhythm(r,7);out_=[];ok=1
        for k in range(12):
            if k==ANS-1: out_.append(T);continue
            for _ in range(20000):
                n=r.choice([4,5,5,6]);c=rhythm(r,n);d=dist(T,c)
                if d[0]>=5 and d[1]>=n-2 and all(sum(min(abs(x-y) for y in o)>.12 for x in c)>=3 for o in out_): out_.append(c);break
            else: ok=0;break
        if ok: break
    t=[[round(round(x*30)/30,4) for x in c] for c in out_];json.dump({'t':t,'ans':ANS},open(W+f'ho_{v}.json','w'));o=buf(8)
    for s in t[ANS-1]: add(o,f(),s,.7)
    out('ho_'+v,wrap(o,8),8,-16);print(v,ANS,t[ANS-1])
