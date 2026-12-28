cd /home/claude/content-maschine/produktion
F=""; for n in blick_x flaschen_x goldfisch_x kaffee_mond kaffee_saft plus_x saug_x springt_baer springt_fuchs springt_huhn springt_hund springt_katze springt_panda pingu_baer pingu_ente pingu_frosch pingu_hase pingu_panda graben_x; do F="$F $(ls /home/claude/voice/out/stm_${n}_*.mp4)"; done
python3 skripte/qc/hoer.py $F
echo QC_FERTIG
