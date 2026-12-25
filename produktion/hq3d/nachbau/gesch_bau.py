# gesch_bau.py <variante…>: Zeiten + Ton aus Stimmclips -> /home/claude/hq/w/gesch_<v>_<l>.{json,wav}
import sys;VV=sys.argv[1:];sys.argv=['fang_bau'];src=open(__file__.replace('gesch_bau','fang_bau')).read().split("for v in AA:")[0].replace("__file__","'"+__file__.replace('gesch_bau','fang_bau')+"'");exec(src)
for v in VV:
    for l in ['de','en','es','pt','fr']:
        c=lambda i:lev(rd(f'{H}/../stimmen_bib/{l}/serie/g_{v}_{i}.flac'));d=lambda x:len(x)/SR;a,b,s=c(0),c(1),c(2);V=[(.08,a)];t=.08+d(a)+.22;Z=dict(frage=round(t,3));V.append((t,b));t+=d(b)+.1;Z['cd']=round(t,3);t+=4.;Z['loes']=round(t,3);V.append((t+.12,s));t+=.12+d(s)+1.5;Z['end']=round(t,3);D=t
        json.dump(Z,open(f'{W}gesch_{v}_{l}.json','w'));vo=buf(D);m=buf(D);fx=buf(D)
        for q,x in V: i=int(q*SR);vo[i:i+len(x)]+=x[:len(vo)-i]
        add(fx,whoosh(.35,1200),0,.25);add(fx,whoosh(.35,1300),Z['frage']-.05,.3);add(fx,pluck(620,.15),Z['frage'],.4)
        for j in range(4): add(fx,pluck(880 if j<3 else 1175,.12),Z['cd']+j,.4);add(fx,thud(90,.1),Z['cd']+j,.3)
        [add(fx,bell(f,1),Z['loes']+i*.07,.3) for i,f in enumerate((523,659,784,1047))]
        x=0;q=.05
        while q<D-.3: add(m,pluck([131,165,196,247,220,196,165,147][x//2%8],.24),q,.3);(x%2) and add(m,hat(.03),q,.1);x+=1;q+=.24
        n=len(vo)//441;e=np.sqrt((vo[:n*441].reshape(n,441)**2).mean(1));k=np.convolve((e>.01).astype(float),np.ones(18)/18,'same');k=np.repeat(k,441);k=np.pad(k,(0,len(vo)-len(k)));out(f'gesch_{v}_{l}',vo+m*.42*(1-.6*np.clip(k,0,1))+fx*.55*(1-.35*np.clip(k,0,1)),D);print(v,l,round(D,1),flush=True)
