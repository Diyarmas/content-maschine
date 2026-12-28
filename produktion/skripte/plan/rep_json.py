# rep_json.py <clip…> : fertige updateScheduledPost-Angaben fuer reparierte Clips (aus gespeicherten getScheduledPosts-Dateien); Netzliste/Optionen bleiben wie im Kalender
import json,glob,sys,re,os
P={}
for f in glob.glob('/tmp/claude-tool-results/*/*.txt'):
    try: d=json.load(open(f))['data']
    except Exception: continue
    for x in d if isinstance(d,list) else []:
        if isinstance(x,dict) and 'publicationDate' in x and 'uuid' in x:
            if str(x['uuid']) in P and P[str(x['uuid'])]['id']>=x['id']: continue
            x['_b']=(re.findall(r'planner/\d+/(\d+)-file',json.dumps(x.get('media')))+[''])[0];P[str(x['uuid'])]=x
L=json.load(open('/home/claude/hq/jahr/ledger.json'));S=json.load(open('/home/claude/voice/shas.json'));BL=dict(de='7925556',en='8100147',es='8382915',pt='8441257',fr='8586907');R={v:k for k,v in BL.items()}
for c in sys.argv[1:]:
    for u,e in ([(c.split('=')[0],dict(b=[b for b in BL.values() if (P.get(c.split('=')[0])or{}).get('_b')==b][0],t='',n=''))] if c.lstrip('-')[0].isdigit() else L.items()):
        if e['n'] and e['n'].replace('stm_','')!=c.split('=')[0]: continue
        l=R.get(str(e['b']),e['b']);x=P.get(u)
        if not x: print('FEHLT',c,l,u,e['t']);continue
        if int(e.get('id') or 0)>x['id']:
            from post import info as _i
            W=lambda s:set(re.findall(r'\w{5,}',s.lower()))
            try: q=W(_i(c.split('=')[0],l,e['t'])['text'])
            except BaseException: q=None
            if q and len(q&W(x['text']))/min(len(q),len(W(x['text'])))<.4: print('FEHLT alter Kalenderstand -> rj.py',c,l,u);continue
            x['id']=int(e['id'])
        n=c.split('=')[-1];f=f'stm_{n}_{l}.mp4';i=dict(autoPublish=True,draft=x.get('draft',False),firstCommentText=x.get('firstCommentText',''),media=[f'https://raw.githubusercontent.com/Diyarmas/content-maschine/{S[f]}/{f}'],providers=[dict(network=p['network']) for p in x['providers']],publicationDate=dict(x['publicationDate'],dateTime=(e['t'][:16]+':00') if len(e.get('t') or '')>=16 else x['publicationDate']['dateTime']),text=x['text'].replace('#heuredesenigmes','#lheuredesenigmes'))
        for k in('facebookData','instagramData','youtubeData','tiktokData'):
            if k[:-4] in [p['network'] for p in x['providers']] and x.get(k): i[k]={a:b for a,b in x[k].items() if a not in('autoPublish','photoCoverIndex','isPaidPartnership') and b not in(None,[],{})}
        if 'youtubeData' in i: i['youtubeData']['tags']=[t.replace('heuredesenigmes','lheuredesenigmes').replace('llheure','lheure') for t in i['youtubeData'].get('tags',[])]
        print(c,l,'| id',x['id'],'| uuid',u,'| blog',BL[l]);print(json.dumps(i,ensure_ascii=False,separators=(',',':')))
