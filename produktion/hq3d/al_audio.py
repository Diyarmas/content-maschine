# al_audio.py <snow|bear> <l>: "Nur einer lebt", 3D. Hook mit Bewegung im Bild ab Bild 1, 15 s suchen.
import sys,json;from lib import *;import lib
v,l=sys.argv[1:3];setlang(l)
CA={'de':('nur_einer_von_ihnen_lebt','du_hast_funfzehn_sekunden','schreib_die_koordinate_in_die_kommentare','die_losung','../nur_einer/er_atmet_und_blinzelt','hattest_du_ihn','dann_tippe_doppelt'),
'en':('only_one_of_them_is_alive','you_have_fifteen_seconds','comment_the_coordinate','the_answer','../nur_einer/he_s_breathing_and_blinking','did_you_get_it','then_double_tap'),
'es':('solo_uno_de_ellos_esta_vivo','tienes_quince_segundos','escribe_la_coordenada_en_los_comentarios','la_solucion','../nur_einer/respira_y_parpadea','lo_encuentras','entonces_toca_dos_veces'),
'pt':('so_um_deles_esta_vivo','tens_quinze_segundos','escreve_a_coordenada_nos_comentarios','a_solucao','../nur_einer/ele_respira_e_pisca','acertaste',None),
'fr':('un_seul_d_entre_eux_est_vivant','tu_as_quinze_secondes','ecris_la_coordonnee_en_commentaire','la_solution','../nur_einer/il_respire_et_cligne_des_yeux','tu_l_avais','alors_tape_deux_fois')};C=CA[l]
import os,glob
V=[]
for n in C:
    if n and not os.path.exists(lib.B+n+'.flac'): print('FEHLT',l,n);n=None
    V.append(lev(trim(load(n))) if n else None)
LH={'monster3':1,'pilz0':2,'monster1':2,'kater2':1,'falter4':2,'kater7':1,'eis4':1,'rakete6':2,'monster4':1,'planet6':2,'pilz3':1,'falter1':2,'monster2':1,'monster5':2,'kater8':1,'pilz5':2,'planet0':1,'planet8':2,'falter6':1,'kaefer0':2,'kaefer4':1,'tasse3':2,'tasse6':1,'haus1':2,'haus6':1,'kuerbis2':1,'kuerbis5':2,'dino0':1,'dino4':2,'robo3':1,'robo8':2,'kaktus0':2,'kaktus5':1,'donut4':1,'donut6':2,'eule0':1,'eule9':2,'schnecke1':1,'schnecke3':2,'schnee0':2,'schnee7':1,'spuk3':1,'spuk8':2}.get(v) # anderer Einstiegssatz (serie/h_le<n>)
if LH: V[0]=lev(trim(load(f'../serie/h_le{LH}')))
# gemeinsamer Takt aller Sprachen: jede Stelle dauert so lang wie in der laengsten Sprache -> ein Bild fuer alle 5
def cdseg():
    c=load('countdown_3_2_1');e=env(c);o=np.where(e>e.max()*.07)[0];return [(s[0],s[-1]+1) for s in np.split(o,np.where(np.diff(o)>14)[0]+1) if len(s)>7]
ME=[0]*8;MC=[0]*3
for z in CA:
    setlang(z)
    for k,n in enumerate(CA[z]):
        if n: ME[k]=max(ME[k],len(trim(load(f'../serie/h_le{LH}' if LH and k==0 else n)))/SR)
    for k,(a,b) in enumerate(cdseg()[:3]): MC[k]=max(MC[k],((b-a)*441+2200)/SR)
setlang(l)
cd=load('countdown_3_2_1');e=env(cd);on=e>e.max()*.07;seg=[];i=0
while i<len(on):
    if on[i]:
        j=i
        while j<len(on) and on[j:j+14].any(): j+=1
        if j-i>7: seg.append((i,j))
        i=j
    i+=1
N=int(45*SR);vo=np.zeros(N);fx=np.zeros(N)
def add(b,x,t,g=1.,me=0):
    if x is None: return t+me
    i=int(t*SR);b[i:i+len(x)]+=x*g;return t+max(me,len(x)/SR)
T={};t=add(vo,V[0],.1,1.,ME[0])+.12;t=add(vo,V[1],t,1.,ME[1])+.1;T['go']=t;T['ask']=t+9.6;t=add(vo,V[2],T['ask'],1.,ME[2]);t=max(t+.1,T['go']+12.9);T['cd']=[]
for a,b in seg:
    x=lev(cd[max(0,a*441-700):b*441+1500].copy());x[-500:]*=np.linspace(1,0,500);T['cd'].append(t);t=max(add(vo,x,t,1.,MC[len(T['cd'])-1])+.06,t+.62)
T['sol']=t+.05;t=add(vo,V[3],T['sol'],1.,ME[3]);T['zoom']=T['sol']+.4;add(fx,whoosh(.6,1000),T['zoom']-.1,.4)
for i,f in enumerate((784,988,1319)): add(fx,bell(f,1.),T['zoom']+.55+i*.07,.2)
t=add(vo,V[4],t+.2,1.,ME[4])+.15;t=add(vo,V[5],t,1.,ME[5])+.05;T['tap']=t-.1;t=add(vo,V[6],t,1.,ME[6]);T['dur']=round((max(t,T['tap']+1.1)+.4)*30)/30
k=0
while k*.5<T['zoom']-.3:
    x=k*.5;add(fx,pluck([147,175,196,175][k%4],.45),x,.12);
    if x>T['go']: add(fx,pluck(1200,.05),x,.05)
    k+=1
finish(f'al{v}_{l}',vo,fx,T['dur']);json.dump(T,open(W+f'al{v}_{l}.json','w'));print(v,l,{k:v for k,v in T.items()})
