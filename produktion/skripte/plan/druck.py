# druck.py <clip…> : kompakte Ausgabe aus plan1.json (Zeit, Marke, sha/datei, Titel, Text, Kommentar, Tags)
import json,sys;from post import info,LB
O=json.load(open('plan1.json'))
for c in sys.argv[1:]:
    for d,s,l,k in O:
        if k!=c: continue
        i=info(c,l,f'{d}T{s}');print(LB[l],f'{d}T{s}',i['media'][0].split('content-maschine/')[1]);print('  T:',i['youtubeData']['title'],'| C:',i['firstCommentText'],'| X:',i['text'].replace('\n','\\n'),'| tags',i['youtubeData']['tags'])
