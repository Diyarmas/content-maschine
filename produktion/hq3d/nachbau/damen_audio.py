# 16 Damen gegen 1.000 Bauern: nur Musik + Effekte. Pegel und Dichte steigen bis zum Finale (wie Vorlage). Takte aus damen_plan.json ueber dieselbe Zeitkurve wie damen.html
import os,sys,json;HN=os.path.dirname(os.path.abspath(__file__));_s=open(HN+'/code_audio.py').read().split("for v in A[1].split(',')")[0].replace("LG='de","A=A+['1'];LG='de");exec(_s)
Z=json.load(open(HN+'/damen_plan.json'));n=len(Z);D=58.5;N=int(D*SR);mu=np.zeros(N);fx=np.zeros(N);SI=55.5-.0
KN=[(0,2.5),(3,4),(67,8),(187,12),(301,16),(411,20),(535,24),(633,28),(742,32),(843,36),(951,40),(1042,44),(1093,48),(1116,52),(n,55.5)]
TS=np.interp(np.arange(n),[a for a,_ in KN],[b for _,b in KN]);S=TS[-1]+.42
def add(z,x,t,g=1.):
    i=int(t*SR)
    if i<0:x=x[-i:];i=0
    x=x[:max(0,N-i)];z[i:i+len(x)]+=x*g
def kick(t,g): x=tt(.24);add(mu,np.sin(6.283*np.cumsum(46+95*np.exp(-30*x))/SR)*np.exp(-10*x),t,g)
def bass(f,t,q,g): x=tt(q);add(mu,np.tanh(1.8*np.sin(6.283*f*x)+.5*np.sin(12.566*f*x))*np.exp(-3.2*x)*np.minimum(1,x*200),t,g)
def hat(t,g): add(mu,nzb(.05)*np.exp(-85*tt(.05)),t,g)
def snare(t,g): x=tt(.16);add(mu,(nzb(.16)*.8+np.sin(6.283*190*x)*.5)*np.exp(-22*x),t,g)
# Musik: Moll, 128 bpm, Stufen: Aufbau -> voll -> Finale
B=60/128;AK=[(55,(0,3,7,12)),(43.65,(0,4,7,12)),(65.4,(0,4,7,12)),(49,(0,4,7,10))];t=.02;k=0
while t<S-.05:
    u=t/S;st=0 if t<4 else 1 if t<16 else 2 if t<36 else 3;f0,iv=AK[(k//8)%4]
    kick(t,(.34,.42,.48,.55)[st]) if st or k%2==0 else None
    bass(f0,t,.34,.2+.1*u);st and bass(f0,t+B*.5,.2,.14+.08*u)
    if st>=2 and k%2: snare(t,.16+.1*u)
    for j in range(4):
        if st: hat(t+j*B/4,(.03 if j%2 else .05)*(1+u))
        m=f0*8*2**(iv[(0,2,1,3,2,1,3,2)[(k*4+j)%8]]/12)
        if st>=1 or j%2==0: add(mu,pluck(m if m<700 else m/2,.3),t+j*B/4,(.07+.07*u))
        if st==3: add(mu,pluck(m if m>700 else m*2,.22),t+j*B/4,.05)
    k+=1;t=.02+k*B
# Flaeche, die waechst
x=np.arange(N)/SR;h=np.clip((x-20)/34,0,1)*np.clip((S-x)/.12,0,1)
for j,f in enumerate((110,130.8,164.8,220)): mu+=h*.05*np.sin(6.283*f*x+j)*(1+.3*np.sin(6.283*(.3+.1*j)*x))
# Zuege: Holzklack, dicht gedraengt leiser
last=-1
for i,z in enumerate(Z):
    a=TS[i]
    if a-last<.085: continue
    d=(TS[i+1]-a) if i+1<n else .5;gr=.5 if d>.25 else .26;last=a;q=.07
    y=tt(q);f=(520,610,700,460)[i%4];add(fx,(np.sin(6.283*f*y)*np.exp(-60*y)+.5*nzb(q)*np.exp(-120*y)),a+min(.3,d*.45),gr)
    if d>.25: add(fx,whoosh(.28,1500),a-.05,.4)
for i,z in enumerate(Z):
    if z[7]:
        a=TS[i]+.05;y=tt(.5);add(fx,np.sin(6.283*np.cumsum(190*np.exp(-5*y)+45)/SR)*np.exp(-6*y),a,.6);y=tt(.28);add(fx,nzb(.28)*np.exp(-16*y),a,.3)
add(fx,whoosh(1.3,800),2.0,.5);add(mu,whoosh(1.6,1200),S-1.6,.7)
# Sieg
y=tt(1.2);add(fx,np.sin(6.283*np.cumsum(38+70*np.exp(-9*y))/SR)*np.exp(-3*y),S,.95)
for j,f in enumerate((440,554.4,659.3,880,1108.7)): add(fx,pluck(f,1.4),S+.04+j*.075,.38)
for c,t0 in(((220,277.2,329.6),S+.5),((246.9,311.1,370),S+1.44),((220,277.2,329.6,440),S+2.1)):
    for f in c: add(mu,pluck(f*2,.9),t0,.17);
    kick(t0,.4)
m=np.tanh(1.05*(mu+fx)*(.62+.38*np.clip(x/50,0,1)));m[-int(.25*SR):]*=np.linspace(1,0,int(.25*SR))
for l in LG: sf.write(W+f'damen_1_{l}.wav',m/np.abs(m).max()*.88,SR)
print('ok',S,[round(float(np.sqrt((m[int(a*SR):int((a+6)*SR)]**2).mean())),3) for a in(0,12,24,36,48)])
