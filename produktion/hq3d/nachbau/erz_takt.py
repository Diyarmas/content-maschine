# erz_takt.py <film>: gemeinsamer Takt je Film aus den Aufnahmelaengen (laengste Sprache bestimmt), schreibt hq/w/erz_<film>.json
import sys,os,json,soundfile as sf
H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H+'/texte');from erzaehl_2812 import T,L
from erzaehl_2812b import B
T.update(B)
sys.path.insert(0,H);from straff import lade
F={'nadel':('nd',{'nd01':.25,'nd02':4.9,'nd03':7.4,'nd04':11.1,'nd05':15.2,'nd06':19.4,'nd07':23.1,'nd08':25.6,'nd09':29.4,'nd10':35.0,'nd11':38.4,'nd12':41.2,'nd13':42.9,'nd14':46.6,'nd15':48.2},51.2),
'schlange':('sl',{'sl01':.2,'sl02':2.3,'sl03':4.2,'sl04':9.0,'sl05':13.6,'sl06':16.8,'sl07':19.0,'sl08':21.6,'sl09':27.0,'sl10':34.4,'sl11':37.0,'sl12':41.6,'sl13':49.0,'sl14':54.0,'sl15':57.0,'sl16':61.0,'sl17':65.0},68.5),
'rubik':('ru',{'ru01':.15,'ru02':3.5,'ru03':7.3,'ru04':13.0,'ru05':15.4,'ru06':17.6,'ru07':24.0,'ru08':31.4,'ru09':37.0,'ru10':44.0,'ru11':49.0,'ru12':56.8,'ru13':59.0,'ru14':62.0,'ru15':64.6},67.8)}
F.update({
'tueren':('tu',{'tu01':.15,'tu02':1.9,'tu03':3.9,'tu04':8.7,'tu05':14.2,'tu06':18.3,'tu07':21.2,'tu08':24.7,'tu09':27.6},33.5),
'seile':('se',{'se01':.15,'se02':2.6,'se03':7.0,'se04':9.9,'se05':12.6,'se06':16.3,'se07':18.0,'se08':20.1,'se09':23.8,'se10':26.0,'se11':27.6,'se12':29.3},33.7),
'tabletten':('ta',{'ta01':.2,'ta02':3.2,'ta03':7.0,'ta04':10.0,'ta05':13.8,'ta06':16.2,'ta07':18.2,'ta08':20.0,'ta09':23.4,'ta10':27.0,'ta11':30.3,'ta12':33.2,'ta13':36.4,'ta14':39.6},43.2),
'mord':('mo',{'mo01':.2,'mo02':4.6,'mo03':8.5,'mo04':10.6,'mo05':14.8,'mo06':17.6,'mo07':20.8,'mo08':26.3,'mo09':28.6,'mo10':32.9,'mo11':35.2,'mo12':39.9,'mo13':42.2,'mo14':46.7,'mo15':49.0,'mo16':53.0,'mo17':57.0,'mo18':61.0},64.8),
'schneider':('sc',{'sc01':.2,'sc02':5.2,'sc03':10.2,'sc04':13.6,'sc05':18.2,'sc06':21.6,'sc07':28.0,'sc08':32.6,'sc09':38.5,'sc10':44.0,'sc11':51.0,'sc12':57.4},63.6),
'gaenge':('ga',{'ga01':.2,'ga02':5.4,'ga03':10.4,'ga04':16.4,'ga05':20.6,'ga06':24.4,'ga07':29.6,'ga08':32.6,'ga09':40.6,'ga10':43.8,'ga11':47.2,'ga12':53.0,'ga13':55.6,'ga14':60.6,'ga15':64.0,'ga16':69.0,'ga17':73.2,'ga18':79.4,'ga19':84.4,'ga20':89.0},91.8)})
GEM={'tueren','seile','tabletten','mord','schneider','gaenge'} # gemeinsamer Satzanfang fuer alle Sprachen -> Bild nur einmal rendern (r3)
import re
anz=lambda s:re.sub(r'\b([FO]|P) ([2L]) L\b',r'\1\2L',re.sub(r'2 (?:Komma|vírgula|virgule) 5 1','2,51',re.sub(r'2 (?:point|punto) 5 1','2.51',s)))
def lae(l,k):
    p=f'{H}/../../stimmen_bib/{l}/serie/e28_{k}.flac'
    if os.path.exists(p): x,q=lade(p,k);return round(len(x)/q,3)
    print('GESCHAETZT',l,k);return round(len(T[k][L.index(l)])/15,3)
def takt(f):
    p,V,D=F[f];K=list(V);J=dict(z=[dict(k=k,a={},d={},s={}) for k in K],dur={},orig=D)
    for i,l in enumerate(L): # Takt je Sprache: Satzanfang wie in der Vorlage, hoechstens .75 s Pause; lange Saetze schieben nach
        t=0
        for n,k in enumerate(K):
            d=lae(l,k);a=V[k] if not n else max(t,min(V[k],t+.75));q=J['z'][n];q['a'][l]=round(a,3);q['d'][l]=d;q['s'][l]=anz(T[k][i]);t=a+d+.09
        J['dur'][l]=round(t+(1.0 if f!='rubik' else .9),2)
    if f in GEM:
        t=0
        for n,k in enumerate(K):
            q=J['z'][n];m=max(q['d'].values());q['dm']=m;a=V[k] if not n else max(t,min(V[k],t+.7));
            for l in L: q['a'][l]=round(a,3)
            t=a+m+.07
        for l in L: J['dur'][l]=round(t+{'tueren':3.2}.get(f,.9),2)
    json.dump(J,open(f'/home/claude/hq/w/erz_{f}.json','w'),ensure_ascii=False);return J
if __name__=='__main__':
    for f in sys.argv[1:]: J=takt(f);print(f,J['dur'],'Vorlage',J['orig'])
