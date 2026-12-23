import sys,json,subprocess,random,os,wave
import numpy as np
SR=44100;H=os.path.dirname(os.path.abspath(__file__));W='/home/claude/hq/w/'
B='';rg=np.random.default_rng(1)
def setlang(l):
    global B;B=f'{H}/../stimmen_bib/{l}/neutral/'
def load(n):
    if not n: return np.zeros(int(.3*SR),np.float32)
    r=subprocess.run(['ffmpeg','-v','error','-i',B+n+'.flac','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    return np.frombuffer(r,np.float32).copy()
def env(x,w=441): 
    n=len(x)//w;return np.sqrt((x[:n*w].reshape(n,w)**2).mean(1)+1e-12)
def trim(x):
    e=env(x);i=np.where(e>max(.012,e.max()*.045))[0]
    a,b=max(0,i[0]*441-900),min(len(x),i[-1]*441+3000);y=x[a:b].copy();f=min(600,len(y)//4);y[-f:]*=np.linspace(1,0,f);return y
def lev(x):
    e=env(x);v=e[e>e.max()*.2];return x*(.15/np.sqrt((v**2).mean()))
tt=lambda d:np.arange(int(d*SR))/SR
def whoosh(d,p):
    n=rg.standard_normal(int(d*SR));F=np.fft.rfft(n);f=np.fft.rfftfreq(len(n),1/SR);F*=np.exp(-((np.log(f+1)-np.log(p))/.55)**2);y=np.fft.irfft(F,len(n));return y/abs(y).max()*np.sin(np.linspace(0,np.pi,len(n)))**1.5
def bell(f,d=.9): x=tt(d);return (np.sin(6.283*f*x)+.45*np.sin(6.283*2.76*f*x)*np.exp(-9*x)+.2*np.sin(6.283*5.4*f*x)*np.exp(-16*x))*np.exp(-5*x)
def thud(f=95,d=.22): x=tt(d);return np.sin(6.283*(f*x-60*x*x))*np.exp(-18*x)+.35*rg.standard_normal(len(x))*np.exp(-70*x)
def pluck(f,d=.42): x=tt(d);return (np.sin(6.283*f*x)+.5*np.sin(12.566*f*x)*np.exp(-6*x)+.22*np.sin(18.85*f*x)*np.exp(-10*x))*np.exp(-8*x)*np.minimum(1,x*300)
def finish(name,v,fx,dur):
    N=int(dur*SR);ve=np.convolve(abs(v),np.ones(3000)/3000,'same');mix=(v+fx*(1-.45*np.minimum(1,ve/.05)))[:N];mix/=max(1,abs(mix).max()/.95)
    w=wave.open(f'{W}{name}.raw.wav','wb');w.setparams((1,2,SR,0,'NONE',''));w.writeframes((mix*32000).astype('<i2').tobytes());w.close()
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'{W}{name}.raw.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=9','-ar','44100','-ac','2',f'{W}{name}.wav'],check=True);os.remove(f'{W}{name}.raw.wav')
