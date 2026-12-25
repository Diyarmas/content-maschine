# fang_bau.py <set…>: Zeiten + Ton (Stimme aus stimmen_bib/<l>/serie/f_*.flac, Musik geduckt) -> /home/claude/hq/w/fang_<v>_<l>.{json,wav}
import sys,json,subprocess;AA=sys.argv[1:];sys.argv=['x','none'];exec(open(__file__.replace('fang_bau','nb_audio')).read().split("if w=='1':")[0])
H=__file__.rsplit('/nachbau',1)[0];DA=json.load(open(H+'/nachbau/fang.json'))
def rd(p): return np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).astype(float).copy()
def lev(x):
    n=len(x)//441;e=np.sqrt((x[:n*441].reshape(n,441)**2).mean(1)+1e-12);v=e[e>e.max()*.2];return x*(.17/np.sqrt((v**2).mean()))
for v in AA:
    for l in ['de','en','es','pt','fr']:
        c=lambda k:lev(rd(f'{H}/../stimmen_bib/{l}/serie/{k}.flac'));h0=c('f_rahmen_0');h1=c('f_rahmen_1');t=.12+len(h0)/SR+.12;V=[(.12,h0)];Z=dict(q=[]);T=[]
        for k in DA['SET'][v]:
            q=c(f'f_{k}_0');a=c(f'f_{k}_1');s=t;cd=s+.15+len(q)/SR-.05;an=cd+2.55;e=an+.12+len(a)/SR+.35;Z['q'].append(dict(s=round(s,3),cd=round(cd,3),a=round(an,3),e=round(e,3)));V+=[(s+.15,q),(an+.12,a)];t=e
        Z['out']=round(t,3);V.append((t+.15,h1));Z['end']=round(t+.15+len(h1)/SR+1.0,3);json.dump(Z,open(f'{W}fang_{v}_{l}.json','w'));D=Z['end'];vo=buf(D);m=buf(D);fx=buf(D)
        for s,x in V: i=int(s*SR);vo[i:i+len(x)]+=x[:len(vo)-i]
        add(fx,whoosh(.35,1200),0,.25)
        for q in Z['q']:
            add(fx,whoosh(.35,1300),max(0,q['s']-.05),.3)
            for j in range(3): add(fx,pluck(880 if j<2 else 1175,.12),q['cd']+j*.85,.4);add(fx,thud(90,.1),q['cd']+j*.85,.25)
            [add(fx,bell(f,.9),q['a']+i*.07,.28) for i,f in enumerate((659,784,1047))]
        x=0;b=.05
        while b<D-.3:
            add(m,pluck([147,185,220,185,131,165,196,165][x//2%8],.2),b,.3);(x%2) and add(m,hat(.03),b,.12);x+=1;b+=.22
        n=len(vo)//441;e=np.sqrt((vo[:n*441].reshape(n,441)**2).mean(1));k=np.convolve((e>.01).astype(float),np.ones(18)/18,'same');k=np.repeat(k,441);k=np.pad(k,(0,len(vo)-len(k)));o=vo*1.0+m*.42*(1-.6*np.clip(k,0,1))+fx*.55*(1-.35*np.clip(k,0,1));out(f'fang_{v}_{l}',o,D);print(v,l,round(D,1),flush=True)
