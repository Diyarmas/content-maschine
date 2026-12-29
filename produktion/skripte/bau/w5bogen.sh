cd /home/claude/content-maschine/produktion/hq3d; v=$1; l=${2:-de}; rm -f /home/claude/hq/w/w5_${v}_*; node r2.mjs "nachbau/wandel5.html?v=$v&l=$l" stills w5_$v 2>&1 | grep -v 404
python3 - $v <<'P'
import subprocess,glob,sys
F=sorted(glob.glob(f'/home/claude/hq/w/w5_{sys.argv[1]}_*.jpg'),key=lambda x:int(x.split('_')[-1][:-4]));F=[F[i] for i in (0,2,4,5,6,9,10,11)];a=[];[a.extend(['-i',f]) for f in F];n=len(F);c=8
subprocess.run(['ffmpeg','-v','error','-y',*a,'-filter_complex',''.join(f'[{i}]scale=240:-1[v{i}];' for i in range(n))+''.join(f'[v{i}]' for i in range(n))+f"hstack=inputs={n}",'-frames:v','1',f'/tmp/w5_{sys.argv[1]}.jpg'])
P
