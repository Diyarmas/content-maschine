# figur_plan.py <taucht|starr> <v> <zielfeld A1..D5> <seed> : Ereignisse je Figur (20 Felder), prueft Eindeutigkeit -> /home/claude/hq/w/<art>_<v>.json  (27.12., eigene Formate mit den 3D-Figuren)
import numpy as np,json,sys
W='/home/claude/hq/w/';CD=[9.6,10.4,11.2];SOL=12.0;END=14.6
def blind(w):  # Figuren, deren Blinzeln man nicht sieht (Sonnenbrille …)
    from PIL import Image,ImageChops;import os;D=os.path.dirname(os.path.abspath(__file__))+f'/p3/{w}/';o=[]
    for i in range(10):
        if not os.path.exists(D+f'b{i}.png'): o.append(i);continue
        a,b=[Image.open(D+f'{q}{i}.png').convert('RGBA').resize((236,220)) for q in 'ib'];n=[Image.alpha_composite(Image.new('RGBA',a.size,(255,240,220,255)),x).convert('L') for x in(a,b)]
        if sum(ImageChops.difference(*n).histogram()[45:])<260: o.append(i)
    return o
def plan(art,v,feld,seed):
    aus=blind(v.rstrip('0123456789')) if art=='starr' else [];assert len(aus)<5,(v,aus)
    if aus: print('  ohne Figur',v,aus)
    z='ABCD'.index(feld[0])+4*(int(feld[1])-1);r=np.random.default_rng(seed);fig=[]
    for c in range(20):
        while 1:
            f=int(r.integers(10))
            if f in aus: continue
            if not((c%4 and fig[c-1]==f) or (c>3 and fig[c-4]==f)) : break
        fig.append(f)
    E=[]
    for c in range(20):
        e=[]
        if art=='taucht':  # [runter, wieder hoch, Tiefe] Tiefe 1 = ganz weg, .55 = nur halb (Koeder)
            while 1:
                e=[];t=r.uniform(.5,3.0)
                while t<SOL-1.0:
                    d=.55 if c==z else (1. if r.random()<.66 else .55);h=r.uniform(.55,1.15);e.append([round(t,3),round(t+h,3),d]);t+=h+r.uniform(1.25,2.5)
                g=[a for a,b,d in e if d==1.]
                if c==z and len(e)>=3 or c!=z and len(g)>=2 and g[0]<4.6 and max(np.diff([0]+g+[SOL]))<6: break
        else:  # Blinzeln: Zeitpunkte
            if c!=z:
                while 1:
                    t=r.uniform(.5,3.2);e=[]
                    while t<SOL-.3: e.append(round(t,3));t+=r.uniform(1.5,3.3)
                    if e[0]<3.3 and max(np.diff([0]+e+[SOL]))<=3.6: break
        E.append(e)
    if art=='taucht': nie=[c for c in range(20) if not any(d==1. for _,_,d in E[c])]
    else: nie=[c for c in range(20) if not E[c]]
    assert nie==[z],nie
    json.dump(dict(fig=fig,ev=E,ziel=z,cd=CD,sol=SOL,end=END,ph=[round(float(x),3) for x in r.uniform(0,6.28,20)]),open(W+f'{art}_{v}.json','w'));print(art,v,feld,sum(map(len,E)))
FOLGEN=dict(taucht=dict(kater1=('C4',41),monster1=('B3',42),dino1=('D2',43),robo1=('A4',44),eule1=('C2',45),schnecke1=('B5',46),kaefer1=('D4',47),pilz1=('A2',48),spuk1=('C3',49),kaktus1=('B4',50),donut1=('D3',51),falter1=('A3',52)),
 starr=dict(eule1=('B2',61),kater1=('D3',62),robo1=('C5',63),monster1=('A3',64),dino1=('B4',65),kaktus1=('C1',66),tasse1=('D5',67),donut1=('A2',68),kaefer1=('C3',69),haus1=('D2',71)))
if __name__=='__main__':
    for a in sys.argv[1:] or FOLGEN:
        for v,(f,s) in FOLGEN[a].items(): plan(a,v,f,s)
