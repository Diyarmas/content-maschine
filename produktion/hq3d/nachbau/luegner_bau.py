# luegner_bau.py <a…j>: Zeiten + Ton aus Stimmclips -> /home/claude/hq/w/lueg_<v>_<l>.{json,wav}
import sys;AA=sys.argv[1:];sys.argv=['fang_bau'];src=open(__file__.replace('luegner_bau','fang_bau')).read().split("for v in AA:")[0].replace("__file__","'"+__file__.replace('luegner_bau','fang_bau')+"'");exec(src)
RR={r['v']:r for r in json.load(open(H+'/nachbau/luegner.json'))}
for v in AA:
    r=RR[v];ri=0 if r['k']==1 else 1
    for l in ['de','en','es','pt','fr']:
        c=lambda k:lev(rd(f'{H}/../stimmen_bib/{l}/serie/{k}.flac'));d=lambda x:len(x)/SR;V=[];t=.1;x=c('l_t_'+r['th']+'_0');V.append((t,x));t+=d(x)+.12;Z=dict(regel=round(t-.1,3),s=[],sd=[]);x=c(f'l_regel_{ri}');V.append((t,x));t+=d(x)+.3
        for i,(a,b) in enumerate(r['S']):
            Z['s'].append(round(t-.12,3));x=c(f'l_sagt_{i}');V.append((t,x));t+=d(x)+.02;x=c('l_ich_0' if a=='ich' else f'l_{a}_{b}');V.append((t,x));t+=d(x);Z['sd'].append(round(t-Z['s'][-1],3));t+=.2
        x=c('l_frage_0');V.append((t,x));Z['frage']=round(t,3);t+=d(x);Z['cd']=round(t,3);t+=4.4;Z['loes']=round(t,3);x=c(f"l_loes_{r['g']}");V.append((t+.1,x));t+=.1+d(x)+.15;Z['grund']=round(t,3);x=c(f'l_grund_{ri}');V.append((t+.1,x));t+=.1+d(x)+.35;Z['ende']=round(t,3);x=c('l_ende_0');V.append((t+.05,x));t+=.05+d(x)+.9;Z['end']=round(t,3);D=t
        json.dump(Z,open(f'{W}lueg_{v}_{l}.json','w'));vo=buf(D);m=buf(D);fx=buf(D)
        for s,x in V: i=int(s*SR);vo[i:i+len(x)]+=x[:len(vo)-i]
        for s in [0]+Z['s']: add(fx,whoosh(.3,1300),max(0,s-.05),.25);add(fx,pluck(520,.1),s+.05,.3)
        for j in range(4): add(fx,pluck(880 if j<3 else 1175,.12),Z['cd']+j*1.1,.4);add(fx,thud(90,.1),Z['cd']+j*1.1,.3)
        [add(fx,bell(f,1),Z['loes']+i*.07,.3) for i,f in enumerate((523,659,784,1047))]
        x=0;b=.05
        while b<D-.3: add(m,pluck([110,131,165,131,98,123,147,123][x//2%8],.24),b,.3);(x%2) and add(m,hat(.03),b,.1);x+=1;b+=.25
        n=len(vo)//441;e=np.sqrt((vo[:n*441].reshape(n,441)**2).mean(1));k=np.convolve((e>.01).astype(float),np.ones(18)/18,'same');k=np.repeat(k,441);k=np.pad(k,(0,len(vo)-len(k)));out(f'lueg_{v}_{l}',vo+m*.42*(1-.6*np.clip(k,0,1))+fx*.55*(1-.35*np.clip(k,0,1)),D);print(v,l,round(D,1),flush=True)
