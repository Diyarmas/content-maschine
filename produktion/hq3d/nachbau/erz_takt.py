# erz_takt.py <film>: gemeinsamer Takt je Film aus den Aufnahmelaengen (laengste Sprache bestimmt), schreibt hq/w/erz_<film>.json
import sys,os,json,soundfile as sf
H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H+'/texte');from erzaehl_2812 import T,L
from erzaehl_2812b import B
T.update(B)
from erzaehl_2812c import C
T.update(C)
from erzaehl_2812d import D4
T.update(D4)
from erzaehl_2812e import E5
T.update(E5)
from erzaehl_2812g import G7
T.update(G7)
from erzaehl_2912h import H8,MAX as M8
T.update(H8)
from erzaehl_2912k import H9,D9,T9,MAX9
T.update(H9);M8={**M8,**MAX9}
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
F.update({
'angebot':('kn',{'kn01':.6,'kn02':2.7,'kn03':7.7,'kn04':9.9,'kn05':11.6,'kn06':15.6,'kn07':16.9,'kn08':18.1,'kn09':20.9,'kn10':22.9,'kn11':25.9,'kn12':28.8,'kn13':31.8,'kn14':34.7,'kn15':38.7,'kn16':41.2,'kn17':42.9,'kn18':46.3,'kn19':50.4,'kn20':54.6},59.9),
'juenger':('ju',{'ju01':.12,'ju02':4.75,'ju03':6.0,'ju04':8.3,'ju05':11.8,'ju06':14.5,'ju07':17.4,'ju08':20.9,'ju09':23.7,'ju10':27.1,'ju11':28.3},29.8),
'socken':('so',{'so01':.25,'so02':3.5,'so03':6.2,'so04':8.7,'so05':10.6,'so06':14.8,'so07':26.9,'so08':29.2,'so09':30.5},32.6),
'klein':('kl',{'kl01':.15,'kl02':4.1,'kl03':7.4,'kl04':9.8,'kl05':11.8,'kl06':14.2,'kl07':17.1,'kl08':20.3,'kl09':23.7,'kl10':25.7,'kl11':27.4,'kl12':28.9,'kl13':30.5,'kl14':33.6,'kl15':37.0,'kl16':38.2,'kl17':40.3,'kl18':43.3,'kl19':44.6,'kl20':47.6,'kl21':49.0,'kl22':51.2,'kl23':53.8,'kl24':55.4,'kl25':59.3,'kl26':60.9,'kl27':63.0,'kl28':64.3},67.7)})
F.update({'zehn':('ze',{'ze01':.15,'ze02':1.6,'ze03':3.35,'ze04':6.4,'ze05':9.2,'ze06':11.3,'ze07':12.7,'ze08':17.5,'ze09':22.1,'ze10':24.9,'ze11':28.1},30.67),
'milliarde':('mw',{'mw01':.15,'mw02':2.6,'mw03':5.8,'mw04':8.3,'mw05':11.3,'mw06':13.2,'mw07':17.3,'mw08':20.4,'mw09':23.4,'mw10':27.0,'mw11':32.3,'mw12':35.1,'mw13':38.2,'mw14':41.3,'mw15':46.0,'mw16':47.4,'mw17':49.0,'mw18':50.4,'mw19':52.4},57.3)})
F.update({'tempo':('te',{'te01':.12,'te02':4.75,'te03':8.2,'te04':13.75,'te05':18.85,'te06':20.45,'te07':22.9,'te08':26.65,'te09':31.9,'te10':34.25,'te11':36.6,'te12':38.6,'te13':40.2,'te14':43.2,'te15':45.35,'te16':48.7,'te17':51.2,'te18':54.0,'te19':58.0},60.6),
'erbe':('er',{'er01':.12,'er02':2.6,'er03':6.0,'er04':7.5,'er05':11.2,'er06':13.6,'er07':15.4,'er08':19.4,'er09':23.0,'er10':25.3,'er11':27.5,'er12':31.3,'er13':32.6,'er14':35.6,'er15':39.8,'er16':41.3,'er17':45.2,'er18':47.0,'er19':49.8,'er20':52.6,'er21':55.2,'er22':57.3,'er23':60.0,'er24':62.8,'er25':65.0,'er26':67.0,'er27':70.0,'er28':72.4,'er29':74.2},76.1)})
F.update({'zimmer':('zi',{'zi01':.25,'zi02':2.4,'zi03':4.45,'zi04':5.7,'zi05':8.2,'zi06':9.6,'zi07':10.55,'zi08':11.75,'zi09':13.45,'zi10':14.25,'zi11':15.7,'zi12':17.2,'zi13':18.9,'zi14':20.3,'zi15':22.5,'zi16':25.0,'zi17':26.65,'zi18':27.3,'zi19':29.85,'zi20':31.6},35.4)})
F.update({'raeder':('td',{'td01':.25,'td02':5.05,'td03':6.05,'td04':6.85,'td05':8.1,'td06':9.0,'td07':10.0,'td08':11.25,'td09':12.6,'td10':13.85,'td11':14.6,'td12':15.55,'td13':17.0,'td14':18.95,'td15':19.9,'td16':21.45},22.3)}) # Auftrag 23, Schnittzeiten am Original gemessen
F['kolosseum']=('ks',{**T9,'ks01':.08},57.3) # Auftrag 24, Zeiten am Original gemessen; jede Sprache eigener Takt
GEM={'tempo','erbe','zehn','milliarde','angebot','juenger','socken','klein','tueren','seile','tabletten','mord','schneider','gaenge'} # gemeinsamer Satzanfang fuer alle Sprachen -> Bild nur einmal rendern (r3)
import re
anz=lambda s:re.sub(r'\b([FO]|P) ([2L]) L\b',r'\1\2L',re.sub(r'2 (?:Komma|vírgula|virgule) 5 1','2,51',re.sub(r'2 (?:point|punto) 5 1','2.51',s)))
def lae(l,k):
    p=f'{H}/../../stimmen_bib/{l}/serie/e28_{k}.flac'
    if os.path.exists(p): x,q=lade(p,k);return round(len(x)/q,3)
    if l!='de' and k[:2] in('te','er'): return lae('de',k) # DE zuerst vertont, andere Sprachen folgen
    if k in M8: return M8[k]*.8
    print('GESCHAETZT',l,k);return round(len(T[k][L.index(l)])/15,3)
def takt(f):
    p,V,D=F[f];K=list(V);J=dict(z=[dict(k=k,a={},d={},s={}) for k in K],dur={},orig=D)
    if f=='raeder': # jede Sprache lueckenlos wie im Original, Restzeit gleichmaessig als Pausen, Ziel 22,3 s
        for i,l in enumerate(L):
            d=[lae(l,k) for k in K];gp=max(-.03,min(.3,(D-.37-sum(d))/(len(K)-1)));t=.25
            for n,k in enumerate(K): q=J['z'][n];q['a'][l]=round(t,3);q['d'][l]=d[n];q['s'][l]=re.sub(r' ([:?!])','\u00a0\\1',(D9.get(k) or T[k])[i]).replace('« ','«\u00a0').replace(' »','\u00a0»');t+=d[n]+gp
            J['dur'][l]=round(t-gp+.12,2)
        json.dump(J,open(f'/home/claude/hq/w/erz_{f}.json','w'),ensure_ascii=False);return J
    for i,l in enumerate(L): # Takt je Sprache: Satzanfaenge fest, hoechstens .75 s Pause; lange Saetze schieben nach
        t=0
        for n,k in enumerate(K):
            d=lae(l,k);a=V[k] if not n else max(t,min(V[k],t+(5.4 if k=='ks22' else 1.2 if f=='kolosseum' else .75)));q=J['z'][n];q['a'][l]=round(a,3);q['d'][l]=d;q['s'][l]=re.sub(r' ([:?!])','\u00a0\\1',anz((D9.get(k) or T[k])[i])).replace('« ','«\u00a0').replace(' »','\u00a0»');t=a+d+.09
        J['dur'][l]=round(t+(.12 if f=='kolosseum' else 1.0 if f!='rubik' else .9),2)
    if f in GEM:
        t=0
        for n,k in enumerate(K):
            q=J['z'][n];m=max(d for l,d in q['d'].items() if l!='de' or not os.environ.get('OHNE_DE'));q['dm']=m;a=V[k] if not n else max(t,min(V[k],t+(10.6 if k=='so07' else 9 if f=='tempo' else .7)));
            for l in L: q['a'][l]=round(a,3)
            t=a+m+(.02 if f in ('klein','juenger','erbe','zimmer','raeder') else .07)
        for l in L: J['dur'][l]=round(t+{'tueren':3.2,'angebot':1.9,'klein':.12,'juenger':.55,'socken':1.1,'erbe':.6,'tempo':.85,'zimmer':1.0,'raeder':.12}.get(f,.9),2)
    json.dump(J,open(f'/home/claude/hq/w/erz_{f}.json','w'),ensure_ascii=False);return J
if __name__=='__main__':
    for f in sys.argv[1:]: J=takt(f);print(f,J['dur'],'Ziel',J['orig'])
