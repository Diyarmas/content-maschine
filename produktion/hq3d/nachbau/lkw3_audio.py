# lkw3_audio.py: Stimme+Musik aus gesch_lkw_<l>.wav plus echte Szene-Geraeusche (Motor, Aufprall, Zischen, Anfahren) -> lkw3_x_<l>.wav
import numpy as np,json,subprocess
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
W='/home/claude/hq/w/';rng=np.random.default_rng(7)
for l in ['de','en','es','pt','fr']:
    Z=json.load(open(f'{W}gesch_lkw_{l}.json'));sr,x=wavfile.read(f'{W}gesch_lkw_{l}.wav');x=x.astype(np.float32)/(32768 if x.dtype==np.int16 else 1)
    if x.ndim==1:x=np.stack([x,x],1)
    n=len(x);t=np.arange(n)/sr;ns=lambda:rng.standard_normal(n);f=lambda s,lo,hi:sosfilt(butter(3,[lo,hi],'band',fs=sr,output='sos'),s)
    lo=Z['loes'];gas=np.clip((t-lo-1.2)/.5,0,1)*np.clip((Z['end']-t)/.6,0,1);leer=np.clip(1-(t-.25)/.5,.35,1)
    hz=24+4*np.clip(1-t/.3,0,1)+16*np.clip((t-lo-1.2)/2.4,0,1);ph=np.cumsum(hz)/sr*2*np.pi
    motor=(np.sin(ph)+.7*np.sin(2*ph+.4)+.55*np.sin(3*ph)+.35*np.sin(4.02*ph)+.25*np.sin(6*ph))*(1+.25*np.sin(ph/2))
    motor=motor*.028*leer*(1+1.1*gas)+f(ns(),70,420)*.012*(leer*.5+gas)
    u=t-.20;hit=(u>0)*(np.sin(2*np.pi*(62-18*np.clip(u,0,1))*u)*np.exp(-u*11)*.42+f(ns(),250,2600)*np.exp(-np.clip(u,0,9)*9)*.30)
    for a,b in((412,.09),(733,.07),(1187,.05),(1790,.035)):hit+=(u>0)*np.sin(2*np.pi*a*u)*np.exp(-np.clip(u,0,9)*6)*b
    kr=(u>0)*f(ns(),1500,5200)*np.exp(-((u-.28)/.17)**2)*.10*(1+np.sin(2*np.pi*46*t))
    v=t-lo-.12;zi=(v>0)*f(ns(),2600,9500)*np.clip(v/.05,0,1)*np.exp(-np.clip(v-.85,0,9)*7)*.085
    fx=(motor+hit+kr+zi)*.9;y=x*.97+fx[:,None];y=np.tanh(y*1.02)/1.02;pk=np.abs(y).max();y=y/pk*.96 if pk>.96 else y
    wavfile.write(f'{W}lkw3_x_{l}.wav',sr,(y*32767).astype(np.int16));print(l,round(n/sr,2),Z['end'],round(pk,2))
