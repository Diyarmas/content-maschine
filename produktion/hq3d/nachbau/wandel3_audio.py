# wandel3_audio.py: gemeinsame Zeitleiste + Ton (Stimme aus stimmen_bib, keine Credits) der 3D-Veraenderungsvideos mit 2 Runden -> wandel3.json, wandel3_<l>.wav
import json,os,sys,subprocess,numpy as np
HV=sys.argv[1] if len(sys.argv)>1 else '' # 1|2|3 = anderer Einstiegssatz (serie/h_wa<n>)
SU='h'+HV if HV else ''
EIN=len(sys.argv)>2 # zweites Argument k = nur EINE Runde (wandel5) -> wandel3h<n>k
if EIN: SU+='k'
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
SR=44100;W='/home/claude/hq/w/';B=os.path.dirname(os.path.abspath(__file__))+'/../../stimmen_bib/';LX=['de','en','es','pt','fr']
N=dict(a=['auf_diesem_bild_verandert_sich_etwas','in_this_picture_something_is_changing','en_esta_imagen_algo_esta_cambiando','nesta_imagem_algo_esta_a_mudar','sur_cette_image_quelque_chose_change'],f=['du_hast_funfzehn_sekunden','you_have_fifteen_seconds','tienes_quince_segundos','tens_quinze_segundos','tu_as_quinze_secondes'],l=['die_losung','the_answer','la_solucion','a_solucao','la_solution'],
 w=['es_hat_sich_die_ganze_zeit_verandert_ganz_langsa','it_was_changing_the_whole_time_really_slowly','cambio_todo_el_tiempo_muy_despacio','mudou_o_tempo_todo_muito_devagar','il_a_change_tout_le_temps_tres_lentement'],h=['hast_du_es_gesehen','did_you_see_it','lo_viste','viste','tu_l_as_vu'],t=['dann_tippe_doppelt','then_double_tap','entonces_toca_dos_veces','toca_duas_vezes_se_o_encontraste','alors_tape_deux_fois'])
def rd(p): return np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).copy()
def trim(x): i=np.flatnonzero(np.abs(x)>.012);x=x[max(0,i[0]-400):i[-1]+1800].copy();x[-900:]*=np.linspace(1,0,900);e=np.sqrt(np.convolve(x**2,np.ones(882)/882,'same'));return x*(.16/np.sqrt((x[e>e.max()*.2]**2).mean()))
import glob
def pf(l,k):
    n=N[k][LX.index(l)];p=f'{B}{l}/neutral/{n}.flac'
    if not os.path.exists(p): raise SystemExit(f'fehlt {l} {k} {n}: '+' '.join(os.path.basename(q)[:-5] for q in glob.glob(f'{B}{l}/neutral/*.flac') if n[:5] in q))
    return p
C={l:{k:trim(rd(pf(l,k))) for k in N}|{'r':trim(rd(f'{B}{l}/serie/p5_r2s.flac'))}|({'a':trim(rd(f'{B}{l}/serie/h_wa{HV}.flac'))} if HV else {}) for l in LX}
AF=['a'] if HV=='2' else ['a','f']
d=lambda *k:max(sum(len(C[l][q])/SR for q in k)+.12*(len(k)-1) for l in LX);r=lambda x:round(x*30)/30
Z={'r':[]};cd=r(.08+d(*AF)+.05);b=r(cd+15);s=b;V=[(.08,AF),(s+.05,['l','w'])];e=r(s+.05+d('l','w')+.25);Z['r'].append(dict(a=2.,b=b-.1,cd=cd,s=s,e=e))

if EIN: fin=r(e+.05);V.append((fin,['h','t']));end=r(fin+d('h','t')+.7);Z['r'][0]['e']=end+1
else:
    V.append((e+.05,['r']));cd2=r(e+.05+d('r')+.05);s2=r(cd2+15);V.append((s2+.05,['l']));fin=r(s2+.05+d('l')+1.1);V.append((fin,['h','t']));end=r(fin+d('h','t')+.7);Z['r'].append(dict(a=r(e+.6),b=s2-.1,cd=cd2,s=s2,e=end+1))
if EIN and HV=='3': # Einstieg 3 sagt „Zwei Runden“ -> falsch bei nur einer Runde: Satz 1 auf derselben Zeitleiste
    for l in LX: C[l]['a']=trim(rd(f'{B}{l}/serie/h_wa1.flac'))
Z['fin']=fin;Z['end']=end;json.dump(Z,open(W+f'wandel3{SU}.json','w'));print(Z)
rng=np.random.default_rng(5);n=int(end*SR);f=lambda s,a,b:sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),s);u=lambda x:np.arange(int(x*SR))/SR;fx=np.zeros(n);mu=np.zeros(n)
def put(a,s,x):
    i=int(a*SR);m=min(len(s),n-i);x[i:i+m]+=s[:m] if m>0 else 0
ton=lambda a,fr,q,g,dc:put(a,np.sin(2*np.pi*fr*u(q))*np.exp(-u(q)*dc)*g,fx)
for z in Z['r']:
    for i in range(15): ton(z['cd']+i,1500 if i<12 else 880,.06 if i<12 else .16,.05 if i<12 else .12,60 if i<12 else 18)
    w=u(.6);put(z['s']-.1,f(rng.standard_normal(len(w)),300,3500)*np.sin(np.pi*w/.6)**2*.16,fx);[ton(z['s']+.6+j*.07,q,.7,.09,6) for j,q in enumerate((784,988,1318))]
bp=.32;k=0;t=0;AK=[(110,[440,523,659]),(87.3,[349,440,523]),(130.8,[392,523,659]),(98,[392,494,587])]
while t<end-.1:
    ba,ch=AK[(k//8)%4];w=u(.5)
    if k%4==0: put(t,np.sin(2*np.pi*ba*w)*np.exp(-w*4)*.20,mu)
    w=u(.35);q=ch[(k*2)%3]*(2 if k%8 in(3,6) else 1);put(t,(np.sin(2*np.pi*q*w)+.3*np.sin(4*np.pi*q*w))*np.exp(-w*11)*.05,mu);k+=1;t+=bp
for l in LX:
    vo=np.zeros(n)
    for a,ks in V:
        for q in ks: put(a,C[l][q],vo);a+=len(C[l][q])/SR+.12
    e=np.convolve((np.abs(vo)>.01).astype(float),np.ones(5300)/5300,'same');du=1-.72*np.clip(e*3,0,1);y=vo+mu*.8*du+fx*(1-.4*np.clip(e*3,0,1));y[-9000:]*=np.linspace(1,0,9000);y=np.tanh(y*1.05);y=y/np.abs(y).max()*.9;wavfile.write(f'{W}wandel3{SU}_{l}.wav',SR,(np.stack([y,y],1)*32767).astype(np.int16))
