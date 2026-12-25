#!/usr/bin/env python3
"""Nimmt Saetze aus JSON {format:{lang:[saetze]}} auf und legt sie als stimmen_bib/<l>/serie/<format>_<i>.flac ab (Schnitt an Zeitstempeln, nie strecken).
python3 aufnehmen.py <json…> [--nur de,en] [--echt]   ohne --echt nur Zaehlung. Prueft Guthaben vorher, laesst 5.000 Zeichen Reserve."""
import json,sys,os,base64,subprocess,urllib.request,tempfile
B=os.path.dirname(os.path.abspath(__file__))+'/stimmen_bib/';V=dict(de='NBqeXKdZHweef6y0B67V',en='cjVigY5qzO86Huf0OWal',es='0tWO78FqrLTPX0qcRxQg',pt='36rVQA1AOIPwpA3Hg1tC',fr='aQROLel5sQbj1vuIVi6B')
A=[a for a in sys.argv[1:] if a.endswith('.json')];nur=sys.argv[sys.argv.index('--nur')+1].split(',') if '--nur' in sys.argv else list(V);K=lambda:open(os.path.expanduser('~/.secrets/eleven')).read().strip()
J={}
for a in A: J.update({k:v for k,v in json.load(open(a)).items() if not k.startswith('_info')})
def call(p,body=None):
    r=urllib.request.Request('https://api.elevenlabs.io/v1/'+p,data=json.dumps(body).encode() if body else None,headers={'xi-api-key':K(),'Content-Type':'application/json'});return json.loads(urllib.request.urlopen(r,timeout=300).read())
T={l:[(f'{f}_{i}',s) for f,x in J.items() for i,s in enumerate(x.get(l,[])) if not os.path.exists(f'{B}{l}/serie/{f}_{i}.flac')] for l in nur}
n=sum(len(s)+18 for l in T for _,s in T[l]);print({l:len(T[l]) for l in T},'Zeichen ca.',n)
if '--echt' not in sys.argv: sys.exit()
u=call('user/subscription');rest=u['character_limit']-u['character_count'];print('Guthaben frei',rest)
if rest<n+5000: sys.exit('ZU WENIG GUTHABEN')
for l in T:
    os.makedirs(f'{B}{l}/serie',exist_ok=True);IX=f'{B}{l}/serie.json';ix=json.load(open(IX)) if os.path.exists(IX) else []
    for q in range(0,len(T[l]),6):
        S=T[l][q:q+6];txt='';pos=[]
        for k,s in S: txt+='[excited] ';pos.append((len(txt),len(txt)+len(s)));txt+=s+' [pause] '
        d=call(f"text-to-speech/{V[l]}/with-timestamps?output_format=mp3_44100_128",dict(text=txt.strip(),model_id='eleven_v3',language_code=l,voice_settings=dict(stability=0.0,similarity_boost=.8,style=.6,speed=1.1)))
        a=d['alignment'];c=''.join(a['characters']);t0,t1=a['character_start_times_seconds'],a['character_end_times_seconds'];mp=tempfile.mktemp('.mp3');open(mp,'wb').write(base64.b64decode(d['audio_base64']));g=0;P=[]
        for k,s in S:
            i=c.find(s,g)
            if i<0: P.append(None);print('NICHT GEFUNDEN',l,k,s);continue
            g=i+len(s);P.append((t0[i],t1[i+len(s)-1]))
        for j,(k,s) in enumerate(S):
            if not P[j]: continue
            pe=P[j-1][1] if j and P[j-1] else None;ns=P[j+1][0] if j+1<len(S) and P[j+1] else None;st=max(0,P[j][0]-.18 if pe is None else max(P[j][0]-.18,(pe+P[j][0])/2));en=P[j][1]+.25 if ns is None else min(P[j][1]+.25,(P[j][1]+ns)/2)
            subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-ss',f'{st:.3f}','-t',f'{en-st:.3f}','-i',mp,'-af',f'afade=t=in:d=0.008,afade=t=out:st={max(0,en-st-.03):.3f}:d=0.03','-ac','1','-ar','44100',f'{B}{l}/serie/{k}.flac'],check=True);ix.append(dict(datei=f'serie/{k}.flac',text=s,dauer_s=round(en-st,2)))
        os.unlink(mp);json.dump(ix,open(IX,'w'),ensure_ascii=False,indent=1);print(l,q+len(S),'/',len(T[l]),flush=True)
