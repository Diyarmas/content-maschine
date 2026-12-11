# kürzt nur echte Stillen (>0.32 s, < -42 dB) auf 0.32 s; schneidet nie in Wörter; Wortzeiten werden nachgezogen
import json,re,subprocess,sys
D=sys.argv[1];src=f'{D}/voice_tight.wav'
out=subprocess.run(['ffmpeg','-nostdin','-i',src,'-af','silencedetect=n='+__import__('os').environ.get('SQN','-42')+'dB:d='+__import__('os').environ.get('SQD','0.32')+'','-f','null','-'],capture_output=True,text=True).stderr
st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',out)];en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',out)]
dur=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',src]).decode())
K=float(__import__('os').environ.get('SQK','0.32'));cuts=[]
for a,b in zip(st,en):
    if a<0.05 or b>dur-0.05: continue
    m=(a+b)/2;cuts.append((m-(b-a-K)/2,m+(b-a-K)/2))
keep=[];p=0
for a,b in cuts: keep.append((p,a));p=b
keep.append((p,dur))
def remap(t):
    acc=0
    for a,b in keep:
        if t<a: return acc
        if t<=b: return acc+t-a
        acc+=b-a
    return acc
W=json.load(open(f'{D}/words.json'))
for w in W['words']: w['s']=round(remap(w['s']),3); w['e']=round(remap(w['e']),3)
W['duration']=round(sum(b-a for a,b in keep),3)
sel='+'.join(f'between(t,{a:.4f},{b:.4f})' for a,b in keep)
subprocess.check_call(['ffmpeg','-y','-v','error','-i',src,'-af',f"aselect='{sel}',asetpts=N/SR/TB",f'{D}/voice_sq.wav'])
json.dump(W,open(f'{D}/words_sq.json','w'),ensure_ascii=False)
print(D,'cuts',[(round(a,2),round(b,2)) for a,b in cuts],'dur',W['duration'])
