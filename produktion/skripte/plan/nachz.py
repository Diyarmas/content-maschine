import json,sys,io,contextlib
sys.argv=['x'];import upd
K=json.load(open('/home/claude/voice/shas.json'));W=[tuple(w) for w in json.load(open('/home/claude/voice/nachziehen.json'))]
if not any(w[3]=='-145263825805815910' for w in W): W.append(('2027-01-01T12:00','fibo_x','de','-145263825805815910',0))
W.sort();out=io.StringIO()
with contextlib.redirect_stdout(out):
    for t,b,l,u,i in W:
        x=upd.A[u];f=f'stm_{b}_{l}.mp4';o=upd.rein(x);assert f in K,f;o['media']=[f"https://raw.githubusercontent.com/Diyarmas/content-maschine/{K[f]}/{f}"];o['draft']=False;upd.druck(x,o)
open('upd2.txt','w').write(out.getvalue());Z=out.getvalue().strip().split('\n');print(len(Z))
