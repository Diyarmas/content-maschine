# fakt_plan.py: „Fakten-Duell“ (29.12., eigenes Format, 15 s): zwei Regale fuellen sich, erst liegt der Verlierer vorn, dann zieht der Gewinner vorbei. -> hq/w/fakt_<k>.json/.wav
# Quellen: baum 3,04 Bio. (Crowther, Nature 2015) / 100-400 Mrd. Sterne (NASA) · huhn 27,7 Mrd. (FAO 2024) / 8,2 Mrd. · insel Schweden 267.570 / Indonesien rund 17.500 · wueste Antarktis 14,2 / Sahara 9,2 Mio. km2
#  venus Drehung 243 / Umlauf 225 Erdtage (NASA) · pyra Sudan rund 230 (Guinness 2025) / Aegypten rund 118 · knochen Baby rund 300 / Erwachsene 206
import json,sys,numpy as np,soundfile as sf
SR=44100;D=15.0;K=dict(baum=(60,8,0),huhn=(55,16,0),insel=(4,54,1),wueste=(37,57,1),venus=(49,45,0),pyra=(24,46,1),knochen=(60,41,0),
 # zweiter Satz: Blitz 30.000/Sonne 5.500 Grad (NOAA/NASA) · Grossraum Tokio 37 (Zensus 2025) / Australien 28 Mio. · Faultier wild 9,6 h (Rattenborg 2008) / Katze 12-16 h · Haie ~450 / Baeume ~385 Mio. Jahre (NHM) · Mauna Kea 10.211 (USGS) / Everest 8.849 m
 # Schildkroete Jonathan rund 190 / Groenlandhai mind. 272 Jahre (Nielsen, Science 2016) · Schnecke bis 14.000 / Weisser Hai rund 300 Zaehne
 blitz=(60,11,0),tokio=(56,42,0),schlaf=(38,52,1),hai=(45,38,0),berg=(44,51,1),alt=(38,54,1),zaehne=(56,2,0))
tt=lambda d:np.arange(int(d*SR))/SR
for k in sys.argv[1:] or K:
    a,b,w=K[k];n=[a,b];lo=1-w;EV=[]
    # Verlierer: zuegig bis 7,2 s; Gewinner: langsam los, ab 6,2 s Aufholjagd bis 9,6 s
    for s in(0,1):
        m=n[s]-1
        for j in range(m):
            u=(j+1)/m
            t=3.7+3.4*u**.9 if s==lo else 3.9+5.6*(1-(1-u)**.55 if False else u**.62 if n[lo]<12 else u**.8)
            EV.append([s,j+1,round(t,3),1])
    # Fuehrung: nach gezeigtem Stand
    W=[];c=[1,1];f=None
    for s,i,t,q in sorted(EV,key=lambda e:e[2]):
        c[s]+=1;x=0 if c[0]>c[1] else 1 if c[1]>c[0] else f
        if x!=f and x is not None and (not W or t-W[-1][1]>.35 or x==w and c[w]>n[lo]): W.append([x,t]);f=x
    if W[-1][0]!=w: W.append([w,9.6])
    json.dump(dict(d=D,ev=EV,w=W,g=w,n=n),open(f'/home/claude/hq/w/fakt_{k}.json','w'));print(k,len(EV),W)
    o=np.zeros(int(D*SR)+SR);rg=np.random.default_rng(5)
    def add(x,t,g):
        i=int(t*SR);o[i:i+len(x)]+=x[:len(o)-i]*g
    for s,i,t,q in EV: add(np.sin(6.283*(520 if s else 660)*2**(i/60)*tt(.08))*np.exp(-55*tt(.08))+.3*rg.normal(size=len(tt(.08)))*np.exp(-240*tt(.08)),t+.26,.17)
    for j in range(3): add(np.sin(6.283*(880 if j<2 else 1175)*tt(.16))*np.exp(-18*tt(.16)),1.2+j*.72,.24)
    for x,t in W:
        for j,fr in enumerate((659,831,988)): y=tt(.5);add(np.sin(6.283*fr*y)*np.exp(-8*y),t+.3+j*.05,.10)
    m=int(1.6*SR);r=rg.normal(size=m);r=np.convolve(r,np.ones(8)/8,'same');add(r*np.linspace(0,1,m)**2*.8+np.sin(6.283*np.cumsum(np.linspace(180,720,m))/SR)*np.linspace(0,1,m)**2*.25,8.35,.35)
    y=tt(1.0);add(np.sin(6.283*np.cumsum(48+70*np.exp(-14*y))/SR)*np.exp(-4*y),9.98,.8)
    for j,fr in enumerate((784,988,1175,1568)): y=tt(1.1);add((np.sin(6.283*fr*y)+.3*np.sin(6.283*2.76*fr*y))*np.exp(-4.5*y),10.0+j*.06,.18)
    AK=[(220,262,330),(175,220,262),(196,247,294),(165,196,247)];B=.48
    for q in range(int(D/B)):
        h=AK[(q//4)%4];t=q*B;v=.75 if t<3.3 else 1
        add(np.sin(6.283*np.cumsum(50+90*np.exp(-30*tt(.2)))/SR)*np.exp(-12*tt(.2)),t,.32*v)
        if q%2: add(rg.normal(size=int(.1*SR))*np.exp(-40*tt(.1)),t,.05*v)
        for j in range(4): y=tt(.3);fr=h[(q*3+j)%3]*(2 if j%2 else 1);add((np.sin(6.283*fr*y)+.4*np.sin(12.566*fr*y))*np.exp(-13*y),t+j*B/4,.05)
        y=tt(.42);add(np.tanh(1.8*np.sin(6.283*h[0]/2*y))*np.exp(-4*y)*np.minimum(1,y*200),t,.12*v)
    z=o[:int(D*SR)];e=int(.01*SR);z[:e]*=np.linspace(0,1,e);z[-e*8:]*=np.linspace(1,0,e*8);z/=np.abs(z).max()/.8;sf.write(f'/home/claude/hq/w/fakt_{k}_1.wav',np.stack([z,z],1),SR)
