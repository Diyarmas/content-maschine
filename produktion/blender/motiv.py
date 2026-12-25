# Motive fuer Schnitt-/Press-Raster. python motiv.py <aus.png> <prozent> <samples> <0> <japan|gorilla|tisch17|tisch25>
import os
q=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'markt.py')).read();exec(q[q.index('import bpy'):q.index('# ---------- Stand ----------')])
RR=random.Random(5)
def welt(c,s):
    w=bpy.data.worlds.new('W');sc.world=w;w.use_nodes=True;b=w.node_tree.nodes['Background'];b.inputs[0].default_value=lin(c);b.inputs[1].default_value=s
def licht_(t,x,y,z,e,c,size,ziel=(0,0,0)):
    l=bpy.data.lights.new('l',t);l.energy=e;l.color=lin(c)[:3]
    if t=='AREA': l.size=size
    if t=='SUN': l.angle=size
    o=bpy.data.objects.new('l',l);sc.collection.objects.link(o);o.location=(x,y,z);o.rotation_euler=(Vector(ziel)-Vector((x,y,z))).to_track_quat('-Z','Y').to_euler()
def verlauf(n,st):
    m=bpy.data.materials.new(n);m.use_nodes=True;nt=m.node_tree;nt.nodes.remove(nt.nodes['Principled BSDF']);em=nt.nodes.new('ShaderNodeEmission');tc=nt.nodes.new('ShaderNodeTexCoord');sx=nt.nodes.new('ShaderNodeSeparateXYZ');r=nt.nodes.new('ShaderNodeValToRGB');e=r.color_ramp.elements
    while len(e)<len(st): e.new(.5)
    for k,(p,c) in zip(e,st): k.position=p;k.color=lin(c)
    nt.links.new(tc.outputs['Generated'],sx.inputs[0]);nt.links.new(sx.outputs['Z'],r.inputs[0]);nt.links.new(r.outputs[0],em.inputs[0]);nt.links.new(em.outputs[0],nt.nodes['Material Output'].inputs[0]);return m
cd=bpy.data.cameras.new('C');co=bpy.data.objects.new('C',cd);sc.collection.objects.link(co);sc.camera=co;r=sc.render;cd.sensor_fit='HORIZONTAL';cd.sensor_width=36
def kam(p,z,l): co.location=p;co.rotation_euler=(Vector(z)-Vector(p)).to_track_quat('-Z','Y').to_euler();cd.lens=l
def japan():
    box(0,40,14,120,.1,44,verlauf('him',[(0,'#ffe3c9'),(.2,'#ffd0b8'),(.38,'#8fd0f8'),(1,'#1f7ff0')]),0)
    # Fuji mit Schneekappe
    vs=[];fs=[];n=160;m_=60;H=16.5
    for j in range(m_+1):
        v=j/m_;rad=1.1+15.5*(1-v)**1.75
        for i in range(n):
            a=2*pi*i/n;k=1+.05*noise.noise(Vector((math.cos(a)*3,math.sin(a)*3,v*5)))*(1-v)+.03*math.sin(a*13+v*4)*(1-v*.6);vs.append((-3.6+rad*k*math.cos(a),30+rad*k*math.sin(a)*.7,v*H*(1 if j<m_ else .97)))
    for j in range(m_):
        for i in range(n): a=j*n+i;b=j*n+(i+1)%n;fs.append((a,b,b+n,a+n))
    fs.append(tuple(range(m_*n,m_*n+n)))
    me=bpy.data.meshes.new('f');me.from_pydata(vs,[],fs);o=bpy.data.objects.new('f',me);sc.collection.objects.link(o);bl=mat('berg','#4d6fa8',.9,bump=.6,bs=2);sn=mat('schnee','#ffffff',.6,em=.25);me.materials.append(bl);me.materials.append(sn)
    for p in me.polygons:
        c=p.center;a=math.atan2(c.y-30,c.x+3.6);p.use_smooth=True;p.material_index=1 if c.z>H*(.60+.075*math.sin(a*11)+.05*math.sin(a*23+1)) else 0
    # Huegel + See
    for x,y,s,h,c in((-14,22,9,2.6,'#5d9a78'),(12,24,11,3.2,'#4f8f72'),(0,20,14,1.6,'#6fae7c')): ball(x,y,0,1,mat('h'+c,c,.95,bump=.8,bs=5),(s,4,h),seg=64)
    box(0,10,-.2,60,16,.3,mat('see','#6fb6dc',.12,coat=.6),0)
    # Pagode rechts
    ro=mat('rot','#d8332c',.5,coat=.2);ws=mat('wand','#fff1e2',.7);da=mat('dach','#3b4a5e',.55,bump=.5,bs=20);go_=mat('gold_','#ffc93a',.25,me=.9)
    P=leer(4.9,4.2,-.2);P.scale=(1,1,1)
    z=.0;box(0,0,.25,4.2,4.2,.5,mat('stein','#b9b3a8',.9),.03,par=P)
    for i in range(5):
        w=2.75-.33*i;h=1.05-.07*i;z0=.5+sum((1.05-.07*k)+.62 for k in range(i));box(0,0,z0+h/2,w,w,h,ws,.01,par=P)
        for x in(-1,-.33,.33,1): box(x*w*.48,-w/2-.02,z0+h/2,.12,.08,h,ro,.01,par=P);box(w/2+.02,x*w*.48,z0+h/2,.08,.12,h,ro,.01,par=P)
        box(0,-w/2-.03,z0+.09,w+.1,.08,.16,ro,.01,par=P);box(0,0,z0+h+.03,w+.55,w+.55,.1,ro,.01,par=P)
        zyl(0,0,z0+h+.30,(w+1.5)/1.414,.46,da,(0,0,pi/4),0,P,(w*.42)/1.414*1.1,4)
        for sx in(-1,1):
            for sy in(-1,1): ball(sx*(w+1.5)/2,sy*(w+1.5)/2,z0+h+.17,.11,go_,par=P,seg=12)
    zyl(0,0,8.85,.07,1.9,go_,par=P)
    for k in range(5): zyl(0,0,8.35+.27*k,.26-.03*k,.07,go_,par=P)
    ball(0,0,9.85,.15,go_,par=P,seg=16)
    # Kirschblueten vorn: Aeste + Bluetenballen
    a=mat('ast','#5a3a30',.9,bump=.8,bs=10);bt=[mat('b'+str(i),c,.7,sss=.3) for i,c in enumerate(('#ffb3cf','#ff8fb8','#ffd3e2','#ffc2d8'))]
    def zweig(P,rd,n,s):
        kurve(P,rd,a)
        for i in range(n):
            u=RR.random();k=min(len(P)-2,int(u*(len(P)-1)));f=u*(len(P)-1)-k;p=[P[k][w]*(1-f)+P[k+1][w]*f for w in range(3)];d=s*(.4+.6*RR.random());ball(p[0]+RR.gauss(0,.5)*s*1.6,p[1]+RR.gauss(0,.35),p[2]+RR.gauss(0,.42)*s*1.6,1,RR.choice(bt),(d*.36,)*3,seg=10)
    zweig([(-6.8,-1.5,7.6),(-4.8,-1.4,8.5),(-2.6,-1.3,8.3),(-.6,-1.2,8.9)],.1,170,.62);zweig([(-6.8,-1,4.6),(-5.7,-1,5.3),(-4.9,-1,5.4)],.08,60,.5)
    zweig([(-7,-2,.2),(-4,-2,.7),(-1,-2,.4),(2,-2,.3),(5,-2,0),(7.5,-2,.6)],.1,560,.98)
    for i in range(70): ball(RR.uniform(-6,6),RR.uniform(-1,3),RR.uniform(1,9),1,RR.choice(bt),(.055,.03,.05),(RR.random()*3,RR.random()*3,0),seg=8)
    welt('#bfe2ff',.75);licht_('SUN',-8,-14,16,3.4,'#fff0dc',.05);licht_('AREA',0,-9,8,500,'#ffe9f0',8,(0,0,3));kam((0,-14.5,4.1),(0,8,5.0),36);r.resolution_x=r.resolution_y=1024;sc.view_settings.exposure=.5
def gorilla():
    fe=mat('fell','#2f3444',.8,bump=2.2,bs=22,var=.6);fe2=mat('fell2','#3a3d4a',.85,bump=1.4,bs=22,var=.4);ha=mat('haut','#15151b',.42,coat=.35,bump=.5,bs=9);ha2=mat('haut2','#2b2a33',.45,coat=.3,bump=.4,bs=8)
    # Dschungel
    box(0,7,3,30,.1,22,verlauf('dsch',[(0,'#123a24'),(.4,'#2f8a45'),(.75,'#7ccf5a'),(1,'#d8f0a0')]),0)
    gr=[mat('bl'+str(i),c,.5,sss=.2) for i,c in enumerate(('#2f9a48','#1f7a3c','#58bd4c','#176035'))]
    for i in range(80):
        s=RR.choice((-1,1));x=s*RR.uniform(2.6,6.4);z=RR.uniform(-3.4,5.8);y=RR.uniform(1.2,4.5);ball(x,y,z,1,RR.choice(gr),(RR.uniform(.7,1.5),.05,RR.uniform(.18,.34)),(RR.uniform(-.4,.4),RR.uniform(-1.4,1.4),RR.uniform(-.5,.5)),seg=20)
    # Schultern, Hals, Kopf
    ball(0,1.2,-3.6,1,fe,(4.3,1.9,2.6),seg=64);ball(0,.5,-1.5,1,fe,(2.3,1.5,1.7),seg=48)
    for s in(-1,1): ball(s*3.1,.7,-3.0,1,fe2,(1.6,1.4,1.9),seg=48)
    ball(0,.25,.95,1,fe,(2.02,1.75,2.2),seg=72);ball(0,.45,2.75,1,fe,(1.25,1.2,1.05),seg=56)
    for s in(-1,1): ball(s*1.62,-.05,-.15,1,fe,(.8,1.0,1.15),seg=40);ball(s*2.05,.45,.8,1,ha2,(.26,.2,.4),(0,s*.2,0),seg=28)
    # Gesicht
    ball(0,-.95,.72,1,ha,(1.38,.85,1.22),seg=64);ball(0,-1.35,-.38,1,ha2,(1.2,.92,.92),seg=64)
    for s in(-1,1): ball(s*.58,-1.62,1.32,1,ha,(.7,.42,.3),(0,s*-.16,0),seg=40);ball(s*.8,-1.5,.35,1,ha2,(.5,.42,.36),seg=32)
    au=mat('augw','#f0dfc4',.25,coat=1);ir=mat('iris_','#7a3f14',.12,coat=1);sw=mat('pup','#050507',.05,coat=1);gl=mat('glz','#ffffff',.2,em=1.5)
    for s in(-1,1): ball(s*.56,-1.6,.94,1,au,(.27,.2,.2),seg=32);ball(s*.55,-1.755,.94,1,ir,(.155,.08,.155),seg=28);ball(s*.545,-1.81,.94,1,sw,(.08,.05,.08),seg=20);ball(s*.545-.05,-1.85,1.0,.032,gl,seg=10);ball(s*.57,-1.62,1.1,1,ha,(.36,.26,.13),seg=28)
    ball(0,-2.02,.3,1,ha,(.62,.4,.4),seg=48)
    for s in(-1,1): ball(s*.36,-2.2,.2,1,ha,(.34,.28,.28),seg=40);ball(s*.33,-2.42,.16,1,sw,(.16,.1,.13),(0,s*.5,0),seg=24)
    kurve([(-.72,-2.02,-.52),(-.38,-2.24,-.66),(0,-2.3,-.62),(.38,-2.24,-.66),(.72,-2.02,-.52)],.04,sw);ball(0,-1.95,-.86,1,ha2,(.72,.36,.24),seg=40)
    # Fellbueschel als Saum
    for i in range(0):
        a=RR.uniform(-.35,pi+.35);R1=RR.uniform(.93,1.06);x=2.02*math.cos(a)*R1;z=.95+2.35*math.sin(a)*R1;c=bpy.data.objects.new
        zyl(x,.1+RR.uniform(-.5,.3),z,.05,.42,RR.choice((fe,fe2)),(RR.uniform(-.3,.3),pi/2-a+RR.uniform(-.5,.5),0),0,None,.004,6)
    welt('#c8f0c0',.5);licht_('AREA',-5,-7,6,900,'#fff2d8',3,(0,0,.6));licht_('AREA',5,-5,3,420,'#bfe8ff',3,(0,0,.4));licht_('AREA',0,3.5,7,700,'#eaffb0',3,(0,0,1.6));kam((0,-12.5,.9),(0,0,.45),68);r.resolution_x=r.resolution_y=1024;sc.view_settings.exposure=.95
def tisch(art):
    if art==17: tm=mat('tisch','#f4e6cf',.8,var=.05,bs=3);bm_=holz('brett_','#e8bd7e',(1.2,12,12));welt('#fff4e4',.85)
    else: tm=mat('tisch','#33424f',.7,var=.12,bs=3);bm_=holz('brett_','#a8683a',(1.2,12,12));welt('#dfe9ff',.6)
    box(0,0,-.35,40,40,.2,tm,0);box(0,0,-.13,5.35,5.6,.26,bm_,.09)
    if art==17: zyl(0,3.02,-.13,.62,.262,bm_,(0,0,0),.04);zyl(0,3.12,-.02,.24,.3,mat('loch','#c99a60',.9),(0,0,0),0)
    licht_('AREA',-4.5,4.5,8,700 if art==17 else 620,'#fff3df',3.4,(0,0,0));licht_('AREA',5,-4,7,180,'#d8e8ff',4,(0,0,0));kam((0,-8.4,13.4),(0,-.1,0),80);r.resolution_x,r.resolution_y=1080,1920;sc.view_settings.exposure=.75 if art==17 else .6
    # Ecken der Blockoberseite (Kante 4,3; Hoehe .55) in Pixeln
    from bpy_extras.object_utils import world_to_camera_view as wc
    r.resolution_percentage=PCT;bpy.context.view_layer.update();E=[];a=2.15
    for z in(.8,0):
        for x,y in((-a,a),(a,a),(a,-a),(-a,-a)): p=wc(sc,co,Vector((x,y,z)));E.append((round(p.x*1080,1),round((1-p.y)*1920,1)))
    print('ECKEN',E)
{'japan':japan,'gorilla':gorilla,'tisch17':lambda:tisch(17),'tisch25':lambda:tisch(25)}[MODE]()
r.engine='CYCLES';cy=sc.cycles;cy.device='CPU';cy.samples=SMP;cy.use_adaptive_sampling=True;cy.adaptive_threshold=.02;cy.use_denoising=True;cy.denoiser='OPENIMAGEDENOISE';cy.max_bounces=6;cy.sample_clamp_indirect=6;cy.seed=2
r.resolution_percentage=PCT;r.image_settings.file_format='PNG';r.image_settings.color_mode='RGB';r.filepath=OUT;sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Punchy'
bpy.ops.render.render(write_still=True)
