cd /home/claude/content-maschine/produktion/hq3d; v=$1; l=${2:-de}; rm -f /home/claude/hq/w/wk_$v*; node r2.mjs "nachbau/wandel3.html?v=$v&l=$l" stills wk_$v 2>&1 | grep -v 404
python3 - $v <<'P'
import subprocess,glob,sys
F=sorted(glob.glob(f'/home/claude/hq/w/wk_{sys.argv[1]}_*.jpg'),key=lambda x:int(x.split('_')[-1][:-4]));a=[];[a.extend(['-i',f]) for f in F];n=len(F);c=6
subprocess.run(['ffmpeg','-v','error','-y',*a,'-filter_complex',''.join(f'[{i}]scale=300:-1[v{i}];' for i in range(n))+''.join(f'[v{i}]' for i in range(n))+f"xstack=inputs={n}:fill=black:layout="+'|'.join(f"{(i%c)*300}_{(i//c)*533}" for i in range(n)),'-frames:v','1',f'/tmp/w_{sys.argv[1]}.jpg'])
P
