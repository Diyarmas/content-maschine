# nn.py <clip>=<MM-TT>/<Slot n|m|a|h> … : neu.py mit Standardzeiten (n=Nacht/frueh, m=Mittag, a=Abend) 2027
import sys,subprocess
Z={'n':('07:00','02:00','03:00','08:00','07:30'),'m':('12:00','07:00','12:00','13:00','12:00'),'a':('20:00','13:00','20:00','20:00','20:00')}
for x in sys.argv[1:]:
    c,q=x.split('=');d,s=q.split('/');print('#',c,d);print(subprocess.run(['python3','neu.py',c]+[f'2027-{d}T{t}' for t in Z[s]],capture_output=True,text=True).stdout.strip())
