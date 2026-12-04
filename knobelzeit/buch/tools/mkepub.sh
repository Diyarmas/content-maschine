#!/bin/bash
L=$1;N=$2
W=/tmp/epub_$L; rm -rf $W; mkdir -p $W/x; cd $W/x && unzip -q /home/claude/bk/kindle_neu/${N}_Kindle_v2.epub
pdftoppm -r 150 -jpeg -jpegopt quality=88 /home/claude/bk_$L/out/book_$L.pdf $W/p
python3 - <<P
import glob
from PIL import Image
for f in sorted(glob.glob('$W/p-*.jpg')):
    n=int(f.split('-')[-1].split('.')[0])
    Image.open(f).convert('RGB').resize((1000,1435),Image.LANCZOS).save("$W/x/OEBPS/img/p%03d.jpg"%n,quality=60)
P
cd $W/x && rm -f /home/claude/bk/kindle_neu/${N}_Kindle_v3.epub && zip -q -X0 /home/claude/bk/kindle_neu/${N}_Kindle_v3.epub mimetype && zip -q -Xr9D /home/claude/bk/kindle_neu/${N}_Kindle_v3.epub META-INF OEBPS
echo "$L ok $(ls -la /home/claude/bk/kindle_neu/${N}_Kindle_v3.epub | awk '{print $5}')"
