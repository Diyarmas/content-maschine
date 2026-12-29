# swbild.sh <satz> <sprache> : alle Dinge eines stoppwas-Satzes als Bogen /tmp/hx/k/B_<satz>_<l>.jpg
cd /home/claude/content-maschine/produktion/hq3d; v=$1; l=$2
T=$(python3 -c "
import json;J=json.load(open('/home/claude/hq/w/stoppwas_$v.json'));s=J['s'];print(' '.join(f'{(s.index(n)*5+3)/30:.3f}' for n in range(max(s)+1)))")
rm -f /tmp/hx/k/b_*; timeout 250 node /home/claude/b16/still.mjs "nachbau/stoppwas.html?v=$v&l=$l" /tmp/hx/k/b $T 2>&1 | grep -v 404
python3 - $v $l <<'P'
import sys,glob
from PIL import Image
F=sorted(glob.glob('/tmp/hx/k/b_*.jpg'),key=lambda f:int(f.split('_')[-1][:-4]));B=Image.new('RGB',(7*280,2*420))
for k,f in enumerate(F): B.paste(Image.open(f).convert('RGB').resize((280,498)).crop((0,20,280,440)),(k%7*280,k//7*420))
B.save(f'/tmp/hx/k/B_{sys.argv[1]}_{sys.argv[2]}.jpg')
P
