import sys,json,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))+'/..');from lib import *;import lib
l=sys.argv[1];v=sys.argv[2];setlang(l)
C={'de':'funf_prufungen nur_funf_prozent_bestehen_alle prufung_eins halte_den_kommentar_button_gedruckt und_wahl_dein_emoji prufung_zwei schau_genau_hin prufung_drei prufung_vier letzte_prufung und_wenn_du_schlau_genug_warst schick_das_einem_freund wie_viele_prufungen_hast_du_geschafft',
'en':'five_tests only_five_percent_pass_them_all test_one press_and_hold_the_comment_button and_pick_your_emoji test_two look_closely test_three test_four final_test and_if_you_were_smart_enough send_this_to_a_friend how_many_tests_did_you_pass',
'es':'cinco_pruebas solo_el_cinco_por_ciento_las_supera_todas prueba_uno manten_pulsado_el_boton_de_comentarios y_elige_tu_emoji prueba_dos mira_bien prueba_tres prueba_cuatro ultima_prueba y_si_fuiste_lo_bastante_listo mandale_esto_a_un_amigo cuantas_pruebas_superaste',
'pt':'cinco_testes so_cinco_por_cento_passam_em_todos teste_um segura_o_botao_de_comentarios e_escolhe_o_teu_emoji teste_dois olha_com_atencao teste_tres teste_quatro ultimo_teste e_se_foste_mesmo_esperto envia_isto_a_um_amigo quantos_testes_passaste'}[l].split()
K='five pct t1 hold emo t2 look t3 t4 t5 if send many'.split();V={}
for k,n in zip(K,C):
    if not os.path.exists(lib.B+n+'.flac'): print('FEHLT',l,n);continue
    V[k]=lev(trim(load(n)))
cd=load('countdown_3_2_1');e=env(cd);on=e>e.max()*.07;seg=[];i=0
while i<len(on):
    if on[i]:
        j=i
        while j<len(on) and on[j:j+14].any(): j+=1
        if j-i>7: seg.append((i,j))
        i=j
    i+=1
assert len(seg)==3
N=int(80*SR);vo=np.zeros(N);fx=np.zeros(N)
def add(b,x,t,g=1.): i=int(t*SR);b[i:i+len(x)]+=x*g;return t+len(x)/SR
T={'cd':[]}
def say(k,t): return add(vo,V[k],t) if k in V else t
def count(t):
    c=[]
    for a,b in seg:
        x=lev(cd[max(0,a*441-700):b*441+1500].copy());x[-500:]*=np.linspace(1,0,500);c.append(t);add(fx,pluck(520,.2),t,.18);t=max(add(vo,x,t)+.03,t+.5)
    T['cd'].append(c+[t]);return t
def win(t):
    for i,f in enumerate((784,988,1319)): add(fx,bell(f,.9),t+i*.06,.18)
def cut(k,t): T[k]=t;add(fx,whoosh(.4,1100),t-.15,.35)
t=say('five',.08)+.05;t=say('pct',t)+.15
cut('s1',t);t=say('t1',t+.05)+.1;t=say('hold',t)+.05;t=say('emo',t)+.1;t=count(t)+.1;win(t-.1)
cut('s2',t);t=say('t2',t+.05)+.05;say('look',t);T['mix']=t+.7;sw=.42;T['sw']=sw
for k in range(9 if v in 'DGIKN' else 0): add(fx,whoosh(.32,700+k*60),T['mix']+k*sw,.3)
t=count(T['mix']+(9*sw+.15 if v in 'DGIKN' else 3.6));T['r2']=t;win(t);t+=1.35
cut('s3',t);t=say('t3',t+.05);t=count(t+4.2);T['r3']=t;win(t);t+=2.0
cut('s4',t);t=say('t4',t+.05);t=count(t+4.0);T['r4']=t+.05;T['e4']=t+2.35
for k in range(8): add(fx,pluck([392,440,494,523,587,659,698,784][k],.25),t+.1+k*.27,.13)
win(T['e4']);t=T['e4']+1.
cut('s5',t);t=say('t5',t+.05)+.08;t=say('if',t)+.03;t=say('send',t)+.35
cut('s6',t);t=say('many',t+.1);T['dur']=round((t+.7)*30)/30
k=0
while k*.5<T['dur']-.5: add(fx,pluck({'D':[147,185,220,294],'E':[165,196,247,330],'F':[131,196,233,311],'G':[220,277,330,415],'H':[196,247,294,392],'I':[233,294,349,466],'J':[196,247,294,349],'K':[156,196,233,311],'L':[147,175,220,262],'M':[196,220,294,392],'N':[165,208,247,330],'O':[175,220,262,349]}[v][k%4],.4),k*.5,.09);k+=1
finish(f'pr3{v}_{l}',vo,fx,T['dur']);json.dump(T,open(W+f'pr3{v}_{l}.json','w'));print(l,T['dur'],{k:round(v,1) for k,v in T.items() if not isinstance(v,list)})
