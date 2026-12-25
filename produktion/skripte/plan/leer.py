# leer.py <von> <bis>: Posts, in denen beim Abhoeren keine echte Stimme zu hoeren war (Halluzinationen und reiner Countdown herausgefiltert)
import json,glob,re,sys,os
N=dict(zip(['7925556','8100147','8382915','8441257','8586907'],['de','en','es','pt','fr']));A={};v,b=sys.argv[1:3]
for f in sorted(glob.glob('/home/claude/hq/jahr/roh/nv?_*.json')):
    for x in json.load(open(f))['data']:
        if x['media'] and not x['draft']: A[x['uuid']]=(N[f[-12:-5]],x)
R=json.load(open('/home/claude/voice/hoeren.json'));ok=0;S=[];off=0
for u,(l,x) in A.items():
    t=x['publicationDate']['dateTime'][:16]
    if not v<=t<b: continue
    r=R.get(u)
    if not r or r['m']!=x['media'][0]: off+=1;continue
    h=re.sub(r"Sous-titres.*|Subt.tulos.*|Copyright.*|Thank you for watching.*|¡Suscr.bete!",'',r['h']).strip();ok+=1
    if len(h)<22: S.append((t[5:],l,(x.get('youtubeData') or {}).get('title') or x['text'][:40],r['h'][:70]))
print('gehoert',ok,'offen',off);[print(*s) for s in sorted(S)]
