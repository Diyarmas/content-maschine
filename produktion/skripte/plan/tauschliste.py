# tauschliste.py <altclip> <neuclip> : Daten fuer updateScheduledPost (gleicher Termin, neues Video + Text + Titelbild)
import json,sys;sys.path.insert(0,'/home/claude/content-maschine/produktion/hq3d')
from texte_var import XV
a,n=sys.argv[1:3];L=json.load(open('ledger.json'));B={'7925556':'de','8100147':'en','8382915':'es','8441257':'pt','8586907':'fr'};S=json.load(open('/home/claude/voice/shas.json'));C=json.load(open('cov.json'))
for u,v in sorted(L.items(),key=lambda x:x[1]['t']):
    if str(v['n']).replace('stm_','')==a and v['t']>'2026-12-29T15':
        l=B[str(v['b'])];t=XV[n][l];print(v['b'],v['t'][:16],v['id'],u,v['net'],'TB',C.get(f'tb_{n}_{l}.jpg','?')[:40],'MP4',S.get(f'stm_{n}_{l}.mp4','?'),'|',' | '.join(t[:3]),'|',t[3])
