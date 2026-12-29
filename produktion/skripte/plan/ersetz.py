# ersetz.py <alterClip>=<neuerClip>[:sprachen] … : Zweittermine aus doppel_2027.json durch neue Clips ersetzen (updateScheduledPost-Zeilen: „blogId id uuid Zeit“, info)
# ersetz.py --log <uuid>=<neueId>=<neuerClip> … : danach im Ledger eintragen
import json,sys
if sys.argv[1]=='--log':
    L=json.load(open('ledger.json'));D=json.load(open('doppel_2027.json'))
    for a in sys.argv[2:]:
        u,i,c=a.split('=');L[u]['id']=int(i);L[u]['n']=c;L[u]['draft']=False;D.pop(u,None);print(L[u]['t'],L[u]['b'],c)
    json.dump(L,open('ledger.json','w'),ensure_ascii=False);json.dump(D,open('doppel_2027.json','w'));print('offen',len(D));sys.exit()
from post import info
L=json.load(open('ledger.json'));D=json.load(open('doppel_2027.json'))
for a in sys.argv[1:]:
    o,n=a.split('=');n,_,s=n.partition(':');s=s.split(',') if s else None
    for u,(c,l,t) in D.items():
        if c!=o or s and l not in s: continue
        i=info(n,l,t[:16])
        for k in('autoPublish','draft'): i.pop(k,None)
        for x,y in(('instagramData','showReelOnFeed'),('youtubeData','privacy'),('tiktokData','privacyOption')):
            if x in i: i[x].pop(y,None)
        assert n not in {v['n'] for v in L.values() if v['b']==L[u]['b']},(n,l)
        print(L[u]['b'],L[u]['id'],u,t);print(json.dumps(i,ensure_ascii=False,separators=(',',':')))
