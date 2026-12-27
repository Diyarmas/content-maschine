# klang.py <clip> <lang> <mp4> : eigene Schnitt-Effekte (effekte.py) an passenden, sichtbaren Momenten dazumischen (Diyar 27.12.). Bild bleibt unangetastet, Stimme behaelt Vorrang, Effekt verraet nie vorab die Loesung. Laeuft nie doppelt (Marke album=klang1).
import sys,json,os,subprocess,numpy as np
from effekte import fx,SR
W='/home/claude/hq/w/'
# (Effekt, Zeit, Lautstaerke, Ausrichtung: 'a'=Einsatz bei t, 'e'=Ende bei t)
def plan(c,l):
    f,_,v=c.partition('_');P=[]
    J=lambda n:json.load(open(W+n+'.json')) if os.path.exists(W+n+'.json') else None
    if f in('pruef4','runde') and (d:=J(c)):
        wechsel=['glitch','woosh','papier','woosh','papier','woosh'];spann=['ticktack','riser','aufbau'];k=0
        for i,s in enumerate(d['st']):
            if i: P.append((wechsel[(i-1)%6],s['s'],dict(glitch=.17,papier=.36).get(wechsel[(i-1)%6],.30),'a'))
            if 'p' in s: P+=[('klick',s['p'],.42,'a'),('nachricht',s['p']+.35,.13,'a')]           # Emoji-Knopf gedrueckt, Nachricht erscheint
            if 'r' in s: n=spann[(k+(sum(map(ord,v))))%3];P+=[(f"riser{max(.8,s['r']-s['c']):.2f}" if n=='riser' else n,s['r']-.02,.15,'e'),('schlag',s['r'],.26,'a')];k+=1 # Spannung bis zur Aufloesung, dann Akzent
        P.append(('magie',d['se']+.15,.17,'a'))
    elif f=='pick3w' and (d:=J(f'pick_{v}_{l}')): P=[('kamera',d['q'],.24,'a'),(f"riser{d['rv']-d['cd'][-1]+.75:.2f}",d['rv']-.02,.14,'e'),('schlag',d['rv'],.24,'a'),('magie',d['rv']+.25,.13,'a')] # Standbild nach dem Mischen | Aufdecken
    elif f=='lebt3' and (d:=J(f'al{v}_{l}')): P=[('ticktack',d['sol']-.05,.15,'e'),('kamera',d['zoom'],.26,'a'),('magie',d['zoom']+.55,.12,'a')]
    elif f=='zwei' and (d:=J(f'zwei_{v}_{l}')): P=[('woosh',r['a'],.18,'a') for r in d['r'][1:]]+[('ding',r['e'],.12,'a') for r in d['r']]
    elif f=='wandelflagge' and v!='a' and (d:=J('wandel3'+dict(a='h2',b='h3',c='h1',b1='h3k',b2='h1k',d1='h2k',d2='h3k',d3='h1k',d4='h2k',d5='h3k',d6='h1k')[v])): P=[x for r in d['r'] for x in ((f'riser1.10',r['s']-.02,.12,'e'),('woosh',r['s'],.26,'a'),('schlag',r['s']+.5,.24,'a'),('papier',r['s']+1.35,.34,'a'),('papier',r['s']+1.77,.34,'a'),('magie',r['s']+2.1,.15,'a'),*[('klick',r['s']+2.5+.16*i,.16,'a') for i in range(5)])] # Lichtkreis, zwei Karten, Verwandlung, 5 Schritte
    elif c=='winkel' and (d:=J(f'winkel_{l}')): P=[('klick',d['p1'],.3,'a'),('klick',d['p2'],.3,'a'),('papier',d['S'][3],.2,'a'),('metall',d['auf'],.12,'a'),('magie',d['p2']+.3,.12,'a')]
    return P
def misch(c,l,f):
    P=plan(c,l)
    if not P: print('klang: kein Plan',c,l);return 0
    q=subprocess.run(['ffprobe','-v','error','-show_entries','format_tags=album','-of','csv=p=0',f],capture_output=True,text=True).stdout
    if 'klang1' in q: return 1
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).astype(float);N=len(x);e=np.zeros(N)
    for n,t,g,w in P:
        y=fx(n)*g;i=int(t*SR)-(len(y) if w=='e' else 0)
        if i<0: y=y[-i:];i=0
        y=y[:max(0,N-i)];e[i:i+len(y)]+=y
    # Vorrang der vorhandenen Spur (Stimme): je lauter sie gerade ist, desto leiser der Effekt (bis -9 dB)
    m=x.mean(1);h=2205;v=np.sqrt(np.convolve(m**2,np.ones(h)/h,'same'));k=np.convolve(1-.65*np.clip((v-.05)/.09,0,1),np.ones(h)/h,'same');e*=k
    y=x+e[:,None];sp=v>.09;ab=20*np.log10(np.sqrt((m[sp]**2).mean())/(np.sqrt((e[sp]**2).mean())+1e-9)) if sp.any() else 99
    p=subprocess.run(['ffmpeg','-v','error','-y','-i',f,'-f','f32le','-ar',str(SR),'-ac','2','-i','-','-map','0:v','-map','1:a','-c:v','copy','-af','alimiter=limit=0.84:level=false:attack=3:release=60','-c:a','aac','-b:a','192k','-metadata','album=klang1','-movflags','+faststart',f+'.k.mp4'],input=y.astype('<f4').tobytes());assert p.returncode==0
    os.replace(f+'.k.mp4',f);print(f'klang {c} {l}: {len(P)} Effekte, Stimme {ab:.0f} dB ueber Effekt | '+' '.join(f'{n}@{t:.1f}' for n,t,_,_ in P));return 1
if __name__=='__main__': misch(*sys.argv[1:4])
