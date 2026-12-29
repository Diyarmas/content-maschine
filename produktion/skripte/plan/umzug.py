# umzug.py <uuid>=<YYYY-MM-DDTHH:MM> … : fertige updateScheduledPost-Zeilen zum Verschieben (Text/Medien aus kal.json, blaues Titelbild aus sha.json)
import json,sys
M=json.load(open('/home/claude/cov/kal/kal.json'));S=json.load(open('/home/claude/cov/kal/sha.json'));L=json.load(open('ledger.json'))
import glob,os
FRISCH={}
for x in sorted(glob.glob('/tmp/claude-tool-results/*/toolu_*.txt'),key=os.path.getmtime)[-15:]:
    try:
        for p in json.load(open(x))['data']: FRISCH[str(p['uuid'])]=p['id']
    except Exception: pass
for a in sys.argv[1:]:
    u,t=a.split('=')
    if u not in M: print('NICHT IM KALENDERSPEICHER',u,L.get(u));continue
    i=dict(M[u]['info'])
    for k in('autoPublish','draft'): i.pop(k,None)
    i['publicationDate']={'dateTime':t+':00','timezone':'Europe/Berlin'}
    i['providers']=[{'network':q['network']} for q in i['providers']]
    for w in [q['network'] for q in i['providers']]:
        if i.get(w+'Data'): i[w+'Data']={a:c for a,c in i[w+'Data'].items() if a not in('autoPublish','isPaidPartnership','photoCoverIndex','showReelOnFeed','privacyOption','privacy')}
    if u in S: i['videoThumbnailUrl']=f'https://raw.githubusercontent.com/Diyarmas/content-maschine/{S[u]}/tb_{u}.jpg'
    s=json.dumps(i,ensure_ascii=False,separators=(',',':'))
    if M[u]['l']=='fr':
        import re;s=re.sub(r'(?<!l)heuredesenigmes','lheuredesenigmes',s)
    print(L[u]['b'],max(int(FRISCH.get(u,0)),int(L[u]['id'])),u);print(s)
