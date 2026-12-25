# 3D-Heissluftballons (Such dir einen Ballon aus). python ballone.py <aus.png> <prozent> <samples> <nr> <bg|bal|zu|boss>   200 px = 1 Einheit
import os
q=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'markt.py')).read();exec(q[q.index('import bpy'):q.index('# ---------- Stand ----------')])
RR=random.Random(8);NR=int(U);wei='#fbf6ea'
def prof(t): # t 0 unten..1 oben -> (r,z)
    a=t*pi;r=.52*math.sin(a)**.78 if t<1 else 0;z=.30-.60*math.cos(a)
    if t<.42: r=.52*(.24+.76*math.sin(min(1,t/.42)*pi/2)**1.15);z=-.36+.44*(t/.42)
    else: b=(t-.42)/.58*pi/2;r=.52*math.cos(b)**.86 if b<pi/2 else 0;z=.08+.56*math.sin(b)
    return r,z
def huelle(farbe,k,nu=288,nv=192,rippen=16):
    vs=[];fs=[];mi=[];ms=[];ix={}
    for j in range(nv+1):
        r,z=prof(j/nv)
        for i in range(nu): a=i*2*pi/nu;w=1-.045*abs(math.sin(a*rippen/2))**.6*0+.02*abs(math.cos(a*rippen/2)) if r>0 else 1;vs.append((r*w*math.sin(a),-r*w*math.cos(a),z))
    for j in range(nv):
        for i in range(nu):
            a=((i+.5)/nu*360+180)%360-180;c=farbe(a,(j+.5)/nv)
            if c not in ix: ix[c]=len(ms);ms.append(mat('h'+c,c,.42,coat=.25,sss=.12))
            fs.append((j*nu+i,j*nu+(i+1)%nu,(j+1)*nu+(i+1)%nu,(j+1)*nu+i));mi.append(ix[c])
    me=bpy.data.meshes.new('hu');me.from_pydata(vs,[],fs);o=bpy.data.objects.new('hu',me);sc.collection.objects.link(o);[me.materials.append(m) for m in ms]
    for p,m in zip(me.polygons,mi): p.material_index=m;p.use_smooth=True
    o.parent=k;return o
def balf(i):
    A=[('#e8232f',wei),('#ffd21f','#ff7a1a'),('#1e6bff',wei),('#35b84a','#ffe94a'),('#8b45e0','#ff9ad0'),('#ff6fb0',wei),('#18c4c0','#1a3a8a'),('#ff8a1f','#6a2a10'),('#2a2f55','#ffd21f'),(wei,'#e8232f')][i];a,b=A;g=lambda w:int((w+180)//22.5)
    if i==0: return lambda w,t:a if g(w)%2 else b                       # rot-weisse Streifen
    if i==1: return lambda w,t:a if int(t*9)%2 else b                    # Ringe
    if i==2: return lambda w,t:b if .16<t<.93 and math.hypot(((w+(18 if int(t*7.2)%2 else 0)+180)%36-18)/57.3*prof(t)[0],((t*7.2)%1-.5)/7.2*1.25)<.052 else a # Punkte
    if i==3: return lambda w,t:a if (g(w)+int(t*8))%2 else b             # Karo
    if i==4: return lambda w,t:a if (t*7+abs((w%45)-22.5)/22.5)%2<1 else b # Zickzack
    if i==5:
        def hz(w,t):
            x=w/62;y=(t-.56)/.27+.12;y2=y-math.sqrt(abs(x))*.72+.12
            return b if x*x+y2*y2<.55 and abs(x)<.8 else a
        return hz
    if i==6: return lambda w,t:b if .36<t<.5 or t>.82 else a
    if i==7: return lambda w,t:b if (int((w+180+t*140)//45)%2) else a     # Spirale
    if i==8:
        def st(w,t):
            x=w/58;y=(t-.56)/.27;r=math.hypot(x,y);p=math.atan2(x,y);q=abs(((p/(2*pi/5))+.5)%1-.5)*2;return b if r<.92-.55*q else a
        return st
    return lambda w,t:'#e8232f' if g(w)%6<2 else '#2fa8ff' if g(w)%6<4 else '#ffd21f' # bunt
def ballon(i,zu=False,ort=None,gr=1,rz=0,fn=None):
    k=leer(*(ort or (0,0,-.04)));k.rotation_euler=(.06 if ort is None else 0,0,rz);k.scale=(gr,gr,gr)
    if zu: huelle(lambda w,t:'#8a93ab' if int((w+180)//22.5)%2 else '#9aa3bb',k)
    else: huelle(fn or balf(i),k,*((288,192) if ort is None else (192,128)))
    kb=mat('korb','#5a6076' if zu else '#b0703a',.7,bump=.6,bs=40);rd=mat('rand','#474c60' if zu else '#6a3a1c',.6);se=mat('seil','#6a708a' if zu else '#e8d8b0',.7);r0=prof(0)[0]
    torus(0,0,-.36,r0,.012,rd,par=k);zyl(0,0,-.575,.105,.13,kb,par=k,r2=.115,bev=.01);torus(0,0,-.51,.112,.015,rd,par=k);torus(0,0,-.64,.1,.012,rd,par=k)
    for a in range(6): t=a*pi/3+.3;kurve([(r0*.96*math.sin(t),-r0*.96*math.cos(t),-.36),(.108*math.sin(t),-.108*math.cos(t),-.51)],.0045,se,k,bez=False)
    if not zu: ball(0,0,-.43,1,mat('fl','#ffb02a',.4,em=6),(.022,.022,.05),par=k,seg=16)
def boss():
    k=leer(0,0,.1);d=mat('wo','#3b3f5c',.85,sss=.2);h=mat('wo2','#565c80',.85,sss=.2);s=mat('au','#0d0b14',.1,coat=1);y=mat('ay','#ffe23a',.2,em=1.6)
    for x,y_,z,r_,m in((-1.7,0,.1,.75,d),(-1.0,-.15,.45,.95,h),(0,-.2,.65,1.15,h),(1.05,-.15,.4,.95,h),(1.75,0,.05,.7,d),(-.5,-.5,.0,.85,h),(.6,-.5,.0,.85,h),(0,-.35,-.1,.9,d),(-1.35,-.35,-.1,.6,h),(1.35,-.35,-.1,.62,h)): ball(x,y_,z,r_,m,par=k,seg=64)
    for a in(-1,1): ball(a*.46,-1.32,.42,1,y,(.3,.1,.22),(0,0,a*.2),k,36);ball(a*.42,-1.42,.40,1,s,(.09,.05,.12),(0,0,0),k,24);box(a*.5,-1.42,.66,.62,.12,.12,s,.04,(0,-a*.42,0),k)
    kurve([(-.4,-1.3,-.16),(-.15,-1.4,.0),(.15,-1.4,.0),(.4,-1.3,-.16)],.06,s,k)
    bl=mat('blitz','#fff06a',.3,em=5)
    for x,s_ in((-1.25,1),(1.2,-1)):
        p=[(0,0),(.28,0),(.12,-.34),(.34,-.34),(-.12,-1.0),(.02,-.5),(-.18,-.5)];vs=[(x+s_*a,-.55,-.45+b) for a,b in p];flaeche(vs,[tuple(range(7))],bl,sol=.09,par=k)
def bg():
    w=sc.world.node_tree;w.nodes['Background'].inputs[1].default_value=.55
    wm=bpy.data.materials.new('hi');wm.use_nodes=True;nt=wm.node_tree;nt.nodes.remove(nt.nodes['Principled BSDF']);em=nt.nodes.new('ShaderNodeEmission');tc=nt.nodes.new('ShaderNodeTexCoord');sp=nt.nodes.new('ShaderNodeSeparateXYZ');r=nt.nodes.new('ShaderNodeValToRGB');e=r.color_ramp.elements;e[0].position=.15;e[0].color=lin('#eaf6ff');e[1].position=.62;e[1].color=lin('#3a97ea');n=e.new(.24);n.color=lin('#d6efff');n=e.new(.35);n.color=lin('#9ad8fa')
    nt.links.new(tc.outputs['Generated'],sp.inputs[0]);nt.links.new(sp.outputs['Y'],r.inputs[0]);nt.links.new(r.outputs[0],em.inputs[0]);em.inputs[1].default_value=1.7;nt.links.new(em.outputs[0],nt.nodes['Material Output'].inputs[0])
    o=flaeche([(-26,34,-10),(26,34,-10),(26,34,52),(-26,34,52)],[(0,1,2,3)],wm);tc_=None
    # Generated laeuft ueber die Bounding-Box: Z ist die Hoehe
    nt.links.new(sp.outputs['Z'],r.inputs[0])
    wo=mat('wolke','#ffffff',.9,sss=.25)
    def wolke(x,y,z,s,sd):
        Q=random.Random(sd)
        for j in range(9): a=(j/8-.5)*2;ball(x+a*1.1*s,y+Q.uniform(-.2,.2)*s,z+(.45-abs(a)*.42)*s*Q.uniform(.6,1),1,wo,(.42*s*Q.uniform(.8,1.15),.38*s,.36*s*Q.uniform(.8,1.2)),par=None,seg=36)
    wolke(-2.9,12,9.6,1.1,1);wolke(3.4,14,8.0,1.3,2);wolke(-3.8,16,6.2,1.0,3);wolke(1.0,20,10.9,1.2,4);wolke(3.6,17,4.9,.8,5)
    def berg(cx,cy,b,h,c,sd,schnee=True):
        nx,ny=70,40;vs=[];fs=[]
        for i in range(nx+1):
            for j in range(ny+1):
                x=-b+2*b*i/nx;y=-b*.7+1.4*b*j/ny;d=max(0,1-math.hypot(x/b,y/(b*.7)));z=h*d**1.15*(1+.35*noise.noise(Vector((x*1.3+sd,y*1.3,sd))))+.35*d*noise.noise(Vector((x*3+sd,y*3,2)));vs.append((cx+x,cy+y,z-.2))
        for i in range(nx):
            for j in range(ny): a=i*(ny+1)+j;fs.append((a,a+ny+1,a+ny+2,a+1))
        o=flaeche(vs,fs,mat('be'+c,c,.9,var=.2,bs=3,bump=.4));me=o.data;me.materials.append(mat('schnee','#ffffff',.7,sss=.2))
        for p in me.polygons:
            p.use_smooth=True;z=sum(me.vertices[v].co.z for v in p.vertices)/len(p.vertices);x=me.vertices[p.vertices[0]].co.x
            if schnee and z>h*(.52+.12*noise.noise(Vector((x*2.2,sd,0)))): p.material_index=1
    berg(-3.6,19,4.2,4.4,'#6a86b8',1);berg(3.0,21,4.8,5.0,'#6f8cc0',2);berg(0,24,5,4.0,'#8aa6d0',3);berg(-5.2,14,3.2,2.2,'#5f9a78',4,False);berg(5.0,15,3.4,2.4,'#5a9672',5,False)
    vs=[];fs=[];nx,ny=110,110
    hz_=lambda x,y:.28*noise.noise(Vector((x*.35,y*.35,3)))+.10*noise.noise(Vector((x*1.1,y*1.1,1)))
    for i in range(nx+1):
        for j in range(ny+1): x=-9+18*i/nx;y=-7+27*j/ny;vs.append((x,y,hz_(x,y)))
    for i in range(nx):
        for j in range(ny): a=i*(ny+1)+j;fs.append((a,a+ny+1,a+ny+2,a+1))
    o=flaeche(vs,fs,mat('wiese','#6cc04a',.95,var=.28,bs=2,bump=.5));[setattr(p,'use_smooth',True) for p in o.data.polygons]
    # Fluss
    fl=mat('fluss','#3fb0e8',.08,coat=1,em=.12);P=[(1.6*math.sin(y*.42+.6)*(.35+y*.045)+.2,y) for y in [(-7+i*.45) for i in range(54)]];vs=[];fs=[]
    for i,(x,y) in enumerate(P): b=.55-.008*i;vs+=[(x-b,y,max(hz_(x-b,y),hz_(x,y),hz_(x+b,y))+.05),(x+b,y,max(hz_(x-b,y),hz_(x,y),hz_(x+b,y))+.05)]
    fs=[(2*i,2*i+1,2*i+3,2*i+2) for i in range(len(P)-1)];ob_=flaeche(vs,fs,fl);[setattr(p,'use_smooth',True) for p in ob_.data.polygons]
    st=mat('stamm','#7a4a28',.9)
    for i in range(170):
        x=RR.uniform(-7,7);y=RR.uniform(-3.5,16);xm=1.6*math.sin(y*.42+.6)*(.35+y*.045)+.2
        if abs(x-xm)<.95: continue
        s=RR.uniform(.5,1.05);z=hz_(x,y);zyl(x,y,z+.1*s,.04*s,.24*s,st,v=10)
        c=RR.choice(['#2f8a4a','#3f9e52','#267a44','#58ae4a']);g_=mat('ba'+c,c,.85,var=.2)
        if i%3: [zyl(x,y,z+(.32+.22*q_)*s,(.26-.06*q_)*s,.34*s,g_,r2=.01,v=16,bev=0) for q_ in range(3)]
        else: ball(x,y,z+.45*s,.26*s,g_,seg=20)
    def haus(x,y,c,rz):
        t=leer(x,y,hz_(x,y),rz);box(0,0,.2,.55,.42,.42,mat('ha'+c,c,.8),.02,(0,0,0),t);vs=[(-.33,-.26,.4),(.33,-.26,.4),(.33,.26,.4),(-.33,.26,.4),(-.33,0,.7),(.33,0,.7)];flaeche(vs,[(0,1,5,4),(3,2,5,4),(0,3,4),(1,2,5)],mat('dach','#d8483a',.7),par=t);box(0,-.215,.14,.12,.02,.22,holz_('t'),.005,(0,0,0),t);[box(a*.17,-.215,.24,.1,.02,.1,mat('fe','#fff0a0',.4,em=1),.005,(0,0,0),t) for a in(-1,1)]
    global holz_;holz_=lambda n:mat('tu'+n,'#6a3a1c',.7)
    haus(-2.1,2.0,'#fff4e0',.3);haus(-2.9,3.2,'#ffe0c0',-.2);haus(2.6,4.6,'#f4f4ff',-.4);haus(-1.9,5.6,'#ffe8d0',.5)
ZB=(1.9,1.4,5.35);ZG=1.42
def misch(a,b,u): A,B=[tuple(int(h[i:i+2],16) for i in(1,3,5)) for h in(a,b)];return '#'+''.join('%02x'%round(p+(q_-p)*u) for p,q_ in zip(A,B))
def ziel(): c=misch('#ff74b4','#b25ce8',U);ballon(5,ort=ZB if MODE!='tal_k' else (0,-2,9),gr=ZG if MODE!='tal_k' else 1,rz=.35,fn=lambda w,t:'#fff4e0' if int((w+180)//22.5)%4==1 or t>.9 else c)
def tal():
    bg();ziel()
    for i,o,g_,rz in((0,(-1.75,-2.2,4.35),1.75,.2),(1,(-.2,2.5,7.1),1.75,-.3),(2,(-2.9,3.5,7.4),1.9,.1),(3,(3.1,3.5,6.9),1.8,.4),(8,(.5,-1.6,3.6),1.4,0),(4,(-3.4,6.5,4.6),1.9,.2),(7,(3.6,6,3.7),1.6,.5),(6,(1.3,9,8.6),1.7,-.2),(9,(-1.1,11,5.4),1.7,.3)): ballon(i,ort=o,gr=g_,rz=rz)
w=bpy.data.worlds.new('W');sc.world=w;w.use_nodes=True;b_=w.node_tree.nodes['Background'];b_.inputs[0].default_value=lin('#cfe6ff');b_.inputs[1].default_value=.75
if MODE in('bg','tal','tal_a'): licht('SUN',-6,-8,12,3.6,'#fff0d8',.02,(0,4,0))
else: licht('AREA',-3,-5,6.5,560,'#fff6ea',2.2,(0,0,0));licht('AREA',4,-4,2,170,'#ffe0b8',3,(0,0,0));licht('AREA',0,4,5,200,'#bfe0ff',3,(0,0,0))
if MODE=='bg': bg()
elif MODE in('tal','tal_a'): tal()
elif MODE=='tal_k': bg();ziel()
elif MODE=='bal': ballon(NR)
elif MODE=='zu': ballon(0,True)
else: boss()
cd=bpy.data.cameras.new('C');co=bpy.data.objects.new('C',cd);sc.collection.objects.link(co);sc.camera=co;r=sc.render;cd.sensor_fit='HORIZONTAL';cd.clip_end=90
if MODE in('bg','tal','tal_a'): r.resolution_x,r.resolution_y=1080,1920;cd.sensor_width=36;cd.lens=46;co.location=(0,-11,4.4);co.rotation_euler=(Vector((0,8,4.9))-co.location).to_track_quat('-Z','Y').to_euler()
elif MODE=='tal_k': r.resolution_x=r.resolution_y=560;cd.lens=85;co.location=(.2,-6.6,9.0);co.rotation_euler=(Vector((0,-2,9.0))-co.location).to_track_quat('-Z','Y').to_euler()
else:
    WH={'bal':(300,280),'zu':(300,280),'boss':(1080,760)}[MODE];r.resolution_x,r.resolution_y=int(WH[0]*1.5),int(WH[1]*1.5);cd.type='ORTHO';cd.ortho_scale=(WH[0]/200)*(1 if MODE!='boss' else .98);co.location=(0,-20,1.2);co.rotation_euler=(Vector((0,0,0))-co.location).to_track_quat('-Z','Y').to_euler()
r.engine='CYCLES';r.film_transparent=MODE in('bal','zu','boss');cy=sc.cycles;cy.device='CPU';cy.samples=SMP;cy.use_adaptive_sampling=True;cy.adaptive_threshold=.03;cy.use_denoising=True;cy.denoiser='OPENIMAGEDENOISE';cy.max_bounces=5
r.resolution_percentage=PCT;r.image_settings.file_format='PNG';r.image_settings.color_mode='RGBA' if MODE in('bal','zu','boss') else 'RGB';r.filepath=OUT;sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Punchy';sc.view_settings.exposure=.45 if MODE in('bg','tal','tal_a','tal_k') else .75
if MODE in('tal','tal_a'):
    from bpy_extras.object_utils import world_to_camera_view as wc
    bpy.context.view_layer.update();z=Vector(ZB);q=[wc(sc,co,z+Vector((d*.56*ZG,0,h*ZG))) for d,h in((-1,-.68),(1,.68))];m=wc(sc,co,z+Vector((0,0,.1*ZG)));print('ZIEL',round(m.x*1080),round((1-m.y)*1920),[(round(v.x*1080),round((1-v.y)*1920)) for v in q])
    if MODE=='tal_a': r.use_border=True;r.use_crop_to_border=False;r.border_min_x=max(0,q[0].x-.05);r.border_max_x=min(1,q[1].x+.05);r.border_min_y=q[0].y-.03;r.border_max_y=q[1].y+.03
bpy.ops.render.render(write_still=True)
