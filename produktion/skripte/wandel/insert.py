import json,sys,re,subprocess
D,K,SEC=sys.argv[1],int(sys.argv[2]),float(sys.argv[3])
W=json.load(open(f'{D}/words.json'));ws=W['words'];si=0;cut=None
for i,w in enumerate(ws):
    if re.search(r'[.?!:]$',w['w']):
        if si==K: cut=w['e']+0.25;idx=i+1;break
        si+=1
for w in ws[idx:]: w['s']=round(w['s']+SEC,3);w['e']=round(w['e']+SEC,3)
W['duration']=round(W['duration']+SEC,3);W['gap']=[cut,cut+SEC]
json.dump(W,open(f'{D}/words.json','w'),ensure_ascii=False)
subprocess.check_call(['ffmpeg','-y','-v','error','-i',f'{D}/voice_tight.wav','-af',f"adelay=0,apad",'-t','0.01','/tmp/null.wav'])
subprocess.check_call(['ffmpeg','-y','-v','error','-i',f'{D}/voice_tight.wav','-filter_complex',
 f"[0]atrim=0:{cut},asetpts=N/SR/TB[a];[0]atrim={cut},asetpts=N/SR/TB[b];anullsrc=r=44100:cl=mono,atrim=0:{SEC}[s];[a][s][b]concat=n=3:v=0:a=1[o]",'-map','[o]','-ar','44100','-ac','1',f'{D}/voice_gap.wav'])
print('gap',cut,cut+SEC,'dur',W['duration'])
