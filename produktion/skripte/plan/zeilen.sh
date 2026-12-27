# zeilen.sh <clip> <datum> <M|N|A|E> : Post-Zeilen aller 5 Sprachen (ohne Upload)
declare -A R=([M]="07:00 02:00 03:00 08:00 07:30" [N]="12:00 07:00 12:00 13:00 12:00" [A]="17:00 19:00 17:00 17:30 17:00" [E]="21:00 13:00 21:00 21:00 21:00")
set -- $1 $2 ${R[$3]}; c=$1;d=$2;shift 2; for l in de en es pt fr; do python3 ps.py $c $l ${d}T$1; shift; done
