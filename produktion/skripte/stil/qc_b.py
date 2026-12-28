import json,subprocess,os
K=json.load(open('/home/claude/voice/shas.json'));D='/home/claude/b16/qcb/';os.makedirs(D,exist_ok=True)
for m in('wurf_x','fibo_x','versteck_x','tuer_b','schatten_x','pingu_x','springt_ente','zaehl_katze','goldfisch_x'):
    for l in('de','en','es','pt','fr'):
        if m=='goldfisch_x' and l!='en': continue
        f=f'stm_{m}_{l}.mp4';p=D+f
        subprocess.run(['curl','-sfL','-o',p,f'https://raw.githubusercontent.com/Diyarmas/content-maschine/{K[f]}/{f}'],check=True)
    if m!='goldfisch_x':
        subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-ss','3','-i',D+f'stm_{m}_de.mp4','-frames:v','1','-vf','scale=360:-1',f'/home/claude/zeig/m/b_{m}.jpg'])
    fs=[D+x for x in sorted(os.listdir(D))]
    print(subprocess.run(['python3','/home/claude/content-maschine/produktion/skripte/qc/hoer.py']+fs,capture_output=True,text=True).stdout,flush=True)
    for x in fs: os.remove(x)
print('QCB_FERTIG')
