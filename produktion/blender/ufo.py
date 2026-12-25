# 3D-Weltraum (Such dir ein Alien aus). python ufo.py <aus.png> <prozent> <samples> <nr> <bg|ufo|zu|boss>   200 px = 1 Einheit
import os
q=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'markt.py')).read();exec(q[q.index('import bpy'):q.index('# ---------- Stand ----------')])
RR=random.Random(5);NR=int(U);aug=mat('aug','#0d0b14',.06,coat=1);hell=mat('hell','#ffffff',.3,em=.9);skl=mat('skl','#ffffff',.18,coat=.8)
def glas():
    m=mat('glas','#d8f4ff',.03,coat=1);b=m.node_tree.nodes['Principled BSDF'];b.inputs['Alpha'].default_value=.07;return m
def ufo(i,zu=False,ort=None,gr=1,kipp=0,hf=None,kf=None):
    k=leer(*(ort or (0,0,0)));k.rotation_euler=(.10,kipp,0);k.scale=(gr,gr,gr)
    K=['#ff7a1a','#1e6bff','#ff6fb0','#ffd21f','#35b84a','#e8232f','#8b45e0','#f4f4f8','#18c4c0','#7a4a28'];H=['#ffd9a8','#bfe0ff','#fff0a8','#7a4adf','#ffe94a','#ffe0d0','#8ff07a','#ff9ad0','#ffb36b','#b8e986']
    c='#7f8ba8' if zu else kf or K[i];m=mat('ru'+c,c,.24,me=.1,coat=.55);d=mat('rd','#4c5674' if zu else '#e9edf6',.28,me=.5,coat=.5)
    lathe([(0,-.17),(.20,-.165),(.34,-.12),(.56,-.045),(.60,0),(.56,.04),(.36,.105),(.29,.125),(0,.13)],0,0,-.13,m,72,k)
    torus(0,0,-.128,.587,.028,d,par=k);lathe([(0,-.235),(.12,-.235),(.19,-.2),(.21,-.155),(0,-.15)],0,0,-.13,d,48,k)
    for j in range(12): a=j*pi/6+.13;ball(.47*math.cos(a),.47*math.sin(a),-.055,.036,mat('la'+('z' if zu else str(j%2)),'#aab6d8' if zu else ['#fff6c0','#ffffff'][j%2],.2,em=.25 if zu else 1.3),par=k,seg=16)
    torus(0,0,.0,.292,.026,d,par=k)
    if zu:
        ball(0,0,.0,1,mat('kup','#2b3560',.1,me=.55,coat=1),(.285,.285,.36),par=k,seg=64);kurve([(0,-.288,.02),(0,-.27,.16),(0,-.17,.3),(0,0,.365)],.012,d,k);return
    # Alien
    h=mat('al'+str(i)+(hf or ''),hf or H[i],.35,coat=.35,sss=.2);e=leer(0,-.02,.10);e.parent=k
    ball(0,0,-.05,1,h,(.15,.12,.12),par=e,seg=30);fo={1:(.17,.15,.2),3:(.2,.16,.15),6:(.15,.14,.21),7:(.2,.16,.17)}.get(i,(.175,.155,.17));ball(0,0,.10,1,h,fo,par=e,seg=44);yv=-fo[1]
    def auge(x,z,r): ball(x,yv*.86,z,1,skl,(r,r*.6,r*1.1),(0,0,x*1.6),e,28);ball(x*.95,yv*.86-r*.42,z,1,aug,(r*.58,r*.35,r*.68),(0,0,x*1.6),e,22);ball(x*.95-r*.2,yv*.86-r*.76,z+r*.28,r*.17,hell,par=e,seg=10)
    if i in(1,4): auge(0,.125,.092)
    elif i in(6,3): [auge(x,.13+(.0 if x else .035),.05) for x in(-.095,0,.095)]
    else: [auge(x,.12,.062) for x in(-.068,.068)]
    kurve([(-.05,yv*.93,.03),(-.02,yv*.99,.012),(.02,yv*.99,.012),(.05,yv*.93,.03)],.0085,aug,e)
    an=mat('an'+str(i),K[i] if i!=7 else '#ff5a9a',.3,coat=.4)
    if i in(0,2,8,9,6):
        for s in(-1,1): kurve([(s*.05,0,.24),(s*.09,-.01,.31),(s*.12,-.02,.335)],.0095,h,e);ball(s*.125,-.02,.34,.03,an,par=e,seg=18)
    if i==5: # Krone
        g_=mat('kr','#ffc933',.15,me=.85);zyl(0,0,.265,.085,.05,g_,par=e,r2=.095,bev=.003)
        for a in range(6): t=a*pi/3+.5;zyl(.088*math.cos(t),.088*math.sin(t),.31,.028,.07,g_,par=e,r2=.003,bev=0,v=14)
    if i==4: s_=mat('hut','#17171f',.35,coat=.3);zyl(0,0,.262,.13,.016,s_,par=e);zyl(0,0,.32,.078,.12,s_,par=e);zyl(0,0,.277,.081,.03,mat('hb','#e8232f',.5),par=e)
    if i==1: kurve([(0,0,.29),(0,-.01,.34)],.0095,h,e);ball(0,-.01,.352,.032,mat('gb','#ffd21f',.3,em=.5),par=e,seg=18)
    if i==7: # Schleife
        [ball(a*.06,-.05,.265,1,an,(.055,.03,.04),(0,a*.4,0),e,22) for a in(-1,1)];ball(0,-.06,.265,.022,an,par=e,seg=14)
    if i==3: [ball(s*.2,0,.12,1,h,(.05,.03,.075),(0,s*.5,0),e,20) for s in(-1,1)]
    if i==8: g_=mat('br','#ff3d6a',.25,coat=.6);[torus(s*.068,yv*.86-.05,.12,.07,.0115,g_,(pi/2,0,s*.1),par=e) for s in(-1,1)]
    if i==9: [ball(x,yv*.7,z,1,mat('fl9','#5f9a3a',.5),(.022,.012,.022),par=e,seg=12) for x,z in((-.11,.19),(.1,.2),(.0,.235))]
    hk=.45 if i in(4,5) else .43;lathe([(.282*math.cos(a*pi/40),hk*math.sin(a*pi/40)) for a in range(21)],0,0,0,glas(),64,k);kurve([(-.19,-.15,.1),(-.17,-.13,.22),(-.12,-.09,.32)],.011,hell,k)
def boss():
    k=leer(0,0,.1);k.rotation_euler=(.16,0,0);m=mat('bo','#3a1d6e',.22,me=.4,coat=.8);d=mat('bd','#ff2f6a',.3,em=1.1);s=mat('bs','#1a1230',.3,me=.6,coat=.6)
    lathe([(0,-.62),(.7,-.6),(1.2,-.42),(2.1,-.12),(2.3,.0),(2.15,.14),(1.3,.42),(1.0,.5),(0,.52)],0,0,0,m,96,k);torus(0,0,0,2.25,.07,s,par=k)
    for j in range(22): a=j*2*pi/22;ball(1.78*math.cos(a),1.78*math.sin(a),.245,.095,d,par=k,seg=20)
    for j in range(14): a=j*2*pi/14;ball(1.55*math.cos(a),1.55*math.sin(a),-.33,.07,mat('bg2','#7dffef',.3,em=1.3),par=k,seg=16)
    ball(0,0,.46,1,s,(1.0,1.0,.78),par=k,seg=80)
    for a in(-1,1): ball(a*.38,-.82,.82,1,mat('ba','#ffe23a',.15,em=1.4),(.22,.12,.17),(0,-a*.3,a*.35),k,36);ball(a*.36,-.93,.80,1,aug,(.055,.05,.13),(0,0,a*.3),k,20);box(a*.4,-.85,1.02,.5,.12,.1,m,.03,(0,-a*.5,a*.35),k)
    for x in(-.3,-.1,.1,.3): zyl(x,-.98,.42,.06,.13,weiss,(pi,0,0),0,k,.005,14)
    for a in(-1,1): kurve([(a*.4,0,1.12),(a*.6,0,1.45),(a*.75,-.05,1.52)],.035,s,k);ball(a*.77,-.05,1.54,.1,d,par=k,seg=22)
def bg():
    w=sc.world.node_tree;w.nodes['Background'].inputs[1].default_value=.12
    wm=bpy.data.materials.new('all');wm.use_nodes=True;nt=wm.node_tree;nt.nodes.remove(nt.nodes['Principled BSDF']);em=nt.nodes.new('ShaderNodeEmission');tc=nt.nodes.new('ShaderNodeTexCoord')
    n1=nt.nodes.new('ShaderNodeTexNoise');n1.inputs['Scale'].default_value=2.2;n1.inputs['Detail'].default_value=9;n1.inputs['Distortion'].default_value=1.1;r=nt.nodes.new('ShaderNodeValToRGB');e=r.color_ramp.elements;e[0].position=.36;e[0].color=lin('#0b1038');e[1].position=.78;e[1].color=lin('#d8569c');x_=e.new(.5);x_.color=lin('#24257a');x_=e.new(.62);x_.color=lin('#6a39b4');nt.links.new(tc.outputs['Generated'],n1.inputs['Vector']);nt.links.new(n1.outputs['Fac'],r.inputs['Fac']);nt.links.new(r.outputs[0],em.inputs[0]);em.inputs[1].default_value=1.0;nt.links.new(em.outputs[0],nt.nodes['Material Output'].inputs[0]);box(0,20,6,44,.1,44,wm,0)
    for i in range(420): s=RR.choice([.009,.012,.016,.034]);ball(RR.uniform(-9,9),19.4,RR.uniform(-8,22),s*1.6,mat('st'+str(i%3),['#ffffff','#bfe0ff','#ffe9b0'][i%3],.5,em=5),seg=8)
    def planet(x,y,z,r_,c,b2,ring=None,bs=3):
        m=mat('pl'+c,c,.75,var=.4,bs=bs,bump=.5,em=.32);o=ball(x,y,z,r_,m,(1,1,1),(.3,.2,0),seg=96)
        if ring:
            for a,w_ in((1.5,.09),(1.72,.12),(1.98,.06)): lathe([(r_*a-w_*r_,0),(r_*a+w_*r_,.004)],0,0,0,mat('rg'+ring,ring,.6),110).__setattr__('parent',e2:=leer(x,y,z));e2.rotation_euler=(.42,-.38,0)
        return o
    planet(-2.9,13,10.2,1.5,'#f0a24a','#fff','#ffd9a0',2);planet(3.9,15,5.0,1.0,'#46b8d8','#fff',None,3);planet(3.3,12,11.6,.45,'#e86a8a','#fff',None,4)
    mo=mat('mond','#b9b4d6',.95,var=.22,bs=5,bump=.8);vs=[];fs=[];nx,ny=130,90;KR=[(RR.uniform(-4,4),RR.uniform(-2.4,6),RR.uniform(.22,.75)) for _ in range(26)]
    def hz_(x,y):
        z=.22*noise.noise(Vector((x*.5,y*.5,3)))+.05*noise.noise(Vector((x*2.4,y*2.4,1)))
        for a,b,r_ in KR:
            d=math.hypot(x-a,y-b)/r_
            if d<1.35: z+=(-.26*(1-d*d) if d<1 else .0)*r_+.12*r_*math.exp(-((d-1.03)/.14)**2)
        return z
    for i in range(nx+1):
        for j in range(ny+1): x=-7+14*i/nx;y=-8+16.5*j/ny;vs.append((x,y,hz_(x,y)))
    for i in range(nx):
        for j in range(ny): a=i*(ny+1)+j;fs.append((a,a+ny+1,a+ny+2,a+1))
    o=flaeche(vs,fs,mo);[setattr(p,'use_smooth',True) for p in o.data.polygons]
    def krist(x,y,c,s,sd):
        Q=random.Random(sd);m=mat('kri'+c,c,.08,coat=1,em=.55,sss=.3)
        for j in range(6): h=Q.uniform(.35,1.0)*s;t=leer(x+Q.uniform(-.22,.22)*s,y+Q.uniform(-.15,.15)*s,hz_(x,y)-.05);t.rotation_euler=(Q.uniform(-.35,.35),Q.uniform(-.5,.5),Q.random());zyl(0,0,h/2,.1*s,h,m,par=t,v=6,bev=.004);zyl(0,0,h+.09*s,.1*s,.18*s,m,par=t,r2=.002,v=6,bev=0)
    krist(-2.5,.8,'#37f0d0',1.35,2);krist(2.55,1.2,'#ff5ad0',1.5,3);krist(-1.9,-1.5,'#ffd23f',.8,4);krist(1.9,-1.2,'#6a8bff',.85,6);krist(-3.1,3.2,'#b06aff',1.5,8);krist(3.2,3.6,'#37f0d0',1.4,9)
    # Rakete auf dem Mond
    t=leer(.35,1.3,hz_(.35,1.3)-.02,.3,.85);t.rotation_euler=(0,.1,.3);r_=mat('rrot','#e8323f',.25,coat=.7);w_=mat('rw','#f4f4fa',.25,coat=.7)
    lathe([(0,.18),(.2,.2),(.29,.5),(.3,.85),(.24,1.2)],0,0,0,w_,48,t);lathe([(.24,1.2),(.16,1.42),(.05,1.6),(0,1.64)],0,0,0,r_,48,t);torus(0,-.27,.88,.1,.028,gold,(pi/2,0,0),par=t);ball(0,-.265,.88,1,mat('rf','#58c8ff',.05,coat=1,em=.4),(.09,.03,.09),par=t,seg=24)
    for a in range(3): f=leer(0,0,0);f.parent=t;f.rotation_euler=(0,0,a*2*pi/3+.5);box(.33,0,.27,.26,.05,.42,r_,.03,(0,.35,0),f)
    for i in range(50): x=RR.uniform(-3.6,3.6);y=RR.uniform(-3,3);s=RR.uniform(.03,.1);ball(x,y,hz_(x,y)+.01,1,mat('ge'+str(i%2),['#8d88ad','#a9a3c9'][i%2],.9),(s*1.3,s,s*.75),(0,0,i),None,14)
def misch(a,b,u): A,B=[tuple(int(h[i:i+2],16) for i in(1,3,5)) for h in(a,b)];return '#'+''.join('%02x'%round(p+(q_-p)*u) for p,q_ in zip(A,B))
ZB=(1.95,-.4,3.75);ZG=1.75
def ziel(o,g_): ufo(0,ort=o,gr=g_,kipp=-.08,hf=misch('#86e070','#4cc4ee',U),kf='#f4f4f8')
def allw():
    bg();ziel(ZB,ZG)
    for i,o,g_,k_ in((0,(-2.05,0,5.45),1.65,.12),(1,(1.85,.8,5.75),1.6,-.1),(2,(-.25,1.2,4.75),1.55,.05),(5,(-2.0,.2,3.55),1.6,-.12),(8,(.05,2.6,6.75),1.6,.1)): ufo(i,ort=o,gr=g_,kipp=k_)
w=bpy.data.worlds.new('W');sc.world=w;w.use_nodes=True;b_=w.node_tree.nodes['Background'];b_.inputs[0].default_value=lin('#b9b0ff');b_.inputs[1].default_value=.6
licht('AREA',-3,-5,8.5,620,'#fff4ea',2.4,(0,1,0));licht('AREA',4.5,-4,3.5,230,'#ff9ae0',3,(0,0,.4));licht('AREA',-4.5,-2,2.5,170,'#7ad8ff',3,(0,0,.4))
if MODE=='bg': bg()
elif MODE in('all','all_a'): allw()
elif MODE=='all_k': bg();ziel((0,-1.5,6.2),1.75)
elif MODE=='ufo': ufo(NR)
elif MODE=='zu': ufo(0,True)
else: boss()
cd=bpy.data.cameras.new('C');co=bpy.data.objects.new('C',cd);sc.collection.objects.link(co);sc.camera=co;r=sc.render;cd.sensor_fit='HORIZONTAL';cd.clip_end=80
if MODE in('bg','all','all_a'): r.resolution_x,r.resolution_y=1080,1920;cd.sensor_width=36;cd.lens=60;co.location=(0,-10.6,2.7);co.rotation_euler=(Vector((0,0,3.35))-co.location).to_track_quat('-Z','Y').to_euler()
elif MODE=='all_k': r.resolution_x=r.resolution_y=560;cd.sensor_width=36;cd.lens=85;co.location=(0,-6.6,6.7);co.rotation_euler=(Vector((0,-1.5,6.32))-co.location).to_track_quat('-Z','Y').to_euler()
else:
    WH={'ufo':(300,280),'zu':(300,280),'boss':(1080,760)}[MODE];r.resolution_x,r.resolution_y=int(WH[0]*1.5),int(WH[1]*1.5);cd.type='ORTHO';cd.ortho_scale=(WH[0]/200)*(1 if MODE!='boss' else .98);el_=.2;co.location=(0,-20*math.cos(el_),20*math.sin(el_)+(.06 if MODE!='boss' else .5));co.rotation_euler=(pi/2-el_,0,0)
r.engine='CYCLES';r.film_transparent=MODE in('ufo','zu','boss');cy=sc.cycles;cy.device='CPU';cy.samples=SMP;cy.use_adaptive_sampling=True;cy.adaptive_threshold=.02;cy.use_denoising=True;cy.denoiser='OPENIMAGEDENOISE';cy.max_bounces=6;cy.transparent_max_bounces=12;cy.sample_clamp_indirect=6;cy.seed=3
r.resolution_percentage=PCT;r.image_settings.file_format='PNG';r.image_settings.color_mode='RGBA' if MODE in('ufo','zu','boss') else 'RGB';r.filepath=OUT;sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Punchy';sc.view_settings.exposure=.5 if MODE in('bg','all','all_a','all_k') else .3
if MODE in('all','all_a'):
    from bpy_extras.object_utils import world_to_camera_view as wc
    bpy.context.view_layer.update();z=Vector(ZB);q=[wc(sc,co,z+Vector((d*.30*ZG,0,h*ZG))) for d,h in((-1,-.05),(1,.46))];m=wc(sc,co,z+Vector((0,0,.18*ZG)));print('ZIEL',round(m.x*1080),round((1-m.y)*1920))
    if MODE=='all_a': r.use_border=True;r.use_crop_to_border=False;r.border_min_x=max(0,q[0].x-.05);r.border_max_x=min(1,q[1].x+.05);r.border_min_y=q[0].y-.03;r.border_max_y=q[1].y+.03
bpy.ops.render.render(write_still=True)
