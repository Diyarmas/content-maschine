# rakete.py : Pausen-Challenge „Bausteinrakete mit Startturm“ (Vorlage 27.12., eigenes Modell). python rakete.py <ausordner> <von> <bis> <breite%> <samples>
# Jedes Teil faellt FALL s lang von oben (Auslauf) und rastet bei tl ein. 252 Bilder, 30 fps, Ziel 7,80 = Bild 234. Rastzeiten -> rakete_zeiten.json fuer den Ton.
import bpy,sys,math,json,os
from mathutils import Vector
OUT,A,B,PCT,SP=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]),int(sys.argv[5])
FPS=30;N=252;FALL=.27
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene
def lin(h):
    c=[int(h[i:i+2],16)/255 for i in(1,3,5)];return tuple(((x+.055)/1.055)**2.4 if x>.04045 else x/12.92 for x in c)+(1,)
MAT={}
def mat(n,h,r=.28,coat=.35):
    if n in MAT:return MAT[n]
    m=bpy.data.materials.new(n);m.use_nodes=True;p=m.node_tree.nodes['Principled BSDF'];p.inputs['Base Color'].default_value=lin(h);p.inputs['Roughness'].default_value=r
    for k in('Coat Weight','Clearcoat'):
        if k in p.inputs:p.inputs[k].default_value=coat
    MAT[n]=m;return m
WE=mat('weiss','#ece7dd');GR=mat('grau','#c9ced6');RO=mat('rot','#e8443a');GE=mat('gelb','#ffc21c');OR=mat('orange','#ff8a1c');NA=mat('navy','#22335f');BL=mat('blau','#3fa9f5',.12,.8);DU=mat('dunkel','#3a3f4c');TU=mat('tuerkis','#1fa79a')
G=.012;SR,SH=.30,.20
def netz(name,verts,faces,m,bev=.035,glatt=True):
    me=bpy.data.meshes.new(name);me.from_pydata(verts,[],faces);me.validate();me.update();o=bpy.data.objects.new(name,me);S.collection.objects.link(o);o.data.materials.append(m)
    if bev:
        b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=2;b.limit_method='ANGLE';b.angle_limit=math.radians(40)
    if glatt:
        for p in me.polygons:p.use_smooth=True
        me.set_sharp_from_angle(angle=math.radians(40)) if hasattr(me,'set_sharp_from_angle') else None
    return o
def prisma(poly,z0,z1):  # Umriss gegen den Uhrzeigersinn
    n=len(poly);v=[(x,y,z0) for x,y in poly]+[(x,y,z1) for x,y in poly];return v,[tuple(range(n))[::-1],tuple(range(n,2*n))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]
def noppen(P,z,m,parent):
    n=20
    for i,(x,y) in enumerate(P):
        pol=[(x+SR*math.cos(2*math.pi*k/n),y+SR*math.sin(2*math.pi*k/n)) for k in range(n)];o=netz('n',*prisma(pol,z-.02,z+SH),m,.03);o.parent=parent
def bogen(ri,ra,a0,h,m,np=2):  # Viertelring, Unterkante z=0
    d=math.pi/2;e=G/ra;k=18;A0=a0+e;A1=a0+d-e
    au=[(ra*math.cos(A0+(A1-A0)*i/k),ra*math.sin(A0+(A1-A0)*i/k)) for i in range(k+1)];inn=[(ri*math.cos(A1-(A1-A0)*i/k),ri*math.sin(A1-(A1-A0)*i/k)) for i in range(k+1)];n=2*(k+1);P=au+inn
    v=[(x,y,G) for x,y in P]+[(x,y,h-G) for x,y in P];f=[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]
    for i in range(k):
        j=n-1-i;f.append((n+i,n+i+1,n+j-1,n+j));f.append((j,j-1,i+1,i))
    o=netz('bogen',v,f,m);r=(ri+ra)/2;noppen([(r*math.cos(a0+d*(i+.5)/np),r*math.sin(a0+d*(i+.5)/np)) for i in range(np)],h-G,m,o);return o
def scheibe(r,h,m,np=None,seg=72):
    o=netz('scheibe',*prisma([(r*math.cos(2*math.pi*k/seg),r*math.sin(2*math.pi*k/seg)) for k in range(seg)],G,h-G),m)
    if np:noppen([(x-(np-1)/2,y-(np-1)/2) for x in range(np) for y in range(np) if math.hypot(x-(np-1)/2,y-(np-1)/2)<r-.35],h-G,m,o)
    return o
def quader(x0,x1,y0,y1,h,m,np=True):
    o=netz('quader',*prisma([(x0+G,y0+G),(x1-G,y0+G),(x1-G,y1-G),(x0+G,y1-G)],G,h-G),m)
    if np:noppen([(x0+.5+i,y0+.5+j) for i in range(round(x1-x0)) for j in range(round(y1-y0))],h-G,m,o)
    return o
def kegel(r0,r1,h,m,seg=72,knopf=False):
    v=[(r0*math.cos(2*math.pi*k/seg),r0*math.sin(2*math.pi*k/seg),G) for k in range(seg)]+[(r1*math.cos(2*math.pi*k/seg),r1*math.sin(2*math.pi*k/seg),h-G) for k in range(seg)]
    o=netz('kegel',v,[tuple(range(seg))[::-1],tuple(range(seg,2*seg))]+[(i,(i+1)%seg,seg+(i+1)%seg,seg+i) for i in range(seg)],m,.05)
    if knopf:noppen([(0,0)],h-G,m,o)
    return o
def flosse(a,m):  # dreieckige Leitflosse, haengt am Rumpf, Ebene radial
    P=[(2.98,.0),(5.1,-1.0),(5.1,.55),(2.98,3.5)];w=.36;ca,sa=math.cos(a),math.sin(a);v=[(r*ca-s*w*sa,r*sa+s*w*ca,z) for s in(-1,1) for r,z in P]
    o=netz('flosse',v,[(0,1,2,3)[::-1],(4,5,6,7)]+[(i,(i+1)%4,4+(i+1)%4,4+i) for i in range(4)],m,.07);bpy.context.view_layer.update();return o
def fenster(a):
    o=netz('rahmen',*prisma([(.98*math.cos(2*math.pi*k/48),.98*math.sin(2*math.pi*k/48)) for k in range(48)],0,.42),GE,.07);g=netz('glas',*prisma([(.68*math.cos(2*math.pi*k/48),.68*math.sin(2*math.pi*k/48)) for k in range(48)],.2,.50),BL,.08);g.parent=o
    o.rotation_euler=(math.pi/2,0,a+math.pi/2);o['r']=2.86;o['a']=a;return o
def steg():
    o=netz('steg',*prisma([(2.6,-1+G),(9-G,-1+G),(9-G,1-G),(2.6,1-G)],G+.004,.4-G-.006),GR);noppen([(3.5+i,-.5+j) for i in range(6) for j in range(2)],.4-G,GR,o);return o
TEILE=[]  # (Objekt, Landezeit, Landeposition, Art)
def teil(o,t,x=0,y=0,z=0,art='b'):o.location=(x,y,z);TEILE.append((o,t,Vector((x,y,z)),art))
Q=[-math.pi/2,-math.pi,math.pi/2,0]  # vorn rechts, vorn links, hinten links, hinten rechts
VER=math.radians(-20)
bp=scheibe(2.0,.4,GR,4);bp.location=(0,0,0);z=.4
# Fuss: Feuerstrahl + Duese (16 Teile, Abstand .25 -> .13)
t=.30;TT=[]
for i in range(16):TT.append(t);t+=.25-.12*(i/15)**.8
k=(3.12-TT[0])/(TT[-1]-TT[0]);TT=[TT[0]+(x-TT[0])*k for x in TT];i=0
for r,m in enumerate([GE,GE,OR,DU]):
    for q in Q:teil(bogen(1.0,2.0,q+(math.pi/4 if r%2 else 0),1.2,m),TT[i],0,0,z);i+=1
    z+=1.2
# Plattform, Ring, Ausleger
teil(scheibe(3.0,.4,WE,6),3.36,0,0,z,'p');z+=.4
teil(scheibe(2.92,.4,NA),3.62,0,0,z,'p');teil(steg(),3.82,0,0,z,'p');z+=.4
# Rumpf: 7 Ringe a 4, dazu 3 Flossen, 2 Fenster
RU=[];Z0=z
for r,m in enumerate([RO,WE,WE,WE,WE,WE,RO]):
    for q in Q:RU.append((lambda q=q,m=m,r=r:bogen(2.0,3.0,q+(math.pi/4 if r%2 else 0),1.2,m,3),z))
    z+=1.2
    if r==3:
        for a in(-122,-31,112):RU.append((lambda a=a:flosse(math.radians(a),RO),Z0))
    if r==5:RU.append(('f',Z0+3.75))
    if r==6:RU.insert(len(RU)-2,('f',Z0+6.15))
n=len(RU);t0,t1=4.02,6.06;s=[(.092-.040*j/(n-1)) for j in range(n)];c=[0]
for x in s[:-1]:c.append(c[-1]+x)
FA=math.radians(-77)
for j,(f,zz) in enumerate(RU):
    tl=t0+c[j]*(t1-t0)/c[-1]
    if f=='f':o=fenster(FA);teil(o,tl,2.86*math.cos(FA),2.86*math.sin(FA),zz,'k')
    else:teil(f(),tl,0,0,zz)
ZR=z
# Startturm rechts: 2x2-Steine, seitliche Klammern, oberer Ausleger, Warnlicht
zt=Z0;TU_=[]
for r in range(7):TU_.append((quader(7,9,-1,1,1.2,TU if r%2==0 else WE),0,0,zt));zt+=1.2
for h in(1,3,5):TU_.append((quader(9,9.45,-.7,.7,.7,GE,False),0,0,Z0+h*1.2+.25))
TU_=[TU_[i] for i in(0,1,7,2,3,8,4,5,9,6)]
for j,(o,x,y,zz) in enumerate(TU_):teil(o,6.13+j*.073,x,y,zz)
so=scheibe(2.92,.4,NA);sb=steg();sb.parent=so;teil(so,6.88,0,0,ZR,'p');teil(scheibe(.55,.7,OR),6.97,8,0,ZR+.4+.18,'k')
# Deckel, Spitze, Antenne
z=ZR+.4;teil(scheibe(3.0,.4,WE,None),7.08,0,0,ZR+.4,'p');z=ZR+.8
teil(kegel(2.75,2.05,1.5,RO),7.24,0,0,z,'p');z+=1.5;teil(kegel(2.05,1.15,1.5,RO),7.38,0,0,z,'p');z+=1.5;teil(kegel(1.15,.42,1.1,RO),7.52,0,0,z,'p');z+=1.1
an=netz('antenne',*prisma([(.13*math.cos(2*math.pi*k/24),.13*math.sin(2*math.pi*k/24)) for k in range(24)],-.3,1.9),NA,.02);ku=bpy.ops.mesh.primitive_uv_sphere_add(radius=.34,location=(0,0,2.05),segments=32,ring_count=20);kg=bpy.context.object;kg.data.materials.append(GE);[setattr(p,'use_smooth',True) for p in kg.data.polygons];kg.parent=an
teil(an,7.785,0,0,z,'z');TOP=z+2.4
# Drehung des ganzen Modells: Eltern-Leerobjekt
W=bpy.data.objects.new('modell',None);S.collection.objects.link(W);W.rotation_euler=(0,0,VER)
for o in[bp]+[x[0] for x in TEILE]:o.parent=W
json.dump([(round(t,4),a) for _,t,_,a in TEILE],open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'rakete_zeiten.json'),'w'))
# Kamera: ruhig zurueck, Sockel bleibt am selben Ort im Bild
def smooth(x):x=max(0,min(1,x));return x*x*(3-2*x)
KF=[(0,12.6),(1.2,14.2),(2.6,17.5),(3.6,23.5),(4.6,27),(5.6,35),(6.6,41.5),(7.6,46.5),(8.4,48.0)]
def hf(t):
    for (a,x),(b,y) in zip(KF,KF[1:]):
        if t<=b:break
    return x+(y-x)*max(0,min(1,(t-a)/(b-a)))
def hg(t):  # geglaettet
    w=[math.exp(-(d/.32)**2) for d in[i*.08 for i in range(-10,11)]];return sum(a*hf(max(0,min(8.4,t+i*.08))) for a,i in zip(w,range(-10,11)))/sum(w)
FOV=math.radians(21);PI=math.radians(24);ca=bpy.data.cameras.new('k');ca.sensor_fit='VERTICAL';ca.angle=FOV;ca.clip_end=800;K=bpy.data.objects.new('k',ca);S.collection.objects.link(K);S.camera=K;K.rotation_euler=(math.pi/2-PI,0,0)
fw=Vector((0,math.cos(PI),-math.sin(PI)));up=Vector((0,math.sin(PI),math.cos(PI)))
for f in range(-1,N+1):
    t=f/FPS;h=hg(t);x=.055*h*9/16*smooth((t-3.2)/1.6);K.location=Vector((x,0,0))+up*(.215*h)-fw*(h/2/math.tan(FOV/2));K.keyframe_insert('location',frame=f)
# Fallbewegung: Auslauf, danach fest
for o,tl,p,a in TEILE:
    f1=tl*FPS;D=.86*hg(tl)/math.cos(PI);st=max(1,int(FALL*FPS))+1
    for k in range(0,st+1):
        u=k/st;q=(1-u)**1.75;o.location=p+Vector((0,0,D*q));o.keyframe_insert('location',frame=f1-FALL*FPS*(1-u))
    o.hide_render=True;o.keyframe_insert('hide_render',frame=max(-1,math.floor(f1-FALL*FPS)-1));o.hide_render=False;o.keyframe_insert('hide_render',frame=math.floor(f1-FALL*FPS))
    for ch in o.children_recursive:
        ch.hide_render=True;ch.keyframe_insert('hide_render',frame=max(-1,math.floor(f1-FALL*FPS)-1));ch.hide_render=False;ch.keyframe_insert('hide_render',frame=math.floor(f1-FALL*FPS))
def kurven(ac):
    if hasattr(ac,'fcurves'):return ac.fcurves
    return [c for l in ac.layers for s in l.strips for b in s.channelbags for c in b.fcurves]
for ac in bpy.data.actions:
    for c in kurven(ac):
        for k in c.keyframe_points:k.interpolation='CONSTANT' if c.data_path=='hide_render' else 'LINEAR'
# Hohlkehle
me=[];R=60;yb=70;pr=[(-140,0),(yb,0)]+[(yb+R*math.sin(a),R-R*math.cos(a)) for a in[math.pi/2*i/24 for i in range(1,25)]]+[(yb+R,260)]
v=[(x,y,z) for y,z in pr for x in(-260,260)];bo=netz('boden',v,[(2*i,2*i+1,2*i+3,2*i+2) for i in range(len(pr)-1)],mat('boden','#c4e2ea',.75,0),0)
# Licht
def fl(loc,ziel,sz,e,c):
    l=bpy.data.lights.new('l','AREA');l.shape='DISK';l.size=sz;l.energy=e;l.color=c;o=bpy.data.objects.new('l',l);S.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector(ziel)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
fl((78,-62,114),(0,0,6),33,232000,(1,.95,.87))
sl=bpy.data.lights.new('s','SUN');sl.energy=.55;sl.angle=.9;sl.color=(.88,.94,1);so2=bpy.data.objects.new('s',sl);S.collection.objects.link(so2);so2.rotation_euler=(math.radians(58),0,math.radians(-42))
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.90,.96,1,1);w.node_tree.nodes['Background'].inputs[1].default_value=.46
c=S.cycles;S.render.engine='CYCLES';c.device='CPU';c.samples=SP;c.use_adaptive_sampling=True;c.adaptive_threshold=.03;c.use_denoising=True;c.denoiser='OPENIMAGEDENOISE';c.max_bounces=5;c.diffuse_bounces=3;c.glossy_bounces=2;c.sample_clamp_indirect=4;c.seed=7
S.render.use_motion_blur=True;S.render.motion_blur_shutter=.8;S.render.use_persistent_data=True;S.render.fps=FPS;S.frame_start=0;S.frame_end=N-1
S.render.resolution_x=1080;S.render.resolution_y=1920;S.render.resolution_percentage=PCT;S.view_settings.view_transform='Standard';S.view_settings.exposure=float(os.environ.get('EXPO','0'));S.render.image_settings.file_format='JPEG';S.render.image_settings.quality=95
os.makedirs(OUT,exist_ok=True)
L=[int(x) for x in os.environ['BILDER'].split(',')] if 'BILDER' in os.environ else range(A,B)
for f in L:
    p=f'{OUT}/{f:04d}.jpg'
    if os.path.exists(p) and 'BILDER' not in os.environ:continue
    S.frame_set(f);S.render.filepath=p[:-4]+'.tmp.jpg';bpy.ops.render.render(write_still=True);os.replace(p[:-4]+'.tmp.jpg',p)
