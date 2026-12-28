# loescht nur Branches, deren saemtliche Dateien bytegleich in Metricool liegen, deren Posts alle ein Titelbild haben und die nicht im Facebook-Vorrat stehen
import json,glob,os,subprocess,sys
R='/home/claude/content-maschine';G=json.load(open('/tmp/ghganz.json'));OK=json.load(open('/home/claude/hq/jahr/ghok.json'));FB=open('/home/claude/hq/jahr/fbnur.json').read()
tb={}
for f in glob.glob('/tmp/claude-tool-results/*/toolu_*.txt'):
    try: d=json.load(open(f))['data']
    except Exception: continue
    for p in d if isinstance(d,list) else []:
        for m in p.get('media',[]): tb[m]=bool(p.get('videoThumbnailUrl'))
weg=[]
for s,br,n,_ in G:
    fs=[k for k in OK if k.startswith(s+'/')]
    if len(fs)>=n and all(tb.get(OK[k]) for k in fs) and not any(k.split('/')[1].rsplit('_',1)[0].replace('stm_','') in FB for k in fs) : weg+=br
print(len(G),'->',len(weg),weg)
if '--los' in sys.argv:
    json.dump(weg,open('/home/claude/hq/jahr/ghweg_%d.json'%int(__import__('time').time()),'w'))
    r=subprocess.run(['git','push','-q','origin','--delete',*weg],cwd=R,capture_output=True,text=True);print(r.returncode,r.stderr[-300:])
