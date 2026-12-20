import json,os,re,sys,glob,subprocess
SRC={
 'de':['kk/a_de','fi/a_de','fi/b_de','wv/lampe_de','wv/handtuch_de','wv/tasse_de','fr/a_de','/tmp/ne/de_0','/tmp/ne/de_1','pf7/a_de','pf6/a_de','fm/a_de'],
 'en':['kk/a_en','fi/b_en','wv/lampe_en','wv/handtuch_en','wv/tasse_en','fr/v_en','/tmp/ne/en_0','/tmp/ne/en_1','pf7/a_en','pf6/a_en'],
 'es':['kk/a_es','p10/a_es','fi/b_es','wv/lampe_es','wv/handtuch_es','wv/tasse_es','fr/v_es','/tmp/ne/es_0','/tmp/ne/es_1','pf7/a_es','pf6/a_es','pruef5/a_es'],
 'pt':['kk/a_pt','fi/b_pt','wv/lampe_pt','wv/handtuch_pt','wv/tasse_pt','fr/v_pt','/tmp/ne/pt_0','/tmp/ne/pt_1','pf7/a_pt','pf6/a_pt','pruef5/a_pt'],
 'fr':['kk/a_fr','fi/b_fr','wv/lampe_fr','wv/handtuch_fr','wv/tasse_fr','fr/v_fr','/tmp/ne/fr_0','/tmp/ne/fr_1'],
}
def sents(d):
    if os.path.exists(d+'/log.txt'):
        L=[]
        for l in open(d+'/log.txt'):
            m=re.match(r'^(\d+) (.+)$',l.rstrip('\n'))
            if m: L.append(m.group(2))
        if L: return L
    t=open(d+'/voice.txt').read()
    t=re.sub(r'\[pause\]',' ',t)
    parts=re.split(r'\[[a-z ]+\]',t)
    out=[]
    for p in parts:
        for s in re.split(r'(?<=[.!?…])\s+',p.strip()):
            if s.strip(): out.append(s.strip())
    return out
res={}
for lang,ds in SRC.items():
    C=[]
    for d in ds:
        D=d if d.startswith('/') else '/home/claude/'+d
        if not (os.path.exists(D+'/voice_tight.wav') and os.path.exists(D+'/words.json')): print('MISSING',D);continue
        W=json.load(open(D+'/words.json'))['words']
        S=sents(D); i=0; ok=True
        for s in S:
            n=len(s.split())
            seg=W[i:i+n]
            if len(seg)<n: ok=False;break
            C.append({'src':d,'text':s,'s':seg[0]['s'],'e':seg[-1]['e'],'pe':(W[i-1]['e'] if i>0 else None),'ns':(W[i+n]['s'] if i+n<len(W) else None),'nw':n,'words':' '.join(x['w'] for x in seg)})
            i+=n
        if i!=len(W): print('WORDCOUNT MISMATCH',D,i,len(W))
    res[lang]=C
json.dump(res,open('/tmp/sbib/cand.json','w'),ensure_ascii=False,indent=0)
for lang,C in res.items(): print(lang,len(C))
