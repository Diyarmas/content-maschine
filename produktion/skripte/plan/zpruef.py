# zpruef.py <Datei…>: Zeiten je Tag, KI-Kennzeichen, Titelbild, Kommentar nach dem Verschieben pruefen; Ledger (t,id) nachziehen
import json,sys,collections
L=json.load(open('ledger.json'));S={'06:00','10:00','14:00','17:00','20:00'};T=collections.defaultdict(list);n=0;W=[]
for f in sys.argv[1:]:
    for x in json.load(open(f))['data']:
        u=x['uuid'];b=None
        if u in L: L[u]['t']=x['publicationDate']['dateTime'][:16];L[u]['id']=x['id'];n+=1;b=L[u]['b']
        else: W.append(('nicht im Ledger',u,x['publicationDate']['dateTime'],x['text'][:40]))
        if x['draft']: continue
        P={p['network'] for p in x['providers']};t=x['publicationDate']['dateTime']
        ok=(not 'instagram' in P or x['instagramData'].get('isAiGenerated')) and (not 'tiktok' in P or x['tiktokData'].get('isAigc')) and (not 'youtube' in P or x['youtubeData'].get('isAiGeneratedContent'))
        if not ok: W.append(('KI-FLAG',t,x['text'][:40]))
        if not x.get('videoThumbnailUrl'): W.append(('kein Titelbild',t,x['text'][:40]))
        if t[11:16] not in S and '2026-12-28'<=t[:10]<='2027-01-31': W.append(('ZEIT',b,t,u,x['text'][:40]))
        T[b,t[:10]].append(t[11:16])
json.dump(L,open('ledger.json','w'),ensure_ascii=False);print(n,'im Ledger nachgezogen');[print(w) for w in W];print({k:sorted(v) for k,v in sorted(T.items()) if sorted(set(v))!=sorted(S)})
