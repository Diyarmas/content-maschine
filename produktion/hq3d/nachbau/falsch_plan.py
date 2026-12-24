# 24.12.: auf Vorlagenlaenge gestrafft (Diyar): ohne 'Schneller!', 'Fast unmoeglich!', gesprochenes 'Und folge ...' (bleibt als Bild); Stimme nie gestreckt
import sys;sys.argv=['x','0'];exec(open('nb_audio.py').read())
def sents(n):
    a=json.load(open(f'/home/claude/hq/nb/{n}.json'));c=a['characters'];s=a['character_start_times_seconds'];e=a['character_end_times_seconds'];o=[];b=None;t=''
    for i,x in enumerate(c):
        if b is None and x.strip(): b=s[i];t=''
        if b is not None: t+=x
        if x in '.!?': o.append([t.strip(),b,e[i]]);b=None
    return o
def tight(x):
    e=env(x.astype(np.float32),220);th=e.max()*.07;q=e<th;out=[];i=0;n=len(e)
    idx=np.where(~q)[0];x=x[max(0,idx[0]*220-500):idx[-1]*220+1700].copy();e=env(x.astype(np.float32),220);q=e<th;n=len(e);keep=np.ones(len(x),bool);i=0
    while i<n:
        if q[i]:
            j=i
            while j<n and q[j]: j+=1
            if j-i>17 and j<n: keep[(i+6)*220:(j-6)*220]=False
            i=j
        i+=1
    y=x[keep];f=600;y[-f:]*=np.linspace(1,0,f);return y
CL=[]
for n in('q0','q1','q2','q3'):
    L=sents(n)
    for i,(t,a,b) in enumerate(L):
        a2=max((L[i-1][2]+a)/2 if i else 0,a-.12);b2=min((L[i+1][1]+b)/2 if i+1<len(L) else b+.4,b+.25);CL.append((t,tight(seg(n,a2,b2))))
for t,x in CL: print(f'{len(x)/SR:.2f}',t)
D=dict();[D.setdefault(t,x) for t,x in CL]
vo=buf(75);fx=buf(75);EV=[];t=.12
V=lambda s,t,g=.06:(EV.append(['say',s,round(t,3)]),add(vo,D[s],t))[1]+g
P7={'q':[],'lv':[]}
t=V('Antworte laut und absichtlich falsch!',t,.06);P7['r1']=t;t=V('Unterdrück den Reflex, richtig zu antworten.',t,.05);P7['r2']=t;t=V('Aber bleib in der Kategorie.',t,.09)
Q=[[('Welches Tier macht Muh?','TIER'),('Welche Farbe hat Milch?','FARBE'),('Wie viel ist zwei plus zwei?','ZAHL')],
[('Mit welchem Buchstaben beginnt Sonne?','BUCHSTABE'),('Welcher Tag kommt nach Freitag?','WOCHENTAG'),('Welches Tier miaut?','TIER'),('Welche Farbe hat der Himmel?','FARBE')],
[('Wie viele Beine hat ein Hund?','ZAHL'),('Was ist der erste Buchstabe im Alphabet?','BUCHSTABE'),('Mit welchem Körperteil siehst du?','KÖRPERTEIL'),('Welche Farbe hat Schnee?','FARBE'),('In welchem Monat ist Weihnachten?','MONAT')]]
SAY=[['Level eins!'],['Level zwei!'],['Level drei!']];CD=[2.5,2.0,1.5];GAP=[.09,.09,.02];sh={'Wie viel ist zwei plus zwei?':'Wie viel ist 2\u00a0+\u00a02?','Mit welchem Buchstaben beginnt Sonne?':'Mit welchem Buchstaben beginnt „Sonne“?'}
for l in range(3):
    P7['lv'].append(round(t,3));add(fx,whoosh(.5,1100),t-.15,.5);add(fx,bell([523,659,784][l],.8),t,.25)
    for s in SAY[l]: t=V(s,t,.05)
    t+=.12 if l<2 else .06
    for i,(s,k) in enumerate(Q[l]):
        a=t;add(fx,whoosh(.25,1800),t-.05,.25);e=V(s,t,.02);c=CD[l];P7['q'].append({'s':sh.get(s,s),'k':k,'l':l,'a':round(a,3),'c':round(e,3),'d':c,'e':round(e+c,3)})
        for j in range(int(c*4)): add(fx,pluck(620+(260 if j*.25>c-.76 else 0),.07),e+j*.25,.2)
        add(fx,pluck(330,.25),e+c,.35);add(fx,pluck(247,.3),e+c+.09,.35);t=e+c+GAP[l]
        if l==0 and i==0:
            P7['ex']=[round(t,3)];t=V('Kuh?',t,.02);P7['ex'].append(round(t,3));add(fx,thud(90,.25),t,.6);t=V('Null Punkte.',t,.08);P7['ex'].append(round(t,3));t=V('Hund?',t,.02);P7['ex'].append(round(t,3));add(fx,bell(1047,.6),t,.3);t=V('Ein Punkt!',t,.12);P7['ex'].append(round(t,3))
P7['fail']=round(t,3);t=V('Fehler?',t,.02);t=V('Dann schick es einem Freund!',t,.06)
P7['end']=round(t,3)
for i,f in enumerate((523,659,784,1047)): add(fx,bell(f,1.1),t+i*.08,.25)
t+=.12;P7['pts']=round(t,3);t=V('Wie viele Punkte hast du?',t,.04);t=V('Schreib sie in die Kommentare.',t,.03);P7['fol']=round(P7['pts']+1.1,3);t+=.5
P7['dur']=round(t*30)/30;P7['ev']=EV
k=0;q=.3
while k*q<P7['dur']:
    f=[196,247,294,247,220,262,330,262][k%8];add(fx,pluck(f,.3),k*q,.1);
    if k%2==0: add(fx,pluck([98,98,110,131][(k//4)%4],.4),k*q,.2)
    k+=1
mix('nb7',vo,fx,P7['dur']);json.dump(P7,open(W+'nb7.json','w'));print(P7['lv'],P7['fail'],P7['end'],P7['dur'])
