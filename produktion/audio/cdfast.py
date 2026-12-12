import json,re,sys,subprocess,numpy as np,os
l=sys.argv[1];FAC=float(sys.argv[2]) if len(sys.argv)>2 else 1.45
src=f'm_{l}';dst=f'm3_{l}';os.makedirs(dst,exist_ok=True)
W=json.load(open(f'{src}/words.json'));ws=W['words'];sr=44100
x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'{src}/voice_tight.wav','-ac','1','-ar',str(sr),'-f','s16le','-'],capture_output=True).stdout,np.int16).astype(np.float32)/32768
S=[];cur=[]
for i,w in enumerate(ws):
  cur.append(i)
  if re.search(r'[.?!:]$',w['w']):S.append(cur);cur=[]
assert len(S)==35,len(S)
fr=441;db=20*np.log10(np.array([np.sqrt(np.mean(x[i:i+fr]**2))+1e-9 for i in range(0,len(x)-fr,fr)]))
thr=-32
pieces=[]
V=db>thr
def first_v(t):
  f=int(t/.01)
  while f<len(V) and not V[f]: f+=1
  return f*.01
def last_v(t):
  f=int(t/.01)-1
  while f>0 and not V[f]: f-=1
  return (f+1)*.01
for trip in ([8,9,10],[15,16,17],[21,22,23],[27,28,29]):
  ks=trip+[trip[-1]+1]
  vs={k:first_v(ws[S[k][0]]['s']-.05) for k in ks}
  qe=last_v(vs[trip[0]])
  if vs[trip[0]]-qe>.3: pieces.append((qe+.12,vs[trip[0]]-.12,'cut'))
  for j,k in enumerate(trip):
    nx=ks[j+1];se=last_v(vs[nx])
    pieces.append((vs[k],se,'fast'))
    if vs[nx]-se>.15: pieces.append((se+.06,vs[nx]-.06,'cut'))
    ws[S[k][0]]['s']=max(ws[S[k][0]]['s'],vs[k]-.03)
  ws[S[nx][0]]['s']=max(ws[S[nx][0]]['s'],vs[nx]-.03)
pieces.sort()
out=[];maps=[];last=0;T=0
def stretch(seg):
  p=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-af',f'atempo={FAC}','-f','f32le','-'],input=seg.astype(np.float32).tobytes(),capture_output=True).stdout
  return np.frombuffer(p,np.float32)
for a,b,m in pieces:
  seg=x[int(last*sr):int(a*sr)];out.append(seg);maps.append((last,a,T,T+len(seg)/sr));T+=len(seg)/sr
  if m=='fast':
    y=stretch(x[int(a*sr):int(b*sr)]);out.append(y);maps.append((a,b,T,T+len(y)/sr));T+=len(y)/sr
  else: maps.append((a,b,T,T))
  last=b
seg=x[int(last*sr):];out.append(seg);maps.append((last,len(x)/sr,T,T+len(seg)/sr));T+=len(seg)/sr
def mp(t):
  for a,b,A,B in maps:
    if a<=t<=b: return A+(t-a)/(b-a)*(B-A) if b>a else A
  return t-(len(x)/sr-T)
for w in ws:w['s']=round(float(mp(w['s'])),3);w['e']=round(float(mp(w['e'])),3)
W['gap']=[float(mp(g)) for g in W['gap']];W['duration']=round(T,3)
json.dump(W,open(f'{dst}/words.json','w'),ensure_ascii=False)
y=np.concatenate(out)
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(sr),'-ac','1','-i','-',f'{dst}/voice_tight.wav'],input=y.astype(np.float32).tobytes())
print(l,'dur',W['duration'],[(ws[S[k][0]]['w'],ws[S[k][0]]['s']) for k in (7,8,9,10,11)])
