# logc.py <Tag> <clip> l zeit id uuid … : ein Clip, mehrere Sprachen; mehrere Clips mit "/" trennen: / <Tag> <clip> …
import sys,subprocess
for g in " ".join(sys.argv[1:]).split(" / "):
    a=g.split();d,c=a[:2];r=a[2:];o=[d]
    for i in range(0,len(r),4): o+=[c]+r[i:i+4]
    p=subprocess.run(["python3","/home/claude/hq/jahr/logg.py",*o],capture_output=True,text=True);print(d,c,p.stdout.strip()[-60:],p.stderr[-200:])
