# schnitt_scan.py : findet Sprachclips, die mitten im Laut beginnen/enden (Pegel der ersten 20-45 ms / letzten 60-35 ms relativ zum Clip-Pegel)
import glob,json,subprocess,sys,numpy as np,os
B='/home/claude/content-maschine/produktion/stimmen_bib/'
def lade(f): return np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-i',f,'-f','s16le','-ac','1','-ar','16000','-'],capture_output=True).stdout,np.int16)/32768
def werte(f):
    a=lade(f)
    if len(a)<4000: return None
    n=160;e=np.sqrt((a[:len(a)//n*n].reshape(-1,n)**2).mean(1))+1e-6;R=np.sort(e)[int(len(e)*.8)];db=20*np.log10(e/R);return db[1:4].max(),db[-6:-3].max(),len(a)/16000
if __name__=='__main__':
    out=[];n=0
    for l in('de','en','es','pt','fr'):
        T={x['datei']:x['text'] for x in json.load(open(B+l+'/serie.json'))}
        for f in sorted(glob.glob(B+l+'/serie/*.flac')):
            w=werte(f);n+=1
            if w and (w[0]>-22 or w[1]>-18): out.append((l,os.path.basename(f)[:-5],round(w[0]),round(w[1]),round(w[2],2),T.get('serie/'+os.path.basename(f),'?')))
    json.dump(out,open('/home/claude/voice/schnitt.json','w'),ensure_ascii=False,indent=0);print(n,'geprueft',len(out),'verdaechtig')
    print('Anfang:',sum(o[2]>-22 for o in out),'Ende:',sum(o[3]>-18 for o in out))
