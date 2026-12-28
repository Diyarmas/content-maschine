# weiter.sh : alle Renderketten nach einem Neustart wieder anwerfen (jede ueberspringt Fertiges)
cd /home/claude/b16
s(){ nohup setsid bash "$@" >> /home/claude/b16/weiter.log 2>&1 < /dev/null & }
pgrep -f "b16/kette_m.sh" >/dev/null || s /home/claude/b16/kette_m.sh
#PAUSE pgrep -f "b16/kette.sh" >/dev/null || s /home/claude/b16/kette.sh
#SPAETER pgrep -f "b16/kette6.sh" >/dev/null || s /home/claude/b16/kette6.sh
pgrep -f "b16/kette7.sh" >/dev/null || s /home/claude/b16/kette7.sh
pgrep -f "b16/lebt3.sh" >/dev/null || s /home/claude/b16/lebt3.sh planet8 pilz1 monster7 falter6 monster9 kater8 pilz5 planet0 monster5
pgrep -f "b16/kette10.sh" >/dev/null || s /home/claude/b16/kette10.sh
pgrep -f "b16/kette11.sh" >/dev/null || s /home/claude/b16/kette11.sh
pgrep -f "b16/zwei.sh" >/dev/null || s /home/claude/b16/zwei.sh k9 k10 k11 k12 k13 k14 k15 k16 k17 k18 k19 k20
pgrep -f "b16/kette12.sh" >/dev/null || s /home/claude/b16/kette12.sh
pgrep -f "b16/kette13.sh" >/dev/null || s /home/claude/b16/kette13.sh
pgrep -f "b16/kette14.sh" >/dev/null || s /home/claude/b16/kette14.sh
pgrep -f "b16/kette15.sh" >/dev/null || s /home/claude/b16/kette15.sh
pgrep -f "b16/kette16.sh" >/dev/null || s /home/claude/b16/kette16.sh
pgrep -f "b16/rakete.sh" >/dev/null || s /home/claude/b16/rakete.sh
pgrep -f "b16/kette28.sh" >/dev/null || s /home/claude/b16/kette28.sh
#FERTIG pgrep -f "voice/april.sh" >/dev/null || s /home/claude/voice/april.sh
#FERTIG pgrep -f "voice/vorrat.sh" >/dev/null || s /home/claude/voice/vorrat.sh
[ -f /home/claude/show/Brandts_Raetselshow_Folge1.mp4 ] || (nohup bash /home/claude/content-maschine/produktion/hq3d/show/f1render.sh >/dev/null 2>&1 &)
#EINGEPLANT pgrep -f "b16/finger.sh" >/dev/null || (ls /home/claude/voice/out/stm_finger_b_fr.mp4 >/dev/null 2>&1 || grep -q "^b fertig" /home/claude/b16/finger_ok.txt 2>/dev/null) || s /home/claude/b16/finger.sh b
pgrep -f "b16/kette_da.sh" >/dev/null || s /home/claude/b16/kette_da.sh
pgrep -f "b16/repar.sh" >/dev/null || nohup setsid nice -n 12 bash /home/claude/b16/repar.sh >> /tmp/hx/repar.log 2>&1 < /dev/null &
#EINGEPLANT pgrep -f "b16/gedanke.sh" >/dev/null || s /home/claude/b16/gedanke.sh
#SPAETER pgrep -f "b16/oben_neu.sh" >/dev/null || s /home/claude/b16/oben_neu.sh
#SPAETER pgrep -f "b16/donut_neu.sh" >/dev/null || s /home/claude/b16/donut_neu.sh x ar al
pgrep -f "b16/qc_auto.sh" >/dev/null || s /home/claude/b16/qc_auto.sh
