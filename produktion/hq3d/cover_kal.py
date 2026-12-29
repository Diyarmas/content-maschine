# cover_kal.py <kalender.json …> : Titelbilder fuer schon geplante Posts direkt aus dem Kalender (Video + Titel von dort). -> /home/claude/cov/kal/tb_<uuid>.jpg, Boegen bogen_<l>_<n>.jpg, Merkliste kal.json. Danach kal_hoch.sh
# Einzelne neu: cover_kal.py --nur <uuid>[@sek][:x,y,w][=Zeile 1/Zeile 2] …
import sys,json,re,os,subprocess as sp
sys.argv0=sys.argv;A=sys.argv[1:];sys.argv=['x'];exec(open('/home/claude/content-maschine/produktion/hq3d/cover_bau.py').read().split('J=[]')[0]);A=[a for a in A]
K='/home/claude/cov/kal/';KJ=K+'kal.json';M=json.load(open(KJ)) if os.path.exists(KJ) else {}
LG={7925556:'de',8100147:'en',8382915:'es',8441257:'pt',8586907:'fr'};LED=json.load(open('/home/claude/hq/jahr/ledger.json'))
F=[('denk',r'Becher|Which cup|gobelet|Em que copo cai|qué vaso cae',.045),('pick',r'dein Alien|your alien|tu alien|teu alien|ton alien',.1),('pruef',r'^5 |5 Prüf|5 tests|5 pruebas|5 testes',.12),('wandel',r'verändert|changing|What.s changing|chang|cambia|muda|change',.12),('luege',r'Wahrheit|truth|verdad|verdade|vérité',.08),('lebt',r'\blebt|alive|vivo|viva|vivant',.09),('pick',r'^(Such dir|Wähle|Pick|Choose|Elige|Escolhe|Choisis)',.1),
('stopp',r'Stopp|Stop|Pause|Pausa|Para |Arrête',.18),('zahn',r'hoch oder runter|up or down|sube|sobe|monte',.3),('glas',r'Glas |glass|vaso|copo|verre',.25),('wer',r'gewinnt|wins|win\b|gana|ganha|gagne|überlebt|surviv|sobreviv|survit|entkommt|escape|escapa|échappe',.25)]
_ix=lambda a:next(i for i,r in enumerate(R) if a in r[0].split('|'));PL={'pruef':_ix('pruef4'),'wandel':_ix('wandel'),'wer':_ix('duell'),'pick':_ix('pick'),'finde':_ix('lebt3'),'lebt':_ix('lebt3')}
XP={'stopp':('Stopp-Challenge','Stop challenge','Reto de pausa','Desafio da pausa','Défi stop'),'zahn':('Hoch oder runter?','Up or down?','¿Sube o baja?','Sobe ou desce?','Ça monte ou descend ?'),'glas':('Welches Glas?','Which glass?','¿Qué vaso?','Que copo?','Quel verre ?')}
def bau(u,t=None,c=None,z=None):
    m=M[u];l=m['l'];i=L.index(l);b=W+f'kal_{u}.jpg';v=m['v']
    inf=json.loads(sp.run(['ffprobe','-v','error','-show_entries','format=duration:format_tags=comment','-of','json',v],capture_output=True,text=True).stdout or '{}').get('format',{})
    if not inf: print('VIDEO FEHLT',u);return None
    d=float(inf['duration']);rd='rand1' in str(inf.get('tags'));t=t if t is not None else d*m['f'];m['sek']=round(t,2);m['d']=round(d,1)
    sp.run(['ffmpeg','-nostdin','-v','error','-y','-ss',f'{t:.2f}','-i',v,'-frames:v','1','-q:v','2',b])
    return dict(q=dict(t=z or titel(m['t']),k=m['k'],r=m['r'],b='/w/'+os.path.basename(b),c=c or CR.get((m['n'].replace('stm_','').split('_')[0],rd),[66,470,948] if rd else [20,400,1040]),s='viral'),o=K+f'tb_{u}.jpg')
J=[]
if A and A[0]=='--nur':
    us=[]
    for a in A[1:]:
        q=re.match(r'(-?\d+)(?:@([\d.]+))?(?::([\d,]+))?(?:=(.*))?$',a);us.append(q[1]);J.append(bau(q[1],float(q[2]) if q[2] else None,[float(x) for x in q[3].split(',')] if q[3] else None,q[4].split('/') if q[4] else None))
else:
    us=[]
    for f in A:
        for p in json.load(open(f))['data']:
            if p['draft'] or not p['media'] or p.get('videoThumbnailUrl'): continue
            u=p['uuid'];g=LED.get(u,{});l=next((LG[int(g['b'])] for _ in [0] if g),None) or LG[int(re.search(r'/(\d+)-file',p['media'][0])[1])]
            t=(p.get('youtubeData') or {}).get('title') or (p.get('tiktokData') or {}).get('title') or '';n=str(g.get('n',''));n1=n.replace('stm_','')
            i=L.index(l);kn=re.match(r'^\w+$',n1) and not n1[0].isdigit()
            z=next(((k,v) for r,k,v in R if re.match(r'('+r+')',n1)),None) if kn else None;fm=next((x for x in F if re.search(x[1],t,re.I)),None)
            if z: k,r=z[0],z[1][i];fr=next((v for a,v in ZT.items() if n1.startswith(a)),fm[2] if fm else .2)
            elif fm and fm[0] not in('luege','denk'): k=fm[0];r=XP[k][i] if k in XP else R[PL[k]][2][i];fr=fm[2]
            else: k,r=DK[0],DK[1][i];fr=fm[2] if fm else .2
            M[u]=dict(l=l,b=LG and [a for a,b in LG.items() if b==l][0],z=p['publicationDate']['dateTime'],t=t,n=n,v=p['media'][0],k=k if k in('pruef','wandel','wer','pick','trick','finde','denk') else {'lebt':'finde'}.get(k,'denk'),r=r,f=fr,info={x:p[x] for x in('autoPublish','draft','firstCommentText','media','text','facebookData','instagramData','youtubeData','tiktokData') if x in p}|{'providers':[{'network':q['network']} for q in p['providers']],'publicationDate':p['publicationDate']},id=p['id']);us.append(u)
    us.sort(key=lambda u:(L.index(M[u]['l']),M[u]['z']))
    from concurrent.futures import ThreadPoolExecutor as T
    with T(2) as e: J=list(e.map(bau,us))
json.dump([j for j in J if j],open(K+'l.json','w'));print(sp.run(['node','cover.mjs',K+'l.json'],cwd='/home/claude/content-maschine/produktion/hq3d',capture_output=True,text=True).stderr[-300:]);json.dump(M,open(KJ,'w'),ensure_ascii=False)
from PIL import Image,ImageDraw
for a in range(0,len(us),40):
    B=Image.new('RGB',(10*200,4*282),'white');D=ImageDraw.Draw(B)
    for i,u in enumerate(us[a:a+40]):
        f=K+f'tb_{u}.jpg'
        if os.path.exists(f): B.paste(Image.open(f).crop((0,240,1080,1680)).resize((198,264)),(i%10*200,i//10*282))
        D.text((i%10*200+4,i//10*282+266),f"{a+i} {M[u]['l']} {M[u]['z'][5:16]} {M[u]['n'][:14]}",fill='black')
    B.save(K+f'bogen_{a//40}.jpg',quality=88)
json.dump(us,open(K+'us.json','w'));print(len(us),'Titelbilder')
for u in us:
    if os.path.exists(W+f'kal_{u}.jpg'): os.remove(W+f'kal_{u}.jpg')
