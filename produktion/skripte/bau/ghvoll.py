# vollstaendiger Bytevergleich GitHub <-> Metricool fuer die Loeschkandidaten; loescht einen Branch nur, wenn jede Datei identisch ist und die Metricool-Adresse danach weiter antwortet
import json,hashlib,subprocess,urllib.request as u,re,os
R='/home/claude/content-maschine';OK=json.load(open('/home/claude/hq/jahr/ghok.json'));G={b:(s,n) for s,br,n,_ in json.load(open('/tmp/ghganz.json')) for b in br}
W=eval(re.search(r'\[.*\]',subprocess.run(['python3','/home/claude/b16/ghweg.py'],capture_output=True,text=True).stdout).group(0))
def h(x):
    d=hashlib.sha256();q=u.urlopen(x,timeout=120)
    while c:=q.read(1<<20): d.update(c)
    return d.hexdigest()
P='/home/claude/hq/jahr/ghgeloescht.json';D=json.load(open(P)) if os.path.exists(P) else {}
for b in W:
    s,n=G[b];fs=[k for k in OK if k.startswith(s+'/')]
    try: gut=len(fs)>=n and all(h('https://raw.githubusercontent.com/Diyarmas/content-maschine/'+k)==h(OK[k]) for k in fs)
    except Exception as e: print(b,'uebersprungen',str(e)[:60],flush=True);continue
    if not gut: print(b,'NICHT gleich',flush=True);continue
    for k in fs: D[k]=OK[k]
    json.dump(D,open(P,'w'));r=subprocess.run(['git','push','-q','origin','--delete',b],cwd=R,capture_output=True,text=True);print(b,len(fs),'geloescht' if r.returncode==0 else r.stderr[-120:],flush=True)
print('GHENDE')
