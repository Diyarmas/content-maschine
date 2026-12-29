#!/usr/bin/env python3
"""Wochenschau: Bildstreifen aller geplanten Videos einer Woche.
python3 wochenschau.py <von> <bis> <getScheduledPosts-Datei>...   -> /home/claude/woche/bogen_<l>_<n>.jpg + liste.txt
Je Video 7 Bilder: 0,3 s | 1,5 s | 25 % | 45 % | 65 % | 85 % | Ende. Video wird danach geloescht (Platz)."""
import json,sys,os,subprocess as sp
from concurrent.futures import ThreadPoolExecutor
B={'7925556':'de','8100147':'en','8382915':'es','8441257':'pt','8586907':'fr'}
von,bis,*fs=sys.argv[1:];O='/home/claude/woche/';P={}
for f in fs:
    for p in json.load(open(f))['data']:
        t=p['publicationDate']['dateTime']
        if von<=t[:10]<=bis and not p['draft']: P.setdefault(B[p['media'][0].split('/')[-1].split('-')[0]],[]).append(p)
def eins(a):
    l,i,p=a;v=f'{O}{l}_{i:02d}.mp4';j=v[:-4]+'.jpg'
    if os.path.exists(j): return j
    sp.run(['curl','-s','-o',v,p['media'][0]],check=False)
    try:d=float(sp.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',v],capture_output=True,text=True).stdout)
    except ValueError: return None
    T=[.3,1.5,d*.25,d*.45,d*.65,d*.85,d-.4];k=[]
    for n,t in enumerate(T):
        q=f'{v[:-4]}_{n}.png';sp.run(['ffmpeg','-v','error','-y','-ss',f'{t:.2f}','-i',v,'-frames:v','1','-vf','scale=150:267:force_original_aspect_ratio=decrease,pad=150:267:(ow-iw)/2:(oh-ih)/2',q]);k.append(q)
    e=[x for x in k if os.path.exists(x)]
    sp.run(['ffmpeg','-v','error','-y']+sum((['-i',x] for x in e),[])+['-filter_complex',f"hstack={len(e)}",j])
    for x in e+[v]: os.path.exists(x) and os.remove(x)
    p['_d']=d;return j
L=open(O+'liste.txt','w')
for l,ps in P.items():
    ps.sort(key=lambda p:p['publicationDate']['dateTime'])
    J=[(l,i,p) for i,p in enumerate(ps) if not (len(p['providers'])==1 and any(q['publicationDate']['dateTime']==p['publicationDate']['dateTime'] and q is not p for q in ps))]
    with ThreadPoolExecutor(2) as T: R=list(T.map(eins,J))
    ok=[(a,r) for a,r in zip(J,R) if r]
    for s in range(0,len(ok),12):
        t=ok[s:s+12];o=f'{O}bogen_{l}_{s//12}.jpg'
        fl=[]
        for a,r in t: fl+=['-i',r]
        n=len(t);z=''.join(f'[{x}]scale=1050:267[v{x}];' for x in range(n));pairs=n+n%2
        if n%2: z+=f'color=c=black:s=1050x267:d=1[v{n}];'
        z+=''.join(f'[v{2*x}][v{2*x+1}]hstack[r{x}];' for x in range(pairs//2))
        z+=(''.join(f'[r{x}]' for x in range(pairs//2))+f'vstack={pairs//2}[o]') if pairs>2 else '[r0]null[o]'
        sp.run(['ffmpeg','-v','error','-y']+fl+['-filter_complex',z,'-map','[o]','-frames:v','1',o])
        print(o)
        for x,(a,r) in enumerate(t):
            p=a[2];L.write(f"{os.path.basename(o)} {x//2+1}{'LR'[x%2]} {p['publicationDate']['dateTime'][5:16]} {p['id']} {p.get('_d',0):.1f}s {(p.get('youtubeData') or p.get('tiktokData') or {}).get('title')}\n")
