import json,subprocess,concurrent.futures as cf
L=json.load(open('/home/claude/hq/jahr/ledger.json'));s=json.load(open('/home/claude/voice/shas.json'))
B={'7925556':'de','8100147':'en','8382915':'es','8441257':'pt','8586907':'fr'}
J={}
for x in L.values():
    if x['t']<'2026-12-29T02' or x.get('draft'): continue
    c=x['n'].replace('stm_','');k=f"stm_{c}_{B[x['b']]}.mp4"
    if k in s: J.setdefault((c,B[x['b']]),x['t'])
def f(q):
    (c,l),t=q;k=f'stm_{c}_{l}.mp4'
    try: r=subprocess.run(['ffprobe','-v','error','-show_entries','format_tags=comment','-of','csv=p=0',f'https://raw.githubusercontent.com/Diyarmas/content-maschine/{s[k]}/{k}'],capture_output=True,text=True,timeout=60)
    except Exception as e: return (t,c,l,'?')
    return (t,c,l,'ok' if 'rand1' in r.stdout else 'OHNE' if r.returncode==0 else '?')
with cf.ThreadPoolExecutor(6) as p: R=list(p.map(f,sorted(J.items(),key=lambda a:a[1])))
json.dump(R,open('/home/claude/b16/randcheck.json','w'));import collections;print(len(R),collections.Counter(r[3] for r in R))
