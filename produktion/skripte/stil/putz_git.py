# loescht nur LOKALE Zweitkopien hochgeladener Videos, deren exakter Inhalt auf GitHub liegt und die nicht zum Projektstand gehoeren
import os,time
R=set(open('/tmp/rblobs.txt').read().split());K=set(open('/tmp/keep.txt').read().split())
assert len(K)>1000 and len(R)>10000
t=n=k=0
O='/home/claude/content-maschine/.git/objects/'
for d in os.listdir(O):
    if len(d)!=2: continue
    for f in os.listdir(O+d):
        h=d+f;p=O+d+'/'+f
        if h not in R: continue
        s=os.stat(p)
        if h in K: k+=s.st_size;continue
        if s.st_size<200000 or time.time()-s.st_mtime<3600: continue
        os.chmod(p,0o644);os.remove(p);t+=s.st_size;n+=1
print('geloescht lokal',n,round(t/1e9,1),'GB; behalten',round(k/1e9,1))
