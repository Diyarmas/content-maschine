# change_audio.py <sprache> -> w/ch_<l>.wav/.json : verkuerzter Ablauf "Was veraendert sich" (Bibliothek, keine TTS)
import sys;import lib;from lib import *
l=sys.argv[1];lib.setlang(l)
S={'de':['auf_diesem_bild_verandert_sich_etwas','aber_du_wirst_es_nicht_sehen','du_hast_funfzehn_sekunden','hast_du_es_gesehen','die_losung','es_hat_sich_die_ganze_zeit_verandert_ganz_langsa','schick_das_einem_freund'],
'en':['in_this_picture_something_is_changing','but_you_won_t_see_it','you_have_fifteen_seconds','did_you_see_it','the_answer','it_was_changing_the_whole_time_really_slowly','send_this_to_a_friend'],
'es':['en_esta_imagen_algo_esta_cambiando','pero_no_lo_vas_a_ver','tienes_quince_segundos','lo_viste','la_solucion','cambio_todo_el_tiempo_muy_despacio','mandale_esto_a_un_amigo'],
'pt':['nesta_imagem_algo_esta_a_mudar','mas_tu_nao_vais_ver','tens_quinze_segundos','viste','a_solucao','mudou_o_tempo_todo_muito_devagar','envia_isto_a_um_amigo'],
'fr':['sur_cette_image_quelque_chose_change','mais_tu_ne_vas_pas_le_voir','tu_as_quinze_secondes','tu_l_as_vu','la_solution','il_a_change_tout_le_temps_tres_lentement','envoie_ca_a_un_ami']}[l]
idx={e['datei']:e['text'] for e in json.load(open(f'{H}/../stimmen_bib/{l}/index.json'))}
V=[lev(trim(load(n))) for n in S];st=[];t=.05;J={}
for i,x in enumerate(V):
    if i==3: J['g0']=t;J['g1']=t+15;t+=15.05
    st.append(t);t+=len(x)/SR+[.12,.12,.1,.3,.12,.35,0][i]
J.update(st=st,en=[a+len(x)/SR for a,x in zip(st,V)],tx=[idx['neutral/'+n+'.flac'] for n in S],dur=t+.8);J['sol']=st[4];J['rev']=st[4]+len(V[4])/SR;J['end']=st[6]
N=int(J['dur']*SR)+SR*3;v=np.zeros(N);fx=np.zeros(N)
def add(at,x,g=1.): i=max(0,int(at*SR));fx[i:i+len(x)]+=x*g
for a,x in zip(st,V): i=int(a*SR);v[i:i+len(x)]+=x
add(0,whoosh(.6,1400),.3);add(st[1],whoosh(.4,1800),.14)
for k in range(15): add(J['g0']+k,bell(1250 if k<10 else 1500,.14),.05 if k<10 else .09)
x=.1;i=0;sc=[261.6,392,329.6,523.3,440,392,329.6,293.7]
while x<J['dur']-.4:
    if not(st[3]-.1<x<J['rev']):
        add(x,pluck(sc[i%8]*(2 if i%16>12 else 1)),.075)
        if i%4==0: add(x,pluck(130.8 if i%8 else 98,.6),.11)
    x+=.27 if x<J['g0']+9 else .22 if x<st[3] else .27;i+=1
add(J['sol'],whoosh(.8,2200),.22)
for i,f in enumerate([523,659,784,1047]): add(J['rev']+i*.06,bell(f,1.2),.13)
add(J['end'],whoosh(.4,1700),.16);finish('ch_'+l,v,fx,J['dur']);json.dump(J,open(f'{W}ch_{l}.json','w'),ensure_ascii=False);print(l,'%.1f'%J['dur'],'Luecke %.1f-%.1f'%(J['g0'],J['g1']))
