import json,statistics as st,re,sys
sys.argv=['x']
src=open('/home/claude/stats2412/cross2.py').read().split("cells = defaultdict")[0];exec(src)
F={'Such dir einen aus':r'^(Fisch|Wähl.*|Perlen.*|Küken-Track.*)$','Was verändert sich':r'^Veränd','5 Prüfungen':'^5-Pr','Zahnrad':'^Zahnrad','Nur einer lebt/bewegt':'^(Nur-einer|Santa-ein|Frosch|Plätz)','Split Brain':'^Split','Fangfragen':'^Fang','Murmelrennen':'^Murmel','Zahl/Buchstabe':'^(Zahl-|Buchst)','Logik-Geschichte':'^(Brücke|Fluss|Hahn|Leiter|Angler|Gato|Wichtel|Lebk|Kerzen|Kekse|Keks|Konz)'}
for net in['ig','tt','fb','yt']:
    o=[]
    for f,rx in F.items():
        ix=[]
        for b in['KZ','RT','ES','PT','FR']:
            ps=load(net,b)
            if len(ps)<5: continue
            m=st.median(p['v'] for p in ps) or 1
            ix+=[(p['v']+1)/(m+1) for p in ps if (k:=pid(p['t'])) and re.search(rx,k)]
        if len(ix)>=4:o.append((round(st.median(ix),2),f,len(ix)))
    print(net,sorted(o,reverse=True))
