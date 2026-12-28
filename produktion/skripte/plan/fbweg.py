# fbweg.py : fertige Update-JSONs, die Facebook aus je einem Januar-Post nehmen (4 am Tag auf Facebook)
import json,sys
P=json.load(open('/tmp/hx/jan.json'));L=json.load(open('ledger.json'));B={'7925556':'de','8100147':'en','8382915':'es','8441257':'pt','8586907':'fr'}
W={'05':'rubik','07':{'en':'jacke_x'},'08':'jelly3','16':{'de':'sieb3','fr':'apfel3','*':'hand3'},'18':{'en':'pingu_hund'},'19':{'fr':'neuner','*':'schnitt_panda'},'21':'kaffee_saft','23':{'de':'pingu','*':'farbe_ozean'},'25':{'fr':'stm_spender_achtzehn','*':'damen'},'26':'schwamm3','27':'springer','28':'kaffee_mond','29':{'es':'saug','*':'murmel_o_alien'},'30':'tuch3','31':'pingu_baer'}
R=[]
for d,w in W.items():
    for l in ('de','en','es','pt','fr'):
        n=w if isinstance(w,str) else w.get(l,w.get('*'))
        if not n: continue
        T=[(u,p) for u,p in P.items() if p.get('b') and B[p['b']]==l and p['publicationDate']['dateTime'][:10]=='2027-01-'+d and L[u]['n']==n]
        if len(T)!=1: print('FEHLT',d,l,n,len(T));continue
        u,p=T[0];ns=[q['network'] for q in p['providers']]
        if 'facebook' not in ns: continue
        i={k:p[k] for k in('autoPublish','draft','firstCommentText','text','media','videoThumbnailUrl') if p.get(k) not in(None,'')}
        i['providers']=[{'network':x} for x in ns if x!='facebook'];i['publicationDate']=p['publicationDate'];i['shortener']=False
        i['instagramData']={k:p['instagramData'][k] for k in('type','showReelOnFeed','isAiGenerated')}
        if p.get('youtubeData'): i['youtubeData']={k:v for k,v in p['youtubeData'].items() if v not in(None,[])}
        i['tiktokData']={k:v for k,v in p['tiktokData'].items() if v not in(None,False) and k!='photoCoverIndex'}
        R.append((d,l,p['b'],p['id'],u,json.dumps(i,ensure_ascii=False,separators=(',',':'))))
print(len(R))
a,b=int(sys.argv[1]),int(sys.argv[2])
for r in R[a:b]: print(*r)
