# loescht eigene Arbeitskopien von Videos (.mp4), deren exakter Inhalt auf GitHub liegt
import os,hashlib,time
R=set(open('/tmp/rblobs.txt').read().split());t=n=0;o=0
for b in ['b16/out','bl','ka','pf7','fr','pe','pruef5','rev1226','pr','wa','cov','hq','bk','show','voice/out']:
    for d,_,fs in os.walk('/home/claude/'+b):
        for f in fs:
            p=d+'/'+f
            if not f.endswith('.mp4') or os.path.islink(p): continue
            s=os.stat(p)
            if s.st_size<300000: continue
            if time.time()-s.st_mtime<7200: continue
            h=hashlib.sha1(b'blob %d\0'%s.st_size)
            h.update(open(p,'rb').read())
            if h.hexdigest() in R: os.remove(p);t+=s.st_size;n+=1
            else: o+=s.st_size
print(n,round(t/1e9,2),'GB geloescht; nicht auf GitHub und behalten',round(o/1e9,2))
