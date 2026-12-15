# usage: tts2.py <dir> <model> <tempo>  (liest <dir>/voice.txt) -> voice.mp3, align.json, voice_tight.wav (nur atempo, keine Schnitte), words.json
import json,os,sys,base64,subprocess,urllib.request
D,MODEL,TEMPO=sys.argv[1],sys.argv[2],float(sys.argv[3])
key=os.environ.get('ELEVEN_KEY') or open(os.path.expanduser('~/.secrets/eleven')).read().strip()
txt=open(f'{D}/voice.txt').read().strip()
if not os.path.exists(f'{D}/align.json'):
    vs={'stability':float(os.environ.get('STAB','0.6')),'similarity_boost':0.8,'style':float(os.environ.get('STYLE','0.3')),'use_speaker_boost':True}
    body=json.dumps({'text':txt,'model_id':MODEL,'language_code':os.environ.get('LANG2','de'),'voice_settings':vs}).encode()
    r=urllib.request.Request('https://api.elevenlabs.io/v1/text-to-speech/'+os.environ.get('VOICE','NBqeXKdZHweef6y0B67V')+'/with-timestamps?output_format=mp3_44100_128',data=body,headers={'xi-api-key':key,'Content-Type':'application/json'})
    d=json.loads(urllib.request.urlopen(r,timeout=300).read())
    open(f'{D}/voice.mp3','wb').write(base64.b64decode(d['audio_base64']));json.dump(d['alignment'],open(f'{D}/align.json','w'))
a=json.load(open(f'{D}/align.json'));c,s,e=a['characters'],a['character_start_times_seconds'],a['character_end_times_seconds']
keep=[];dep=0
for i,ch in enumerate(c):
    if ch=='[':dep=1
    if not dep: keep.append(i)
    if ch==']':dep=0
c=[c[i] for i in keep];s=[s[i] for i in keep];e=[e[i] for i in keep]
while c and c[0].isspace(): c,s,e=c[1:],s[1:],e[1:]
t0=max(0,s[0]-float(os.environ.get('PRE','0.05')));t1=e[-1]+0.3
words=[];w='';ws=we=None
for i,ch in enumerate(c):
    if ch.isspace():
        if w:words.append({'w':w,'s':round((ws-t0)/TEMPO,3),'e':round((we-t0)/TEMPO,3)});w=''
        continue
    if not w:ws=s[i]
    w+=ch;we=e[i]
if w:words.append({'w':w,'s':round((ws-t0)/TEMPO,3),'e':round((we-t0)/TEMPO,3)})
dur=round((t1-t0)/TEMPO,3)
json.dump({'words':words,'duration':dur},open(f'{D}/words.json','w'),ensure_ascii=False)
subprocess.check_call(['ffmpeg','-y','-v','error','-ss',str(t0),'-t',str(t1-t0),'-i',f'{D}/voice.mp3','-af',f'atempo={TEMPO}','-ar','44100',f'{D}/voice_tight.wav'])
print(D,'dur',dur,'| ',' '.join(f"{x['w']}({x['e']-x['s']:.2f})" for x in words))
