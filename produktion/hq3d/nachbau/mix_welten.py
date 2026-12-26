# mix_welten.py : gemischte Welten aus vorhandenen 3D-Figuren -> p3/<mix>/ (i0..i9, ti, kr, bg) + Eintraege in pick3w.html, wandel4.html, Texte. Neue Mischung = neuer Eintrag in MIX.
import os,shutil,subprocess,re
H=os.path.dirname(os.path.abspath(__file__));P=H+'/p3/'
MIX=dict(
mtier=dict(i='kater0 eule2 dino0 monster1 robo2 schnecke1 spuk5 schnee0 kaefer6 monster9',ti='ei',bg=('dino','hflip,hue=h=70:s=1.05'),sd=311,t=['DEINEN|LIEBLING!','YOUR|BUDDY!','TU|AMIGO!','O TEU|AMIGO!','TON|COPAIN !'],w=['255,200,60','255,230,150','255,255,255'],st='255,200,70',gl='30,40,20',n='Kater orange,Uhu rosa,Dino grün,Monster blau,Roboter gelb,Schnecke rot,Geist lila,Schneemann,Käfer Regenbogen,Monster braun',hv='h2',cf=[[17,0,0,-26],[8,3,0,-42]],pl=('Freunde','friends','amigos','amigos','copains','🥳')),
mlecker=dict(i='donut0 eis3 ei9 tasse0 kuerbis0 pilz4 eis7 eis4 donut7 tasse7',ti='donut',bg=('eis','hflip,hue=h=-50:s=1.0'),sd=317,t=['DEINEN|SNACK!','YOUR|SNACK!','TU|ANTOJO!','O TEU|PETISCO!','TON|GOÛTER !'],w=['255,190,220','255,235,245','255,255,255'],st='255,190,220',gl='70,20,50',n='Donut rosa,Eis Minze,Schoko-Ei,Becher rot,Kürbis orange,Pilz gelb,Eis lila,Eis blau,Donut Regenbogen,Becher Schachbrett',hv='h3',cf=[[12,4,0,-24],[21,6,0,40]],pl=('Snacks','snacks','antojos','petiscos','snacks','🍩')),
mschatz=dict(i='stein0 stein1 hut3 trank3 stein4 ball8 ei6 koffer7 hut9 stein7',ti='hut',bg=('stein','hflip,hue=h=-60:s=1.1'),sd=331,t=['DEINEN|SCHATZ!','YOUR|TREASURE!','TU|TESORO!','O TEU|TESOURO!','TON|TRÉSOR !'],w=['190,210,230','225,235,245','255,255,255'],st='180,205,230',gl='20,20,50',n='Rubin rot,Tropfen blau,Krone,Flasche grün,Herz lila,Discokugel,Ei Regenbogen,Koffer braun,Piratenhut,Kristalle pink',hv='h1',cf=[[16,0,0,26],[8,4,0,42]],pl=('Schätze','treasures','tesoros','tesouros','trésors','💎')),
mspiel=dict(i='ball0 ball1 robo0 dino1 monster2 ball4 falter5 kaktus5 hut5 kater1',ti='kater',bg=('ball','hflip,hue=h=140:s=.95'),sd=337,t=['DEINEN|FAVORITEN!','YOUR|TOY!','TU|JUGUETE!','O TEU|BRINQUEDO!','TON|JOUET !'],w=['210,160,100','245,220,180','255,255,255'],st='230,190,140',gl='40,24,10',n='Fußball,Basketball,Roboter rot,Dino blau,Monster gelb,Bowling lila,Falter grün,Kaktus rosa,Partyhut,Kater schwarz',hv='h2',cf=[[13,1,0,-24],[22,3,0,-42]],pl=('Spielsachen','toys','juguetes','brinquedos','jouets','🧸')),
mgarten=dict(i='pilz0 kaefer2 schnecke5 falter6 kaktus0 eule0 pilz9 schnecke7 falter7 kuerbis0',ti='schnee',bg=('kaefer','hflip,hue=h=-30:s=.9'),sd=347,t=['DEINEN|GARTENFREUND!','YOUR|GARDEN PAL!','TU|VECINO!','O TEU|VIZINHO!','TON|VOISIN !'],w=['200,225,255','240,248,255','255,255,255'],st='225,240,255',gl='20,50,20',n='Pilz rot,Käfer blau,Schnecke gelb,Falter lila,Kaktus grün,Uhu braun,Pilz türkis,Schnecke Schachbrett,Falter rosa,Kürbis orange',hv='h3',cf=[[18,3,0,32],[7,4,0,40]],pl=('Gartenfreunde','garden friends','vecinos del jardín','vizinhos do jardim','voisins du jardin','🌱')))
if __name__=='__main__':
    a=open(H+'/pick3w.html').read();w=open(H+'/wandel4.html').read();q=open(H+'/../texte_wandel4.py').read()
    for k,m in MIX.items():
        os.makedirs(P+k,exist_ok=True)
        for j,x in enumerate(m['i'].split()): f,n=re.match(r'([a-z]+)(\d)',x).groups();shutil.copy(f'{P}{f}/i{n}.png',f'{P}{k}/i{j}.png')
        for z in ('ti','kr'): shutil.copy(f"{P}{m['ti']}/{z}.png",f'{P}{k}/{z}.png')
        subprocess.run(['ffmpeg','-v','error','-y','-i',f"{P}{m['bg'][0]}/bg.jpg",'-vf',m['bg'][1],'-q:v','2',f'{P}{k}/bg.jpg'],check=True)
        if k+':{t:' not in a:
            e=f",{k}:{{t:{m['t']!r},sd:{m['sd']},w:{m['w']!r},st:'{m['st']}',gl:'{m['gl']}',am:'nix',n:'{m['n']}'}}";i=a.index('}}[WE]');a=a[:i+1]+e+a[i+1:]
        if k+":'h" not in w:
            i=w.index("}[v]||''");w=w[:i]+f",{k}:'{m['hv']}'"+w[i:]
            i=w.index('}}[v];');w=w[:i+1]+f",{k}:{{sd:{m['sd']},z:{m['cf']}}}"+w[i+1:]
        if f'{k}=(' not in q:
            i=q.index('PL=dict(')+8;z=q.index('\nTI=');j=q.rindex(')',i,z) if False else None
            q=q.replace('\nTI=[',f"\nPL.update({k}={m['pl']!r})\nTI=[",1)
    open(H+'/pick3w.html','w').write(a);open(H+'/wandel4.html','w').write(w);open(H+'/../texte_wandel4.py','w').write(q)
