# Musik + vorhandene Bibliotheksstimme (keine neuen Credits): w/ra_<v>_<l>.wav
import sys;A=sys.argv[1:];sys.argv=['x','none'];exec(open(__file__.replace('raum_audio','nb_audio')).read().split("if w=='1':")[0])
import subprocess,json as j2
D=34;B='/home/claude/content-maschine/produktion/stimmen_bib/'
S={'de':['auf_diesem_bild_verandert_sich_etwas','aber_du_wirst_es_nicht_sehen','die_losung','schick_das_einem_freund'],'en':['in_this_picture_something_is_changing','but_you_won_t_see_it','the_answer','send_this_to_a_friend'],'es':['en_esta_imagen_algo_esta_cambiando','pero_no_lo_vas_a_ver','la_solucion','mandale_esto_a_un_amigo'],'pt':['nesta_imagem_algo_esta_a_mudar','mas_tu_nao_vais_ver','a_solucao','envia_isto_a_um_amigo'],'fr':['sur_cette_image_quelque_chose_change','mais_tu_ne_vas_pas_le_voir','la_solution','envoie_ca_a_un_ami']}
def vo(l,n):
    r=subprocess.run(['ffmpeg','-v','error','-i',f'{B}{l}/neutral/{n}.flac','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
    x=np.frombuffer(r,'<f4').astype(float);k=np.where(abs(x)>.02)[0];x=x[max(0,k[0]-400):k[-1]+2500];return x/np.sqrt((x[abs(x)>.02]**2).mean())*.16
for v,r in [(v,{'wohn':0,'kinder':3,'nacht':-2}.get(v,sum(map(ord,v))%8-3)) for v in A or ('wohn','kinder','nacht')]:
  for l in S:
    o=buf(D);m=2**(r/12);C=[262,392,330,523,440,392,330,294];t=.05;k=0
    X=[vo(l,n) for n in S[l]];at=[.08];at.append(at[0]+len(X[0])/SR+.1);at+=[22,31.2]
    def duck(t):return any(a-.1<t<a+len(x)/SR for a,x in zip(at,X))
    while t<D-.4:
        q=.45 if duck(t) else 1
        add(o,pluck(C[k%8]*m,.3),t,.13*q)
        if k%4==0: add(o,pluck(C[0]*m/2,.6),t,.2*q)
        k+=1;t+=.27 if t<17 or t>22 else .2
    for i,x in enumerate(X): add(o,x,at[i],2.2)
    add(o,whoosh(.4,1500),4.5,.25)
    for i in range(3): add(o,bell(1400+i*200,.15),7.3+i*.1,.1)
    for i in range(5): add(o,bell(900+i*70,.18),17+i,.28)
    for i,f in enumerate((523,659,784,1047)): add(o,bell(f*m,1),22.9+i*.06,.2)
    add(o,whoosh(.4,1300),27,.3)
    out(f'ra_{v}_{l}',o,D)
