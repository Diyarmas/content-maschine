import sys,subprocess
d=lambda k:float(subprocess.run(['ffprobe','-v','error','-select_streams',k,'-show_entries','stream=duration','-of','csv=p=0',sys.argv[1]],capture_output=True,text=True).stdout.strip() or 0)
v,a=d('v'),d('a');ok=v>1 and abs(v-a)<.2
if not ok: print('ABGEBROCHEN',sys.argv[1],v,a,flush=True)
sys.exit(0 if ok else 1)
