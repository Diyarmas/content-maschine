# Baut eine objekt-neutrale "Was verändert sich"-Tonspur aus der Stimmen-Bibliothek (keine TTS).
# usage: neutral_voice.py <lang> <genus: m|f|n> <outdir>
import json,subprocess,sys,os,numpy as np,re
L,G,O=sys.argv[1:4];os.makedirs(O,exist_ok=True)
B=f'/home/claude/content-maschine/produktion/stimmen_bib/{L}'
idx={e['datei']:e for e in json.load(open(B+'/index.json'))}
DE_SL={'m':'er','f':'sie','n':'es'}[G]; FR_SL={'m':'il','f':'elle','n':'il'}[G]
SEQ={
'de':['auf_diesem_bild_verandert_sich_etwas','aber_du_wirst_es_nicht_sehen','du_hast_funfzehn_sekunden','schau_genau_hin','und','hast_du_es_gesehen','die_losung',
      {'er':'er_hat_sich_die_ganze_zeit_verandert_ganz_langsa','sie':'sie_hat_sich_die_ganze_zeit_verandert_ganz_langs','es':'es_hat_sich_die_ganze_zeit_verandert_ganz_langsa'}[DE_SL],
      'das_nennt_man_veranderungsblindheit','schick_das_einem_freund','findet_er_es_in_funfzehn_sekunden'],
'en':['in_this_picture_something_is_changing','but_you_won_t_see_it','you_have_fifteen_seconds','look_closely','so','did_you_see_it','the_answer','it_was_changing_the_whole_time_really_slowly','that_s_called_change_blindness','send_this_to_a_friend','can_they_spot_it_in_fifteen_seconds'],
'es':['en_esta_imagen_algo_esta_cambiando','pero_no_lo_vas_a_ver','tienes_quince_segundos','mira_bien','y','lo_viste','la_solucion','cambio_todo_el_tiempo_muy_despacio','eso_se_llama_ceguera_al_cambio','mandale_esto_a_un_amigo','lo_encuentra_en_quince_segundos'],
'pt':['nesta_imagem_algo_esta_a_mudar','mas_tu_nao_vais_ver','tens_quinze_segundos','olha_com_atencao','e_entao','viste','a_solucao','mudou_o_tempo_todo_muito_devagar','isto_chama_se_cegueira_a_mudanca','envia_isto_a_um_amigo','sera_que_ele_encontra_em_quinze_segundos'],
'fr':['sur_cette_image_quelque_chose_change','mais_tu_ne_vas_pas_le_voir','tu_as_quinze_secondes','regarde_bien','alors','tu_l_as_vu','la_solution',
      {'il':'il_a_change_tout_le_temps_tres_lentement','elle':'elle_a_change_tout_le_temps_tres_lentement'}[FR_SL],
      'ca_s_appelle_la_cecite_au_changement','envoie_ca_a_un_ami','est_ce_qu_il_le_trouve_en_quinze_secondes'],
}[L]
# Pausen NACH Satz i (s); nach Satz 3 kommt die 15-s-Lücke
PA=[.3,.25,.2,None,.15,.55,.35,.35,.55,.3,0]
SR=44100
def load(f):
    raw=subprocess.check_output(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','s16le','-'])
    return np.frombuffer(raw,np.int16).astype(float)
def trim(a):
    # Stille an den Rändern auf max. 0,12 s kürzen (Clip selbst unverändert, kein Tempo-Eingriff)
    win=int(.01*SR);e=np.array([np.abs(a[i:i+win]).max() if i+win<=len(a) else 0 for i in range(0,len(a),win)])
    th=max(400,e.max()*.04);on=np.where(e>th)[0]
    s=max(0,on[0]*win-int(.12*SR));t=min(len(a),(on[-1]+1)*win+int(.12*SR))
    return a[s:t],(on[0]*win-s)/SR,((on[-1]+1)*win-s)/SR
out=[];words=[];t=0.0;sent_start=[]
for i,k in enumerate(SEQ):
    f=f'neutral/{k}.flac';e=idx[f];a,so,se=trim(load(B+'/'+f))
    sent_start.append(t+so)
    toks=e['text'].split();tot=sum(len(x) for x in toks)+0.0;cur=t+so;span=se-so
    for x in toks:
        d=span*len(x)/tot;words.append({'w':x,'s':round(cur,3),'e':round(cur+d*.92,3)});cur+=d
    out.append(a);t+=len(a)/SR
    if i==3:
        g0=round(t+.35,3);g1=round(g0+15,3);pad=g1+.35-t
    else: pad=PA[i]
    out.append(np.zeros(int(pad*SR)));t+=pad
# FR: ' :' / ' ?' als eigenes Token an Vorwort hängen (Satztrennung + Untertitel)
W2=[]
for w in words:
    if w['w'] in (':','?','!') and W2: W2[-1]['w']+='\u00a0'+w['w'];W2[-1]['e']=w['e']
    else: W2.append(w)
v=np.clip(np.concatenate(out),-32767,32767).astype(np.int16)
import wave
wf=wave.open(O+'/voice_tight.wav','wb');wf.setnchannels(1);wf.setsampwidth(2);wf.setframerate(SR);wf.writeframes(v.tobytes());wf.close()
dur=round(len(v)/SR,3)
json.dump({'words':W2,'duration':dur,'gap':[g0,g1]},open(O+'/words.json','w'),ensure_ascii=False)
S=[];c=[]
for w in W2:
    c.append(w['w'])
    if re.search(r'[.?!:]$',w['w']):S.append(' '.join(c));c=[]
print(L,G,'dur',dur,'gap',g0,g1,'saetze',len(S))
