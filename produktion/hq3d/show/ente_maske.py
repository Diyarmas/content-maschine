# Ente als eigenes Bild freistellen (liegt vor Brandts Aermel, sonst verdeckt ihn die Geste "arme")
import cv2,numpy as np,json
D='/home/claude/hq/w/show/';A=json.load(open(D+'atlas.json'));x,y,w,h=map(int,A['RE'])
P=cv2.imread(D+'platte.jpg')[y:y+h,x:x+w];o=cv2.imread(D+'ente_0.png')[:,:,:3];b=cv2.imread(D+'ente_b.png')[:,:,:3]
def m(i):
    d=np.abs(i.astype(np.float32)-o).max(2);k=(cv2.GaussianBlur(d,(0,0),1)>42).astype(np.uint8)
    n,l,s,_=cv2.connectedComponentsWithStats(k);k=(l==1+s[1:,4].argmax()).astype(np.uint8)
    c,_=cv2.findContours(k,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);k=cv2.drawContours(np.zeros_like(k),c,-1,255,-1)
    return cv2.GaussianBlur(cv2.erode(k,np.ones((3,3),np.uint8)),(0,0),.8)
for n,i in(('ente_gm',P),('ente_bm',b)):cv2.imwrite(D+n+'.png',np.dstack([i,m(i)]))
