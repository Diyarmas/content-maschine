import json,subprocess as sp,os,concurrent.futures as cf
S=json.load(open('/home/claude/hq/jahr/sha.json'));B='https://raw.githubusercontent.com/Diyarmas/content-maschine/'
C="mord_1 schlaf_1 gaenge_1 angebot_1 socken_1 pfeil_1 schneider_1 klein_1 seile_1 streifen_1 gold_1 knast_1 juenger_1 ampel_1 haken_1 tabletten_1 schlange_1 tueren_1 buero_1 tennis_1 rubik_1 ssp_1 knast_2 nadel_1 pfeil_2 haken_2 ssp_2 tennis_2 ampel_2 streifen_2 ampel_3 knast_3 pfeil_3 ssp_3 pfeil_4 knast_4".split()
def f(a):
    c,l=a;o=f'/home/claude/b16/ton/{c}_{l}.m4a'
    if os.path.exists(o) and os.path.getsize(o)>3000: return ''
    s=S[c][0];n=S[c][1].replace('{l}',l);t=f'/tmp/hx/ton_{c}_{l}.mp4'
    r=sp.run(['curl','-sfL','-o',t,B+s+'/'+n])
    if r.returncode: return f'FEHLT {c} {l}'
    r=sp.run(['ffmpeg','-nostdin','-v','error','-y','-i',t,'-vn','-c:a','copy',o]);os.remove(t);return '' if r.returncode==0 else f'TON {c} {l}'
with cf.ThreadPoolExecutor(5) as p: print([x for x in p.map(f,[(c,l) for c in C for l in ('de','en','es','pt','fr')]) if x])
