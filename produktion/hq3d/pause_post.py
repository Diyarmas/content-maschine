import sys,subprocess,wave,base64,json;import numpy as np
from lib import *
O='/home/claude/hq/pause/';N=int(2.4*SR);a=np.zeros(N)
def put(x,t,g):
    i=int(t*SR);idx=(i+np.arange(len(x)))%N;np.add.at(a,idx,x*g)   # Ausklang laeuft in den naechsten Loop
for k in range(8):
    t=k*.3
    if abs(t-1.2)>.05: put(pluck([262,330,392,330][k%4],.35),t,.16)
put(whoosh(.5,900),.4,.10);put(pluck(233,.3),.9,.4);put(pluck(208,.3),1.0,.35)
T=35/30;put(thud(120,.18),T,.5)
for i,f in enumerate([784,988,1319]): put(bell(f,1.1),T+i*.04,.3)
put(whoosh(.25,1500),44/30-.05,.18);put(thud(80,.22),49/30,.6)
a*=.8/abs(a).max()
def wav(n,x):
    w=wave.open(n,'wb');w.setparams((1,2,SR,0,'NONE',''));w.writeframes((x*32000).astype('<i2').tobytes());w.close()
wav(O+'l1.wav',a);wav(O+'l10.wav',np.tile(a,10))
nm={'bio':'Pause_Raetsel_Vorschau_LinkInBio','tt':'Pause_Raetsel_Vorschau_TikTok'}
for v in nm:
    for r,suf in((1,'_1Loop'),(10,'')):
        subprocess.run(['ffmpeg','-v','error','-y','-stream_loop',str(r-1),'-framerate','30','-i',f'{O}{v}/%02d.jpg','-i',f'{O}l{r}.wav','-af','loudnorm=I=-15:TP=-1.5' if r>1 else 'anull','-c:v','libx264','-preset','slow','-crf','17','-pix_fmt','yuv420p','-r','30','-c:a','aac','-b:a','160k','-ar','44100','-t',str(2.4*r),'-movflags','+faststart',f'{O}{nm[v]}{suf}.mp4'],check=True)
