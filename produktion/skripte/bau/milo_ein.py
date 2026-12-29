import glob,os,subprocess
Z='/home/claude/hq/instinct/zip/';B='/home/claude/content-maschine/produktion/stimmen_bib/'
n=0
for l in('en','es','pt','fr'):
    for p in sorted(glob.glob(f'{Z}{l}_te*.mp3')+glob.glob(f'{Z}{l}_er*.mp3')):
        k=os.path.basename(p)[3:-4];o=f'{B}{l}/serie/e28_{k}.flac';assert not os.path.exists(o),o
        subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar','44100',o],check=True);n+=1
print(n)
