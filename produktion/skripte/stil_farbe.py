# stil_farbe.py <seite> [zusatz.json] : zieht die Farben einer 1:1-Vorlage auf die Kanalpalette (28.12.). Lila/Tuerkis/Grau -> Kanalblau, Braun nur wo in zusatz.json {"#alt":"#neu"} oder braun=[...] genannt. Vorlage: /home/claude/b16/vor_stil
import re,sys,colorsys,json
def hx(r,g,b): return '#%02x%02x%02x'%tuple(max(0,min(255,round(v*255))) for v in (r,g,b))
def karte(h6):
    s=h6[1:]; kurz=len(s)==3
    if kurz: s=''.join(c*2 for c in s)
    if len(s)!=6: return h6
    r,g,b=[int(s[i:i+2],16)/255 for i in (0,2,4)];h,l,sa=colorsys.rgb_to_hls(r,g,b);H=h*360;ch=max(r,g,b)-min(r,g,b)
    if l>.965 or l<.012: return h6
    if ch<.075:                                   # Grau -> Blaugrau
        if l>.93: return h6
        q=.10+.16*(1-abs(2*l-1));return hx(*colorsys.hls_to_rgb(218/360,l,min(1,q/(1-abs(2*l-1)+1e-6)*.9)))
    if 236<=H<332: return hx(*colorsys.hls_to_rgb((217+(H-285)*.10)/360,l,min(.78,sa)))   # Lila/Pink -> Blau
    if 160<=H<203: return hx(*colorsys.hls_to_rgb((208+(H-180)*.15)/360,l,min(.8,sa)))      # Tuerkis -> Blau
    if 38<=H<62 and sa>.75 and .45<l<.72 and ch>.55: return hx(*colorsys.hls_to_rgb(46/360,l,sa)) # Gelb -> Kanalgelb
    return h6
def blau(h6,k=1.0):                              # Braun/Beige -> Kanalblau gleicher Helligkeit
    s=h6[1:];s=''.join(c*2 for c in s) if len(s)==3 else s
    r,g,b=[int(s[i:i+2],16)/255 for i in (0,2,4)];h,l,sa=colorsys.rgb_to_hls(r,g,b);l=l*k
    return hx(*colorsys.hls_to_rgb(217/360,l,.46 if l<.6 else .42))
