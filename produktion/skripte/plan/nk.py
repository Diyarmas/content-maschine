# nk.py <clip>=<MM-TT>/<n|m|a> … : wie nn.py, aber nur die veraenderlichen Teile (Shas einmal, je Sprache: Zeit | 1. Kommentar | Text | Titel); tags = Hashtags
import sys
from post import info
Z={'n':('07:00','02:00','03:00','08:00','07:30'),'m':('12:00','07:00','12:00','13:00','12:00'),'a':('20:00','13:00','20:00','20:00','20:00')}
for x in sys.argv[1:]:
    c,q=x.split('=');d,s=q.split('/');a=None
    for l,t in zip(('de','en','es','pt','fr'),Z[s]):
        i=info(c,l,f'2027-{d}T{t}');h=i['videoThumbnailUrl'].split('/')[5],i['media'][0].split('/')[5]
        if h!=a: print('#',c,d,'TB',h[0],'V',h[1]);a=h
        g=i['youtubeData']['tags'];ht=[w[1:] for w in i['text'].split('\n\n')[-1].split()]
        n=''.join(p['network'][0] for p in i['providers'])
        print(l,t,'|',i['firstCommentText'],'|',i['text'].replace('\n','\\n'),'|',i['youtubeData']['title'],'' if g==ht else g,'' if n=='fiyt' else n)
