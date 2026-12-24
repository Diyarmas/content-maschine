# marke.py : erzeugt marke/<lang>_<hoehe>.png (Herr Brandt + Kanalname); Positionen je Format in marke_pos.json {format:[x,y,hoehe]}
import sys,json,os; sys.path.insert(0,'/home/claude/content-maschine/brand/src'); import markenzeichen as m
N=dict(de='Knobelzeit',en='Riddle Time',es='Hora de Acertijos',pt='Hora da Charada',fr='L’Heure des Énigmes')
P=json.load(open('marke_pos.json')); os.makedirs('marke',exist_ok=True)
for h in sorted({p[2] for p in P.values()}):
    for l,n in N.items(): im=m.kopf(h) if h==130 else m.pille(h,n); im.save(f'marke/{l}_{h}.png'); print(l,h,im.size)
