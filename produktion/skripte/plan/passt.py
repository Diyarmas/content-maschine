# passt.py <l>=<YYYY-MM-DDTHH:MM> … : welche fuer die Sprache freien Clips (frei.json) passen regelkonform auf genau diesen Platz
import sys,json,datetime as D
A=sys.argv[1:];sys.argv=['x','2027-01-01','2027-12-31']
s=open('platz.py').read();exec(s[:s.index('S=[];d=V0')])
R0=json.load(open('frei.json'));NO={'lebt3_falter5','flaggen_a','flaggen_b','flaggen_c','jacke_hund','pruef4_c','pruef4_f','pruef4_g','runde_go4','dez_keks2','tuer_b'}
for a in A:
    l,t=a.split('=');T=D.datetime.fromisoformat(t);print(a,[c for c,r in R0.items() if r.get(l,['?'])[0]=='frei' and c not in NO and not any(c==n for q in P for n in ()) and ok(l,c,T)])
