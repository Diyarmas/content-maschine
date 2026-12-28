# lok.py <clip…> : Update-Angaben aus lokal gespeicherten Post-Dateien (posts27/*.json, Termin+Sprache passend); sonst FEHLT
import json,glob,sys,re
L=json.load(open('ledger.json'));S=json.load(open('/home/claude/voice/shas.json'));R={'7925556':'de','8100147':'en','8382915':'es','8441257':'pt','8586907':'fr'}
I={}
for f in glob.glob('/home/claude/content-maschine/produktion/hq3d/posts27/*.json'):
    l=f[-7:-5]
    try: d=json.load(open(f))
    except Exception: continue
    if isinstance(d,dict) and 'publicationDate' in d: I.setdefault((l,d['publicationDate']['dateTime'][:16]),[]).append((f,d))
if __name__=='__main__':
    for c in sys.argv[1:]:
        for u,e in L.items():
            if e['n'].replace('stm_','')!=c or e.get('draft'): continue
            l=R[str(e['b'])];k=I.get((l,e['t'][:16]),[]);k=[x for x in k if c in json.dumps(x[1]['media']) or c.split('_',1)[-1] in json.dumps(x[1]['media'])]
            if not k: print('FEHLT',c,l,e['t'],[x[1]['media'][0][-40:] for x in I.get((l,e['t'][:16]),[])]);continue
            i=dict(k[-1][1]);n=f'stm_{c}_{l}.mp4';i['media']=[f'https://raw.githubusercontent.com/Diyarmas/content-maschine/{S[n]}/{n}'];i['text']=i['text'].replace('#heuredesenigmes','#lheuredesenigmes')
            print(c,l,'| id',e['id'],'| uuid',u,'| blog',e['b']);print(json.dumps(i,ensure_ascii=False,separators=(',',':')))
