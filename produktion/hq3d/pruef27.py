# vergleicht getScheduledPosts-Dateien mit posts27/*.json (Text, Titel, Kommentar, Kennzeichnung, Videogroesse)
import json,sys,subprocess,concurrent.futures as cf
ID={'7925556':'de','8100147':'en','8382915':'es','8441257':'pt','8586907':'fr'}
jobs=[];n=0
def size(u):
    o=subprocess.run(['curl','-sIL',u],capture_output=True,text=True).stdout.lower();return [l.split(':')[1].strip() for l in o.splitlines() if l.startswith('content-length')][-1:]
seen=set()
for f in sys.argv[1:]:
    for p in json.load(open(f))['data']:
        d=p['publicationDate']['dateTime'];
        if not p['creationDate']['dateTime']>='2026-12-24T15:15':continue
        b=p['media'][0].split('/')[-1].split('-')[0];l=ID[b];
        q=json.load(open(f'posts27/{d[:10]}_{l}.json'));k=(d[:10],l)
        if k in seen:print('DOPPELT',k)
        seen.add(k)
        if q['publicationDate']['dateTime']!=d:print('ZEIT',k,d)
        for a,c in((p['text'],q['text']),(p['firstCommentText'],q['firstCommentText']),(p['youtubeData']['title'],q['youtubeData']['title']),(p['tiktokData']['title'],q['tiktokData']['title'])):
            if a.replace('\u202f',' ')!=c.replace('\u202f',' '):print('ANDERS',k,repr(a),repr(c))
        if not(p['instagramData']['isAiGenerated'] and p['youtubeData']['isAiGeneratedContent'] and p['tiktokData']['isAigc'] and len(p['providers'])==4):print('KENNZEICHEN',k)
        jobs.append((k,p['media'][0],q['media'][0]))
with cf.ThreadPoolExecutor(8) as ex:
    for (k,a,b),x,y in zip(jobs,ex.map(size,[j[1] for j in jobs]),ex.map(size,[j[2] for j in jobs])):
        if x!=y:print('GROESSE',k,x,y)
print(len(jobs),'geprueft')
