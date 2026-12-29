# Fredoka SemiBold (B hat dort nur EIN Loch, 4 ist offen -> beide nie verwenden) als Umrisse (Polylinien) -> kinder_glyphen.json {zeichen:{w,c:[[x,y]…]}} ; Aussenkontur zuerst, Rest = Loecher bzw. weitere Teile
import json,os
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
f=instantiateVariableFont(TTFont(os.path.expanduser('~/.fonts/Fredoka.ttf')),{'wght':600,'wdth':100});from fontTools.ttLib.removeOverlaps import removeOverlaps;removeOverlaps(f,[f.getBestCmap()[ord(c)] for c in '0123456789ABCDEIKLOPRTXWZ=?SMNG']);gs=f.getGlyphSet();cm=f.getBestCmap();U=f['head'].unitsPerEm;o={}
for ch in '0123456789ABCDEIKLOPRTXWZ=?SMNG':
    p=DecomposingRecordingPen(gs);gs[cm[ord(ch)]].draw(p);C=[];c=[]
    for op,a in p.value:
        if op=='moveTo': c=[a[0]]
        elif op=='lineTo': c.append(a[0])
        elif op=='qCurveTo':
            q=list(a);on=[]
            for i in range(len(q)-1):
                e=q[i+1] if i==len(q)-2 else ((q[i][0]+q[i+1][0])/2,(q[i][1]+q[i+1][1])/2);on.append((q[i],e))
            for k,e in on:
                s=c[-1]
                for j in range(1,9): t=j/8;c.append(((1-t)**2*s[0]+2*t*(1-t)*k[0]+t*t*e[0],(1-t)**2*s[1]+2*t*(1-t)*k[1]+t*t*e[1]))
        elif op=='curveTo':
            s=c[-1];k1,k2,e=a
            for j in range(1,13): t=j/12;c.append(tuple((1-t)**3*s[i]+3*t*(1-t)**2*k1[i]+3*t*t*(1-t)*k2[i]+t**3*e[i] for i in(0,1)))
        elif op in('closePath','endPath') and c: C.append([[round(x/U,4),round(y/U,4)] for x,y in c]);c=[]
    o[ch]=dict(w=gs[cm[ord(ch)]].width/U,c=C)
ar=lambda c:sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(c,c[1:]+c[:1]))/2
for ch,g in o.items():
    g['c']=[c for c in g['c'] if abs(ar(c))>.0008]
    g['c'].sort(key=lambda c:-abs(ar(c)));s=ar(g['c'][0]);g['loch']=[i for i,c in enumerate(g['c']) if ar(c)*s<0]
json.dump(o,open(os.path.dirname(os.path.abspath(__file__))+'/kinder_glyphen.json','w'));print({k:(len(g['c']),len(g['loch'])) for k,g in o.items()})
