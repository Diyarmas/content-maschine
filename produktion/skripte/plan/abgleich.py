# abgleich.py: vergleicht gespeicherte getScheduledPosts-Dateien der letzten N Minuten mit ledger.json und zeigt fremde Aenderungen
import json,glob,os,time,sys
L=json.load(open('ledger.json'));mi=float(sys.argv[1]) if len(sys.argv)>1 else 3
for f in sorted(glob.glob('/tmp/claude-tool-results/*/toolu_*.txt'),key=os.path.getmtime):
    if time.time()-os.path.getmtime(f)>mi*60:continue
    try:d=json.load(open(f))['data']
    except Exception:continue
    print('##',len(d))
    for x in d:
        v=L.get(x['uuid']);t=x['publicationDate']['dateTime'][:16]
        if not v or v['t']!=t or bool(v.get('draft'))!=x['draft'] or int(v['id'])!=x['id'] or '--alle' in sys.argv:print(t[5:],'erst.',x['creationDate']['dateTime'][5:16],'ENTW' if x['draft'] else '','NEU' if not v else 'war '+v['t'][5:]+' '+v['n'][:20],'|',(x.get('youtubeData')or x.get('tiktokData')or{}).get('title'),''.join(p['network'][0] for p in x['providers']),x['id'],x['uuid'])
