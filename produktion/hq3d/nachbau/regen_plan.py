# regen_plan.py <welt> … : „Zähl nur die …!“ (29.12., eigenes Format). Zielwelt faellt zwischen drei anderen Welten. Plan + Ton
import sys,json,numpy as np
from klang import Spur
NM=dict(kater='KATZEN|CATS|LOS GATOS|OS GATOS|LES CHATS',eule='EULEN|OWLS|LOS BÚHOS|OS MOCHOS|LES HIBOUX',robo='ROBOTER|ROBOTS|LOS ROBOTS|OS ROBÔS|LES ROBOTS',dino='DINOS|DINOS|LOS DINOS|OS DINOS|LES DINOS',monster='MONSTER|MONSTERS|LOS MONSTRUOS|OS MONSTROS|LES MONSTRES',schnecke='SCHNECKEN|SNAILS|LOS CARACOLES|OS CARACÓIS|LES ESCARGOTS',pilz='PILZE|MUSHROOMS|LOS HONGOS|OS COGUMELOS|LES CHAMPIGNONS',tasse='TASSEN|MUGS|LAS TAZAS|AS CANECAS|LES TASSES',donut='DONUTS|DONUTS|LAS DONAS|OS DONUTS|LES DONUTS',eis='EISTÜTEN|ICE CREAMS|LOS HELADOS|OS GELADOS|LES GLACES',koffer='KOFFER|SUITCASES|LAS MALETAS|AS MALAS|LES VALISES',rakete='RAKETEN|ROCKETS|LOS COHETES|OS FOGUETÕES|LES FUSÉES',kaktus='KAKTEEN|CACTI|LOS CACTUS|OS CATOS|LES CACTUS',falter='SCHMETTERLINGE|BUTTERFLIES|LAS MARIPOSAS|AS BORBOLETAS|LES PAPILLONS',planet='PLANETEN|PLANETS|LOS PLANETAS|OS PLANETAS|LES PLANÈTES',hut='HÜTE|HATS|LOS SOMBREROS|OS CHAPÉUS|LES CHAPEAUX',ball='BÄLLE|BALLS|LAS PELOTAS|AS BOLAS|LES BALLONS',haus='HÄUSER|HOUSES|LAS CASAS|AS CASAS|LES MAISONS',auto='AUTOS|CARS|LOS AUTOS|OS CARROS|LES VOITURES',trank='TRÄNKE|POTIONS|LAS POCIONES|AS POÇÕES|LES POTIONS',schnee='SCHNEEMÄNNER|SNOWMEN|LOS MUÑECOS|OS BONECOS|LES BONSHOMMES',spuk='GEISTER|GHOSTS|LOS FANTASMAS|OS FANTASMAS|LES FANTÔMES',herz='HERZEN|HEARTS|LOS CORAZONES|OS CORAÇÕES|LES CŒURS',kaefer='KÄFER|BEETLES|LOS ESCARABAJOS|OS BESOUROS|LES SCARABÉES',boot='BOOTE|BOATS|LOS BARCOS|OS BARCOS|LES BATEAUX')
AEHN=dict(kater='monster eule tasse',eule='monster kater dino',robo='tasse rakete koffer',dino='kaktus monster schnecke',monster='kater eule donut',schnecke='donut dino pilz',pilz='eis hut schnecke',tasse='robo donut haus',donut='ball tasse planet',eis='pilz rakete trank',koffer='haus robo auto',rakete='eis trank robo',kaktus='dino trank pilz',falter='hut schnecke kaefer',planet='donut eis rakete',hut='pilz haus tasse',ball='donut kater pilz',haus='koffer tasse pilz',auto='koffer boot rakete',trank='eis kaktus ball',schnee='eule tasse spuk',spuk='schnee eule trank',herz='ball ei planet',boot='koffer rakete auto',kaefer='falter schnecke ball')
SCHLECHT={'kater/6','monster/8','ball/7'} # ball/7 (Smiley) sieht aus wie ein Planet
def plan(w,z=0):
    rg=np.random.default_rng(7000+z+sum((i+2)*ord(c) for i,c in enumerate(w)));V=640;Z=int(rg.integers(9,16));A=37;an=AEHN[w].split()
    alle=[f'{w}/{i}' for i in range(10) if f'{w}/{i}' not in SCHLECHT]
    zi=[alle[i%len(alle)] for i in rg.permutation(len(alle)*2)][:Z];ab=[f'{an[int(rg.integers(3))]}/{int(rg.integers(10))}' for _ in range(A-Z)];ab=[x if x not in SCHLECHT else x[:-1]+'0' for x in ab]
    N=[(n,1) for n in zi]+[(n,0) for n in ab];N=[N[i] for i in rg.permutation(len(N))]
    LX=[150,345,540,735,930];last={k:-9 for k in range(5)};f=[];t=-1.35
    for n,q in N:
        t+=.222
        for v in range(200):
            k=int(rg.integers(5))
            if t-last[k]>=.40 and all(t-last[j]>=.16 for j in (k-1,k+1) if 0<=j<5): break
        else: return plan(w,z+500)
        last[k]=t;f.append(dict(n=n,z=q,t=round(t,3),x=LX[k],w=float(round(rg.uniform(-16,16),1)),p=float(round(rg.uniform(0,6.28),2)),s=int(rg.integers(252,288)),r=float(round(rg.uniform(.08,.3),2))))
    ende=t+(1480-250)/V;q0=ende+.05;cd=q0+.35;sol=cd+2.1;D=sol+Z*.085+2.3
    return dict(f=f,v=V,namen=NM[w].split('|'),q0=round(q0,3),cd=round(cd,3),sol=round(sol,3),n=int(round(D*30))),Z
for w in sys.argv[1:]:
    J,Z=plan(w);json.dump(J,open(f'/home/claude/hq/w/regen_{w}.json','w'));D=J['n']/30;s=Spur(D,13);s.bett(.75,.42)
    rg=np.random.default_rng(3)
    for f in [x for x in J['f'] if x['t']>-.25]: s.pop(f['t']+.25,300+60*int(rg.integers(6)),.11)
    s.woosh(J['q0'],.4,.15)
    for k in range(3): s.klick(J['cd']+.7*k,880+110*k,.24)
    for k in range(Z): s.pop(J['sol']+.085*k,420+38*k,.16)
    s.fanfare(J['sol']+Z*.085,.15);s.aus(f'/home/claude/hq/w/regen_{w}_1.wav');print(w,Z,round(D,1))
