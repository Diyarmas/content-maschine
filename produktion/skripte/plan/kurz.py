# kurz.py: druckt pf.mjs-Zeilen kompakt (nur Veraenderliches)
import sys,json
for z in sys.stdin:
    if 'FEHLT' in z: print(z.strip());continue
    b,d,j=z.split(' ',2);x=json.loads(j);print(b,d[:16],'|',x['media'][0].split('maschine/')[1],'|',x['firstCommentText'],'|',x['text'].replace('\n\n',' // '),'|',x['youtubeData']['title'],'|',','.join(x['youtubeData']['tags']))
