# kb_audio.py <a|b> <l>: Kugelbahn, 2 Runden (leicht, schwer). Nur Stimmen-Bibliothek.
import sys,json;from lib import *;import lib
v,l=sys.argv[1:3];setlang(l)
C={'de':('schau_genau_hin','findest_du_ihn','schreib_deine_zahl_in_die_kommentare','die_losung','hattest_du_ihn','dann_tippe_doppelt'),
'en':('look_closely','can_you_find_it_in_fifteen_seconds','write_your_number_in_the_comments','the_answer','did_you_get_it','then_double_tap'),
'es':('mira_bien','lo_encuentras','escribe_tu_numero_en_los_comentarios','la_solucion','la_tenias','entonces_toca_dos_veces'),
'pt':('olha_com_atencao','consegues_encontra_lo','escreve_o_teu_numero_nos_comentarios','a_solucao','acertaste',None),
'fr':('regarde_bien','tu_le_trouves','ecris_son_numero_en_commentaire','la_solution','tu_l_avais','alors_tape_deux_fois')}[l]
if l=='en': C=('look_closely','can_you_find_him',)+C[2:]
V=[lev(trim(load(n))) if n else None for n in C]
if l=='en': V[1]=None   # "him" passt nicht zum Becher
cd=load('countdown_3_2_1');e=env(cd);on=e>e.max()*.07;seg=[];i=0
while i<len(on):
    if on[i]:
        j=i
        while j<len(on) and on[j:j+14].any(): j+=1
        if j-i>7: seg.append((i,j))
        i=j
    i+=1
assert len(seg)==3,(l,seg)
N=int(45*SR);vo=np.zeros(N);fx=np.zeros(N)
def add(b,x,t,g=1.):
    if x is None: return t
    i=int(t*SR);b[i:i+len(x)]+=x*g;return t+len(x)/SR
T={};R1,R2=2.4,3.8
def roll(t,d):
    n=int(d*SR);x=rg.standard_normal(n);F=np.fft.rfft(x);f=np.fft.rfftfreq(n,1/SR);F*=np.exp(-((np.log(f+1)-np.log(420))/.6)**2);y=np.fft.irfft(F,n);y/=abs(y).max();m=.6+.4*np.sin(2*np.pi*9*np.arange(n)/SR);add(fx,y*m*np.minimum(1,np.arange(n)/3000)*np.minimum(1,(n-np.arange(n))/3000),t,.16)
    for k in range(int(d/.33)): add(fx,pluck([392,440,494,523,587,659,698,784,880,988,1047,1175][k%12],.25),t+k*.33,.13)
def win(t):
    add(fx,thud(150,.15),t,.5)
    for i,f in enumerate((784,988,1319)): add(fx,bell(f,1.),t+.05+i*.07,.2)
t=add(vo,V[0],.1);T['r1']=max(t+3.0,4.3);
for k in range(3): add(fx,pluck(620,.2),T['r1']-1.5+k*.5,.22)
roll(T['r1'],R1);T['e1']=T['r1']+R1;win(T['e1']);T['s2']=T['e1']+1.25;add(fx,whoosh(.5,900),T['s2']-.2,.35)
t=add(vo,V[1],T['s2']+.5);t=T['s2']+8.6;T['ask']=t;t=add(vo,V[2],t)+.1;T['cd']=[]
for a,b in seg:
    x=lev(cd[max(0,a*441-700):b*441+1500].copy());x[-500:]*=np.linspace(1,0,500);T['cd'].append(t);add(fx,pluck(520,.2),t,.18);t=add(vo,x,t)+.06
T['sol']=t+.1;t=add(vo,V[3],T['sol']);T['r2']=T['sol']+.35;roll(T['r2'],R2);T['e2']=T['r2']+R2;win(T['e2'])
t=add(vo,V[4],T['e2']+.55)+.05;T['tap']=t-.2;t=add(vo,V[5],t);T['dur']=round((max(t,T['tap']+1.2)+.45)*30)/30
# leiser Takt unter dem Knobeln
b=.5;k=0
while k*b<T['dur']-.6:
    if not (T['r1']<k*b<T['e1'] or T['r2']<k*b<T['e2']): add(fx,pluck([196,247,294,247][k%4],.4),k*b,.10)
    k+=1
finish(f'kb{v}_{l}',vo,fx,T['dur']);json.dump(T,open(W+f'kb{v}_{l}.json','w'));print(v,l,T['dur'],round(T['ask'],1))
