# zaehlweise_plan.py: Fakten-Folge „Tueren oder Raeder?“ (29.12., von Diyar bestaetigt). Kein Gewinner: die Zaehlweise kippt das Ergebnis. Zahlen in Mrd., 1 Symbol = 1 Mrd. -> hq/w/zaehlweise_1.json/.wav
# Quellen: 2,3 Mrd. Wohnungen (Euromonitor 2023), 1,7 Mrd. Kraftfahrzeuge (Hedges & Company 2026), rund 0,6 Mrd. Motorraeder (riders-share 2023), ueber 8 Mrd. Hot-Wheels-Autos (whichcar/auto-swiat); ANNAHMEN: 5 Tueren je Wohnung, 4 je Fahrzeug, 1 Mrd. Fahrraeder, 12 Schranktueren je Wohnung, 1 Mrd. Rollenstuehle x 5
import json,numpy as np,soundfile as sf
SR=44100;D=27.0
ST=[(3.5,18,10),(7.5,18,42),(11.3,46,42),(15.0,46,47),(18.3,37,47),(20.8,55,47)]   # Zeit, Tueren, Raeder (18.3: 11,5+6,8 ; 10,0 ; +32 ; +27,6 ; +5 ; 8 statt 12 ; 16 statt 12)
EV=[] # [seite, index, zeit, +1/-1]
a=[1,1]
for t,*z in ST:
    for s in (0,1):
        n=z[s]-a[s];d=min(1.9,abs(n)*.085)
        for k in range(abs(n)):
            i=a[s]+k if n>0 else a[s]-1-k;EV.append([s,i,round(t+.45+(k/max(1,abs(n)-1) if abs(n)>1 else 0)*d,3),1 if n>0 else -1])
        a[s]=z[s]
W=[];c=[1,1];f=None
for s,i,t,q in sorted(EV,key=lambda e:e[2]):
    c[s]+=q;n=0 if c[0]>c[1] else 1 if c[1]>c[0] else f
    if n!=f and n is not None: W.append([n,t]);f=n
json.dump(dict(d=D,st=ST,ev=EV,w=W),open('/home/claude/hq/w/zaehlweise_1.json','w'));print(len(EV),'Fuehrung',W)
tt=lambda d:np.arange(int(d*SR))/SR;o=np.zeros(int(D*SR)+SR);rg=np.random.default_rng(5)
def add(x,t,g):
    i=int(t*SR);o[i:i+len(x)]+=x[:len(o)-i]*g
holz=lambda f:np.sin(6.283*f*tt(.09))*np.exp(-55*tt(.09))+.4*rg.normal(size=len(tt(.09)))*np.exp(-220*tt(.09))
gum=lambda f:np.sin(6.283*np.cumsum(f*(1+.5*np.exp(-60*tt(.1))))/SR)*np.exp(-38*tt(.1))
for s,i,t,q in EV:
    y=(holz(620+9*i) if s==0 else gum(300+5*i)) if q>0 else np.sin(6.283*np.cumsum(np.linspace(900,300,int(.07*SR)))/SR)*np.exp(-30*tt(.07))
    add(y,t+(.26 if q>0 else 0),.20)
for k in range(3): add(np.sin(6.283*(880 if k<2 else 1175)*tt(.16))*np.exp(-18*tt(.16)),1.2+k*.75,.24)
for n,t in W[0:]:
    for j,f in enumerate((784,988,1175) if n==0 else (659,831,988)): y=tt(.7);add((np.sin(6.283*f*y)+.3*np.sin(6.283*2.76*f*y))*np.exp(-6*y),t+.3+j*.05,.16)
for t,*_ in ST:
    m=int(.4*SR);n=rg.normal(size=m);n=np.convolve(n,np.ones(14)/14,'same');add(n*np.sin(np.linspace(0,np.pi,m))**2,t-.15,.7)
AK=[(196,247,294),(165,196,247),(131,165,196),(147,185,220)];B=.5
for k in range(int(D/B)):
    q=AK[(k//4)%4];t=k*B;v=.7 if t<3.3 or t>23.2 else 1
    add(np.sin(6.283*np.cumsum(50+90*np.exp(-30*tt(.2)))/SR)*np.exp(-12*tt(.2)),t,.30*v)
    if k%2: add(rg.normal(size=int(.1*SR))*np.exp(-40*tt(.1)),t,.045*v)
    for j in range(4): y=tt(.3);f=q[(k*3+j)%3]*(2 if j%2 else 1);add((np.sin(6.283*f*y)+.4*np.sin(12.566*f*y))*np.exp(-13*y),t+j*B/4,.05)
    y=tt(.42);add(np.tanh(1.8*np.sin(6.283*q[0]/2*y))*np.exp(-4*y)*np.minimum(1,y*200),t,.12*v)
o=o[:int(D*SR)];e=int(.01*SR);o[:e]*=np.linspace(0,1,e);o[-e*8:]*=np.linspace(1,0,e*8);o/=np.abs(o).max()/.8;sf.write('/home/claude/hq/w/zaehlweise_1.wav',np.stack([o,o],1),SR)
