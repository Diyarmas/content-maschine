#!/bin/bash
export NODE_PATH=$(npm root -g)
for L in en es pt; do
 gs -q -dBATCH -dNOPAUSE -dSAFER -sDEVICE=pdfwrite -dNoOutputFonts -dPDFSETTINGS=/prepress -sOutputFile=/home/claude/bk_$L/out/manu_$L.pdf /home/claude/bk_$L/out/book_$L.pdf
 node /home/claude/bk/cover_lang.js color 118 $L >/dev/null
 W=$(python3 -c "print(round(170*2+round(118*0.0572,2)+6.4,2))")
 node /home/claude/bk/rcover.js /home/claude/bk/out/cover_$L.html /tmp/cov_$L.pdf $W 250.4
 gs -q -dBATCH -dNOPAUSE -dSAFER -sDEVICE=pdfwrite -dNoOutputFonts -dPDFSETTINGS=/prepress -sOutputFile=/home/claude/bk_$L/out/cover_$L.pdf /tmp/cov_$L.pdf
 echo "$L done $(ls -la /home/claude/bk_$L/out/manu_$L.pdf | awk '{print $5}')" >> /home/claude/rb2.log
done
touch /home/claude/rb2.done
