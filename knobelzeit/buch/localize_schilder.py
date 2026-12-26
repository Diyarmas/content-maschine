"""EN/ES/PT-Buch: Schilder in Bildern lokalisieren (S. 34 Kiosk + BUS, S. 41 Altersfreigabe, S. 72 Kiosk). Wie localize_fr_schilder.py"""
from PIL import Image,ImageDraw,ImageFont
import os
B=os.path.dirname(os.path.abspath(__file__))+'/bilder_neu/';PB='/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf'
def t(im,cx,cy,s,size,c,ls=0):
    d=ImageDraw.Draw(im);f=ImageFont.truetype(PB,size);w=sum(f.getlength(x) for x in s)+ls*(len(s)-1);bb=f.getbbox('H');x=cx-w/2;y=cy-(bb[1]+bb[3])/2
    for ch in s: d.text((x,y),ch,font=f,fill=c);x+=f.getlength(ch)+ls
def deck(im,box):
    x0,y0,x1,y1=box;p=im.load()
    for y in range(y0,y1):
        a,b=p[x0-4,y],p[x1+4,y]
        for x in range(x0,x1):
            u=(x-x0)/(x1-x0);p[x,y]=tuple(int(a[k]*(1-u)+b[k]*u) for k in range(3))
for l,ki,s1,s2,al in(('en',None,0,0,'16+'),('es','QUIOSCO',58,52,'+16'),('pt','QUIOSQUE',52,48,'M/16')):
    im=Image.open(B+'seite034.jpg').convert('RGB')
    if ki: deck(im,(522,40,776,114));t(im,650,78,ki,s1,(255,250,240),5)
    d=ImageDraw.Draw(im);c=im.getpixel((1904,112));d.ellipse((1880,112,1928,164),fill=c);t(im,1904,138,'BUS',22,(30,110,60));im.save(B+f'lang/{l}/seite034.jpg',quality=95)
    im=Image.open(B+'seite041.jpg').convert('RGB');d=ImageDraw.Draw(im);d.rectangle((1102,236,1238,272),fill=im.getpixel((1108,240)));t(im,1170,254,al,34,(30,30,30));im.save(B+f'lang/{l}/seite041.jpg',quality=95)
    if ki: im=Image.open(B+'seite072.jpg').convert('RGB');deck(im,(548,196,806,256));t(im,677,226,ki,s2,(255,250,240),7);im.save(B+f'lang/{l}/seite072.jpg',quality=95)
