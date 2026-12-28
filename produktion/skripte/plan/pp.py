# pp.py <von> <bis> <clip> … : Plaetze suchen (platz.py) und gleich die Zeilen (ps.py) dazu
import subprocess,sys,json,ast
o=subprocess.run(['python3','platz.py']+sys.argv[1:],capture_output=True,text=True).stdout
for z in o.strip().split('\n'):
    if '{' not in z: print(z);continue
    c,d=z.split(' ',1);d=ast.literal_eval(d);print('##',c,d)
    print(subprocess.run(['python3','ps.py']+' / '.join(f'{c} {l} 2027-{t}' for l,t in d.items() if t).split(),capture_output=True,text=True).stdout)
