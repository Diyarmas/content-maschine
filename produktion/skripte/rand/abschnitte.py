# abschnitte.py <clip> <lang> : echte Abschnittswechsel (Sekunden, mit Komma) fuer den Fortschrittsbalken; leer = unbekannt (dann in qk.sh von Hand angeben)
import json,sys,re,os
W='/home/claude/hq/w/'
def J(n):
    p=W+n+'.json';return json.load(open(p)) if os.path.exists(p) else None
def ab(c,l):
    f,_,v=c.partition('_')
    if f in('pruef4','runde') and (d:=J(c)): return [s['e'] for s in d['st']]                  # je Pruefung/Runde
    if f=='pick3w' and (d:=J(f'pick_{v}_{l}')): return [d['go'],d['q'],d['rv']]                 # merken | verfolgen | Frage | Loesung
    if f=='lebt3' and (d:=J(f'al{v}_{l}')): return [d['go'],d['ask'],d['sol']]
    if f=='zwei' and (d:=J(f'zwei_{v}_{l}')): return [r['z'] for r in d['r']]
    if c=='rubik' and (d:=J(f'rubik_{l}')): return d['S'][1:]
    if c=='winkel' and (d:=J(f'winkel_{l}')): return d['S'][1:]
    if f=='spirale' and (d:=J(f'{c}_{l}')): return [d['frage'],d['loes']]
    if c=='summe' and (d:=J(f'summe_{l}')): return [d['cd'],d['cde'],d['loes']]
    return []
if __name__=='__main__': print(','.join('%.2f'%x for x in ab(*sys.argv[1:3])))
