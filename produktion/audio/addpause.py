# addpause.py IN_DIR OUT_DIR '{"1":5.0,"2":2.6}'  -> Stille nach Satz k einfügen (zwischen Satzende und nächstem Satz), Wortzeiten verschieben
import json,re,sys,os,subprocess,numpy as np
src,dst,P=sys.argv[1],sys.argv[2],{int(k):v for k,v in json.loads(sys.argv[3]).items()}
os.makedirs(dst,exist_ok=True);sr=44100
x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'{src}/voice_tight.wav','-ac','1','-ar',str(sr),'-f','s16le','-'],capture_output=True).stdout,np.int16)
W=json.load(open(f'{src}/words.json'));ws=W['words']
S=[];cur=[]
for i,w in enumerate(ws):
    cur.append(i)
    if re.search(r'[.?!:]$',w['w']):S.append(cur);cur=[]
cuts=[]
for k,d in sorted(P.items()):
    e=ws[S[k][-1]]['e'];nx=ws[S[k+1][0]]['s'] if k+1<len(S) else e+.1
    cuts.append(((e+nx)/2,d,S[k][-1]))
out=[];last=0;shift=0
for t,d,wi in cuts:
    n=int(t*sr);out.append(x[last:n]);out.append(np.zeros(int(d*sr),np.int16));last=n
out.append(x[last:]);y=np.concatenate(out)
for i,w in enumerate(ws):
    sh=sum(d for t,d,_ in cuts if w['s']>=t)
    w['s']=round(w['s']+sh,3);w['e']=round(w['e']+sh,3)
W['duration']=round(len(y)/sr,3)
json.dump(W,open(f'{dst}/words.json','w'))
subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar',str(sr),'-ac','1','-i','-',f'{dst}/voice_tight.wav'],input=y.tobytes(),check=True)
print('dur',W['duration'])
