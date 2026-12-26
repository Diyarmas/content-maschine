from PIL import Image
import json
D='/home/claude/hq/w/show/'
A=json.load(open(D+'atlas.json'));P=Image.open(D+'platte.jpg').convert('RGB')
out=[]
for k,h in (('p_k1','p_h1'),('p_k2','p_h2'),('p_k3','p_h3'),('p_k4','p_h1'),('p_k5','p_h2')):
    q=P.copy()
    for n,R in ((k,'RB'),(h,'RK')):
        i=Image.open(D+n+'.png').convert('RGBA');q.paste(i,tuple(A[R][:2]),i)
    out.append(q)
o=Image.new('RGB',(1600,900+411))
o.paste(out[0].resize((1600,900)),(0,0))
for i,q in enumerate(out[1:]):o.paste(q.crop((60,150,1460,1350)).resize((400,343)),(i*400,900))
o.paste(Image.open(D+'ente_b.png').convert('RGB').resize((120,145)),(1480,0))
o.save('/tmp/atl.jpg',quality=88);print(A)
