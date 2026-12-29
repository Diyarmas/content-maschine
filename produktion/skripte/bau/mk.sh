mk () 
{ 
    python3 - "$@" <<'E'
import sys
from PIL import Image
o=sys.argv[1];ims=[Image.open(f'/tmp/hx/ss_{c}.jpg') for c in sys.argv[2:]]
ims=[i.resize((1000,int(i.size[1]*1000/i.size[0]))) for i in ims]
c=Image.new('RGB',(1000*len(ims),max(i.size[1] for i in ims)))
for k,i in enumerate(ims):c.paste(i,(1000*k,0))
c.save(o,quality=85)
E

}
