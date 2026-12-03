import json,sys
D='/home/claude/bk/data/'
c=json.load(open(D+'cases_final.json'));s=json.load(open(D+'sol_final.json'));t=json.load(open(D+'tips.json'))
items=[];glos=set()
def add(p,v):
    if isinstance(v,str) and v.strip() and v not in('line','lead') and not v.replace(' ','').replace(':','').isdigit(): items.append((p,v))
for i,x in enumerate(c):
    n=x['n'];glos.add(x['cat']);[glos.add(g) for g in x['tags']]
    add(('c',i,'title'),x['title']);add(('c',i,'task'),x['task'])
    for j,b in enumerate(x['bet']): add(('c',i,'bet',j),b)
    for k,b in enumerate(x['body']):
        if 'text' in b: add(('c',i,'body',k,'text'),b['text'])
        for j,r in enumerate(b.get('rows',[])):
            for m,v in enumerate(r): add(('c',i,'body',k,'rows',j,m),v)
        for j,v in enumerate(b.get('items',[])): add(('c',i,'body',k,'items',j),v)
        for j,v in enumerate(b.get('lines',[])): add(('c',i,'body',k,'lines',j),v)
        for j,v in enumerate(b.get('head',[])): add(('c',i,'body',k,'head',j),v)
    so=s[n];add(('s',n,'title'),so['title'])
    for j,p in enumerate(so['paras']): add(('s',n,'paras',j),p)
    add(('s',n,'trail'),so['trail']);add(('s',n,'epilog'),so['epilog'])
    for code,tp in t.items():
        if tp['fall']==n: add(('t',code,'text'),tp['text'])
json.dump([[list(p),v] for p,v in items],open('items.json','w'),ensure_ascii=False)
json.dump(sorted(glos),open('glos.json','w'),ensure_ascii=False)
print(len(items),sum(len(v) for p,v in items))
print(sorted(glos))
