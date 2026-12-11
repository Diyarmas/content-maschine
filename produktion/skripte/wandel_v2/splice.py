import json,re,sys,wave,numpy as np,os
v,l,clipdir=sys.argv[1:4]
B='/home/claude/wv/m_tasse_'+l
def rd(f):
    w=wave.open(f);p=(w.getnchannels(),w.getsampwidth(),w.getframerate());a=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,p[0]);return a,p
base,pb=rd(B+'/voice_tight.wav');clip,pc=rd(clipdir+'/voice_tight.wav')
assert pb==pc,(pb,pc)
sr=pb[2]
d=json.load(open(B+'/words.json'));W=d['words']
S=[];c=[]
for i,w in enumerate(W):
    c.append(i)
    if re.search(r'[.?!:]$',w['w']):S.append(c);c=[]
s5e=W[S[5][-1]]['e'];s6s=W[S[6][0]]['s'];s7e=W[S[7][-1]]['e'];s8s=W[S[8][0]]['s']
A=(s5e+s6s)/2;Bc=(s7e+s8s)/2
cw=json.load(open(clipdir+'/words.json'))['words']
cend=min(cw[-1]['e'],cw[-1]['s']+0.6)+0.08
seg=clip[:int(cend*sr)].astype(float)
# fade out 30ms
n=int(.03*sr);seg[-n:]*=np.linspace(1,0,n)[:,None]
# loudness match on speech
def rms(x):x=x[:,0];x=x[np.abs(x)>500];return np.sqrt((x**2).mean())
ref=rms(base[int(s6s*sr):int(s7e*sr)].astype(float));g=ref/rms(seg);seg=np.clip(seg*g,-32767,32767)
pre=int((s6s-A)*sr);post=int((s8s-Bc)*sr)
sil=lambda k:np.zeros((k,pb[0]))
out=np.concatenate([base[:int(A*sr)].astype(float),sil(pre),seg,sil(post),base[int(Bc*sr):].astype(float)]).astype(np.int16)
newB=A+pre/sr+len(seg)/sr+post/sr;delta=newB-Bc
off=A+pre/sr
NW=[w for w in W[:S[6][0]]]+[{**w,'s':round(w['s']+off,3),'e':round(min(w['e'],cend)+off,3)} for w in cw]+[{**w,'s':round(w['s']+delta,3),'e':round(w['e']+delta,3)} for w in W[S[8][0]:]]
o=f'/home/claude/wv2/m_{v}_{l}';os.makedirs(o,exist_ok=True)
ww=wave.open(o+'/voice_tight.wav','w');ww.setnchannels(pb[0]);ww.setsampwidth(pb[1]);ww.setframerate(sr);ww.writeframes(out.tobytes());ww.close()
nd={**d,'words':NW,'duration':round(d['duration']+delta,3)}
json.dump(nd,open(o+'/words.json','w'),ensure_ascii=False)
json.dump(nd,open(f'/home/claude/content-maschine/produktion/remotion/src/w_wv{v}_{l}.json','w'),ensure_ascii=False)
print(v,l,'gain',round(g,2),'delta',round(delta,2),'dur',nd['duration'])
