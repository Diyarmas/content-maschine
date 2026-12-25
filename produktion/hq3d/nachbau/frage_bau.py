# frage_bau.py <schluessel…>: Kurz-Fangfrage (f_<k>_0 Frage, f_<k>_1 Antwort) -> /w/gesch_f_<k>_<l>.{json,wav}; frage=0 (Frage steht durchgehend gelb)
import sys;VV=sys.argv[1:];sys.argv=['fang_bau'];p=__file__.replace('frage_bau','fang_bau');exec(open(p).read().split("for v in AA:")[0].replace("__file__","'"+p+"'"))
for v in VV:
    for l in ['de','en','es','pt','fr']:
        c=lambda i:lev(rd(f'{H}/../stimmen_bib/{l}/serie/f_{v}_{i}.flac'));d=lambda x:len(x)/SR;a,s=c(0),c(1);V=[(.08,a)];t=.08+d(a)+.12;Z=dict(frage=0,cd=round(t,3));t+=3.2;Z['loes']=round(t,3);V.append((t+.1,s));t+=max(2.6,.1+d(s)+1.15);Z['end']=round(t,3);D=t
        json.dump(Z,open(f'{W}gesch_f_{v}_{l}.json','w'));vo=buf(D);m=buf(D);fx=buf(D)
        for q,x in V: i=int(q*SR);vo[i:i+len(x)]+=x[:len(vo)-i]
        add(fx,whoosh(.35,1200),0,.25)
        for j in range(4): add(fx,pluck(880 if j<3 else 1175,.12),Z['cd']+j*.8,.4);add(fx,thud(90,.1),Z['cd']+j*.8,.3)
        [add(fx,bell(f,1),Z['loes']+i*.07,.3) for i,f in enumerate((523,659,784,1047))]
        x=0;q=.05
        while q<D-.3: add(m,pluck([147,185,220,277,247,220,185,165][x//2%8],.24),q,.3);(x%2) and add(m,hat(.03),q,.1);x+=1;q+=.23
        n=len(vo)//441;e=np.sqrt((vo[:n*441].reshape(n,441)**2).mean(1));k=np.convolve((e>.01).astype(float),np.ones(18)/18,'same');k=np.repeat(k,441);k=np.pad(k,(0,len(vo)-len(k)));out(f'gesch_f_{v}_{l}',vo+m*.42*(1-.6*np.clip(k,0,1))+fx*.55*(1-.35*np.clip(k,0,1)),D);print(v,l,Z,flush=True)
