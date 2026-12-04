import json,re,os,shutil,sys
sys.path.insert(0,'/home/claude/fr_tr')
B='/home/claude/bk_fr'
FR={}
for f in ['t1','t2','t3','t4']: exec(open(f'/home/claude/fr_tr/{f}.py').read())
exec(open('/home/claude/fr_tr/ui_fr.py').read())
fix=lambda s:re.sub(r'\bLÉA\b','MANON',re.sub(r'\bLéa\b','Manon',s))
FR={k:fix(v) for k,v in FR.items()}
# Caesar
pl='LA CLE EST SOUS LE POT DE FLEURS ROUGE'
enc=''.join(chr((ord(c)-65+3)%26+65) if c.isalpha() else c for c in pl)
FR[171]=enc
FR[544]=f"{pl}. B devient E, il faut donc décaler chaque lettre de trois places en arrière : {enc[0]} devient {pl[0]}, {enc[1]} devient {pl[1]}, {enc[3]} devient {pl[3]}."
# copy tree
if os.path.exists(B):shutil.rmtree(B)
shutil.copytree('/home/claude/bk_en',B,ignore=shutil.ignore_patterns('out','fonts'),symlinks=True);os.makedirs(B+'/out');os.symlink('/home/claude/bk/fonts',B+'/fonts')
src=json.load(open('/tmp/fr_src.json'))
D={f:json.load(open(f'{B}/data/{f}.json')) for f in ['cases_final','sol_final','tips']}
for p,i in src['paths']:
    if i not in FR: continue
    o=D[p[0]]
    for k in p[1:-1]: o=o[k]
    o[p[-1]]=FR[i]
c,s=D['cases_final'],D['sol_final']
ks=[x['n'] for x in c if s[x['n']]['mark']]
M='QUIAPRISSONVIEUXCARNET'+'CETAITAPRESVINGTHEURESDIX'+'LEVOLEURESTUNGAUCHER'
assert len(M)==len(ks)==67,(len(M),len(ks))
for k,ch in zip(ks,M): s[k]['mark']=ch
for f,d in D.items(): json.dump(d,open(f'{B}/data/{f}.json','w'),ensure_ascii=False)
# UI
exec(open('/home/claude/bk/src_lang/tr/ui.py').read())
def tr(a):
    a=re.sub(r'\bBrandt\b','Bradley',a);a=re.sub(r'\bBRANDT\b','BRADLEY',a);a=re.sub(r'\bMom\b','Mum',a)
    a=a.replace(".replace('mom ','')",".replace('mom ','').replace('mum ','')").replace('const AL={raj:',"const AL={bradley:'brandt',raj:")
    return a
for f,reps in UI.items():
    p=f'{B}/src/{f}';x=open(p).read()
    for (a,es,pt),fr in zip(reps,FRUI[f]):
        a2=tr(a)
        assert a2 in x,(f,a2[:90]);x=x.replace(a2,fr)
    open(p,'w').write(x)
bj=open(B+'/build.js').read().replace('/home/claude/bk_en/',B+'/').replace('lang="en"','lang="fr"');open(B+'/build.js','w').write(bj)
# QR
import qrcode,qrcode.image.svg
U={'tt':'https://www.tiktok.com/@lheuredesenigmes','yt':'https://www.youtube.com/channel/UC7opANrxcYlq5_N4SHIphdQ','ig':'https://www.instagram.com/lheuredesenigmes/'}
for k,u in U.items():
    q=qrcode.QRCode(border=1,error_correction=qrcode.constants.ERROR_CORRECT_M);q.add_data(u);q.make()
    q.make_image(image_factory=qrcode.image.svg.SvgPathImage).save(B+'/data/qr_%s.svg'%k)
q=qrcode.QRCode(border=1);q.add_data(U['tt']);q.make();q.make_image(image_factory=qrcode.image.svg.SvgPathImage).save(B+'/data/qr.svg')
print('ok',enc)
