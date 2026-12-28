# schieb.py <datei…> -- alt=neu … : fertige info-JSON fuer Posts an Zeit alt (YYYY-MM-DDTHH:MM) mit neuer Zeit neu ausgeben; Neu je Sprache fk:DATUM (12-Uhr-Reihe)
import json,sys
A=sys.argv[1:];i=A.index('--');F=A[:i];Z=dict(x.split('=') for x in A[i+1:])
SL={'12':{'7925556':'12:00','8100147':'07:00','8382915':'12:00','8441257':'13:00','8586907':'12:00'},'21':{'7925556':'21:00','8100147':'13:00','8382915':'21:00','8441257':'21:00','8586907':'21:00'}}
for f in F:
    D=json.load(open(f));D=D if isinstance(D,list) else D['data']
    for p in D:
        b=p['media'][0].split('/')[-1].split('-')[0];t=p['publicationDate']['dateTime'][:16]
        for k,v in Z.items():
            if not (t[:10]==k.split(',')[0] and k.split(',')[1].lower() in p['youtubeData']['title'].lower()): continue
            d,s=v.split('/');tk={a:p['tiktokData'][a] for a in('privacyOption','title','isAigc') };tk['commercialContentOwnBrand']=False
            y=p['youtubeData'];q={"autoPublish":True,"draft":p['draft'],"firstCommentText":p['firstCommentText'],"media":p['media'],"providers":[{"network":n} for n in("facebook","instagram","youtube","tiktok")],"publicationDate":{"dateTime":f"{d}T{SL[s][b]}:00","timezone":"Europe/Berlin"},"text":p['text'],"facebookData":{"type":"REEL"},"instagramData":{"type":"REEL","showReelOnFeed":True,"isAiGenerated":True},"youtubeData":{"title":y['title'],"type":"short","privacy":"public","tags":y['tags'],"madeForKids":False,"isAiGeneratedContent":True},"tiktokData":tk}
            print(b,t,p['id'],p['uuid'],json.dumps(q,ensure_ascii=False,separators=(',',':')))
