# alttext.py <von> <bis> <datum>:<clip>[:abStunde] … -> Zeilen fuer stille Posts mit neuer Datei stm_<clip>_<l>.mp4, bestehende Texte
import sys,json
import stummliste as s
S=json.load(open('/home/claude/voice/shas.json'))
for a in sys.argv[3:]:
    d,c,*h=a.split(':');h=h[0] if h else '00'
    for l,t,i,u,md in s.O[d]:
        if t[:2]<h or 'pick' in md: continue
        p=s.R[u];f=f'stm_{c}_{l}.mp4';x=p['text'].replace('#heuredesenigmes','#lheuredesenigmes').replace('\n\n',' // ');y=p['youtubeData']
        print(l,d+'T'+t,i,u,'|',S[f]+'/'+f,'|',p['firstCommentText'],'|',x,'|',y['title'],'|',','.join(y['tags']),'|',len(p['text']),'| own' if p['tiktokData'].get('commercialContentOwnBrand') else '')
