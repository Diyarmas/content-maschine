import json,subprocess,re
W='/home/claude/hq/w/';R='/home/claude/content-maschine/'
MK={'de':'knobelzeit/Knobelzeit','en':'riddletime/RiddleTime','es':'horadeacertijos/HoraDeAcertijos','pt':'horadacharada/HoraDaCharada','fr':'heuredesenigmes/HeureDesEnigmes'}
NU={'de':'eins zwei drei vier fünf sechs','en':'one two three four five six','es':'uno dos tres cuatro cinco seis','pt':'um dois três quatro cinco seis','fr':'un deux trois quatre cinq six'}
UP={'de':'zeit','en':"time's",'es':'acabó','pt':'tempo','fr':'écoulé'};SO={'de':'lösung','en':'answer','es':'solución','pt':'solução','fr':'solution'}
WR={'de':'schreib','en':'comment','es':'escribe','pt':'escreve','fr':'écris'}
for k,f,n in(('sechs','Sechs',6),('links','Linkshaenger',4)):
    for l in MK:
        w=[(re.sub(r"[^\w']",'',x['w'].lower().replace('’',"'")),x['s'],x['e']) for x in json.load(open(f'{R}produktion/remotion/src/w_z4{k}_{l}.json'))['words']]
        src=f'{R}{MK[l]}_Zahnrad_{f}.mp4';subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-ac','2','-ar','44100',f'{W}ge{k}_{l}.wav'],check=True)
        D=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',src],capture_output=True,text=True).stdout)
        fi=lambda z,a=0:next(i for i in range(a,len(w)) if w[i][0]==z)
        so=fi(SO[l]);i=so;g=[]
        for z in NU[l].split()[:n]: i=fi(z,i+1);g.append(w[i][1])
        tu=w[fi(NU[l].split()[n-1],i+1)][1];wr=fi(WR[l]);up=fi(UP[l],wr)
        T=dict(ask=w[wr][1],up=w[up][1],sol=w[so][1],g=g,turn=tu,end=w[-1][2],save=w[-3][1],dur=round(min(D,w[-1][2]+.7)*30)/30);json.dump(T,open(f'{W}ge{k}_{l}.json','w'));print(k,l,round(D,1),{a:(b if isinstance(b,list) else round(b,1)) for a,b in T.items()})
