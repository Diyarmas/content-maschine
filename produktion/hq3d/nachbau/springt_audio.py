import sys,json,subprocess,os;L=sys.argv[1:] or ['frosch'];v=L[0];sys.argv=['x','none'];exec(open(__file__.replace('springt_audio','nb_audio')).read().split("if w=='1':")[0])
H=__file__.rsplit('/nachbau',1)[0];s=open(H+'/lo.mjs').read().replace('LOES','KLANG');open(H+f'/ks_{v}.mjs','w').write(s);r=subprocess.run(['node',f'ks_{v}.mjs',f'nachbau/springt.html?l=de&v={v}'],cwd=H,capture_output=True,text=True).stdout;os.unlink(H+f'/ks_{v}.mjs');J=json.loads([q for q in r.splitlines() if q.startswith('{')][-1])['j']
D=27.6;o=buf(D)
def boing(f,d=.22): x=tt(d);return np.sin(6.283*np.cumsum(f*(1+.55*np.sin(np.pi*np.minimum(1,x/d))))/SR)*np.exp(-x*13)
for i,t in enumerate(J): add(o,boing([330,370,415,294,440,392][i%6]),t,.2 if t<8 else .11)
for a in (6.6,23.9): add(o,whoosh(.3,1400),a-.1,.4);[add(o,bell(h,1),a+.05+i*.08,.42) for i,h in enumerate((659,784,1047))]
add(o,whoosh(.5,900),8.6,.45);add(o,thud(60,.4),8.75,.9);add(o,whoosh(.4,1300),10.1,.4)
for j in range(6): add(o,pluck(880,.07),20.9+j*.5,.35)
t=.05;q=0
while t<D-.3:
    f=[131,165,196,165,147,175,220,175][q//2%8]*(1 if t<10.4 else 1.122);add(o,pluck(f,.22),t,.3)
    if q%2: add(o,hat(.03),t,.13)
    if q%4==0: add(o,thud(65,.15),t,.35)
    q+=1;t+=.21
out('sp_'+v,o,D)
