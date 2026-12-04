import sys,os,cv2,numpy as np
from PIL import Image,ImageDraw,ImageFont
B='/home/claude/content-maschine/knobelzeit/buch/bilder_neu/'
PB='/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf';PM='/usr/share/fonts/truetype/google-fonts/Poppins-Medium.ttf'
L=sys.argv[1];OUT=B+'lang/'+L+'/';os.makedirs(OUT,exist_ok=True)
TX={
'en':dict(t20=('Greetings from Palma','Greetings from Palma!','Yours, Victor','Front','Back'),t23=('OUTSIDE','INSIDE'),t39=('CHILLI','PEPPER','CHILLI &','PEPPER'),t57=('BISCUITS','Monday'),t64=('W','E'),t75=("Driver's mat","Mia's shoe"),t81=('Today','20:00 to 20:45','steps','Step length: 75 cm','4,000')),
'es':dict(t20=('Saludos desde Palma','¡Saludos desde Palma!','Tu Darío','Anverso','Reverso'),t23=('FUERA','DENTRO'),t39=('CANELA','PIMIENTA','CANELA Y','PIMIENTA'),t57=('GALLETAS','Lunes'),t64=('O','E'),t75=('Alfombra conductor','Zapato de Mia'),t81=('Hoy','de 20:00 a 20:45','pasos','Largo de paso: 75 cm',None)),
'fr':dict(t20=('Bons baisers de Palma','Bons baisers de Palma !','Amitiés, Victor','Recto','Verso'),t23=('DEHORS','DEDANS'),t39=('PIMENT','POIVRE','PIMENT &','POIVRE'),t57=('BISCUITS','Lundi'),t64=('O','E'),t75=('Tapis conducteur',"Chaussure d'Inès"),t81=("Aujourd'hui",'de 20:00 à 20:45','pas','Longueur de pas : 75 cm','4 000')),
'pt':dict(t20=('Saudações de Palma','Saudações de Palma!','Abraço, Diogo','Frente','Verso'),t23=('FORA','DENTRO'),t39=('CANELA','PIMENTA','CANELA E','PIMENTA'),t57=('BISCOITOS','Segunda'),t64=('O','L'),t75=('Tapete motorista','Sapato da Mia'),t81=('Hoje','das 20:00 às 20:45','passos','Passada: 75 cm',None)),
}[L]
def load(f):return Image.open(B+f).convert('RGB')
def inpaint(im,box,thr=None,dark=True):
    a=np.array(im);x0,y0,x1,y1=box;roi=a[y0:y1,x0:x1]
    g=cv2.cvtColor(roi,cv2.COLOR_RGB2GRAY)
    if dark: m=(g<(thr or 120)).astype(np.uint8)*255
    else: m=(g>(thr or 200)).astype(np.uint8)*255
    m=cv2.dilate(m,np.ones((7,7),np.uint8),2)
    full=np.zeros(a.shape[:2],np.uint8);full[y0:y1,x0:x1]=m
    r=cv2.inpaint(a,full,9,cv2.INPAINT_TELEA);return Image.fromarray(r)
def fill(im,box,pt=None):
    d=ImageDraw.Draw(im);c=im.getpixel(pt or (box[0]+3,box[1]+3));d.rectangle(box,fill=c);return im
def text(im,cx,cy,t,size,color,font=PB,maxw=None,rot=0):
    s=size
    while True:
        f=ImageFont.truetype(font,s);w=f.getlength(t)
        if not maxw or w<=maxw or s<14:break
        s-=2
    bb=f.getbbox(t);h=bb[3]-bb[1]
    layer=Image.new('RGBA',(int(w)+40,h+40),(0,0,0,0));ImageDraw.Draw(layer).text((20,20-bb[1]),t,font=f,fill=color)
    if rot:layer=layer.rotate(rot,expand=True,resample=Image.BICUBIC)
    im.paste(layer,(int(cx-layer.width/2),int(cy-layer.height/2)),layer);return im
T=TX
# 020 postcard
im=load('seite020.jpg')
im=inpaint(im,(375,210,845,345),130);im=inpaint(im,(505,580,805,668),110);im=inpaint(im,(1285,635,1530,718),110)
im=fill(im,(1132,238,1428,352),(1300,365))
text(im,610,277,T['t20'][0],62,(25,40,75),maxw=440,rot=4)
text(im,1282,278,T['t20'][1],44,(35,50,110),font=PM,maxw=300,rot=-3)
text(im,1282,328,T['t20'][2],44,(35,50,110),font=PM,maxw=285,rot=-3)
text(im,655,622,T['t20'][3],46,(95,55,25),maxw=280,rot=3)
text(im,1407,676,T['t20'][4],46,(95,55,25),maxw=230,rot=-4)
im.save(OUT+'seite020.jpg',quality=95)
# 023 from original
im=load('batch3/seite023_orig.jpg');d=ImageDraw.Draw(im)
for box in [(565,0,935,128),(1290,0,1585,128)]:
    c=im.getpixel((box[0]+8,box[3]+4));d.rectangle(box,fill=c)
text(im,750,111,T['t23'][0],66,(110,72,48),maxw=330);text(im,1425,111,T['t23'][1],66,(110,72,48),maxw=270)
im.save(OUT+'seite023.jpg',quality=95)
# 039 spice labels
im=load('seite039.jpg')
for box in [(762,104,888,168),(978,104,1106,168),(1203,104,1335,168)]:fill(im,box,(box[0]+4,box[1]+4))
text(im,825,137,T['t39'][0],30,(20,20,20),maxw=118);text(im,1042,137,T['t39'][1],30,(20,20,20),maxw=118)
text(im,1269,121,T['t39'][2],26,(20,20,20),maxw=122);text(im,1269,151,T['t39'][3],26,(20,20,20),maxw=122)
im.save(OUT+'seite039.jpg',quality=95)
# 057 cookies + calendar
im=load('seite057.jpg');im=inpaint(im,(585,212,722,270),200,dark=False)
fill(im,(836,172,1012,238),(845,250));text(im,653,241,T['t57'][0],40,(255,255,255),maxw=130);text(im,923,204,T['t57'][1],48,(20,20,20),maxw=170)
im.save(OUT+'seite057.jpg',quality=95)
# 064 compass
im=load('seite064.jpg');im=inpaint(im,(528,432,600,500),100);im=inpaint(im,(1465,432,1540,500),100)
text(im,562,465,T['t64'][0],62,(50,45,40));text(im,1500,465,T['t64'][1],62,(50,45,40))
im.save(OUT+'seite064.jpg',quality=95)
# 075 labels
im=load('seite075.jpg');fill(im,(1392,52,1692,104),(1396,58));fill(im,(1748,52,2008,104),(1752,58))
text(im,1542,78,T['t75'][0],44,(90,60,40),maxw=290);text(im,1878,78,T['t75'][1],44,(90,60,40),maxw=250)
im.save(OUT+'seite075.jpg',quality=95)
# 081 watch
im=load('seite081.jpg')
for box in [(500,140,730,190),(395,205,845,255),(500,398,735,466),(410,512,830,568)]:fill(im,box,(box[0]-6,box[1]+4))
text(im,614,164,T['t81'][0],40,(120,85,60),maxw=220);text(im,620,230,T['t81'][1],40,(25,25,25),maxw=440)
text(im,618,432,T['t81'][2],44,(120,85,60),maxw=200);text(im,620,540,T['t81'][3],34,(25,25,25),maxw=410)
if T['t81'][4]:
    fill(im,(365,272,845,396),(360,300));text(im,620,335,T['t81'][4],110,(25,25,25),maxw=460)
im.save(OUT+'seite081.jpg',quality=95)
print('ok',L)
