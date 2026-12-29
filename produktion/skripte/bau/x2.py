# x2.py <clip…> : kurze Schleifen-Clips (< 12 s) zweimal hintereinander haengen (fuer TikTok), hochladen als stm_x2<clip>_<l>.mp4 (ohne stm_-Vorsatz)
import json,subprocess,sys,os,urllib.request as u
S=json.load(open('/home/claude/voice/shas.json'));O='/home/claude/voice/out/';T='/tmp/hx/x2/';os.makedirs(T,exist_ok=True)
for c in sys.argv[1:]:
    k=c.replace('stm_','')
    for l in('de','en','es','pt','fr'):
        f=next((x for x in(f'stm_{k}_{l}.mp4',f'{k}_{l}.mp4') if x in S),None)
        if not f: continue
        a=T+f;u.urlretrieve(f'https://raw.githubusercontent.com/Diyarmas/content-maschine/{S[f]}/{f}',a);d=lambda p:float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p],capture_output=True,text=True).stdout)
        open(T+'l.txt','w').write(f"file '{a}'\nfile '{a}'\n");z=O+f'stm_x2{k}_{l}.mp4'
        subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',T+'l.txt','-c','copy','-movflags','+faststart',z],check=True)
        x,y=d(a),d(z);print(k,l,x,'->',y,round(os.path.getsize(z)/1e6,1),'MB',flush=True);os.remove(a);assert abs(y-2*x)<.15
    r=subprocess.run(['bash','auf.sh','x2'+k.replace('_',''),'/home/claude/voice/out',f'stm_x2{k}_{{l}}.mp4'],cwd='/home/claude/laden',capture_output=True,text=True);print(r.stdout[-200:],r.stderr[-200:],flush=True)
