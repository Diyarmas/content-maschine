# upd.sh <clip…> : fertige Updates (Kalenderdaten bevorzugt, sonst lokale Texte)
cd /home/claude/hq/jahr; for c in "$@"; do (python3 rep_json.py $c; python3 rj.py $c 2>/dev/null) | awk '/\| id/{k=$1" "$2; s=(k in d); d[k]=1; if(!s)print; next} /FEHLT|VOR/{next} {if(!s)print}'; done
