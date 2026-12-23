import json;W='/home/claude/hq/w/'
P={}
# 1 Stecker: 206 Bilder, 8 Durchgaenge, je 3 Bilder Deckung, Tempo wechselt leicht
ns=[27,24,28,25,26,23,28,25];assert sum(ns)==206
P['plug']={'n':ns,'hit':3}
# 3 Vierfach: 432 Bilder, gemeinsam 98-100 / 242-244 / 386-388
import itertools,math
A=420;tri=lambda p:(4*abs((p%1)-.5)-1)*A
zones=[('LEICHT',330,1),('MITTEL',200,3),('SCHWER',116,4),('INFERNO',58,2)]
best=None
for ph in itertools.product([.06,.12,.17,.31,.38,.44,.6,.68,.83,.9],repeat=4):
    c=[tri(p) for p in ph]
    if any(abs(c[i])+z[1]/2>A for i,z in enumerate(zones)): continue
    ins=[[abs(tri(ph[i]+zones[i][2]*(f-99)/144)-c[i])<=zones[i][1]/2 for f in range(144)] for i in range(4)]
    al=[f for f in range(144) if all(r[f] for r in ins)];near=sum(sum(r[f] for r in ins)==3 for f in range(144))
    if al==[98,99,100]:
        sp=len({round(x/160) for x in c});sc=sp*10+min(near,14)
        if not best or sc>best[0]: best=(sc,ph,c,near)
print('vierfach',best);P['quad']={'A':A,'z':[{'n':z[0],'w':z[1],'k':z[2],'ph':p,'c':c} for z,p,c in zip(zones,best[1],best[2])]}
# 10 Katze: 330 Bilder, 8 Versuche; Aufprall = n-13
P['cat']={'n':[44,38,46,36,42,40,48,36],'fall':14,'after':13}
json.dump(P,open(W+'nb.json','w'))
