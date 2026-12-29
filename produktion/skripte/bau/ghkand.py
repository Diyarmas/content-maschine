import json,subprocess,collections
R='/home/claude/content-maschine';OK=json.load(open('/home/claude/hq/jahr/ghok.json'))
b={}
for z in subprocess.run(['git','ls-remote','--heads','origin'],cwd=R,capture_output=True,text=True).stdout.splitlines():
    s,r=z.split();b.setdefault(s,[]).append(r[11:])
per=collections.defaultdict(set)
for k in OK: s,f=k.split('/',1);per[s].add(f)
ganz=[];teil=[];weg=0
for s,fs in per.items():
    if s not in b: weg+=1;continue
    o=subprocess.run(['git','ls-tree','--name-only',s],cwd=R,capture_output=True,text=True,env={'GIT_NO_LAZY_FETCH':'0','PATH':'/usr/bin:/bin:/usr/local/bin','HOME':'/root'})
    if o.returncode: teil.append((s,'?'));continue
    a=set(o.stdout.split('\n'))-{''}
    (ganz if a<=fs else teil).append((s,b[s],len(a),sorted(a-fs)[:3]))
json.dump(ganz,open('/tmp/ghganz.json','w'))
print('Branches komplett geprueft',len(ganz),'teilweise',len(teil),'kein eigener Branchkopf',weg);print(ganz[:5]);print(teil[:6])
