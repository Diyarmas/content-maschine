# logn.py : kurze Form fuer logc: logn.py <datum> <clip> <id uuid>x5 in Reihenfolge de en es fr pt; Zeiten 17:00 (A-Platz) bzw. als 1. Argument z. B. T=07:00,02:00,03:00,07:30,08:00
import sys,subprocess
a=sys.argv[1:];T=['17:00']*5
if a[0].startswith('T='): T=a.pop(0)[2:].split(',')
for g in ' '.join(a).split(' / '):
    q=g.split();d,c=q[:2];r=q[2:];o=[]
    ls=['de','en','es','fr','pt'] if len(r)==10 else ['en','es','fr','pt']
    for i,l in enumerate(ls): o+=[l,T[['de','en','es','fr','pt'].index(l)],r[2*i],r[2*i+1]]
    print(subprocess.run(['python3','logc.py',d,c]+o,capture_output=True,text=True).stdout.strip().split('\n')[-1])
