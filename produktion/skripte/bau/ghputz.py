# ghputz.py <ergebnisdateien…> : prueft je eingeplantem Post, ob die Metricool-Kopie bytegleich (Groesse + Anfang/Mitte/Ende) mit der GitHub-Datei ist; merkt gepruefte Dateien in /home/claude/hq/jahr/ghok.json {sha/datei: static-url}
import json,sys,os,urllib.request as u,concurrent.futures as cf
H='/home/claude/hq/jahr/';L=json.load(open(H+'ledger.json'));S=json.load(open('/home/claude/voice/shas.json'));P=H+'ghok.json';OK=json.load(open(P)) if os.path.exists(P) else {}
B={'7925556':'de','8100147':'en','8382915':'es','8441257':'pt','8586907':'fr'};G='https://raw.githubusercontent.com/Diyarmas/content-maschine/'
def kopf(x): return int(u.urlopen(u.Request(x,method='HEAD'),timeout=30).headers['Content-Length'])
def teil(x,a,b): return u.urlopen(u.Request(x,headers={'Range':f'bytes={a}-{b}'}),timeout=60).read()
IX={}
for f,s in S.items(): IX.setdefault(f,s)
A=[];ohne=[]
for f in sys.argv[1:]:
    for p in json.load(open(f))['data']:
        if p.get('draft') or len(p['media'])!=1 or not p['media'][0].endswith('.mp4'): continue
        b=p['media'][0].split('/')[-1].split('-')[0];e=L.get(p['uuid']);
        if not e: ohne.append(p['uuid']);continue
        n=str(e['n']);l=B[str(e['b'])];k=[x for x in (f'stm_{n}_{l}.mp4',f'neu_{n}_{l}.mp4',f'{n}_{l}.mp4') if x in IX]
        if not k: ohne.append(n+'_'+l);continue
        A.append((k,p['media'][0]))
def pruef(a):
    ks,m=a
    try:
        z=kopf(m)
        for k in ks:
            r=G+IX[k]+'/'+k;g=kopf(r)
            if g==z and all(teil(m,x,min(z-1,x+65535))==teil(r,x,min(z-1,x+65535)) for x in (0,z//2,max(0,z-65536))): return IX[k]+'/'+k,m
        return None,(ks,z)
    except Exception as e: return None,(ks,str(e)[:60])
ok=0;nein=[]
with cf.ThreadPoolExecutor(8) as ex:
    for r,m in ex.map(pruef,A):
        if r: OK[r]=m;ok+=1
        else: nein.append(m)
json.dump(OK,open(P,'w'));print('geprueft',len(A),'gleich',ok,'ohne Zuordnung',len(ohne),ohne[:12]);print('nicht gleich',len(nein),nein[:12])
