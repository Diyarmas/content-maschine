# tausch.py <Tage,Komma> <getScheduledPosts-Dateien…>: druckt id|uuid|blogId|info je eingeplantem Post (17-Uhr-Reihe) mit neuem Inhalt aus posts27
import json,sys
B={'7925556':'de','8100147':'en','8382915':'es','8441257':'pt','8586907':'fr'}
T=sys.argv[1].split(',')
for f in sys.argv[2:]:
  for p in json.load(open(f))['data']:
    d,h=p['publicationDate']['dateTime'].split('T')
    if d in T and h[:2]=='17':
      b=p['media'][0].split('/')[-1].split('-')[0];i=json.load(open(f'posts27/{d}_{B[b]}.json'));assert i['publicationDate']['dateTime']==p['publicationDate']['dateTime']
      print(p['id'],p['uuid'],b,p['draft'],json.dumps(i,ensure_ascii=False,separators=(',',':')))
