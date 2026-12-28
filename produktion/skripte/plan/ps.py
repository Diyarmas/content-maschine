# ps.py <clip> <lang> <Zeit> [id uuid] … : kompakte Zeile je Post (Medium | 1.K | Text | Titel | Tags), optional alte id/uuid davor
import sys;from post import info,LB
for g in ' '.join(sys.argv[1:]).split(' / '):
    a=g.split();c,l,t=a[:3];q=info(c,l,t);print(LB[l],t,*a[3:],'|',q['media'][0].split('content-maschine/')[1],'|',q['firstCommentText'],'|',q['text'].replace('\n\n',' // '),'|',q['youtubeData']['title'],'|',','.join(q['youtubeData']['tags']),'| TB',q.get('videoThumbnailUrl','FEHLT').replace('https://raw.githubusercontent.com/Diyarmas/content-maschine/',''))
