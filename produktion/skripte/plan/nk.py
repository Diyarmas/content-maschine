# nk.py <clip>=<MM-TT>/<n|m|a> … : wie nn.py, aber nur die veraenderlichen Teile (Shas einmal, je Sprache: Zeit | 1. Kommentar | Text | Titel); tags = Hashtags
import sys
from post import info
Z={'n':('07:00','02:00','03:00','08:00','07:30'),'m':('12:00','07:00','12:00','13:00','12:00'),'a':('20:00','13:00','20:00','20:00','20:00')}
import ast;PN={z.split(' ',1)[0]:ast.literal_eval(z.split(' ',1)[1]) for z in open('plan_neu.txt') if '{' in z}
for x in sys.argv[1:]: # ohne =…: Termine aus plan_neu.txt
    c,q=x.split('=') if '=' in x else (x,'');a=None
    if q: d,s=q.split('/');TE=[(l,f'2027-{d}T{t}') for l,t in zip(('de','en','es','pt','fr'),Z[s])]
    else: TE=[(l,'2027-'+PN[c][l]) for l in('de','en','es','pt','fr') if l in PN[c]]
    d=TE[0][1][5:10]
    for l,tt in TE:
        t=tt[11:] if tt[5:10]==d else tt[5:];i=info(c,l,tt);h=i['videoThumbnailUrl'].split('/')[5],i['media'][0].split('/')[5]
        if h!=a: print('#',c,d,'TB',h[0],'V',h[1]);a=h
        g=i['youtubeData']['tags'];ht=[w[1:] for w in i['text'].split('\n\n')[-1].split()]
        n=''.join(p['network'][0] for p in i['providers'])
        print(l,t,'|',i['firstCommentText'],'|',i['text'].replace('\n','\\n'),'|',i['youtubeData']['title'],'' if g==ht else g,'' if n=='fiyt' else n)
