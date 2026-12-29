import sys,re,json;sys.path.insert(0,'/home/claude/content-maschine/produktion/skripte')
from stil_farbe import karte,blau
B='/home/claude/content-maschine/produktion/hq3d/nachbau/';V='/home/claude/b16/vor_stil/'
def lauf(c,braun=(),fest={},lass=(),nurzeilen=None,ers=(),k=1.0,ton=None):
    s=open(V+c+'.html').read()
    s=re.sub(r'(@font-face\{font-family:IN;[^}]*\}\s*)+','@font-face{font-family:IN;font-weight:300 900;src:url(/nachbau/schrift/Fredoka.ttf)}',s,count=1)
    if c=='pfeil': s=s.replace(' g.drawImage(MK,40,1796);',' ')
    for a,b in ers:
        assert s.count(a)>=1,(c,a[:80]);s=s.replace(a,b)
    br=set(braun)
    def f(m):
        h=m[0]
        if h in fest: return fest[h]
        if h in lass: return h
        if h in br: return blau(h,k)
        return karte(h)
    s=re.sub(r'#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b(?=[\'"`])',f,s)
    if ton: s=s.replace('<script type="module">','<script>window.TON='+ton+'</script><script type="module">',1)
    open(B+c+'.html','w').write(s)
