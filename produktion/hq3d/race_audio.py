import sys,json;from lib import *;import lib
v,l=sys.argv[1:3];setlang(l);J=json.load(open(W+f'race_{v}.json'));import random
C={'de':('schau_genau_hin','schreib_deine_zahl_in_die_kommentare'),'en':('look_closely','write_your_number_in_the_comments'),'es':('mira_bien','escribe_tu_numero_en_los_comentarios'),'pt':('olha_com_atencao','escreve_o_teu_numero_nos_comentarios'),'fr':('regarde_bien','ecris_son_numero_en_commentaire')}[l]
cd=load('countdown_3_2_1');e=env(cd);on=e>e.max()*.07;seg=[];i=0
while i<len(on):
    if on[i]:
        j=i
        while j<len(on) and on[j:j+14].any(): j+=1
        if j-i>7: seg.append((i,j))
        i=j
    i+=1
N=int(45*SR);vo=np.zeros(N);fx=np.zeros(N)
def add(b,x,t,g=1.):
    i=int(t*SR);x=x[:max(0,N-i)];b[i:i+len(x)]+=x*g;return t+len(x)/SR
if v=='nums': t=max(add(vo,lev(trim(load(C[1]))),.1)+.12,1.9)
else: t=max(add(vo,lev(trim(load(C[0]))),.08)+.1,1.9)
T={'cd':[]}
for a,b in seg:
    x=lev(cd[max(0,a*441-700):b*441+1500].copy());x[-500:]*=np.linspace(1,0,500);T['cd'].append(t);add(fx,pluck(520,.2),t,.2);t=max(add(vo,x,t)+.04,t+.5)
T['go']=t;tw=J['tw'];S0=tw-.75;SL=.42   # Zeitlupe kurz vor dem Ziel (nur Bild/Geraeusch, keine Stimme)
warp=lambda s: s if s<S0 else S0+(s-S0)/SL if s<tw+.15 else S0+(tw+.15-S0)/SL+(s-tw-.15)
T['win']=T['go']+warp(tw);T['dur']=round((T['win']+3.0)*30)/30;T['S0']=S0;T['SL']=SL
add(fx,whoosh(.5,1500),T['go']-.1,.5);r=random.Random(4);last=-1
for f,h in enumerate(J['hit']):
    s=f/30;tt_=T['go']+warp(s)
    if h>170 and tt_-last>.055 and tt_<T['dur']-.3: add(fx,pluck(r.choice([880,988,1175,1319,1568,1760]),.12),tt_,min(.2,h/5200));last=tt_
k=0
while T['go']+k*.25<T['win']-.3:
    f=[131,131,196,131,147,147,220,147][k%8];add(fx,pluck(f,.3),T['go']+k*.25,.17);
    if k%2: 
        q=rg.standard_normal(1400)*np.exp(-np.arange(1400)/260);add(fx,q,T['go']+k*.25,.05)
    k+=1
for i,f in enumerate((523,659,784,1047,1319)): add(fx,bell(f,1.2),T['win']+i*.08,.22)
finish(f'race{v}_{l}',vo,fx,T['dur']);json.dump(T,open(W+f'race{v}_{l}.json','w'));print(v,l,{k:(round(x,1) if not isinstance(x,list) else x[0]) for k,x in T.items()})
