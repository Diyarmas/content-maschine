import sys,json,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))+'/..');from lib import *;import lib
C={'de':'drei_sekunden_merk_ihn_dir_gut lass_ihn_nicht_aus_den_augen jetzt_sehen_alle_gleich_aus und_los schreib_seine_nummer_in_die_kommentare die_losung hattest_du_ihn dann_tippe_doppelt',
'en':'three_seconds_remember_it_well don_t_take_your_eyes_off_it now_they_all_look_the_same here_we_go comment_its_number the_answer did_you_get_it then_double_tap',
'es':'tres_segundos_memorizalo_bien no_lo_pierdas_de_vista ahora_todos_se_ven_iguales vamos escribe_su_numero_en_los_comentarios la_solucion lo_viste entonces_toca_dos_veces',
'pt':'tres_segundos_memoriza_bem nao_o_percas_de_vista agora_sao_todos_iguais vamos escreve_o_numero_dele_nos_comentarios a_solucao acertaste toca_duas_vezes_se_o_encontraste',
'fr':'trois_secondes_retiens_le_bien ne_le_quitte_pas_des_yeux maintenant_ils_se_ressemblent_tous c_est_parti ecris_son_numero_en_commentaire la_solution tu_l_avais alors_tape_deux_fois'}
NEU='h_merk_0' # 27.12.: „Merk dir schnell einen und lass ihn nicht aus den Augen!“ (Diyar); TAUSCH=1 = alter Takt (nur Tonspur in fertigen Videos tauschen), ALT=1 = alter Einstieg
hk=lambda v:HKV.get(v,'r_wahl_0' if os.environ.get('ALT') else NEU)
K='merk aug gl los num sol had tap'.split();HKV=dict(stein='h_pk1',pilz='h_pk2') # Einstieg je Welt (Test), sonst r_wahl_0
MU={'bal':(196,247,294,392),'hase':(147,175,220,262),'geist':(139,165,196,233),'hamster':(196,247,294,330),'roboter':(131,196,175,233),'pinguin':(220,277,330,415),'baer':(175,220,262,330),'affe':(165,220,247,330),'hund':(196,262,330,392),'donut':(233,294,349,440),'igel':(147,185,220,277),'drache':(123,147,185,220),'vogel':(220,262,330,440),'loewe':(196,233,294,349),'elefant':(110,147,165,220),'dino':(123,165,185,247),'alien':(156,208,233,311),'panda':(196,220,294,330),'koala':(175,220,262,294),'krake':(147,175,220,262),'hai':(98,110,147,165),'kaktus':(220,247,330,370),'papagei':(233,294,349,392),'cupcake':(262,330,392,494),'ninja':(147,196,220,294),'sushi':(220,247,330,370),'riff':(147,196,247,294)}
import subprocess
def hook(l,v): return lev(np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',os.path.dirname(os.path.abspath(__file__))+f'/../../stimmen_bib/{l}/serie/{hk(v)}.flac','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float).copy())
def cds():
    c=load('countdown_3_2_1');e=env(c);o=np.where(e>e.max()*.07)[0];return [s for s in np.split(o,np.where(np.diff(o)>14)[0]+1) if len(s)>7][:3]
ME={k:0 for k in K};MC=[0]*3;MH={} # gemeinsamer Takt aller Sprachen (laengste zaehlt) -> ein Bild fuer alle 5
for z in C:
    setlang(z)
    for k,n in zip(K,C[z].split()): ME[k]=max(ME[k],len(trim(load(n)))/SR)
    for k,s in enumerate(cds()): MC[k]=max(MC[k],((s[-1]-s[0])*441+2400)/SR)
for l in sys.argv[2:] or C:
    setlang(l);V={k:lev(trim(load(n))) for k,n in zip(K,C[l].split())};cd=load('countdown_3_2_1');e=env(cd);on=np.where(e>e.max()*.07)[0];seg=[s for s in np.split(on,np.where(np.diff(on)>14)[0]+1) if len(s)>7][:3];assert len(seg)==3
    for v in (MU if sys.argv[1]=='alle' else sys.argv[1].split(',')):
        N=int(60*SR);vo=np.zeros(N);fx=np.zeros(N);q=MU.get(v) or [(147,175,220,262),(196,247,294,330),(165,208,247,330),(175,220,262,349),(131,165,196,262),(220,277,330,440)][sum(map(ord,v))%6]
        def add(b,x,t,g=1.,me=0): i=int(t*SR);b[i:i+len(x)]+=x*g;return t+max(me,len(x)/SR)
        T={'m':1.35};HOOK=os.path.dirname(os.path.abspath(__file__))+f'/../../stimmen_bib/{l}/serie/{hk(v)}.flac'
        if (l,v) not in {('de','alien'),('fr','krake'),('es','donut'),('es','cupcake'),('fr','cupcake')} and os.path.exists(HOOK):  # ab 25.12.: Stimme ab 0,1 s (Retention)
            import subprocess;h=lev(np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',HOOK,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float).copy());MH.setdefault(v,4.49 if os.environ.get('TAUSCH') and v not in HKV else max(len(hook(z,v))/SR for z in C));t=add(vo,h,.1,1.,MH[v]);T['m']=round(t-.25,2);t=add(vo,V['merk'],t+.12,1.,ME['merk']);T['c0']=round(t+.35,2)
        else: t=add(vo,V['merk'],1.4,1.,ME['merk']);T['c0']=round(max(t+.55,4.5),2);add(vo,V['aug'],T['c0']+.05)
        for i in range(2): add(fx,whoosh(.6,900),T['c0']+i*.9,.4)
        T['th']=round(T['c0']+2.0,2);T['hi']=round(T['th']+1.05,2);add(fx,whoosh(.9,300),T['th']-.1,1.);add(fx,thud(52,.8),T['th']+.35,1.)
        x=tt(.9);add(fx,np.sin(6.283*np.cumsum(180+60*np.sin(6.283*9*x))/SR)*np.exp(-2*x),T['th']+.3,.22)
        for k in range(12): add(fx,thud(150-k*4,.12),T['hi']+.24+k*.028,.4)
        t=add(vo,V['gl'],T['hi']+.75,1.,ME['gl'])+.1;t=add(vo,V['los'],t,1.,ME['los']);T['go']=round(t+.1,2);T['st']=.55
        for k in range(16): add(fx,whoosh(.42,700+(k%4)*220),T['go']+k*.55,.42);add(fx,pluck(q[k%4]*2,.18),T['go']+k*.55,.12)
        T['q']=round(T['go']+16*.55+.15,2)
        for k in range(12): add(fx,pluck(523*2**(k/12),.12),T['q']+k*.035,.12)
        t=add(vo,V['num'],T['q']+.1,1.,ME['num'])+.35;c=[]
        for s in seg:
            y=lev(cd[max(0,s[0]*441-600):s[-1]*441+1800].copy());c.append(round(t,3));add(fx,pluck(520,.2),t,.3);t=max(add(vo,y,t,1.,MC[len(c)-1])+.05,t+.75)
        T['cd']=c+[round(t,3)];t=add(vo,V['sol'],t,1.,ME['sol'])+.05;T['rv']=round(t,2);add(fx,whoosh(.6,1200),t-.15,.5)
        for i,f in enumerate((523,659,784,1047,1319)): add(fx,bell(f,1.),t+i*.06,.22)
        T['h']=round(t+1.5,2);t=add(vo,V['had'],T['h']+.05,1.,ME['had'])+.05;t=add(vo,V['tap'],t,1.,ME['tap']);T['dur']=round((t+.75)*30)/30
        k=0;tb=.1
        while tb<T['dur']-.4:
            hot=T['go']<=tb<T['q'];add(fx,pluck(q[[0,2,1,3,2,1,3,2][k%8]],.35),tb,.10 if not hot else .12)
            if k%4==0: add(fx,pluck(q[0]/2,.5),tb,.2)
            if hot and k%2==0: add(fx,thud(60,.18),tb,.4)
            k+=1;tb+=.275 if not hot else .1375*1
        finish(f'pick_{v}_{l}',vo,fx,T['dur']);json.dump(T,open(W+f'pick_{v}_{l}.json','w'))
        print(l,v,T['dur'],{a:b for a,b in T.items() if a in('c0','th','go','q','rv')})
