import json,re,os,subprocess,unicodedata
R=json.load(open('/tmp/sbib/cand.json'))
OUT='/home/claude/content-maschine/produktion/stimmen_bib'
FMT={'kk':'tracking_kueken','fi':'tracking_fisch','p10':'tracking_perla','wv':'veraenderung','wandel':'veraenderung','fr':'frosch','/tmp/ne':'nur_einer','pf7':'fuenf_pruefungen','pf6':'fuenf_pruefungen','pruef5':'fuenf_pruefungen','fm':'farb_memory'}
SKIP=re.compile(r"llega hasta el regalo|chega até ao presente|all the way to the gift|bis ganz zum Geschenk|^¡?[A-F] (drei|three|tres|três|trois)|Nummer acht|Seil|rope|cuerda|corda|Zahnrad|gear|engranaje|roda|Dein Name|Your name|Tu nombre|teu nome|Lies laut|Read out|Lee en voz|Lê em voz|Da steht|It says|Pone dos|Está escrito|Pizza|Bei der|Wo war|Und Orange|Und wo war|^Lila!|Welche Farbe fehlt|Neunzehnhundert|Ein Mann|Dann tragen|Dahinter|Rund die Hälfte|Dein Gehirn|Den Rest|Der rote mit|Was gehört dir|What belongs|Qué es tuyo|O que é teu|^Auf diesem Bild…$|^verändert sich etwas\.$|^En esta imagen…$|^algo está cambiando\.$|^Er hat sich die ganze Zeit verändert…$|^ganz langsam\.$|^Cambió todo el tiempo…$|^muy despacio\.$|^(Drei|Zwei|Eins|Three|Two|One|Tres|Dos|Uno|Três|Dois|Um|Trois|Deux|Un)\.$",re.I)
OBJ=re.compile(r"Küken|\bchick|pollito|pintinho|poussin|\bFisch|\bfish|\bpez\b|peixe|poisson|perla|Fuchs|\bfox\b|zorro|raposa|renard|squid|calamar|\blula\b|pulpo|Eiern|eggs|huevos|ovos|œufs|conchas|Frosch|frog|\brana\b|\bsapo\b|grenouille|hüpfen|\bhop\b|saltan|saltam|sautent|gerollt|rolled|rodaron|rolaram|roulé|geschwommen|swam|nadaron|nadaram|nagé|Lampenschirm|lampshade|lámpara|abajur|abat-jour|Handtuch|towel|toalla|toalha|serviette|Tasse war|\bmug\b|\btaza\b|caneca|La tasse|Sessel|Jetzt ist|Now it's|Ahora es|Agora é|Maintenant, (il|elle) est|atmet|breathing|Respira|respira|cligne|sechs Farben|Alle sechs|movió|se cierran|verstecken|hide in|esconden|cachent",re.I)
def slug(t):
    t=unicodedata.normalize('NFKD',t).encode('ascii','ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+','_',t).strip('_')[:48]
def fmt(src):
    for k,v in FMT.items():
        if src.startswith(k): return v
    return 'sonst'
def srcpath(s): return s if s.startswith('/') else '/home/claude/'+s
idx={}
for lang,C in R.items():
    os.makedirs(f'{OUT}/{lang}',exist_ok=True)
    seen_n={};items=[]
    # countdown 3-2-1 combined from first source with all three consecutive
    for i in range(len(C)-2):
        a,b,c=C[i:i+3]
        if a['src']==b['src']==c['src'] and re.match(r'^(Drei|Three|Tres|Três|Trois)\.$',a['text']) and re.match(r'^(Eins|One|Uno|Um|Un)\.$',c['text']):
            items.append(('neutral','countdown_3_2_1',a['src'],a['s'],c['e'],a['text']+' '+b['text']+' '+c['text'],(a['pe'],c['ns'])));break
    for j,c in enumerate(C):
        t=c['text'].strip()
        if SKIP.search(t): continue
        cat='neutral' if not OBJ.search(t) else fmt(c['src'])
        if c['e']-c['s'] < 0.12*c['nw']: continue
        key=(cat,t)
        k=seen_n.get(key,0)
        if k>=3: continue
        seen_n[key]=k+1
        items.append((cat,slug(t)+('' if k==0 else f'__v{k}'),c['src'],c['s'],c['e'],t,(c['pe'],c['ns'])))
    L=[]
    for cat,sl,src,s,e,t,nxt in items:
        d=f'{OUT}/{lang}/{cat}';os.makedirs(d,exist_ok=True)
        pe,ns=nxt
        st=s-0.18
        if pe is not None: st=max(st,(pe+s)/2)
        st=max(0,min(st,s-0.02))
        en=e+0.22
        if ns is not None: en=min(en,(e+ns)/2)
        en=max(en,e+0.03)
        fn=f'{cat}/{sl}.flac'
        dur=en-st
        subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-ss',f'{st:.3f}','-t',f'{dur:.3f}','-i',srcpath(src)+'/voice_tight.wav','-af',f'afade=t=in:d=0.008,afade=t=out:st={max(0,dur-0.03):.3f}:d=0.03','-ac','1','-ar','44100','-c:a','flac',f'{OUT}/{lang}/{fn}'],check=True)
        L.append({'datei':fn,'text':t,'kategorie':cat,'dauer_s':round(dur,2),'quelle':src})
    idx[lang]=L
    print(lang,len(L))
json.dump(idx,open('/tmp/sbib/idx_raw.json','w'),ensure_ascii=False,indent=1)
