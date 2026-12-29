import json,glob
L=json.load(open('/home/claude/hq/jahr/ledger.json'));B={'7925556':'de','8100147':'en','8382915':'es','8441257':'pt','8586907':'fr'};P={}
for f in glob.glob('/tmp/claude-tool-results/*/*.txt'):
    try:
        for x in json.load(open(f))['data']: P[x['uuid']]=x
    except Exception: pass
G='https://raw.githubusercontent.com/Diyarmas/content-maschine/'
T={'lebt3_herz3':('b55af3070f698a88d3adaed82cbb0fb1ff63aefe','en,fr','lebt3_monster1','2027-03-16'),'pick3w_herz':('64e2d033e9f05f0e194ba0efb6a95f2f4737deed','de,pt','pick3w_ball','2027-03-20'),'lebt3_kater0':('f715883b707cdd22e0c4847d2e9c9851a5c19e22','es,en,fr','lebt3_kater2','2027-03-25')}
import re
CV={}
for f in glob.glob('/home/claude/laden/*.json')+['/home/claude/hq/jahr/cov.json']:
    try: J=json.load(open(f))
    except Exception: continue
    if isinstance(J,dict):
        for k,v in J.items():
            if isinstance(v,str): CV.setdefault(k,v)
for c,(sha,mit,weg,d2) in T.items():
    for u,e in L.items():
        if e['n']!=c or not e['t'].startswith('2027-02'): continue
        l=B[e['b']];x=P.get(u);cv=CV.get(c+'hk') or CV.get(c)
        if not x: print('FEHLT',c,l);continue
        hk=f'{G}{sha}/stm_{c}hk_{l}.mp4';alt=x['media'][0];tb=x.get('videoThumbnailUrl') or f'{G}{cv}/tb_{c}_{l}.jpg'
        def J(t,m): return json.dumps(dict(text=x['text'],firstCommentText=x['firstCommentText'],providers=[{'network':n} for n in('facebook','instagram','tiktok','youtube')],publicationDate=dict(dateTime=t,timezone='Europe/Berlin'),media=[m],videoThumbnailUrl=tb,facebookData={'type':'REEL'},instagramData={'type':'REEL','isAiGenerated':True},youtubeData=dict(title=x['youtubeData']['title'],type='short',madeForKids=False,isAiGeneratedContent=True),tiktokData=dict(title=x['tiktokData'].get('title') or x['youtubeData']['title'],isAigc=True)),ensure_ascii=False,separators=(',',':'))
        if l not in mit.split(','): print(f'\n## R1 OHNE {c} {l} id={e["id"]} uuid={u} blog={e["b"]}\n'+J(e['t']+':00',alt))
        q=[(uu,ee) for uu,ee in L.items() if ee['n'].replace('stm_','')==weg and ee['t'][:10]==d2 and ee['b']==e['b']]
        for uu,ee in q: print(f'\n## R2 {"OHNE" if l in mit.split(",") else "MIT"} {c} {l} statt {weg} id={ee["id"]} uuid={uu} blog={e["b"]}\n'+J(ee['t']+':00',alt if l in mit.split(',') else hk))
