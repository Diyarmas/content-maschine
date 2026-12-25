# 3D-Riff (Such dir einen Fisch aus). python riff.py <aus.png> <prozent> <samples> <nr> <bg|fisch|tinte|krake>   200 px = 1 Einheit
import os
q=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'markt.py')).read();exec(q[q.index('import bpy'):q.index('# ---------- Stand ----------')])
RR=random.Random(11);NR=int(U);aug=mat('aug','#0d0b0e',.06,coat=1);hell=mat('hell','#ffffff',.3,em=.7);skl=mat('skl','#ffffff',.18,coat=.8)
def streif(n,stops,axis='X',ro=.28):
    m=mat(n,'#ffffff',ro,coat=.55,sss=.08);nt=m.node_tree;b=nt.nodes['Principled BSDF'];tc=nt.nodes.new('ShaderNodeTexCoord');sx=nt.nodes.new('ShaderNodeSeparateXYZ');mp=nt.nodes.new('ShaderNodeMath');mp.operation='MULTIPLY_ADD';mp.inputs[1].default_value=.5;mp.inputs[2].default_value=.5;r=nt.nodes.new('ShaderNodeValToRGB');r.color_ramp.interpolation='LINEAR';e=r.color_ramp.elements
    P=[]
    for i,(p,c) in enumerate(stops): P.append((p,c));  (i+1<len(stops)) and P.append((stops[i+1][0]-.008,c))
    while len(e)<len(P): e.new(.5)
    for k,(p,c) in zip(e,P): k.position=p
    for i,(p,c) in enumerate(P): e[i].position=p;e[i].color=lin(c)
    nt.links.new(tc.outputs['Object'],sx.inputs[0]);nt.links.new(sx.outputs[axis],mp.inputs[0]);nt.links.new(mp.outputs[0],r.inputs[0]);nt.links.new(r.outputs[0],b.inputs['Base Color']);return m
B=(.43,.25,.34)
def auf(x,z,f=1.0):  # Punkt auf der vorderen Koerperseite
    return (x*B[0],-B[1]*math.sqrt(max(0,1-x*x-z*z))*f,z*B[2])
def fisch(i,tinte=False):
    e=leer(0,0,0);k=leer(0,0,0);k.parent=e;k.rotation_euler=(0,0,.32)
    K=['#ff7a1a','#1e6bff','#ff6fb0','#ffd21f','#35b84a','#e8232f','#8b45e0','#ffffff','#18c4c0','#7a4a28','#8fa9d6','#ffc21a'];F=['#ff9a3a','#ffd21f','#ff9ccb','#ffb300','#8ade5a','#ff6a5a','#c79bff','#ff8a3a','#0d8f9e','#c99a62','#c6d6f2','#ffe07a']
    if tinte: k1=mat('ti','#2b3560',.22,coat=.9);k2=mat('tif','#3a4678',.3,coat=.6)
    else:
        k2=mat('fl'+str(i),F[i],.35,coat=.4,sss=.2)
        k1={0:lambda:streif('k0',[(0,'#ff7a1a'),(.2,'#1b1b24'),(.23,'#ffffff'),(.34,'#1b1b24'),(.37,'#ff7a1a'),(.6,'#1b1b24'),(.63,'#ffffff'),(.75,'#1b1b24'),(.78,'#ff7a1a')]),3:lambda:streif('k3',[(0,'#ffd21f'),(.2,'#26232c'),(.3,'#ffd21f'),(.42,'#26232c'),(.53,'#ffd21f'),(.65,'#26232c'),(.73,'#ffd21f')]),5:lambda:streif('k5',[(0,'#fff1ea'),(.36,'#e8232f')],'Z'),9:lambda:streif('k9',[(0,'#e9c48f'),(.3,'#7a4a28'),(.42,'#e9c48f'),(.5,'#7a4a28'),(.62,'#e9c48f'),(.7,'#7a4a28')],'Z')}.get(i,lambda:mat('k'+str(i),K[i],.25,coat=.6,sss=.1))()
    ball(0,0,0,1,k1,B,par=k,seg=72)
    for s in(-1,1): ball(-.53,0,s*.13,1,k2,(.2,.045,.105),(0,s*.75,0),k,36)
    ball(-.08,0,.33,1,k2,(.24,.04,.13),(0,-.3,0),k,36);ball(-.12,0,-.31,1,k2,(.13,.035,.1),(0,.5,0),k,30)
    p=ball(-.02,-.27,-.09,1,k2,(.15,.035,.085),(.35,.45,-.35),k,30)
    # Gesicht
    ex,ey,ez=auf(.5,.22);ball(ex,ey+.02,ez,1,skl,(.105,.06,.115),(0,0,.45),k,36);ball(ex+.026,ey-.032,ez,1,aug,(.064,.035,.075),(0,0,.45),k,28);ball(ex+.008,ey-.066,ez+.034,.018,hell,par=k,seg=12)
    ex2=.33;ball(ex2,.12,.09,1,skl,(.07,.06,.09),par=k,seg=24);mo=auf(.86,-.2);kurve([(mo[0]-.075,mo[1]-.028,mo[2]+.012),(mo[0]-.035,mo[1]-.022,mo[2]-.018),(mo[0]+.012,mo[1]-.008,mo[2]-.012),(mo[0]+.04,mo[1]+.02,mo[2]+.022)],.0115,aug,k)
    c=auf(.42,-.2);ball(*c,1,mat('wange','#ff6f8e',.6) if not tinte else mat('tiw','#5a679e',.5),(.05,.02,.03),(0,0,.35),k,20)
    if tinte: return
    if i==2:
        for x,z in((-.1,.45),(-.35,.1),(-.62,.35),(.12,-.05),(-.15,-.4),(-.62,-.2),(.1,.75),(-.38,.72)): ball(*auf(x,z,.985),1,mat('pkt','#ffffff',.3,coat=.5),(.052,.016,.052),(0,0,-x*.9),k,20)
    if i==6:
        st=mat('stern','#ffe04a',.3,coat=.5)
        for x,z,r in((-.18,.15,.095),(-.6,.12,.07),(.1,.66,.06),(-.3,-.45,.065)): o=stern(*auf(x,z,1.02),r,st,k,(pi/2,0,0),.02);o.rotation_euler=(pi/2-z*.7,0,-x*.8)
    if i==7:
        for x,z,a,b in((-.3,.45,.16,.1),(-.65,-.05,.1,.09),(.12,-.35,.11,.07),(.35,.7,.1,.06)): ball(*auf(x,z,.95),1,mat('koi','#ff5a1f',.25,coat=.6),(a,.03,b),(z*.6,.3,-x*.9),k,24)
    if i==4:
        h=leer(.13,0,.3);h.parent=k;h.rotation_euler=(0,.28,0);s=mat('hut','#17171f',.35,coat=.3);zyl(0,0,.02,.19,.025,s,par=h);zyl(0,0,.13,.115,.22,s,bev=.012,par=h);zyl(0,0,.055,.119,.045,mat('hb','#e8232f',.5),par=h)
    if i==5:
        h=leer(.12,0,.305);h.parent=k;h.rotation_euler=(0,.25,0);g_=mat('kr','#ffc933',.18,me=.85);zyl(0,0,.04,.12,.08,g_,par=h,r2=.13)
        for a in range(6): t=a*pi/3+.3;zyl(.122*math.cos(t),.122*math.sin(t),.12,.038,.1,g_,par=h,r2=.004,bev=0,v=16);ball(.124*math.cos(t),.124*math.sin(t),.178,.018,mat('ed','#ff3d6a',.1,coat=1),par=h,seg=12)
    if i==8:
        g_=mat('br','#ff3d6a',.25,coat=.6);torus(ex+.02,ey-.055,ez,.125,.02,g_,(pi/2,0,.42),par=k);kurve([(ex-.1,ey-.03,ez+.02),(ex-.22,ey-.02,ez+.05),(ex-.32,ey+.02,ez+.04)],.016,g_,k);kurve([(ex+.13,ey,ez+.02),(ex+.17,ey+.1,ez+.04)],.016,g_,k)
    if i==1: ball(*auf(-.35,.05,.97),1,mat('fleck','#0c1f5c',.25,coat=.5),(.15,.02,.1),(0,.2,.3),k,28)
    if i==2:
        r_=mat('schl','#e8232f',.45);[ball(.12+a*.085,-.02,.355,1,r_,(.085,.05,.065),(0,a*.4+.2,0),k,24) for a in(-1,1)];ball(.12,-.03,.35,.035,r_,par=k,seg=16)
def krake():
    e=leer(0,0,.5);m=mat('kr_','#7a2fc9',.3,coat=.5,sss=.15);d=mat('krd','#c77dff',.4,sss=.2);k=leer(0,0,0);k.parent=e
    ball(0,.1,.55,1,m,(1.0,.8,1.0),par=k,seg=72);ball(0,-.05,.0,1,m,(.82,.7,.5),par=k,seg=56)
    for j in range(8):
        a=-1.32+j*2.64/7;s=1 if a>0 else -1;x=math.sin(a);l=1.35+.18*math.cos(j*2.1);yy=-.25-.3*math.cos(a)
        P=[(x*.55,-.1,-.12),(x*.95*l,yy,-.5-.12*math.cos(a)),(x*1.25*l,yy-.1,-.95-.2*math.cos(a)),(x*1.5*l+s*.12,yy-.1,-.8-.25*math.cos(a)),(x*1.55*l+s*.2,yy-.1,-.45-.3*math.cos(a)),(x*1.4*l+s*.1,yy-.1,-.42-.3*math.cos(a))]
        c=kurve(P,.2,m,k)
        for q,p in enumerate(c.data.splines[0].points): p.radius=1.05-.16*q
        ball(P[-1][0],P[-1][1],P[-1][2],.05,m,par=k,seg=14)
        for q in(1.2,1.7,2.2,2.7,3.2):
            f=int(q);u=q-f;p=[P[f][w]*(1-u)+P[f+1][w]*u for w in range(3)];ball(p[0]*.96,p[1]-.17+.02*q,p[2]+.05,1,d,(.062,.035,.062),par=k,seg=16)
    for a in(-1,1):
        ball(a*.36,-.62,.42,1,skl,(.27,.16,.3),(0,0,a*.3),k,40);ball(a*.33,-.765,.4,1,mat('iris','#ffd21f',.15,coat=1,em=.3),(.16,.06,.18),(0,0,a*.25),k,30);ball(a*.31,-.815,.39,1,aug,(.075,.03,.13),(0,0,a*.2),k,24);ball(a*.31-.05,-.85,.47,.035,hell,par=k,seg=14);box(a*.38,-.72,.76,.5,.14,.1,m,.04,(0,-a*.42,0),k)
    ball(0,-.70,.02,1,mat('maul','#3a0d3f',.4),(.26,.08,.13),par=k,seg=36);[zyl(a*.1,-.73,.04,.045,.1,weiss,(pi,0,0),0,k,.004,12) for a in(-1,1)]
    for x,y,z,r in((-.55,-.38,.95,.12),(.6,-.3,1.05,.1),(.2,-.45,1.28,.13),(-.15,-.5,1.12,.07)): ball(x,y+.02,z,1,d,(r,r*.55,r),par=k,seg=24)
def bg():
    sand=mat('sand','#e8cf97',.95,var=.12,bs=3,bump=.6);vs=[];fs=[];nx,ny=90,60
    for i in range(nx+1):
        for j in range(ny+1): x=-7+14*i/nx;y=-7+16*j/ny;vs.append((x,y,.16*noise.noise(Vector((x*.6,y*.6,1)))+.05*math.sin(y*7+2.2*noise.noise(Vector((x*.7,y*.5,4))))*.6+max(0,(y-3))*.06))
    for i in range(nx):
        for j in range(ny): a=i*(ny+1)+j;fs.append((a,a+ny+1,a+ny+2,a+1))
    o=flaeche(vs,fs,sand);[setattr(p,'use_smooth',True) for p in o.data.polygons]
    # Wasser-Rueckwand mit Verlauf
    wm=bpy.data.materials.new('wasser');wm.use_nodes=True;nt=wm.node_tree;nt.nodes.remove(nt.nodes['Principled BSDF']);em=nt.nodes.new('ShaderNodeEmission');tc=nt.nodes.new('ShaderNodeTexCoord');sx=nt.nodes.new('ShaderNodeSeparateXYZ');r=nt.nodes.new('ShaderNodeValToRGB');e=r.color_ramp.elements;e[0].position=.0;e[0].color=lin('#0a5a94');e[1].position=1;e[1].color=lin('#6fe3f2');x_=e.new(.45);x_.color=lin('#138fc4');nt.links.new(tc.outputs['Generated'],sx.inputs[0]);nt.links.new(sx.outputs['Z'],r.inputs[0]);nt.links.new(r.outputs[0],em.inputs[0]);em.inputs[1].default_value=1.0;nt.links.new(em.outputs[0],nt.nodes['Material Output'].inputs[0])
    box(0,9.5,8,34,.1,20,wm,0)
    fels=mat('fels','#5b6b7c',.95,var=.3,bs=5,bump=1.2);far=mat('fern','#1f7fae',1)
    def felsen(x,y,z,sx_,sy,sz,m,seed):
        bm=bmesh.new();bmesh.ops.create_icosphere(bm,subdivisions=5,radius=1)
        for v in bm.verts: n=noise.noise(v.co*1.6+Vector((seed,)*3))*.38+noise.noise(v.co*4+Vector((seed,)*3))*.1;v.co*=1+n
        o=neu(bm,x,y,z,(0,0,seed),(sx_,sy,sz));fin(o,m);[setattr(p,'use_smooth',True) for p in o.data.polygons];return o
    for x,y,s,h,sd in((-4.6,8,2.2,3.4,1),(4.8,8.3,2.4,4.2,2),(-1.8,8.8,1.6,1.7,3),(2,8.8,1.5,1.3,5)): felsen(x,y,.3,s,1,h,far,sd)
    for x,y,s,h,sd in((-2.95,2.2,1.15,1.7,7),(3.05,2.4,1.2,2.1,8),(-3.1,.2,.8,.9,9),(3.0,-.1,.8,.75,10)): felsen(x,y,.1,s,.9,h,fels,sd)
    # Korallen (Bild ist ca. 6 Einheiten breit)
    def ast(x,y,z,c,s,n,seed,d=.07):
        Q=random.Random(seed);m=mat('kor'+c,c,.55,bump=.5,bs=30,sss=.15)
        def zweig(p,ri,l,r,t):
            q=p+ri*l;kurve([tuple(p),tuple(p+ri*l*.5+Vector((Q.uniform(-.05,.05),0,0))),tuple(q)],r,m);ball(*q,r*1.12,m,seg=14)
            if t: 
                for a in range(2 if Q.random()<.6 else 3): zweig(q,(ri+Vector((Q.uniform(-.75,.75),Q.uniform(-.35,.35),Q.uniform(0,.45)))).normalized(),l*Q.uniform(.62,.85),r*.78,t-1)
        zweig(Vector((x,y,z)),Vector((0,0,1)),.42*s,d*s,n)
    ast(-2.35,.9,.0,'#ff4f7b',1.35,4,3);ast(2.45,.9,.0,'#ff8a2a',1.4,4,4);ast(-2.0,-1.0,-.05,'#ffd23f' if not(NR and MODE!='bg') else '#5fd14f',.8,3,8);ast(1.55,2.2,.0,'#c257e8',1.1,4,12);ast(-1.35,2.6,.0,'#35d0a8',.95,3,15)
    def roehre(x,y,c,sd,s=1):
        Q=random.Random(sd);m=mat('roe'+c,c,.6,bump=.4,bs=18,sss=.1)
        for j in range(6): a=j*1.05;h=Q.uniform(.5,1.15)*s;dx,dy=.2*s*math.cos(a),.2*s*math.sin(a);lathe([(.09*s,0),(.115*s,h*.7),(.15*s,h),(.12*s,h+.02),(.085*s,h*.8),(0,h*.7)],x+dx,y+dy,0,m,28)
    roehre(2.75,-.95,'#4fa8ff',2,.95);roehre(-2.85,-.55,'#a86bff',5,1.15);roehre(.75,3.4,'#ff6f6f',7,.9)
    def hirn(x,y,s,c): 
        o=felsen(x,y,.12*s,s,s,.75*s,mat('hirn'+c,c,.7,bump=2.2,bs=9,sss=.1),x)
    hirn(1.75,-1.35,.33,'#6fd36a');hirn(-1.2,-1.75,.26,'#ff9ad0');hirn(-2.75,-1.75,.36,'#ffb04a')
    # Seegras
    gr=mat('gras','#2fae5a',.5,sss=.2)
    for i in range(46):
        x=RR.choice([RR.uniform(-3.2,-1.7),RR.uniform(1.8,3.2)]);y=RR.uniform(1.2,3.8);h=RR.uniform(1.4,3.6);P=[(x+.16*math.sin(u*2.2+i)*u/3,y,h*u/6) for u in range(7)];c=kurve(P,.05,gr)
        for q,p in enumerate(c.data.splines[0].points): p.radius=1-.12*q
        c.scale=(1,1,1)
    # Schatztruhe
    t=leer(.35,-.55,.06,-.3);hh=holz('truhe','#8a5228');box(0,0,.18,.85,.5,.36,hh,.02,par=t)
    for x in(-.36,0,.36): box(x,-.005,.185,.07,.52,.38,gold,.01,par=t)
    d=leer(0,.25,.37);d.parent=t;d.rotation_euler=(-1.0,0,0);z=zyl(0,-.25,0,.25,.85,hh,(0,pi/2,0),.01,d)
    for x in(-.36,0,.36): zyl(x,-.25,0,.262,.07,gold,(0,pi/2,0),.005,d)
    for i in range(60): ball(RR.uniform(-.34,.34),RR.uniform(-.17,.17),.36+RR.random()*.1,1,gold,(.06,.06,.018),(RR.random(),RR.random(),0),t,14)
    for c,x,y in(('#ff2f55',-.15,-.1),('#2f8bff',.18,-.05),('#35d07a',.02,.05)): ball(x,y,.47,.055,mat('j'+c,c,.05,coat=1,sss=.4),par=t,seg=8)
    # Seesterne, Muscheln, Steine
    for x,y,c,r in((-.7,-1.2,'#ff5a4a',.2),(1.15,-1.9,'#ffa23a',.17),(-1.75,-2.0,'#e85ad0',.13)): o=stern(x,y,.06,r,mat('ss'+c,c,.7,bump=1,bs=40),None,(0,0,x),.07)
    for i in range(38): x=RR.uniform(-3,3);y=RR.uniform(-2.5,2);s=RR.uniform(.03,.09);ball(x,y,.03,1,mat('st'+str(i%3),['#8d97a3','#c9bfae','#6f7d8c'][i%3],.8),(s*1.3,s,s*.7),(0,0,i),None,16)
licht('AREA',-1.5,-3.5,9.5,700,'#eaffff',2.2,(0,1,0));licht('AREA',4,-5,4,170,'#ffe9d0',3,(0,0,.5));licht('AREA',-4.5,-3,3,110,'#a8e4ff',3,(0,0,.6))
w=bpy.data.worlds.new('W');sc.world=w;w.use_nodes=True;b_=w.node_tree.nodes['Background'];b_.inputs[0].default_value=lin('#8fd8ee');b_.inputs[1].default_value=.55
if MODE in('bg','rv','ra','rk'): bg()
elif MODE=='fisch': fisch(NR)
elif MODE=='tinte': fisch(0,True)
else: krake()
cd=bpy.data.cameras.new('C');co=bpy.data.objects.new('C',cd);sc.collection.objects.link(co);sc.camera=co;r=sc.render;cd.sensor_fit='HORIZONTAL';cd.clip_end=80
if MODE in('bg','rv','ra'): r.resolution_x,r.resolution_y=1080,1920;cd.sensor_width=36;cd.lens=60;co.location=(0,-10.6,2.7);co.rotation_euler=(Vector((0,0,3.35))-co.location).to_track_quat('-Z','Y').to_euler()
elif MODE=='rk': r.resolution_x=r.resolution_y=560;cd.sensor_width=36;cd.lens=70;co.location=(-1.9,-5.0,1.25);co.rotation_euler=(Vector((-1.98,-1.0,.5))-co.location).to_track_quat('-Z','Y').to_euler()
else:
    WH={'fisch':(320,280),'tinte':(320,280),'krake':(1080,760)}[MODE];r.resolution_x,r.resolution_y=int(WH[0]*1.5),int(WH[1]*1.5);cd.type='ORTHO';cd.ortho_scale=WH[0]/200;el_=.12;co.location=(-.06 if MODE!='krake' else 0,-20*math.cos(el_),20*math.sin(el_)+(.05 if MODE!='krake' else .55));co.rotation_euler=(pi/2-el_,0,0)
r.engine='CYCLES';r.film_transparent=MODE not in('bg','rv','ra','rk');cy=sc.cycles;cy.device='CPU';cy.samples=SMP;cy.use_adaptive_sampling=True;cy.adaptive_threshold=.02;cy.use_denoising=True;cy.denoiser='OPENIMAGEDENOISE';cy.max_bounces=6;cy.sample_clamp_indirect=6;cy.seed=3
if MODE=='bg':
    v=w.node_tree;  # leichter Dunst mit der Tiefe
    sc.view_layers[0].use_pass_mist=False
r.resolution_percentage=PCT;r.image_settings.file_format='PNG';r.image_settings.color_mode='RGBA' if MODE not in('bg','rv','ra','rk') else 'RGB';r.filepath=OUT;sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Punchy';sc.view_settings.exposure=.45
if MODE in('rv','ra'):
    from bpy_extras.object_utils import world_to_camera_view as wc
    bpy.context.view_layer.update();q=[wc(sc,co,Vector((-2.0+d,-1.0,h))) for d,h in((-.62,-.05),(.62,1.15))];m=wc(sc,co,Vector((-2.0,-1.0,.5)));print('ZIEL',round(m.x*1080),round((1-m.y)*1920))
    if MODE=='ra': r.use_border=True;r.use_crop_to_border=False;r.border_min_x=max(0,q[0].x-.02);r.border_max_x=min(1,q[1].x+.02);r.border_min_y=q[0].y-.01;r.border_max_y=q[1].y+.01
bpy.ops.render.render(write_still=True)
