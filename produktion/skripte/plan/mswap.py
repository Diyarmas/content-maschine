# mswap.py <altprefix> "<datum> <lang> <neu> [text]" … : kompakte Update-Daten, eine Zeile je Post
import json,sys,subprocess as sp
a=sys.argv[1]
for z in sys.argv[2:]:
    d,l,m,*t=z.split();o=sp.run(['python3','swapinfo.py',a,d,l,m,(t or[m])[0]],capture_output=True,text=True).stdout.split('\n')
    print(o[0]);print(json.dumps(json.loads(o[1]),ensure_ascii=False,separators=(',',':')) if len(o)>1 and o[1] else 'NIX')
