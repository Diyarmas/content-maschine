# 5 neue Strecken. Wegpunkte (Mitten) -> Zellen ohne Ueberlappung; Endkachel = Ziel
import json,subprocess,csv,sys
O='/home/claude/hq/nb/';W='/home/claude/hq/w/'
K={
'lava':dict(w=136,N=5,P=[(110,1490),(970,1490),(970,1310),(110,1310),(110,1130),(970,1130),(970,950),(110,950),(110,770),(970,770),(970,590),(110,590),(110,410),(970,410)],bl=[1,3,5,7,9,11],pil=0,dur=52),
'spirale':dict(w=136,N=5,P=[(110,410),(970,410),(970,1490),(110,1490),(110,600),(780,600),(780,1300),(300,1300),(300,790),(590,790),(590,1110),(480,1110)],bl=[0,1,2,3,5,6],pil=0,dur=55),
'wasser':dict(w=132,N=6,P=[(108,410),(108,1490),(281,1490),(281,410),(454,410),(454,1490),(627,1490),(627,410),(800,410),(800,1490),(973,1490),(973,410)],bl=[2,4,6,8],pil=0,dur=48),
'candy':dict(w=196,N=6,P=[(140,440),(940,440),(940,690),(140,690),(140,940),(940,940),(940,1190),(140,1190),(140,1440),(940,1440)],bl=[],pil=1,dur=44),
'eis':dict(w=150,N=5,P=[(970,410),(540,410),(540,620),(115,620),(115,410)][::-1]+[],bl=[1,3],pil=0,dur=46)}
K['eis']['P']=[(115,415),(965,415),(965,630),(650,630),(650,850),(965,850),(965,1065),(430,1065),(430,630),(115,630),(115,1280),(650,1280),(650,1490),(115,1490)] ;K['eis']['P']=[(115,415),(965,415),(965,630),(115,630),(115,1490),(330,1490),(330,845),(545,845),(545,1490),(760,1490),(760,845),(965,845),(965,1490)];K['eis']['bl']=[0,2,3,5,7,9]
def cells(k):
    w=k['w'];C=[];P=k['P']
    for i,(a,b) in enumerate(zip(P,P[1:])):
        dx,dy=b[0]-a[0],b[1]-a[1];d=0 if dx>0 else 2 if dx<0 else 1 if dy>0 else 3;L=abs(dx+dy);s=-w/2 if i==0 else w/2;e=L+w/2
        x0={0:a[0]+s,2:a[0]-e}.get(d,a[0]-w/2);y0={1:a[1]+s,3:a[1]-e}.get(d,a[1]-w/2);C.append([x0,y0,(e-s) if d%2==0 else w,(e-s) if d%2 else w,d])
    return C
def write(n):
    k=K[n];C=cells(k);w=k['w'];g=k['P'][-1];G=[g[0]-w/2,g[1]-w/2,w,w];B=[];PL=[]
    for j,i in enumerate(k['bl']):
        x,y,cw,ch,d=C[i];f=.45+.2*((j*7)%3-1)
        if i==0: f=.62
        B.append([x+cw*f-28,y+(8 if j%2 else w-8-70),56,70,1] if d%2==0 else [x+(8 if j%2 else w-8-70),y+ch*f-28,70,56,0])
    if k['pil']:
        for i in range(0,len(C),2):
            x,y,cw,ch,d=C[i]
            for q in range(3):
                X=x+(330 if i==0 else 150)+q*210
                if X<x+cw-(170 if i==len(C)-1 else 60): PL.append([X,y+(62 if (q+i//2)%2 else w-62),20])
    T=k['dur'];Lg=sum(c[3] if c[4]%2 else c[2] for c in C);SP=430;FV=Lg/(T*1.13)
    open(O+n+'.txt','w').write(f"{k['N']} {SP} {FV:.1f} 4.5 0.25 2.6 {k.get('bias',.42)}\n{len(C)}\n"+'\n'.join(' '.join(map(str,c)) for c in C)+'\n'+' '.join(map(str,G))+f"\n{len(B)}\n"+'\n'.join(' '.join(map(str,b)) for b in B)+f"\n{len(PL)}\n"+'\n'.join(' '.join(map(str,p)) for p in PL)+'\n');return C,G,B,PL
if __name__=='__main__':
    want={'lava':1,'spirale':4,'wasser':0,'candy':5,'eis':3}
    for n in (sys.argv[1:] or K):
        C,G,B,PL=write(n);k=K[n];r=subprocess.run([O+'sq2',O+n+'.txt','1','4000','0'],capture_output=True,text=True);print(n,r.stderr.strip());R=[list(map(float,x.split())) for x in r.stdout.split('\n') if x]
        best=None
        for sd,win,t,al,gap,l1 in R:
            if int(win)!=want[n] or not .8*k['dur']<t<1.25*k['dur']: continue
            out=k['N']-1-al
            sc=-gap/60+(6 if 1<=al<=2 else 2 if al==3 else -4)+(3 if out>=1 else -3)-abs(t-k['dur'])/6
            if best is None or sc>best[0]: best=(sc,int(sd),t,al,gap,l1)
        print('  ',best)
        if not best: continue
        print('  ',subprocess.run([O+'sq2',O+n+'.txt',str(best[1]),'1','1',O+n+'.csv'],capture_output=True,text=True).stdout.strip())
        r=[[round(float(v),2) for v in x] for x in csv.reader(open(O+n+'.csv'))];json.dump(dict(C=C,G=G,B=B,PL=PL,N=k['N'],w=k['w'],win=want[n],sc=1,r=r),open(W+f'sq_{n}.json','w'))
