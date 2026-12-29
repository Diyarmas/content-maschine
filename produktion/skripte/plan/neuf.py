# neuf.py <clip> <de> <en> <es> <pt> <fr> : wie neu.py, schreibt jede info als Datei up/<clip>_<l>.json und druckt nur blogId, date, sha-Verweis
import json,sys,subprocess,hashlib,datetime,zoneinfo
B=dict(zip(('de','en','es','pt','fr'),(7925556,8100147,8382915,8441257,8586907)))
r=subprocess.run(['python3','neu.py']+sys.argv[1:],capture_output=True,text=True).stdout.strip().split('\n')
L={v:k for k,v in B.items()}
for k in range(0,len(r),2):
    b,t=r[k].split();l=L[int(b)];d=json.dumps(json.loads(r[k+1]),ensure_ascii=False,indent=6).encode()
    p=f'/home/claude/hq/jahr/up/{sys.argv[1]}_{l}.json';open(p,'wb').write(d)
    o=datetime.datetime.fromisoformat(t).replace(tzinfo=zoneinfo.ZoneInfo('Europe/Berlin')).isoformat()
    print(b,o,f'sha256:{hashlib.sha256(d).hexdigest()}:{p}',len(d))
