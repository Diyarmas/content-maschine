#!/usr/bin/env python3
"""Social-Media-Intelligence: lernende Datenbank der Raetselkanaele. Code liegt im Repo, DATEN NIE (Repo ist oeffentlich) -> /home/claude/intel/intel.db (oder INTEL_DIR), Sicherung im privaten Artefakt.
intel.py laden <datei|ordner>… [--seit EPOCH]   Metricool-Ergebnisdateien einlesen (Marke/Netzwerk werden erkannt), nur ergaenzen, nie ueberschreiben
intel.py pruefen                                Datenqualitaet
intel.py export <ziel.json.gz> / import <quelle>"""
import sqlite3,json,re,os,sys,glob,gzip,shutil,time,datetime as D,collections,hashlib
DIR=os.environ.get('INTEL_DIR','/home/claude/intel');DB=DIR+'/intel.db';H=os.path.dirname(os.path.abspath(__file__))
MARKE={'de':('Knobelzeit','7925556',r'#knobelzeit|@knobelzeit_'),'en':('Riddle Time','8100147',r'#riddletime|@riddletime___'),'es':('Hora de Acertijos','8382915',r'#horadeacertijos|@hora\.de\.acertijos'),'pt':('Hora da Charada','8441257',r'#horadacharada|@horadacharada0'),'fr':("L'Heure des Énigmes",'8586907',r'#l?heuredes[ée]nigmes|@lheure\.des\.nigmes')}
NETZ={'IG':'Instagram','TK':'TikTok','YT':'YouTube','FB':'Facebook'}
# Metricool-Feld -> einheitlicher Name
FELD={'IGRE02':'zeit','IGRE03':'text','IGRE04':'vid','IGRE06':'url','IGRE07':'kommentare','IGRE09':'interaktionen','IGRE10':'likes','IGRE11':'reichweite','IGRE12':'saves','IGRE21':'shares','IGRE23':'views','IGRE24':'watch_s','IGRE25':'watch_ges','IGRE27':'retention','IGRE28':'viewrate3s','IGRE29':'reposts','IGRE30':'skiprate',
'TKPO02':'zeit','TKPO03':'url','TKPO05':'text','TKPO06':'laenge','TKPO07':'views','TKPO08':'likes','TKPO09':'kommentare','TKPO10':'shares','TKPO11':'reichweite','TKPO13':'completion','TKPO14':'watch_ges','TKPO15':'watch_s','TKPO16':'q_foryou','TKPO17':'q_follow','TKPO18':'q_hashtag','TKPO19':'q_sound','TKPO20':'q_profil','TKPO21':'q_suche','TKPO23':'saves',
'YTVP02':'zeit','YTVP04':'vid','YTVP05':'url','YTVP06':'views','YTVP07':'watch_min','YTVP08':'watch_s','YTVP09':'likes','YTVP10':'dislikes','YTVP11':'kommentare','YTVP12':'shares','YTVP17':'text',
'FBRE02':'zeit','FBRE03':'vid','FBRE05':'text','FBRE06':'url','FBRE07':'interaktionen','FBRE08':'likes','FBRE10':'views','FBRE11':'reichweite','FBRE12':'watch_ges','FBRE13':'watch_s'}
MET=['views','reichweite','likes','kommentare','shares','saves','reposts','interaktionen','dislikes','watch_s','watch_ges','watch_min','retention','completion','viewrate3s','skiprate','q_foryou','q_follow','q_hashtag','q_sound','q_profil','q_suche']
def db():
    os.makedirs(DIR,exist_ok=True);c=sqlite3.connect(DB);c.row_factory=sqlite3.Row
    c.executescript(f"""CREATE TABLE IF NOT EXISTS videos(id TEXT PRIMARY KEY,netz TEXT,sprache TEXT,marke TEXT,blog TEXT,plattform_id TEXT,url TEXT,veroeffentlicht TEXT,text TEXT,titel TEXT,hashtags TEXT,laenge REAL,format TEXT,hook TEXT,hook_art TEXT,beitrag TEXT,erstmals TEXT);
    CREATE TABLE IF NOT EXISTS messpunkte(id TEXT,messzeit TEXT,alter_h REAL,{','.join(m+' REAL' for m in MET)},quelle TEXT,PRIMARY KEY(id,messzeit));
    CREATE TABLE IF NOT EXISTS konto_tage(sprache TEXT,netz TEXT,datum TEXT,feld TEXT,wert REAL,messzeit TEXT,PRIMARY KEY(sprache,netz,datum,feld));
    CREATE TABLE IF NOT EXISTS syncs(messzeit TEXT,datei TEXT PRIMARY KEY,sprache TEXT,netz TEXT,art TEXT,zeilen INT,neu INT,fehler TEXT);
    CREATE TABLE IF NOT EXISTS hypothesen(nr INTEGER PRIMARY KEY,annahme TEXT,pruefung TEXT,status TEXT,beleg TEXT,n INT,angelegt TEXT,geprueft TEXT);
    CREATE TABLE IF NOT EXISTS hyp_verlauf(nr INT,zeit TEXT,status TEXT,beleg TEXT);
    CREATE TABLE IF NOT EXISTS empfehlungen(nr INTEGER PRIMARY KEY,zeit TEXT,text TEXT,grund TEXT,prognose TEXT,status TEXT,ergebnis TEXT);
    CREATE TABLE IF NOT EXISTS trends(nr INTEGER PRIMARY KEY,zeit TEXT,thema TEXT,netz TEXT,belegt TEXT,quelle TEXT,relevanz TEXT);
    CREATE INDEX IF NOT EXISTS mv ON messpunkte(id);""");return c
STOP={'de':'der die das welche ist wie wer nur und schafft'.split(),'en':'the which is how who only and can your what'.split(),'es':'el la los qué cuál quién solo y cómo dónde'.split(),'pt':'o os que qual quem só e como onde não'.split(),'fr':'le les quel quelle qui est et comment tu où'.split()}
FZ=lambda x:None if x in(None,'') else float(x)
def zt(s):
    s=str(s)
    for f in('%Y%m%d%H%M%S','%Y%m%d','%Y-%m-%d %H:%M:%S','%Y-%m-%dT%H:%M:%S'):
        try: return D.datetime.strptime(s[:19],f)
        except ValueError: pass
    raise ValueError(s)
sys.path.insert(0,H)
from formate import format_von,hook_von
def netz_art(cols):
    k=next((x for x in cols if x!='evdate'),'');return k[:2],k[2:4]
def laden(files,seit=0):
    c=db();neu=0;ges=0
    files=sorted({p for f in files for p in (glob.glob(f+'/**/*.txt',recursive=True)+glob.glob(f+'/**/*.json',recursive=True) if os.path.isdir(f) else [f])},key=os.path.getmtime)
    # 2 Durchgaenge: erst Dateien mit Plattform-ID
    J=[]
    for p in files:
        if os.path.getmtime(p)<seit or c.execute('SELECT 1 FROM syncs WHERE datei=?',(os.path.basename(p),)).fetchone(): continue
        try: d=json.load(open(p))
        except Exception: continue
        if isinstance(d,dict) and 'headers' in d and 'rows' in d and d['headers']: J.append((p,d))
    hat=lambda d:any(x in ('IGRE04','TKPO03','YTVP04','FBRE03') for h in d['headers'] for x in h['columns'])
    J.sort(key=lambda x:(not hat(x[1]),os.path.getmtime(x[0])))
    for p,d in J:
        ts=D.datetime.fromtimestamp(os.path.getmtime(p));mz=ts.strftime('%Y-%m-%d %H:%M');o=0;sp=None;info=[]
        for h in d['headers']:
            R=d['rows'][o:o+h['rowCount']];o+=h['rowCount'];cols=h['columns'];nz,art=netz_art(cols)
            if nz not in NETZ: continue
            if art=='EV': info.append((nz,cols,R));continue
            if art not in('RE','PO','VP') or (nz,art) in(('IG','PO'),('FB','PO')): continue
            F=[FELD.get(x) for x in cols]
            if 'zeit' not in F or 'views' not in F: continue
            rows=[{f:r[i] for i,f in enumerate(F) if f} for r in R];fehl=[];leer=sum(not r.get('zeit') for r in rows);rows=[r for r in rows if r.get('zeit')];leer and fehl.append(f'{leer} Zeilen ohne Datum')
            blob=' '.join(str(r.get('text',''))+' '+str(r.get('url','')) for r in rows);z={l:len(re.findall(m[2],blob,re.I)) for l,m in MARKE.items()};b=max(z,key=z.get);bek=collections.Counter()
            for r in rows:
                q=None
                if r.get('vid'): q=c.execute('SELECT sprache FROM videos WHERE id=?',(f"{nz}:{r['vid']}",)).fetchone()
                if not q and r.get('text') is not None: q=c.execute('SELECT sprache FROM videos WHERE netz=? AND veroeffentlicht=? AND substr(text,1,20)=?',(nz,zt(r['zeit']).isoformat(' '),str(r['text'])[:20])).fetchone()
                if q: bek[q[0]]+=1
            if not bek and not z[b]:  # YouTube: nur Titel -> Sprache aus Funktionswoertern
                wo=re.findall(r"[a-zà-ÿß']+",' '.join(str(r.get('text','')).lower() for r in rows));z={l:sum(wo.count(w) for w in ws) for l,ws in STOP.items()};b=max(z,key=z.get)
            sp=bek.most_common(1)[0][0] if bek else (b if z[b]>0 else None)
            if not sp: fehl.append('Marke nicht erkannt')
            nn=0
            for r in rows if sp else []:
                t=zt(r['zeit']);tx=str(r.get('text') or '');pid=r.get('vid') or (re.search(r'/video/(\d+)',str(r.get('url') or '')) or [None,None])[1] if (r.get('vid') or r.get('url')) else None
                if pid: vid=f'{nz}:{pid}'
                else:
                    q=c.execute('SELECT id FROM videos WHERE netz=? AND sprache=? AND veroeffentlicht=? AND substr(text,1,20)=?',(nz,sp,t.isoformat(' '),tx[:20])).fetchone()
                    if not q: fehl.append('ohne ID '+tx[:25]);continue
                    vid=q[0]
                if not c.execute('SELECT 1 FROM videos WHERE id=?',(vid,)).fetchone():
                    hk,ha=hook_von(tx);c.execute('INSERT INTO videos VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',(vid,nz,sp,MARKE[sp][0],MARKE[sp][1],pid,r.get('url'),t.isoformat(' '),tx,tx.split('\n')[0][:120],' '.join(re.findall(r'#\w+',tx)),FZ(r.get('laenge')),format_von(tx),hk,ha,None,mz));nn+=1
                al=(ts-t).total_seconds()/3600
                c.execute(f"INSERT OR IGNORE INTO messpunkte VALUES({','.join('?'*(len(MET)+4))})",(vid,mz,round(al,1),*[FZ(r.get(m)) for m in MET],os.path.basename(p)[:40]));ges+=1
            neu+=nn;c.execute('INSERT OR REPLACE INTO syncs VALUES(?,?,?,?,?,?,?,?)',(mz,os.path.basename(p),sp,nz,art,len(rows),nn,'; '.join(fehl[:5])))
        for nz,cols,R in info:
            if not sp:
                # Kontodatei ohne Videos: Marke aus Followerstand/Dateinamen nicht sicher -> Zuordnung ueber marke.json (datei -> sprache)
                try: sp=json.load(open(DIR+'/marke.json')).get(os.path.basename(p))
                except Exception: sp=None
            if not sp: c.execute('INSERT OR REPLACE INTO syncs VALUES(?,?,?,?,?,?,?,?)',(mz,os.path.basename(p)+'#EV',None,nz,'EV',len(R),0,'Marke offen'));continue
            e=cols.index('evdate')
            for r in R:
                for i,x in enumerate(cols):
                    if i!=e and r[i] is not None: c.execute('INSERT INTO konto_tage VALUES(?,?,?,?,?,?) ON CONFLICT DO UPDATE SET wert=excluded.wert,messzeit=excluded.messzeit WHERE excluded.messzeit>=messzeit',(sp,nz,f'{r[e][:4]}-{r[e][4:6]}-{r[e][6:8]}',x,FZ(r[i]),mz))
            c.execute('INSERT OR REPLACE INTO syncs VALUES(?,?,?,?,?,?,?,?)',(mz,os.path.basename(p)+('' if len(info)==1 and len(d['headers'])==1 else '#EV'),sp,nz,'EV',len(R),0,''))
        with gzip.open(f"{DIR}/roh/{os.path.basename(p)}.gz",'wb') as g: g.write(open(p,'rb').read())
        c.commit()
    # gleiche Raetsel einer Sprache ueber Plattformen verbinden (±75 min, gleicher Anfang bzw. gleiches Format)
    V=[dict(x) for x in c.execute('SELECT id,netz,sprache,veroeffentlicht v,text,format,laenge FROM videos')];B=collections.defaultdict(list)
    for x in V: x['t']=zt(x['v']);B[x['sprache']].append(x)
    for l,L in B.items():
        IG=sorted((x for x in L if x['netz']=='IG'),key=lambda x:x['t'])
        for a in IG: c.execute('UPDATE videos SET beitrag=? WHERE id=?',(a['id'],a['id']))
        for x in L:
            if x['netz']=='IG' or not IG: continue
            K=[a for a in IG if abs((a['t']-x['t']).total_seconds())<4500];K=[a for a in K if a['text'][:14]==x['text'][:14]] or [a for a in K if x['netz']=='YT' and (a['format']==x['format'] or len(K)==1)]
            if not K and x['netz']=='YT':  # YouTube lief teils zu eigener Uhrzeit
                em=set(re.findall(r'[\U0001F000-\U0001FAFF\u2600-\u27BF]',x['text']));K=[a for a in IG if abs((a['t']-x['t']).total_seconds())<15*3600 and a['format']==x['format'] and (em&set(re.findall(r'[\U0001F000-\U0001FAFF\u2600-\u27BF]',a['text'][:200])) or not em)]
            c.execute('UPDATE videos SET beitrag=? WHERE id=?',(min(K,key=lambda a:abs((a['t']-x['t']).total_seconds()))['id'] if K else x['id'],x['id']))
    c.execute("UPDATE videos SET laenge=(SELECT t.laenge FROM videos t WHERE t.beitrag=videos.beitrag AND t.netz='TK' AND t.laenge>0 LIMIT 1) WHERE laenge IS NULL AND beitrag IS NOT NULL");c.commit()
    print('Dateien',len(J),'neue Videos',neu,'Messwerte gelesen',ges)
def pruefen():
    c=db();q=lambda s:c.execute(s).fetchall()
    print('Videos',q('SELECT count(*) FROM videos')[0][0],'Messpunkte',q('SELECT count(*) FROM messpunkte')[0][0],'Messzeiten',q('SELECT count(DISTINCT substr(messzeit,1,13)) FROM messpunkte')[0][0],'Kontotage',q('SELECT count(*) FROM konto_tage')[0][0])
    for r in q('SELECT sprache,netz,count(*),min(veroeffentlicht),max(veroeffentlicht),sum(laenge IS NULL) FROM videos GROUP BY 1,2'): print(*r)
    print('Fehler',[tuple(r) for r in q("SELECT datei,netz,fehler FROM syncs WHERE fehler!='' ")][:12])
    print('Doppelt',[tuple(r) for r in q('SELECT netz,sprache,veroeffentlicht,count(*) FROM videos GROUP BY 1,2,3 HAVING count(*)>1')][:10])
    print('Formate',q('SELECT format,count(*) FROM videos GROUP BY 1 ORDER BY 2 DESC') and [(r[0],r[1]) for r in q('SELECT format,count(*) FROM videos GROUP BY 1 ORDER BY 2 DESC')])
if __name__=='__main__':
    os.makedirs(DIR+'/roh',exist_ok=True);a=sys.argv[1:]
    if a[0]=='laden': s=float(a[a.index('--seit')+1]) if '--seit' in a else 0;laden([x for x in a[1:] if not x.startswith('--') and x!=str(s) and os.path.exists(x)],s)
    elif a[0]=='neu':  # Formate/Hooks nach Regelaenderung neu bestimmen
        c=db()
        for r in c.execute('SELECT id,text FROM videos').fetchall(): c.execute('UPDATE videos SET format=?,hook=?,hook_art=? WHERE id=?',(format_von(r[1]),*hook_von(r[1]),r[0]))
        c.commit();laden([])
    elif a[0]=='pruefen': pruefen()
    elif a[0]=='export':
        c=db();o={t:[dict(r) for r in c.execute(f'SELECT * FROM {t}')] for t in('videos','messpunkte','konto_tage','syncs','hypothesen','hyp_verlauf','empfehlungen','trends')}
        o['messpunkte']=[{k:(int(v) if isinstance(v,float) and v==int(v) else v) for k,v in r.items() if v is not None} for r in o['messpunkte']];(gzip.open if a[1].endswith('.gz') else open)(a[1],'wt').write(json.dumps(o,ensure_ascii=False,separators=(',',':')));print(os.path.getsize(a[1])//1000,'kB')
    elif a[0]=='import':
        o=json.load((gzip.open if a[1].endswith('.gz') else open)(a[1],'rt'));c=db()
        for t,R in o.items():
            for r in R: c.execute(f"INSERT OR IGNORE INTO {t}({','.join(r)}) VALUES({','.join('?'*len(r))})",list(r.values()))
        c.commit();pruefen()
    elif a[0]=='packen': # Sicherung als Text-JSON (read_asset liefert keine ZIPs): packen <ziel.json>
        import zlib,base64,subprocess;t=DIR+'/sicherung.json';subprocess.run([sys.executable,__file__,'export',t],check=True);d=open(t,'rb').read();json.dump({'format':'zlib+base64 von sicherung.json','laenge':len(d),'z':base64.b64encode(zlib.compress(d,9)).decode()},open(a[1],'w'));print(a[1],os.path.getsize(a[1])//1000,'kB')
    elif a[0]=='holen': # gespeicherte read_asset-Antwort (Datei) -> Datenbank
        import zlib,base64,subprocess;x=open(a[1]).read();m=re.search(r'\\*"z\\*"\s*:\s*\\*"([A-Za-z0-9+/=]+)',x);assert m,'kein z-Feld gefunden';d=zlib.decompress(base64.b64decode(m[1]));json.loads(d);t=DIR+'/sicherung.json';open(t,'wb').write(d);print('Sicherung gelesen',len(d),'Bytes');subprocess.run([sys.executable,__file__,'import',t],check=True)
