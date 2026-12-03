import json,sys,os,shutil,re,subprocess
L=sys.argv[1]  # es|pt
I=0 if L=='es' else 1
T=lambda es,pt:(es,pt)[I]
D='/home/claude/bk/data/';B='/home/claude/bk_'+L
# ---------- translations ----------
it=json.load(open('/home/claude/tr/items.json'));TR={}
g={};exec(open('/home/claude/tr/c0.py').read(),g);TR.update(g['ES'] if L=='es' else g['PT'])
for i in range(1,7):
    g={};exec(open(f'/home/claude/tr/c{i}.py').read(),g)
    if L=='pt':TR.update(g['PT'])
    else:
        h={};exec(open(f'/home/claude/tr/es{i}.py').read(),h);TR.update(h['ES'])
miss=[i for i in range(len(it)) if i not in TR];assert not miss,miss[:20]
GL={'Beweisstück':T('Prueba','Prova'),'Brandts Klassiker':T('Clásico de Brandt','Clássico do Brandt'),'Doppelseite':T('Doble página','Página dupla'),'Geheimcode':T('Código secreto','Código secreto'),
'HINWEISBILD':T('PISTA EN LA IMAGEN','PISTA NA IMAGEM'),'Logik':T('Lógica','Lógica'),'Meisterfall':T('Caso maestro','Caso mestre'),'Querdenken':T('Pensamiento lateral','Pensamento lateral'),
'Rechnen':T('Cálculo','Cálculo'),'Tatortbild':T('Escena del crimen','Cena do crime'),'Verhör':T('Interrogatorio','Interrogatório'),'Zeitleiste':T('Cronología','Linha do tempo')}
c=json.load(open(D+'cases_final.json'));s=json.load(open(D+'sol_final.json'));t=json.load(open(D+'tips.json'))
def setp(p,v):
    if p[0]=='c':
        o=c[p[1]]
        for k in p[2:-1]:o=o[k]
        o[p[-1]]=v
    elif p[0]=='s':
        o=s[p[1]]
        for k in p[2:-1]:o=o[k]
        o[p[-1]]=v
    else:t[p[1]]['text']=v
for i,(p,v) in enumerate(it):setp(p,TR[i])
for x in c:
    x['cat']=GL[x['cat']];x['tags']=[GL[g] for g in x['tags']]
M=T(['QUIENSELLEVOELCUADERNO','PASODESPUESDELASOCHOYDIEZ','ELLADRONUSAMANOZURDA'],['QUEMROUBOUOCADERNODELE','SUMIUAPOSASOITOEDEZANOITE','LADRAOUSAMAOESQUERDA'])
seq=''.join(M);ks=[x['n'] for x in c if s[x['n']]['mark']]
assert len(seq)==len(ks)==67,(len(seq),len(ks))
for k,ch in zip(ks,seq):s[k]['mark']=ch
# ---------- copy tree ----------
if os.path.exists(B):shutil.rmtree(B)
shutil.copytree('/home/claude/bk_en',B,ignore=shutil.ignore_patterns('out'));os.makedirs(B+'/out')
json.dump(c,open(B+'/data/cases_final.json','w'),ensure_ascii=False);json.dump(s,open(B+'/data/sol_final.json','w'),ensure_ascii=False);json.dump(t,open(B+'/data/tips.json','w'),ensure_ascii=False)
bj=open(B+'/build.js').read().replace('/home/claude/bk_en/',B+'/').replace('lang="en"','lang="%s"'%L);open(B+'/build.js','w').write(bj)
# ---------- QR ----------
import qrcode,qrcode.image.svg
U=T({'tt':'https://www.tiktok.com/@hora.de.acertijos','yt':'https://www.youtube.com/@HoradeAcertijos-c2y','ig':'https://www.instagram.com/horadeacertijos/'},
    {'tt':'https://www.tiktok.com/@horadacharada0','yt':'https://www.youtube.com/channel/UCCctgOtXXBTIGp6KVO4RSDw','ig':'https://www.instagram.com/hora.dacharada/'})
for k,u in U.items():
    q=qrcode.QRCode(border=1,error_correction=qrcode.constants.ERROR_CORRECT_M);q.add_data(u);q.make()
    q.make_image(image_factory=qrcode.image.svg.SvgPathImage).save(B+'/data/qr_%s.svg'%k)
q=qrcode.QRCode(border=1);q.add_data(U['tt']);q.make();q.make_image(image_factory=qrcode.image.svg.SvgPathImage).save(B+'/data/qr.svg')
# ---------- UI strings ----------
exec(open('/home/claude/tr/ui.py').read())
for f,reps in UI.items():
    p=B+'/src/'+f;x=open(p).read()
    for a,es,pt in reps:
        b=es if L=='es' else pt
        assert a in x,(f,a[:70]);x=x.replace(a,b)
    open(p,'w').write(x)
print('ok',L)
