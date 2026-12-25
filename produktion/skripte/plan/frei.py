import json,datetime as D,sys
S={'7925556':('DE',['07:00','12:00','17:00','21:00']),'8100147':('EN',['02:00','07:00','13:00','19:00']),'8382915':('ES',['03:00','12:00','17:00','21:00']),'8441257':('PT',['08:00','13:00','17:30','21:00']),'8586907':('FR',['07:30','12:00','17:00','21:00'])}
L=json.load(open('/home/claude/hq/jahr/ledger.json'));m=lambda t:int(t[:2])*60+int(t[3:])
def tag(b,d): # belegte Zeiten (zwei Posts gleicher Zeit/Titel = einer)
    return sorted({(x['t'][11:],) for x in L.values() if x['b']==b and x['t'][:10]==d and not x['draft']})
def frei(b,d):
    o=[m(t[0]) for t in tag(b,d)];n=4-len(o);r=[]
    for s in S[b][1]:
        if n<=len(r): break
        if all(abs(m(s)-q)>=150 for q in o+[m(z) for z in r]): r.append(s)
    return r
if __name__=='__main__':
    d=D.date.fromisoformat(sys.argv[1]);e=D.date.fromisoformat(sys.argv[2]);tot=0
    while d<=e:
        k=str(d);f={b:frei(b,k) for b in S};print(k[5:],' | '.join(f"{S[b][0]} {len(tag(b,k))}+{','.join(f[b])}" for b in S));tot+=len(f['7925556']);d+=D.timedelta(1)
    print('frei DE',tot)
