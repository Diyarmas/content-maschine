# audio.py <thema> <sprache>  -> w/<th>_<l>.wav + .json (Timeline). Nur Stimmen-Bibliothek, keine TTS.
import sys,json,subprocess,random,os
import numpy as np
th,l=sys.argv[1:3];SR=44100;H=os.path.dirname(os.path.abspath(__file__));B=f'{H}/../stimmen_bib/{l}/neutral/';W='/home/claude/hq/w/'
fem=th.startswith('flag');T0=th.rstrip('2')
C={'de':dict(h='schau_genau_hin',m='drei_sekunden_merk_es_dir_gut',w='lass_es_nicht_aus_den_augen',s='jetzt_sehen_alle_gleich_aus',g='und_los',c='schreib_die_nummer_in_die_kommentare',a='die_losung',q='und',d='dann_tippe_doppelt'),
'en':dict(h='look_closely',m='three_seconds_remember_it_well',w='don_t_take_your_eyes_off_it',s='now_they_all_look_the_same',g='here_we_go',c='comment_its_number',a='the_answer',q='did_you_get_it',d='then_double_tap'),
'es':dict(h='mira_bien',m='tres_segundos_memorizala_bien' if fem else 'tres_segundos_memorizalo_bien',w='no_la_pierdas_de_vista' if fem else 'no_lo_pierdas_de_vista',s='ahora_todos_se_ven_iguales',g='vamos',c='escribe_su_numero_en_los_comentarios',a='la_solucion',q='la_tenias' if fem else 'lo_encuentras',d='entonces_toca_dos_veces'),
'pt':dict(h='olha_com_atencao',m='tres_segundos_memoriza_bem',w='nao_o_percas_de_vista',s='agora_sao_todos_iguais',g='vamos',c='escreve_o_teu_numero_nos_comentarios',a='a_solucao',q='acertaste',d=None),
'fr':dict(h='regarde_bien',m='trois_secondes_retiens_le_bien',w='ne_le_quitte_pas_des_yeux',s='maintenant_ils_se_ressemblent_tous',g='c_est_parti',c='ecris_son_numero_en_commentaire',a='la_solution',q='tu_l_avais',d='alors_tape_deux_fois')}[l]
if l=='es' and not fem: C['q']='y'
if l=='pt' and fem: C['w']=None
def load(n):
    if not n: return np.zeros(int(.3*SR),np.float32)
    r=subprocess.run(['ffmpeg','-v','error','-i',B+n+'.flac','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    return np.frombuffer(r,np.float32).copy()
def env(x,w=441): 
    n=len(x)//w;return np.sqrt((x[:n*w].reshape(n,w)**2).mean(1)+1e-12)
def trim(x):
    e=env(x);i=np.where(e>max(.012,e.max()*.045))[0]
    a,b=max(0,i[0]*441-900),min(len(x),i[-1]*441+3000);y=x[a:b].copy();f=min(600,len(y)//4);y[-f:]*=np.linspace(1,0,f);return y
def lev(x):
    e=env(x);v=e[e>e.max()*.2];return x*(.15/np.sqrt((v**2).mean()))
V={k:lev(trim(load(n))) if n else load(n) for k,n in C.items()}
cd=load('countdown_3_2_1');e=env(cd);on=e>e.max()*.07
seg=[];i=0
while i<len(on):
    if on[i]:
        j=i
        while j<len(on) and on[j:j+14].any(): j+=1
        if j-i>7: seg.append((i,j))
        i=j
    i+=1
assert len(seg)==3,(l,seg)
cds=[lev(cd[max(0,a*441-700):b*441+1500].copy()) for a,b in seg]
for x in cds: x[-500:]*=np.linspace(1,0,500)
ev=[];t=.08;D=lambda k:len(V[k])/SR
def put(k,at): ev.append((at,V[k]));return at+D(k)
T={}
t=put('h',t)+.12;t=put('m',t);t=max(t+.25,3.7);T['watch']=t
t2=put('w',t);T['open']=[t+.1,t+.95];t=max(t2+.1,t+1.85);T['shut']=t;t=put('s',t)+.12;T['go']=t;t=put('g',t)+.05
sd={'zodiac':7,'month':23,'flag':41}[T0]+(100 if th!=T0 else 0)
def plan(seed):
    r=random.Random(seed);occ=list(range(12));mv=[0]*12;R=[];last=set();pairs=[(a,b) for a in range(12) for b in range(a+1,12) if abs(a%3-b%3)<=1 and abs(a//3-b//3)<=1]
    for i in range(16):
        for _ in range(300):
            c=r.sample(pairs,2 if i<8 else 3 if i<14 else 2);f=[q for p in c for q in p]
            if len(set(f))==len(f) and not set(c)&last: break
        last=set(c);R.append(c)
        for a,b in c: mv[occ[a]]+=1;mv[occ[b]]+=1;occ[a],occ[b]=occ[b],occ[a]
    return R,occ,mv
s=sd
while True:
    R,occ,mv=plan(s)
    # zwei offene Runden: Plaetze 0-4,1-2 vorweg wie Hit
    if min(mv)>=3 and all(occ[k]!=k for k in range(12)): break
    s+=1
op=R[:2];T['rounds']=[dict(t=T['open'][i],d=.78,sw=op[i]) for i in range(2)]
for i,c in enumerate(R[2:]):
    d=.60-.20*min(1,i/9);T['rounds'].append(dict(t=t,d=d,sw=c));t+=d+.05
T['fast']=T['rounds'][8]['t'];t+=.12;T['ask']=t;t=put('c',t+.2)+.12;T['cd']=[]
for x in cds: ev.append((t,x));T['cd'].append(t);t+=.72
T['sol']=t;t=put('a',t)+.02;T['reveal']=t;t+=1.35;t=put('q',t)+.12;T['heart']=t;t=(put('d',t) if C['d'] else t)+.0;T['dur']=max(t+.7,T['reveal']+3.9)
T['answer']=occ;T['seed']=s
N=int((T['dur'])*SR);v=np.zeros(N+SR*3);
for at,x in ev: i=int(at*SR);v[i:i+len(x)]+=x
fx=np.zeros(N+SR*3);rg=np.random.default_rng(1)
def add(at,x,g=1.): i=max(0,int(at*SR));fx[i:i+len(x)]+=x*g
tt=lambda d:np.arange(int(d*SR))/SR
def whoosh(d,p):
    n=rg.standard_normal(int(d*SR));F=np.fft.rfft(n);f=np.fft.rfftfreq(len(n),1/SR);F*=np.exp(-((np.log(f+1)-np.log(p))/.55)**2);y=np.fft.irfft(F,len(n));return y/abs(y).max()*np.sin(np.linspace(0,np.pi,len(n)))**1.5
def bell(f,d=.9): x=tt(d);return (np.sin(6.283*f*x)+.45*np.sin(6.283*2.76*f*x)*np.exp(-9*x)+.2*np.sin(6.283*5.4*f*x)*np.exp(-16*x))*np.exp(-5*x)
def thud(f=95,d=.22): x=tt(d);return np.sin(6.283*(f*x-60*x*x))*np.exp(-18*x)+.35*rg.standard_normal(len(x))*np.exp(-70*x)
def pluck(f,d=.42): x=tt(d);return (np.sin(6.283*f*x)+.5*np.sin(12.566*f*x)*np.exp(-6*x)+.22*np.sin(18.85*f*x)*np.exp(-10*x))*np.exp(-8*x)*np.minimum(1,x*300)
for i in range(12): add(.02+i*.035,bell(660*2**([0,2,4,7,9,12,14,16,19,21,24,26][i]/12),.5),.07)
for r in T['rounds']: add(r['t'],whoosh(r['d'],900 if r['d']>.7 else 1300),.20)
for r in T['rounds']: add(r['t']+r['d']-.03,thud(130,.12),.13)
for i in range(4): add(T['shut']+.1+i*.06,thud(85),.26)
for i in range(12): add(T['ask']+i*.045,bell(880+i*40,.18),.06)
for x in T['cd']: add(x,bell(740,.35),.13)
add(T['sol'],whoosh(.9,2200),.22)
for i in range(12): add(T['reveal']+i*.07,thud(150,.1),.10);add(T['reveal']+i*.07,bell(523*2**([0,4,7,12][i%4]/12)*(1+(i//4)*.5),.6),.09)
for i,f in enumerate([523,659,784,1047]): add(T['reveal']+.95+i*.05,bell(f,1.4),.13)
sc={'zodiac':[220,261.6,329.6,440,392,329.6,261.6,246.9],'month':[261.6,329.6,392,523.3,440,392,329.6,392],'flag':[196,246.9,293.7,392,329.6,293.7,246.9,293.7]}[T0]
x=0.;i=0
while x<T['dur']-.2:
    if T['cd'][0]-.1<x<T['reveal']: x+=.1;continue
    st=.25 if x<T['go'] or x>T['reveal'] else .25-.07*min(1,(x-T['go'])/8)
    add(x,pluck(sc[i%8]*(2 if i%16>11 else 1)),.085)
    if i%4==0: add(x,pluck(sc[0]/2,.6),.12);add(x,thud(70,.16),.10)
    x+=st;i+=1
# leichtes Ducking
ve=np.convolve(abs(v),np.ones(3000)/3000,'same');duck=1-.45*np.minimum(1,ve/.05)
mix=(v+fx*duck)[:N];mix/=max(1,abs(mix).max()/.95)
import wave
w=wave.open(f'{W}{th}_{l}.raw.wav','wb');w.setparams((1,2,SR,0,'NONE',''));w.writeframes((mix*32000).astype('<i2').tobytes());w.close()
subprocess.run(['ffmpeg','-v','error','-y','-i',f'{W}{th}_{l}.raw.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=9','-ar','44100','-ac','2',f'{W}{th}_{l}.wav'],check=True);os.remove(f'{W}{th}_{l}.raw.wav')
json.dump(T,open(f'{W}{th}_{l}.json','w'));print(th,l,'dauer %.1f'%T['dur'],'seed',s,'mischt %.1f-%.1f'%(T['go'],T['ask']),'min Bewegungen',min(mv),'Loesung',occ)
