# auf.sh <branch> <ordner> <muster_{l}.mp4…> : 5 Sprachen hochladen, pruefen, shas/sha eintragen, lokal loeschen
B=$1; D=$2; shift 2; F=(); for m in "$@"; do for l in de en es pt fr; do f=${m//\{l\}/$l}; [ -f $D/$f ] || continue; ln -f $D/$f /home/claude/laden/p/$f; F+=(/home/claude/laden/p/$f); done; done
S=$(bash /home/claude/laden/hoch.sh $B "${F[@]}" 2>&1 | tail -1); echo $S; python3 - $S $D "$@" <<'P'
import json,sys,os,urllib.request as u
S,D=sys.argv[1:3];p='/home/claude/voice/shas.json';s=json.load(open(p));q='/home/claude/hq/jahr/sha.json';d=json.load(open(q))
for m in sys.argv[3:]:
    ok=0
    for l in('de','en','es','pt','fr'):
        f=m.replace("{l}",l);
        if not os.path.exists(f"{D}/{f}"): continue
        r=u.urlopen(u.Request(f'https://raw.githubusercontent.com/Diyarmas/content-maschine/{S}/{f}',method='HEAD'));a=f'{D}/{f}'
        if int(r.headers['Content-Length'])==os.path.getsize(a): s[f]=S;ok+=1;os.remove(a);os.remove('/home/claude/laden/p/'+f)
    for k,v in d.items():
        if v[1]==m: v[0]=S
    print(m,ok,'von 5 ok')
json.dump(s,open(p,'w'));json.dump(d,open(q,'w'))
P
