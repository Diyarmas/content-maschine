# cover_27.py <von> <bis> : Titelbilder fuer die fertig vorbereiteten 17-Uhr-Posts aus posts27/ (Clips „neu_…“) -> /home/claude/cov/v27/tb_<clip>_<l>.jpg + Boegen
import sys,json,re,os,glob,subprocess as sp
V,B2=sys.argv[1:3];sys.argv=['x'];exec(open('/home/claude/content-maschine/produktion/hq3d/cover_bau.py').read().split('J=[]')[0])
Z27=dict(kugel=.013,pick=.10,schnitt=.27,murmel=.30,sort=.45,schulte=.08,ringe=.05,flaeche=.22,duell=.25,seil=.08,turm=.25,tank=.35,pixel=.15,spender=.45)
O27='/home/claude/cov/v27/';os.makedirs(O27,exist_ok=True)
COVJ=json.load(open('/home/claude/hq/jahr/cov.json'))
from concurrent.futures import ThreadPoolExecutor as TP
def bau(p):
    q=json.load(open(p));u=q['media'][0];m=re.match(r'neu_(.*)_(\w\w)\.mp4',u.split('/')[-1]);c,l=m[1],m[2];o=O27+f'tb_{c}_{l}.jpg'
    if os.path.exists(o) or f'tb_{c}_{l}.jpg' in COVJ: return None
    f=c.split('_')[0];k,pp=next(((k,x) for r,k,x in R if re.match('('+r+')',c)),DK);b=W+f'v27_{c}_{l}.jpg'
    inf=json.loads(sp.run(['ffprobe','-v','error','-show_entries','format=duration:format_tags=comment','-of','json',u],capture_output=True,text=True).stdout or '{}').get('format',{})
    if not inf: print('FEHLT',c,l);return None
    d=float(inf['duration']);rd='rand1' in str(inf.get('tags'))
    sp.run(['ffmpeg','-nostdin','-v','error','-y','-ss',f'{d*Z27.get(f,.2):.2f}','-i',u,'-frames:v','1','-q:v','2',b])
    ti=q['youtubeData']['title']
    if re.match(r'12\s*[^\w\s]',ti): ti=dict(de='12 davon, aber wo ist deiner?',en='12 of them, but where is yours?',es='Son 12, ¿pero dónde está el tuyo?',pt='São 12, mas onde está o teu?',fr='Ils sont 12, mais où est le tien ?')[l]
    if f=='kugel': k,pp='finde',('Findest du sie?','Can you find it?','¿La encuentras?','Consegues encontrar?','Tu la trouves ?')
    return dict(q=dict(t=titel(ti),k=k,r=pp[L.index(l)],b='/w/'+os.path.basename(b),c=CR.get((f,rd),[66,470,948] if rd else [20,400,1040]),s='viral'),o=o)
P=[p for p in sorted(glob.glob('/home/claude/content-maschine/produktion/hq3d/posts27/2027-*.json')) if V<=os.path.basename(p)[:10]<=B2]
for i in range(0,len(P),50):
    with TP(3) as e: J=[j for j in e.map(bau,P[i:i+50]) if j]
    if J:
        json.dump(J,open('/home/claude/cov/v27.json','w'));print(sp.run(['node','cover.mjs','/home/claude/cov/v27.json'],cwd='/home/claude/content-maschine/produktion/hq3d',capture_output=True,text=True).stderr[-200:])
    for f in glob.glob(W+'v27_*.jpg'): os.remove(f)
    print(i+50,'/',len(P),flush=True)
print('FERTIG')
