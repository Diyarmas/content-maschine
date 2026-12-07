import json,re,sys
P,l,M=sys.argv[1:4];d=json.load(open(f'/home/claude/neu/{M}_{l}/words.json'));S=[];c=[]
for w in d['words']:
    c.append(w)
    if re.search(r'[.?!:]$',w['w']):S.append(c[0]['s']);c=[]
g0=d['gap'][0];ev=[["whoosh",0,-0.05,0.4]]
if P=='gs':
    seq=json.load(open('/home/claude/content-maschine/produktion/remotion/src/gs_seq.json'));t=g0+0.3
    ev.append(["pop",1,0,0.45])
    for st in seq['steps']:
        ev.append(["tap",1,round(t-S[1],3),0.32]);t+=st['d']+seq['gap']
else:
    rev=S[8]-0.1;t=0.35
    while t<rev-0.1:
        ev.append(["tap",0,round(t-S[0],3),0.12]);t+=0.7
ev+=[["tick",4,0,0.6],["tick",5,0,0.6],["tick",6,0,0.7],["stamp",8,-0.1,0.6],["success",8,0.1,0.45],["pop",9,0,0.4],["pop",10,0,0.45]]
print(json.dumps(ev))
