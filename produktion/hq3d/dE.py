import cv2,json,numpy as np
W='/home/claude/hq/w/'
lab=lambda c:cv2.cvtColor((c/255).astype('float32')[None],cv2.COLOR_BGR2LAB)[0]
import sys
for n in sys.argv[1:] or ['candy_color','toy_color','fruit_color','candy_gone','toy_gone','fruit_gone']:
    a=cv2.imread(W+f'c_{n}_A.png').astype(float);b=cv2.imread(W+f'c_{n}_B.png').astype(float);m=np.abs(a-b).max(2)>25;A,B=a[m],b[m];r=[]
    for g1 in (21.7,19.9):
        u=lambda t:min(1,max(0,(t-1.6)/(g1-2)))**(1.9 if 'gone' in n else 1);f=lambda t:A+(B-A)*u(t);r.append(np.median(np.linalg.norm(lab(f(2))-lab(f(8)),axis=1)))
    print(n,'dE gesamt %.0f'%np.median(np.linalg.norm(lab(A)-lab(B),axis=1)),'2->8s langsamste/schnellste Sprache %.1f / %.1f'%tuple(r),'OK' if max(r)<13 else 'ZU STARK')
