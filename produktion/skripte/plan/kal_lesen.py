# kal_lesen.py : gespeicherte Metricool-Kalender (getScheduledPosts) der letzten 3 h -> /tmp/kal1.json (fuer raus1.py)
import json,glob,os,time
O={};B={'7925556':'de','8100147':'en','8382915':'es','8441257':'pt','8586907':'fr'};L=json.load(open('/home/claude/hq/jahr/ledger.json'))
for f in glob.glob('/tmp/claude-tool-results/*/toolu_*'):
    if time.time()-os.path.getmtime(f)>10800: continue
    try: d=json.load(open(f))['data']
    except Exception: continue
    if not isinstance(d,list): continue
    for p in d:
        if not isinstance(p,dict) or 'publicationDate' not in p: continue
        u=p['uuid'];b=str(L[u]['b']) if u in L else ''
        if u in O and O[u]['id']>=p['id']: continue
        i={k:p[k] for k in('autoPublish','draft','firstCommentText','media','text','facebookData','instagramData','youtubeData','tiktokData','videoThumbnailUrl') if p.get(k) is not None};i['providers']=[{'network':q['network']} for q in p['providers']]
        O[u]=dict(id=p['id'],b=b,l=B.get(b,'?'),z=p['publicationDate']['dateTime'],info=i)
json.dump(O,open('/tmp/kal1.json','w'),ensure_ascii=False);print(len(O),sum(v['l']=='?' for v in O.values()))
