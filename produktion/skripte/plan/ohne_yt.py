# ohne_yt.py <dateien…>: gespeicherte getScheduledPosts-Antworten -> fertige update-Angaben ohne YouTube fuer alle Flaggen-Seilspiele
import json,sys,re
B={'7925556':'de','8100147':'en','8382915':'es','8441257':'pt','8586907':'fr'};L=json.load(open('/home/claude/hq/jahr/ledger.json'))
T=re.compile(r'^(stm_)?seil_(s|t)\d|Welches Land überlebt|Which country survives|Qué país sobrevive|Que país sobrevive|Quel pays survit|Nur ein Land bleibt|Only one country is left|Solo queda un país|Só resta um país|Il ne reste qu’un pays')
for f in sys.argv[1:]:
    for p in json.load(open(f))['data']:
        e=L.get(p['uuid'])
        if not e or not T.search(e['n']) or 'youtube' not in [q['network'] for q in p['providers']]: continue
        i={k:p[k] for k in('text','firstCommentText')};i['providers']=[{'network':q['network']} for q in p['providers'] if q['network']!='youtube'];i['publicationDate']=p['publicationDate'];i['media']=p['media']
        if p.get('videoThumbnailUrl'): i['videoThumbnailUrl']=p['videoThumbnailUrl']
        if any(q['network']=='facebook' for q in i['providers']): i['facebookData']={'type':'REEL'}
        assert p['instagramData']['type']=='REEL' and not p['draft'];i['instagramData']={'type':'REEL','isAiGenerated':True};t={'title':p['tiktokData']['title'],'isAigc':True}
        if p['tiktokData'].get('commercialContentOwnBrand'): t['commercialContentOwnBrand']=True
        i['tiktokData']=t;print('##',e['n'],p['id'],p['uuid'],e['b']);print(json.dumps(i,ensure_ascii=False,separators=(',',':')))
