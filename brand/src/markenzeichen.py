from PIL import Image, ImageDraw, ImageFont
import glob
P=Image.open('/home/claude/content-maschine/brand/RiddleTime_Profilbild.png').convert('RGB')
F='/root/.fonts/Fredoka.ttf'
import subprocess
fp=subprocess.run("fc-list | grep -i fredoka | head -1 | cut -d: -f1",shell=True,capture_output=True,text=True).stdout.strip()
N=(29,37,64);Y=(255,201,60)
def kopf(s):
    S=s*4; im=Image.new('RGBA',(S,S)); d=ImageDraw.Draw(im); d.ellipse((0,0,S-1,S-1),fill=N+(255,)); r=int(S*.055)
    c=P.crop((250,190,830,770)).resize((S-2*r,S-2*r),Image.LANCZOS); m=Image.new('L',c.size); ImageDraw.Draw(m).ellipse((0,0,c.size[0]-1,c.size[1]-1),fill=255); im.paste(c,(r,r),m)
    return im.resize((s,s),Image.LANCZOS)
def pille(s,name):
    S=4; f=ImageFont.truetype(fp,int(s*.34)*S); f.set_variation_by_axes([700,100]) if hasattr(f,'set_variation_by_axes') else 0
    w=int(f.getlength(name)); h=int(s*.56)*S; W=w+int(s*.62)*S+int(s*.3)*S
    im=Image.new('RGBA',(W,s*S)); d=ImageDraw.Draw(im); y=(s*S-h)//2
    d.rounded_rectangle((s*S//2,y,W-1,y+h),h//2,fill=N+(255,)); b=int(s*.045)*S; d.rounded_rectangle((s*S//2,y+b,W-1-b,y+h-b),h//2,fill=Y+(255,))
    d.text((int(s*1.08)*S,s*S//2),name,font=f,fill=N,anchor='lm'); W0=int(f.getlength(name))+int(s*1.08)*S+int(s*.25)*S
    im=Image.new('RGBA',(W0,s*S)); d=ImageDraw.Draw(im); d.rounded_rectangle((s*S//2,y,W0-1,y+h),h//2,fill=N+(255,)); d.rounded_rectangle((s*S//2,y+b,W0-1-b,y+h-b),h//2,fill=Y+(255,)); d.text((int(s*1.08)*S,s*S//2),name,font=f,fill=N,anchor='lm')
    im=im.resize((W0//S,s),Image.LANCZOS); im.alpha_composite(kopf(s)); return im
if __name__=='__main__':
    A={'murmel':(60,380),'schulte':(80,320),'kugel':(60,300),'sort':(25,560)}
    B={'schnitt':(60,335),'pick':(60,60),'flaeche':(95,120),'robo':(60,1680)}
    o=Image.new('RGB',(4*400,2*711+20),'white')
    for r,(D,v) in enumerate(((A,0),(B,1))):
        for i,(k,p) in enumerate(D.items()):
            im=Image.open(k+'.png').convert('RGBA').resize((1080,1920)); im.alpha_composite(pille(120,'Knobelzeit') if v else kopf(140),p); im.convert('RGB').save(f'e_{k}.png'); o.paste(im.convert('RGB').resize((396,704),Image.LANCZOS),(i*401,r*716))
    o.save('entwurf.jpg',quality=92)
