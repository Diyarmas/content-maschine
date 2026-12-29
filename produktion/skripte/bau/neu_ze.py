import json,sys
sys.path.insert(0,'/home/claude/content-maschine/produktion/hq3d/nachbau/texte')
from erzaehl_2812d import D4
P='/home/claude/voice/nach_ok.json';OK=json.load(open(P));L=['de','en','es','pt','fr'];o=[]
for k,v in D4.items():
    for l,t in zip(L,v):
        q=f'{l}/e28_{k}'
        if q in OK and OK[q][3]!=t: o.append([l,'e28_'+k,t]);del OK[q]
json.dump(OK,open(P,'w'),ensure_ascii=False,indent=0);json.dump(o,open('/home/claude/b16/st_neu.json','w'),ensure_ascii=False);print(len(o),[x[0]+x[1] for x in o])
