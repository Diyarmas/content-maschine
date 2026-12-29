# kette28.sh : arbeitet /home/claude/b16/liste28.txt der Reihe nach ab (Zeilen anhaengen genuegt)
exec 9>/tmp/k28.lock; flock -n 9 || exit
while ! grep -q "^ac ok" /home/claude/b16/pruef4_ok.txt; do sleep 60; done # 5 Pruefungen zuerst (Top-Format), Rubik/Winkel danach
while :; do n=$(grep -vxFf <(sed 's/ ok$//' /home/claude/b16/vor28_ok.txt) /home/claude/b16/liste28.txt | head -1); [ -z "$n" ] && { sleep 15; continue; }; bash /home/claude/b16/vor28.sh $n; done
