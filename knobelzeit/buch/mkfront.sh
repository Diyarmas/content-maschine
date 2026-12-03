#!/bin/bash
# $1 lang  -> renders cover pdf to /tmp/cov_$1.pdf and front jpg
L=$1;P=${2:-118}
node /home/claude/bk/cover_lang.js color $P $L >/dev/null
W=$(python3 -c "print(round(170*2+round($P*0.0572,2)+6.4,2))")
NODE_PATH=$(npm root -g) node /home/claude/bk/rcover.js /home/claude/bk/out/cover_$L.html /tmp/cov_$L.pdf $W 250.4
pdftoppm -r 300 -png /tmp/cov_$L.pdf /tmp/covhi_$L
python3 -c "
from PIL import Image;im=Image.open('/tmp/covhi_$L-1.png');w=im.width;print(im.size)
fw=round((170+3.2)/ ($W) * w);im.crop((w-fw,0,w,im.height)).convert('RGB').save('/home/claude/content-maschine/knobelzeit/buch/bilder_neu/lang/$L/titel_front.jpg',quality=95)"
