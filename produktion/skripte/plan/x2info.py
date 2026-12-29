# x2info.py <clip> <datum> [neuer_dateiname] : fertige updateScheduledPost-Angaben (nur Video getauscht) aus den zuletzt gespeicherten getScheduledPosts-Dateien
import json,sys,glob,os
S=json.load(open('/home/claude/voice/shas.json'));L=json.load(open('ledger.json'));B={'7925556':'de','8100147':'en','8382915':'es','8441257':'pt','8586907':'fr'}
P={}
for f in sorted(glob.glob('/tmp/claude-tool-results/*/toolu_*.txt'),key=os.path.getmtime)[-int(os.environ.get('N','5')):]:
    try:
        for p in json.load(open(f))['data']: P[p['uuid']]=p
    except Exception: pass
c,d=sys.argv[1:3];neu=sys.argv[3] if len(sys.argv)>3 else 'stm_x2'+c.replace('stm_','')
for u,v in L.items():
    if v['n']!=c or v['t'][:10]!=d: continue
    p=P.get(u);l=B[v['b']];f=f'{neu}_{l}.mp4'
    if not p: print('FEHLT',v['b'],v['t'],u);continue
    i=dict(videoThumbnailUrl=p.get('videoThumbnailUrl'),firstCommentText=p.get('firstCommentText',''),media=[f'https://raw.githubusercontent.com/Diyarmas/content-maschine/{S[f]}/{f}'],providers=[{'network':x['network']} for x in p['providers']],publicationDate=p['publicationDate'],text=p['text'])
    if not i['videoThumbnailUrl']: del i['videoThumbnailUrl']
    if 'facebookData' in p: i['facebookData']={'type':'REEL'}
    i['instagramData']={'type':'REEL','isAiGenerated':True}
    if 'youtubeData' in p: y=p['youtubeData'];i['youtubeData']=dict(title=y['title'],type='short',tags=y.get('tags',[]),madeForKids=False,isAiGeneratedContent=True)
    if 'tiktokData' in p:
        t=p['tiktokData'];i['tiktokData']=dict(title=t['title'],isAigc=True)
        if t.get('commercialContentOwnBrand'): i['tiktokData']['commercialContentOwnBrand']=True
    print(p['id'],u,v['b']);print(json.dumps(i,ensure_ascii=False,separators=(',',':')))
