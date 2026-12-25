# okupd.py <updliste> <neueID uuid-Reihenfolge wie Liste: id id id …>  -> Ledger (Zeit/Name aus Liste), Feld stimme=True
import sys,json,re
L=json.load(open('/home/claude/hq/jahr/ledger.json'));Z=[z for z in open(sys.argv[1]).read().split('\n') if z];I=sys.argv[2:];assert len(I)<=len(Z),(len(I),len(Z))
for z,i in zip(Z,I):
    _,u,b,j=z.split('|',3);j=json.loads(j);x=L.get(u,{});x.update(b=b,t=j['publicationDate']['dateTime'][:16],id=int(i),draft=False,stimme=True,n=re.sub(r'^.*/|_..\.mp4$','',j['media'][0]));x.setdefault('net','fity');x.setdefault('txt',x['n']);L[u]=x
json.dump(L,open('/home/claude/hq/jahr/ledger.json','w'),ensure_ascii=False,indent=0);print(len(I),'ok')
