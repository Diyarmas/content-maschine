import sys,cv2,subprocess,json
src,dst,frames=sys.argv[1],sys.argv[2],set(json.loads(sys.argv[3]))
cap=cv2.VideoCapture(src);fps=cap.get(5);w=int(cap.get(3));h=int(cap.get(4))
p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{w}x{h}','-r',str(fps),'-i','-','-i',src,'-map','0:v','-map','1:a','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-c:a','copy','-movflags','+faststart',dst],stdin=subprocess.PIPE)
prev=None;i=0
while True:
    ok,f=cap.read()
    if not ok:break
    if i in frames and prev is not None: f=prev
    p.stdin.write(f.tobytes());prev=f;i+=1
p.stdin.close();p.wait();print('frames',i)
