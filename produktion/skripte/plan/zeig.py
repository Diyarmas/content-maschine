# zeig.py <sprachen> <von> <bis> : Tagesplan aus ledger.json
import json,datetime,sys
E=json.load(open('/home/claude/hq/jahr/ledger.json'));E=list(E.values()) if isinstance(E,dict) else E
F=[]
for e in E: F+= e if isinstance(e,list) else [e]
B={'7925556':'de','8100147':'en','8382915':'es','8441257':'pt','8586907':'fr'}
F=[e for e in F if isinstance(e,dict) and 't' in e]
a,b=map(datetime.date.fromisoformat,sys.argv[2:4])
for l in sys.argv[1].split(','):
  print('==',l)
  while_=a
  while while_<=b:
    D=while_.isoformat();while_+=datetime.timedelta(1)
    print(D[5:],' '.join(f"{e['t'][11:13]}:{e['n']}{'*' if e.get('draft') else ''}{'' if e.get('net','fity')=='fity' else '('+str(e['net'])+')'}" for e in sorted([e for e in F if B.get(str(e['b']))==l and e['t'][:10]==D],key=lambda e:e['t'])))
