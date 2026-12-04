#!/bin/bash
export NODE_PATH=$(npm root -g)
for l in "$@"; do
 node /home/claude/bk_$l/build.js > /home/claude/bk_$l/out/build.log 2>&1
 node /home/claude/bk/render_lang.js /home/claude/bk_$l/out/book.html /home/claude/bk_$l/out/book_$l.pdf /home/claude/bk/bilder_neu $l > /home/claude/bk_$l/out/render.log 2>&1
 echo "$l $(pdfinfo /home/claude/bk_$l/out/book_$l.pdf 2>/dev/null | grep Pages)" >> /home/claude/rb.log
done
touch /home/claude/rb.done
