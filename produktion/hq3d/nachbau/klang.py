# klang.py: gemeinsame eigene Klaenge fuer stimmlose Formate (Musikbett, Klick, Woosh, Schlag, Ding, Summer)
import numpy as np,soundfile as sf
SR=44100;t_=lambda d:np.arange(int(d*SR))/SR
class Spur:
    def __init__(s,d,seed=5): s.d=d;s.o=np.zeros(int(d*SR)+2*SR);s.rg=np.random.default_rng(seed)
    def add(s,x,t,g):
        i=int(max(0,t)*SR);x=x[:max(0,len(s.o)-i)];s.o[i:i+len(x)]+=x*g
    def klick(s,t,f=900,g=.16): y=t_(.05);s.add(np.sin(6.283*f*y)*np.exp(-90*y)+.3*s.rg.normal(size=len(y))*np.exp(-260*y),t,g)
    def woosh(s,t,d=.35,g=.16,auf=True):
        y=t_(d);n=np.cumsum(s.rg.normal(size=len(y)));n-=np.convolve(n,np.ones(400)/400,'same');n/=np.abs(n).max()+1e-9;k=y/d;s.add(n*np.sin(np.pi*(k**(1.6 if auf else .6)))**2,t,g)
    def schlag(s,t,g=.5): y=t_(.35);s.add(np.sin(6.283*np.cumsum(46+130*np.exp(-26*y))/SR)*np.exp(-9*y)+.25*s.rg.normal(size=len(y))*np.exp(-70*y),t,g)
    def ding(s,t,f=1175,g=.16):
        y=t_(1.0);s.add((np.sin(6.283*f*y)+.35*np.sin(6.283*2.76*f*y))*np.exp(-5*y),t,g)
    def fanfare(s,t,g=.14):
        for i,f in enumerate((784,988,1175,1568)): s.ding(t+i*.05,f,g)
    def summer(s,t,d=.35,g=.13): y=t_(d);s.add(np.sign(np.sin(6.283*118*y))*.5*np.minimum(1,(d-y)*40)*np.minimum(1,y*200)+.4*np.sin(6.283*59*y),t,g)
    def fall(s,t,d=.6,g=.12): y=t_(d);s.add(np.sin(6.283*np.cumsum(900*np.exp(-2.6*y))/SR)*np.minimum(1,(d-y)*12),t,g)
    def pop(s,t,f=420,g=.22): y=t_(.12);s.add(np.sin(6.283*np.cumsum(f+f*1.6*y/.12)/SR)*np.exp(-26*y),t,g)
    def bett(s,g=1,B=.5,AK=((220,262,330),(175,220,262),(196,247,294),(165,196,247)),bis=None):
        for k in range(int((bis or s.d)/B)):
            q=AK[(k//4)%4];t=k*B;y=t_(.2);s.add(np.sin(6.283*np.cumsum(50+90*np.exp(-30*y))/SR)*np.exp(-12*y),t,.32*g)
            if k%2: s.add(s.rg.normal(size=int(.1*SR))*np.exp(-40*t_(.1)),t,.05*g)
            for j in range(4): y=t_(.3);f=q[(k*3+j)%3]*(2 if j%2 else 1);s.add((np.sin(6.283*f*y)+.4*np.sin(12.566*f*y))*np.exp(-13*y),t+j*B/4,.055*g)
            y=t_(.42);s.add(np.tanh(1.8*np.sin(6.283*q[0]/2*y))*np.exp(-4*y)*np.minimum(1,y*200),t,.13*g)
    def aus(s,p):
        o=s.o[:int(s.d*SR)];e=int(.01*SR);o[:e]*=np.linspace(0,1,e);o[-e:]*=np.linspace(1,0,e);o=o/(np.abs(o).max()/.8);sf.write(p,np.stack([o,o],1),SR)
