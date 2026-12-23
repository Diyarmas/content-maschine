import sys,json,math;sys.path.insert(0,'..');W='/home/claude/hq/w/'
s=open('../gearplan.py').read();exec(s[:s.index('G={}')])
G=json.load(open(W+'gp.json'))
for k,Ns,left,s1,lim,M in [('acht',[12,10,14,10,12,10,10,14],1,-1,300000,18),('fuenf',[16,12,18,10,16],0,1,150000,20),('sieben',[10,14,10,16,10,12,14],1,1,300000,19),('vier',[20,10,14,18],0,-1,1500,24),('pr',[14,10,16,10,14,12],0,1,200000,20)]:
    A=M*.92;best=None
    for q in range(lim):
        o=plan(Ns,left,q)
        if o:
            ys=[p[1] for p in o[0]];xs=[p[0] for p in o[0]];sc=(max(xs)-min(xs))+.6*(max(ys)-min(ys))
            if best is None or sc>best[0]: best=(sc,o)
    if not best: print(k,'NICHTS');continue
    P,e=best[1];n=len(Ns);last=s1*(1 if n%2 else -1);up=(last==1) if left else (last==-1);G[k]=dict(N=Ns,P=P,e=e,left=left,s=s1,up=up,M=M);print(k,'hoch' if up else 'runter',round(best[0]))
json.dump(G,open(W+'gp.json','w'))
