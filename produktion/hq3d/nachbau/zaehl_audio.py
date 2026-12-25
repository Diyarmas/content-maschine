import sys,json,subprocess;L=sys.argv[1:] or ['ente'];v=L[0];sys.argv=['x','none'];exec(open(__file__.replace('zaehl_audio','nb_audio')).read().split("if w=='1':")[0])
H=__file__.rsplit('/nachbau',1)[0];s=open(H+'/lo.mjs').read().replace('LOES','KLANG');open(H+f'/kl_{v}.mjs','w').write(s);r=subprocess.run(['node',f'kl_{v}.mjs',f'nachbau/zaehl.html?l=de&v={v}'],cwd=H,capture_output=True,text=True).stdout;import os;os.unlink(H+f'/kl_{v}.mjs');K=json.loads([q for q in r.splitlines() if q.startswith('{')][-1])
D=K['end'];o=buf(D);TS=3.8+15.4
for i in range(3): add(o,pluck(660 if i<2 else 990,.15),i*3.8/3,.6);add(o,thud(90,.12),i*3.8/3,.4)
for t in K['t']: add(o,thud(170,.07),t,.5);add(o,pluck(420,.05),t,.3)
add(o,thud(60,.5),TS,1);add(o,whoosh(.4,1200),TS-.1,.4);[add(o,bell(h,1),21.2+i*.08,.4) for i,h in enumerate((659,784,1047))]
add(o,pluck(196,.6),22.9,.6);add(o,pluck(185,.6),23.1,.6);add(o,whoosh(.5,900),24.9,.4)
for j in range(12): add(o,pluck(700+100*(j%2),.06),25.4+j*.3,.22)
[add(o,bell(h,1),28.6+i*.08,.35) for i,h in enumerate((523,659,784))]
t=.05;q=0
while t<D-.3:
    r={'ente':[131,165,196,165],'katze':[110,131,165,131],'frosch':[147,185,220,185],'panda':[123,156,185,156],'hase':[139,175,208,175],'grund':[110,139,165,139],'weg':[131,156,196,156]}[v]
    add(o,pluck(r[q//2%4]*(1 if q%16<8 else .89),.22),t,.2)
    if q%2: add(o,hat(.03),t,.1)
    if q%8==0: add(o,thud(80,.12),t,.28)
    q+=1;t+=.22
for l in L[:1]: out('zl_'+l,o,D)
