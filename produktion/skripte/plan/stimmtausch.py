# stimmtausch.py <von> <bis>: eingeplante stumme Fabrik-Posts (posts27) mit fertiger Stimmversion -> "blog t id uuid | medium | 1.K | text | titel | tags" zum Aktualisieren
import json,sys,re,os
a,b=sys.argv[1:3];S=json.load(open('/home/claude/voice/shas.json'));L=json.load(open('ledger.json'));LB={'7925556':'de','8100147':'en','8382915':'es','8441257':'pt','8586907':'fr'};n=0
for u,y in sorted(L.items(),key=lambda k:(k[1]['t'][:10],list(LB).index(k[1]['b']))):
    if not(a<=y['t'][:10]<=b and y.get('stumm')) or y.get('draft'): continue
    l=LB[y['b']];p=f"/home/claude/content-maschine/produktion/hq3d/posts27/{y['t'][:10]}_{l}.json"
    if not os.path.exists(p): continue
    q=json.load(open(p));q=q.get('info',q);c=re.search(r'neu_(.+)_'+l+r'\.mp4',q['media'][0]);c=c and c.group(1)
    if not c: continue
    if q['publicationDate']['dateTime'][:16]!=y['t'][:16]: continue
    m=f'stm_{c}_{l}.mp4'
    if m not in S: continue
    n+=1;print(y['b'],y['t'][:16],y['id'],u,'|',S[m]+'/'+m,'|',q['firstCommentText'],'|',q['text'].replace('\n\n',' // '),'|',q['youtubeData']['title'],'|',','.join(q['youtubeData']['tags']))
print(n)
