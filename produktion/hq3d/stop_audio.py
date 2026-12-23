import json;from lib import *
P=json.load(open(W+'stopps.json'));PS=[];f=0
for k,n,h,c in P: PS.append((f,n,h,c));f+=n
N=int(f/30*SR);a=np.zeros(N)
def put(x,t,g): np.add.at(a,(int(t*SR)+np.arange(len(x)))%N,x*g)
for f0,n,h,c in PS:
    m=(f0+int(n*c)-16)/30;d=max(.9,n/30)
    x=tt(d*.95);k=np.linspace(-1,1,len(x));ph=np.cumsum(np.where(k<0,175,135))/SR;e=np.exp(-(k*2.4)**2)
    put((np.sin(6.283*ph)+.6*np.sin(12.57*ph+.4)+.45*np.sin(18.85*ph)+.3*np.sign(np.sin(9.42*ph)))*e,m-d*.475,.13);put(whoosh(.7,900),m-.35,.5);put(bell(1175,.35),m,.22)
i=0
while i*.5<f/30-.2: put(pluck([131,196,165,196][i%4],.35),i*.5,.18);i+=1
a*=.8/abs(a).max();w=wave.open(W+'st.wav','wb');w.setparams((1,2,SR,0,'NONE',''));w.writeframes((a*32000).astype('<i2').tobytes());w.close()
subprocess.run(['ffmpeg','-v','error','-y','-i',W+'st.wav','-af','loudnorm=I=-14:TP=-1.5','-ar','44100','-ac','2',W+'stop3.wav'],check=True);print(f/30)
r=np.random.default_rng(1)
for h in(3,2,1): print(h,'Bilder: gezielt',round(float((abs(r.normal(0,.09,200000))<h/60).mean()),2))
