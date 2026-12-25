import json,datetime as D,re,statistics as S
P=lambda s:D.datetime.strptime(s,'%Y%m%d%H%M%S');f=lambda x:float(x) if x not in(None,'') else 0.
O=[]
for l in ['de','en','es','pt','fr']:
    T=[(P(r[0]),r) for r in json.load(open(f'TT_{l}.json'))['rows']];FB=[(P(r[0]),r) for r in json.load(open(f'FB_{l}.json'))['rows']] if l in('de','en','es') else []
    for r in json.load(open(f'IG_{l}.json'))['rows']:
        t=P(r[0]);k=min(T,key=lambda q:abs((q[0]-t).total_seconds()));ok=abs((k[0]-t).total_seconds())<3600 and k[1][1][:12]==r[1][:12]
        b=min(FB,key=lambda q:abs((q[0]-t).total_seconds())) if FB else None;fo=b and abs((b[0]-t).total_seconds())<3600 and b[1][1][:12]==r[1][:12]
        du=f(k[1][2]) if ok else 0
        O.append(dict(l=l,t=t,x=r[1],v=f(r[2]),w=f(r[3]),s=f(r[6]),sh=f(r[7]),du=du,tt=f(k[1][3]) if ok else 0,fb=f(b[1][2]) if fo else 0,fw=f(b[1][4]) if fo else 0))
json.dump(O,open('all.json','w'),default=str)
if __name__=='__main__':
    for o in sorted(O,key=lambda o:o['s']):
        if o['v']>=100 and o['t']>D.datetime(2026,11,28): print(o['l'],o['t'].strftime('%d.%m'),f"skip{o['s']:.0f} w{o['w']:.0f}/{o['du']:.0f}={100*o['w']/o['du'] if o['du'] else 0:.0f}% v{o['v']:.0f} fb{o['fb']:.0f}/{o['fw']:.0f}s tt{o['tt']:.0f}",o['x'][:52].replace('\n',' '))
