// welches Tonskript + welcher Dateiname zu Format/Variante gehoert ("-" = Ton liegt fertig bereit)
const M={schnitt:['schnitt_audio.py','sc_'],flaeche:['flaeche_audio.py','fl_'],turm:['turm_audio.py','tu_'],pixel:['pixel_audio.py','px_'],dj:['dj_audio.py','dj_'],tank:['tank_audio.py','tank_'],duell:['duell_audio.py','duell_'],farbe:['farbe_audio.py','fa_'],haus:['haus_audio.py','ha_'],spender:['spender_audio.py','sp_'],murmel:['murmel_audio.py','mu_'],seil:['seil_audio.py','se_']};
export const ton=(f,v)=>f==='raum'?`raum_audio.py ra_${v}_de`:M[f]?`${M[f][0]} ${M[f][1]}${v}`:'- -';
