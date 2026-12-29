import sys
from PIL import Image
o=sys.argv[1];I=[Image.open(f'/tmp/hx/ss_{a}.jpg').convert('RGB') for a in sys.argv[2:]]
w=1000;I=[i.resize((w,int(i.height*w/i.width))) for i in I]
W=Image.new('RGB',(w*min(2,len(I)),max(i.height for i in I)*((len(I)+1)//2)))
for k,i in enumerate(I): W.paste(i,((k%2)*w,(k//2)*max(j.height for j in I)))
W.save(o,quality=85)
