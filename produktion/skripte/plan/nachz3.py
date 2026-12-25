import json,sys,io,contextlib
sys.argv=['x'];import upd
K=json.load(open('/home/claude/voice/shas.json'));ST=json.load(open('/home/claude/ton/stumm.json'));L=json.load(open('ledger.json'));W=[]
for n in 'million zahl25 robo latte pixelsort schoko stoppvier2 orangen krondieb keks2 vier40'.split():
    for l,a in ST.get(n,{}).items():
        f=f'stm_dez_{n}_{l}.mp4'
        for q in a:
            if q['uuid'] in upd.A and f in K: W.append((upd.A[q['uuid']]['publicationDate']['dateTime'],n,l,q['uuid'],f))
            else: print('ohne',n,l,f in K,q['uuid'] in upd.A)
W.sort();out=io.StringIO()
with contextlib.redirect_stdout(out):
    for t,n,l,u,f in W:
        x=upd.A[u];o=upd.rein(x);o['media']=[f"https://raw.githubusercontent.com/Diyarmas/content-maschine/{K[f]}/{f}"];upd.druck(x,o)
open('upd3.txt','w').write(out.getvalue());print(len(W));[print(*w[:3]) for w in W]
