import json,sys,re
ALPH='ABCDEFGHIKLMNOPQRSTUVWXYZ'
def grid(key):
    g=[]
    for ch in key+ALPH:
        ch={'Ú':'U','Í':'I','J':'I'}.get(ch,ch)
        if ch in ALPH and ch not in g:g.append(ch)
    return g
def enc(g,text):
    return ' · '.join(' '.join(f'{g.index(c)//5+1}{g.index(c)%5+1}' for c in w) for w in text.split())
def dec(g,code):
    return ' '.join(''.join(g[(int(n[0])-1)*5+int(n[1])-1] for n in w.split()) for w in code.split(' · '))
CFG={'en':('BRADLEY','BY THE FOUNTAIN AT FOUR',"row 1: {r1}. Row 2: {r2}. Row 3: {r3}. Row 4: {r4}. Row 5: {r5}. Then {m}, and so on.",'grid is '),
     'es':('BERMÚDEZ','FUENTE A LAS CUATRO',"Fila 1: {r1}. Fila 2: {r2}. Fila 3: {r3}. Fila 4: {r4}. Fila 5: {r5}. Entonces {m}, y así sucesivamente.",None),
     'pt':('BARBOSA','NA FONTE AS QUATRO',"Linha 1: {r1}. Linha 2: {r2}. Linha 3: {r3}. Linha 4: {r4}. Linha 5: {r5}. Então {m}, e assim por diante.",None),
     'fr':('BERNARD','A LA FONTAINE A QUATRE HEURES',"Ligne 1 : {r1}. Ligne 2 : {r2}. Ligne 3 : {r3}. Ligne 4 : {r4}. Ligne 5 : {r5}. Donc {m}, et ainsi de suite.",None)}
l=sys.argv[1];key,plain,soltpl,_=CFG[l]
B=f'/home/claude/bk_{l}/data/'
c=json.load(open(B+'cases_final.json'));s=json.load(open(B+'sol_final.json'))
g=grid(key);code=enc(g,plain);rows={f'r{i+1}':' '.join(g[i*5:i*5+5]) for i in range(5)}
x=[x for x in c if x['n']=='56'][0]
old=x['body'][1]['text'];x['body'][1]['text']=code
assert dec(g,code)==plain
# solution
p=s['56']['paras'][0]
seen=[];pairs=[]
for w in code.split(' · '):
    for n in w.split():
        if n not in seen:seen.append(n);pairs.append(f"{n} = {g[(int(n[0])-1)*5+int(n[1])-1]}")
m=', '.join(pairs[:5])
newsol=soltpl.format(m=m,**rows)
pre=re.split(r'(?i)(row 1:|Fila 1:|Linha 1:|Ligne 1 :)',p)[0]
p2=pre+newsol
s['56']['paras'][0]=p2
decoy=dec(list(ALPH),code)
s['56']['trail']=re.sub(r'([«"“])[A-Z ]+([»"”])',lambda mm:mm.group(1)+decoy+mm.group(2),s['56']['trail'])
json.dump(c,open(B+'cases_final.json','w'),ensure_ascii=False);json.dump(s,open(B+'sol_final.json','w'),ensure_ascii=False)
print(l,'OLD',old,'\nNEW',code,'\n',p2,'\n',s['56']['trail'])
