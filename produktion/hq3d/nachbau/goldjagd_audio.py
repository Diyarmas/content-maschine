# Ton zu goldjagd.html (?v=1..6): python3 goldjagd_audio.py 1 2 … ; Stimme nur aus stimmen_bib (kein neues Guthaben), Zeiten = goldjagd_plan.js
import sys;A=sys.argv[:];sys.argv=[A[0],'__leer__'];import os,json;HN=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HN)
exec(open(HN+'/pick_audio.py').read().split("ME={k:0 for k in K}")[0])
D,TG,TE,CD,RV=26.9,17.4,19.3,21.1,23.3
def st(l,n): r=subprocess.run(['ffmpeg','-v','error','-i',HN+f'/../../stimmen_bib/{l}/{n}.flac','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout;return lev(trim(np.frombuffer(r,np.float32).astype(float).copy()))
def cnt3():
    c=load('countdown_3_2_1');e=env(c);o=np.where(e>e.max()*.07)[0];s=[(s[0],s[-1]+1) for s in np.split(o,np.where(np.diff(o)>14)[0]+1) if len(s)>7][:3];R=[]
    for a,b in s: x=lev(c[max(0,a*441-700):b*441+1500].copy());x[-500:]*=np.linspace(1,0,500);R.append(x)
    return R
def zwei(x): # zweiter Satz: nach der ersten echten Pause (ab 0,45 s, mind. 0,13 s)
    e=env(x);o=np.where(e>e.max()*.06)[0];d=np.diff(o);k=next(i for i in range(len(d)) if o[i]*441/SR>.45 and d[i]*441/SR>.13);y=x[max(0,o[k+1]*441-900):].copy();y[:200]*=np.linspace(0,1,200);return y,d[k]*441/SR
HK=dict(de='neutral/lass_ihn_nicht_aus_den_augen',en='neutral/don_t_take_your_eyes_off_it',es='neutral/no_lo_pierdas_de_vista',pt='neutral/nao_o_percas_de_vista',fr='neutral/ne_le_quitte_pas_des_yeux')
LO=dict(de='die_losung',en='the_answer',es='la_solucion',pt='a_solucao',fr='la_solution')
for l in 'de en es pt fr'.split():
    setlang(l);h=st(l,HK[l]);f=st(l,'serie/w23_1');w,pa=zwei(st(l,'serie/w23_2'));c=cnt3();s=lev(trim(load(LO[l])));print(l,'Hook',round(len(h)/SR,2),'Frage',round(len(f)/SR,2),'Loesung',round(len(s)/SR,2),'Wo',round(len(w)/SR,2),'Pause',round(pa,2),[round(len(x)/SR,2) for x in c])
    for v in map(int,A[1:]):
        N=int(D*SR);vo=np.zeros(N);fx=np.zeros(N);k2=2**([0,2,-2,3,-3,4][v%6]/12)
        def add(b,x,t,g=1.):
            i=int(t*SR);x=x[:max(0,len(b)-i)];b[i:i+len(x)]+=x*g
        add(vo,h,.15);add(vo,f,TE+.1);[add(vo,x,CD+i*.72) for i,x in enumerate(c)];add(vo,s,RV+.02);add(vo,w,RV+.02+len(s)/SR+.15)
        t=0;k=0
        while t<TG:
            q=[220,262,330,392,349,330,262,294][k%8]*k2*(1+(t>9)*.1225+(t>14)*.12);add(fx,pluck(q,.3),t,.14)
            if k%2==0: add(fx,thud(60,.2),t,.45)
            if k%4==0: add(fx,pluck(q/4,.5),t,.24)
            if k%2: add(fx,hat(.04) if 'hat' in globals() else pluck(3000,.02),t,.08)
            t+=.30-.0068*t;k+=1
        for i,q in enumerate((784,988,1319)): add(fx,bell(q,.8),.05+i*.05,.16)
        add(fx,whoosh(.9,700),2.7,.25)
        for a,b in((7.6,10.6),(14.6,17.0)): add(fx,whoosh(1.7,260),a+(b-a)*.28,.5);add(fx,thud(44,.7),a+(b-a)*.5,.5)
        add(fx,whoosh(1.6,900),TG+.1,.3)
        for i in range(40): add(fx,pluck(600+i*14,.05),TE+.1+i*.011,.07)
        for i in range(3): add(fx,pluck((440,554,659)[i],.25),CD+i*.72,.3)
        for i,q in enumerate((523,659,784,1047,1319)): add(fx,bell(q*k2,1.4),RV+i*.06,.22)
        add(fx,thud(60,.4),RV,.6);t=RV+.7;k=0
        while t<D-.3: add(fx,pluck([262,330,392,523][k%4]*k2,.3),t,.12);t+=.24;k+=1
        finish(f'goldjagd_{v}_{l}',vo,fx,D)
