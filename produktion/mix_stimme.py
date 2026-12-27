#!/usr/bin/env python3
"""Legt Bibliotheks-Stimme auf fertige Fabrik-Videos (Bild wird kopiert, Musik geduckt, -14 LUFS).
python3 mix_stimme.py <format> <variante> [<format> <variante> …] -> /home/claude/voice/out/stm_<f>_<v>_<l>.mp4 ; --test nutzt Ersatzclips aus neutral/"""
import sys,os,json,subprocess,numpy as np
H=os.path.dirname(os.path.abspath(__file__));SR=44100;OUT='/home/claude/voice/out/';os.makedirs(OUT,exist_ok=True);TEST='--test' in sys.argv;A=[a for a in sys.argv[1:] if not a.startswith('--')]
TSV={tuple(l.split('\t')[:2]):l.split('\t')[2] for l in open(H+'/hq3d/fabrik.tsv')}
if os.path.exists(H+'/hq3d/marke.tsv'): TSV.update({tuple(l.split('\t')[:2]):l.split('\t')[2].strip() for l in open(H+'/hq3d/marke.tsv')})
def rd(p,ch=1): return np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-i',p,'-ac',str(ch),'-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,ch).copy()
def env(x,w=441): n=len(x)//w;return np.sqrt((x[:n*w].reshape(n,w)**2).mean(1)+1e-12)
def lev(x): e=env(x);v=e[e>e.max()*.2];return x*(.16/np.sqrt((v**2).mean()))
def clip(l,k,i=0):
    if TEST: p=f'{H}/stimmen_bib/{l}/neutral/countdown_3_2_1.flac'
    else: p=f'{H}/stimmen_bib/{l}/serie/{k}.flac'
    return lev(rd(p)[:,0])
ZT=json.load(open(H+'/stimmen_zeiten.json'));KEY=lambda f,v: v if f=='brett' else f'{f}_{v}' if f'{f}_{v}' in ZT else f
def plan(f,v,D):
    if KEY(f,v) in ZT: return [tuple(t) if isinstance(t,list) else (f'b_{KEY(f,v)}_{i}',t) for i,t in enumerate(ZT[KEY(f,v)])]
    n=sum(map(ord,v));hk=lambda c:([f+'_0']+[f'{f}_h_{i}' for i in range(c)])[n%(c+1)]
    if f=='schnitt': return [(hk(2),.1),('schnitt_1',20.5),('schnitt_2',31.7)]
    if f=='murmel': return [(hk(1),.15),('murmel_1',D*.44)]
    if f=='flaeche': return [(f'flaeche_{v}_0',.1),('flaeche_1',D*.62),('flaeche_2',D-3.7)]
    if f in('schulte','streu'): return [('schulte_0',.05),('schulte_1',15.2),('schulte_2',26.1)]
    if f=='ringe': return [('schulte_0',.05),('schulte_1',62.),('schulte_2',91.1)]
    if f=='seil' and v in('t5','t6'): return [('seil_lv_0',.1),('seil_lv_1',D-3.0)] # Versoehnungs-Ende
    if f=='seil':
        t=json.load(open('/home/claude/voice/seil_eins.json')).get(v);return [(hk(1),.1)]+([('seil_1',t)] if t and 3<t<D-6 else [])+[('seil_2',D-3.2)]
    if f in('duell','turm'): return [(hk(1),.1),(f+'_1',D*.6),(f+'_2',D-2.7)]
    if f=='tank': return [(hk(1),.1),('tank_1',10.),('tank_2',D-2.6)]
    if f=='spender': return [('spender_0',.1),('spender_1',D*.42),('spender_2',D-2.4)]
    if f=='haus': return [('haus_'+v.replace('_n','').rstrip('0123456789')+'_0',.05)]
    if f in('sort','robo','farbe'): return [(f+'_0',.1),(f+'_1',D-2.3)]
    if f=='pixel': return [('pixel_0',.1)]
    raise SystemExit('kein Plan '+f)
for f,v in zip(A[::2],A[1::2]):
    for l in ('de','en','es','pt','fr'):
        o=f'{OUT}stm_{f}_{v}_{l}.mp4'
        if os.path.exists(o): continue
        u=f'{OUT}q_{f}_{v}_{l}.mp4';lok=f'/home/claude/b16/out/neu_{f}_{v}_{l}.mp4'
        if os.path.exists(lok): subprocess.run(['cp',lok,u],check=True)
        elif (f,v) not in TSV: print('FEHLT Medium',f,v,l);continue
        else: subprocess.run(['curl','-sfL','-o',u,f"https://raw.githubusercontent.com/Diyarmas/content-maschine/{TSV[(f,v)]}/neu_{f}_{v}_{l}.mp4"],check=True)
        m=rd(u,2);D=len(m)/SR;vo=np.zeros(len(m),np.float32);log=[];le=0
        for k,t in (ZT.get(f'{f}_{v}_{l}') or plan(f,v,D)):
            c=clip(l,k);t0=t;t=max(t,le+.12);t=min(t,D-len(c)/SR-.05);(t<t0-.25 or t>t0+.8) and print('  ACHTUNG',f,v,l,k,'geplant',round(t0,1),'ist',round(t,1));assert t>=0 and t>=le-.01,(f,v,l,k,t,le,D);i=int(t*SR);vo[i:i+len(c)]+=c[:len(vo)-i];le=t+len(c)/SR;log.append((k,round(t,1),round(le,1)))
        g=(env(vo)>.01).astype(np.float32);g=np.maximum.reduce([np.roll(np.pad(g,40),-k)[40:-40] for k in range(0,26,2)]+[np.roll(np.pad(g,40),k)[40:-40] for k in range(2,14,2)]);e=np.repeat(np.convolve(g,np.ones(14)/14,'same'),441);e=np.pad(e,(0,len(m)-len(e)),mode='edge') if len(e)<len(m) else e[:len(m)]
        r=np.sqrt((m**2).mean())+1e-6;m*=min(1,.075/r);x=m*(1-.80*np.clip(e,0,1))[:,None]+vo[:,None]*1.0;mm=m.mean(1)*(1-.80*np.clip(e,0,1));SN=[(k,round(20*np.log10((np.sqrt((vo[int(t*SR):int((t+.5)*SR)]**2).mean())+1e-6)/(np.sqrt((mm[int(t*SR):int((t+.5)*SR)]**2).mean())+1e-6)))) for k,t,_ in log];print('  STIMME/MUSIK dB',f,v,l,SN) if min(q for _,q in SN)<9 else None;p=f'/tmp/mx{os.getpid()}.f32';x.astype(np.float32).tofile(p)
        q=subprocess.run(['ffmpeg','-nostdin','-f','f32le','-ar',str(SR),'-ac','2','-i',p,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr;I=float([z for z in q.splitlines() if 'I:' in z][-1].split()[1])
        subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',u,'-f','f32le','-ar',str(SR),'-ac','2','-i',p,'-map','0:v','-map','1:a','-c:v','copy','-af',f'volume={-14-I:.2f}dB,alimiter=limit=0.84:level=0','-c:a','aac','-b:a','192k','-movflags','+faststart',o+'.halb.mp4'],check=True);os.replace(o+'.halb.mp4',o);os.unlink(u);os.unlink(p)
        print(f,v,l,round(D,1),'LUFS vorher',I,log,flush=True)
