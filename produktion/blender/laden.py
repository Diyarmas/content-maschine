# Suessigkeitenladen (Was veraendert sich). python laden.py <aus.png> <prozent> <samples> <u> [voll|tasse|ausschnitt]   Ziel: Creme des 2. Muffins rosa -> lila
import os
q=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'markt.py')).read();exec(q[q.index('import bpy'):q.index('# ---------- Stand ----------')].replace("OR=lin('#ff9106');RT=lin('#c90612')","OR=lin('#ff6f9c');RT=lin('#c266dd')"))
RR=random.Random(21)
PA=['#ff4f7b','#ffb21a','#2fbf71','#3a9be8','#a05be0','#ff7a2e','#f5e04a','#ff8fb8','#35c9c0']
creme=mat('creme','#fff3df',.55);mint=mat('mint','#7fd6c2',.42,coat=.25);rosa=mat('rosa','#f59bb8',.6);dro=mat('dro','#e0476f',.45,coat=.2);wand=mat('wand','#f7b9c6',.85,var=.05,bs=2);schoko=mat('schoko','#4a2412',.35,coat=.5)
# Glas: durchsichtig + Spiegelung (schnell, rauscharm)
gl=bpy.data.materials.new('glas');gl.use_nodes=True;nt=gl.node_tree;N_=nt.nodes;LK=nt.links;out=N_['Material Output'];N_.remove(N_['Principled BSDF'])
tr=N_.new('ShaderNodeBsdfTransparent');tr.inputs[0].default_value=(.97,.99,1,1);gs=N_.new('ShaderNodeBsdfGlossy');gs.inputs['Roughness'].default_value=.05;em=N_.new('ShaderNodeEmission');em.inputs[0].default_value=(.85,.95,1,1);em.inputs[1].default_value=1.1;m1=N_.new('ShaderNodeMixShader');m1.inputs[0].default_value=.6;LK.new(gs.outputs[0],m1.inputs[1]);LK.new(em.outputs[0],m1.inputs[2])
lw=N_.new('ShaderNodeLayerWeight');lw.inputs[0].default_value=.5;pw=N_.new('ShaderNodeMath');pw.operation='POWER';pw.inputs[1].default_value=3.2;LK.new(lw.outputs['Facing'],pw.inputs[0]);ma=N_.new('ShaderNodeMath');ma.operation='MULTIPLY_ADD';ma.inputs[1].default_value=.9;ma.inputs[2].default_value=.05;LK.new(pw.outputs[0],ma.inputs[0]);ge=N_.new('ShaderNodeNewGeometry');mm=N_.new('ShaderNodeMath');mm.operation='SUBTRACT';mm.inputs[0].default_value=1;LK.new(ge.outputs['Backfacing'],mm.inputs[1]);m2=N_.new('ShaderNodeMath');m2.operation='MULTIPLY';LK.new(ma.outputs[0],m2.inputs[0]);LK.new(mm.outputs[0],m2.inputs[1])
mx=N_.new('ShaderNodeMixShader');LK.new(m2.outputs[0],mx.inputs[0]);LK.new(tr.outputs[0],mx.inputs[1]);LK.new(m1.outputs[0],mx.inputs[2]);LK.new(mx.outputs[0],out.inputs[0])
# ---------- Raum ----------
ka=mat('ka','#fbf1e2',.22,coat=.4);kb=mat('kb','#8ed8c8',.22,coat=.4)
for i in range(-7,8):
    for j in range(-9,4): box(i*.62,j*.62,-.02,.61,.61,.04,ka if (i+j)%2 else kb,.006)
box(0,2.3,4,9,.1,8.4,wand,0);box(-4.3,-.5,4,.1,8,8.4,wand,0);box(4.3,-.5,4,.1,8,8.4,wand,0)
for i in range(29): box(-4.2+i*.3,2.235,.62,.27,.03,1.24,creme,.012)
box(0,2.21,1.27,8.6,.07,.08,mat('go2','#f0b843',.3,me=.6),.01)
for i in range(15): box(-4.2+i*.6,2.245,4.6,.05,.02,6.6,mat('str','#fbd0d8',.8),.0)
# ---------- Regale mit Glaesern ----------
def glas(x,y,z,c,s=1,art=0):
    e=leer(x,y,z,RR.random(),s);lathe([(0,.0),(.105,.0),(.125,.02),(.128,.2),(.118,.245),(.085,.265),(.085,.285)],0,0,0,gl,40,e);zyl(0,0,.3,.095,.04,dro if art%2 else mat('go','#f2b33a',.28,me=.75),par=e);ball(0,0,.335,.024,mat('go','#f2b33a',.28,me=.75),par=e,seg=16)
    m=[mat('bo'+k,k,.22,coat=.6) for k in ([c] if art<2 else RR.sample(PA,4))]+([mat('bo#ffffff','#ffffff',.25,coat=.5)] if art==1 else [])
    n=0
    for lage in range(5):
        for k in range(8 if lage%2==0 else 6):
            r=.088 if k<7 and lage%2==0 else .06;a=2*pi*k/(7 if lage%2==0 else 6)+lage*.7
            if k==7: r=0
            ball(r*math.cos(a),r*math.sin(a),.035+lage*.042,.03,m[(n+lage)%len(m)],(1,1,1) if art!=1 else (1.2,.85,.85),(RR.random(),RR.random(),0),e,12);n+=1
for r,z in enumerate((1.62,2.16,2.70)):
    box(0,2.0,z,4.5,.42,.05,creme,.012);box(0,1.785,z,4.5,.02,.075,dro,.006)
    for s in(-1.6,0,1.6): box(s,2.1,z-.1,.05,.2,.16,creme,.01)
    for i in range(12): glas(-2.05+i*.373,1.98,z+.028,PA[(i*2+r*3)%9],1.12,(i+r)%3)
box(0,2.02,3.2,4.7,.5,.08,creme,.02)
# ---------- Markise ----------
zz=3.75;n=18;B=5.0
for i in range(n):
    xa=-B/2+i*B/n;xb=xa+B/n;m=dro if i%2 else creme;flaeche([(xa,1.15,zz-.42),(xb,1.15,zz-.42),(xb,2.2,zz),(xa,2.2,zz)],[(0,1,2,3)],m,.03)
    q=[((xa+xb)/2+B/n/2*math.cos(pi*k/8),1.13,zz-.56-.13*math.sin(pi*k/8)) for k in range(9)];flaeche([(xa,1.14,zz-.42)]+q[::-1]+[(xb,1.14,zz-.42)],[tuple(range(11))],m,.018)
# Schild: grosses Bonbon
S2=leer(0,.98,3.86,0,1.15);ball(0,0,0,.3,mat('bon','#ff5b86',.2,coat=.7),(1.15,.55,1),par=S2)
for k in range(5): torus(-.24+k*.12,0,0,.3*math.sqrt(max(.05,1-((-.24+k*.12)/.345)**2)),.02,mat('bo#ffffff','#ffffff',.25,coat=.5),(0,pi/2,0),(1,.56,1),S2)
for s in(-1,1):
    for k in range(5): a=(k-2)*.3;flaeche([(s*.32,0,0),(s*(.32+.34*math.cos(a-.15)),-.06,.34*math.sin(a-.15)),(s*(.32+.34*math.cos(a+.15)),.06,.34*math.sin(a+.15))],[(0,1,2)],mat('bon2','#ffd23f',.4),.02,S2)
# Zuckerstangen-Saeulen
for s in(-1,1):
    e=leer(s*2.62,1.05,0);P=[]
    N=26
    for i in range(N): zyl(0,0,.07+i*.13,.12,.131,dro if i%2 else creme,(0,0,0),0,e)
    ball(0,0,3.52,.17,mat('go','#f2b33a',.28,me=.75),par=e);zyl(0,0,.05,.2,.1,creme,par=e)
# ---------- Theke ----------
T=leer(0,0,0)
box(0,.25,.5,3.7,.95,1.0,mint,.06,par=T);box(0,.22,1.03,3.95,1.12,.075,creme,.03,par=T);box(0,.22,.05,3.85,1.05,.1,mat('go','#f2b33a',.28,me=.75),.02,par=T)
for i in range(5): box(-1.44+i*.72,-.235,.52,.58,.03,.68,creme,.05,par=T);h=herz(-1.44+i*.72,-.262,.5,.0001,T)
for i in range(5): stern(-1.44+i*.72,-.265,.53,.12,dro,T,(pi/2,0,0),.03)
# Muffins auf Staendern
def muffin(x,y,z,c,par,ziel=False,s=1):
    e=leer(x,y,z,.3,s);e.parent=par;pa=mat('pap'+str(c),'#ffe08a' if not ziel else '#ffe08a',.6)
    N=32;vs=[];fs=[]
    for i in range(N):
        a=2*pi*i/N;k=1 if i%2 else .93
        for r,h in((.085,0),(.128,.13)): vs.append((r*k*math.cos(a),r*k*math.sin(a),h))
    fs=[(2*i,2*((i+1)%N),2*((i+1)%N)+1,2*i+1) for i in range(N)]+[tuple(2*i for i in range(N))];flaeche(vs,fs,pa,0,e);ball(0,0,.13,.125,mat('teig','#c98743',.8,var=.2,bs=30),(1,1,.35),par=e)
    m=mat('ziel',c,.42,sss=.12,coat=.15) if ziel else mat('cr'+c,c,.42,sss=.12,coat=.15)
    P=[]
    for i in range(110): u=i/109;a=u*2*pi*3.3+.9;r=.105*(1-u)**.8+.004;P.append((r*math.cos(a),r*math.sin(a),.155+u*.165))
    k=kurve(P,.044,m,e);pts=k.data.splines[0].points
    for i,q in enumerate(pts): q.radius=(1.05-.62*(i/109))*min(1,.12+(i/9)**.55 if i<9 else 1)
    ball(0,0,.13,.112,m,(1,1,.55),par=e);ball(0,0,.345,.036,mat('kir','#d3122a',.12,coat=1),par=e,seg=24);kurve([(0,0,.375),(.012,0,.41),(.035,0,.44)],.005,mat('stiel','#3c6b2a',.6),e)
    for i in range(46):
        k=RR.randrange(10,96);a=(k/109)*2*pi*3.3+.9;p=Vector(P[k]);rr=.044*(1.05-.62*(k/109));f=RR.uniform(-.1,1.25);d=Vector((math.cos(a)*math.cos(f),math.sin(a)*math.cos(f),math.sin(f)));q=p+d*(rr+.001)
        t=Vector((-math.sin(a),math.cos(a),0));w_=RR.random()*3.14;t2=d.cross(t);v=t*math.cos(w_)+t2*math.sin(w_);b=box(0,0,0,.022,.007,.007,mat('bo'+PA[i%9],PA[i%9],.3),.002,par=e);b.rotation_euler=v.to_track_quat('X','Z').to_euler();b.location=q
    return e
MX=[-1.0,-.43,.14,.71];MC=['#f7e6c4',None,'#7ccf8d','#6fb6ee']
box(-.145,-.06,1.15,2.3,.42,.03,mat('mar','#f2ece6',.2,coat=.5),.012,par=T)
for s in(-1,1): zyl(-.145+s*.95,-.06,1.1,.05,.08,mat('go','#f2b33a',.28,me=.75),par=T)
for x,c in zip(MX,MC): muffin(x,-.08,1.166,c or ZF,T,c is None,1.5)
# Tortenglocke, Kasse, Lutscher-Ständer
K=leer(1.42,.16,1.07);K.parent=T;zyl(0,0,.1,.05,.2,creme,par=K);zyl(0,0,.21,.31,.03,creme,par=K,bev=.01);zyl(0,0,.31,.23,.17,mat('tor','#ffd9e2',.5,sss=.1),par=K,bev=.03);zyl(0,0,.41,.235,.045,schoko,par=K,bev=.018)
for i in range(9): a=2*pi*i/9;ball(.19*math.cos(a),.19*math.sin(a),.455,.034,mat('kir','#d3122a',.12,coat=1),par=K,seg=20);zyl(.228*math.cos(a+.2),.228*math.sin(a+.2),.37,.02,.07+.03*(i%3),schoko,par=K,bev=.01)
lathe([(.29,.22),(.292,.42),(.26,.55),(.17,.64),(.05,.675),(0,.68)],0,0,0,gl,56,K);ball(0,0,.71,.03,mat('go','#f2b33a',.28,me=.75),par=K,seg=20)
def lolli(x,y,z,r,c1,c2,par,h=.4,rz=0,ry=0):
    e=leer(x,y,z,rz);e.rotation_euler=(0,ry,rz);e.parent=par;zyl(0,0,h/2,.05*r/.17+.004,h,creme,par=e,bev=0) if r>.3 else zyl(0,0,h/2,.012,h,creme,par=e,bev=0);zyl(0,0,h+r*.9,r,r*.32,mat('bo'+c1,c1,.22,coat=.6),(pi/2,0,0),r*.1,e)
    P=[((r*.88)*(i/70)*math.cos(i/70*2*pi*2.6),-r*.165,h+r*.9+(r*.88)*(i/70)*math.sin(i/70*2*pi*2.6)) for i in range(4,71)];kurve(P,r*.075,mat('bo'+c2,c2,.25,coat=.5),e);return e
L=leer(-1.62,.12,1.07);L.parent=T;zyl(0,0,.12,.16,.24,dro,par=L,bev=.03);zyl(0,0,.245,.15,.02,creme,par=L)
for i,(x,y,ry,h,a,b) in enumerate(((-.1,.05,-.28,.34,'#ffb21a','#ffffff'),(.1,.05,.25,.36,'#35c9c0','#ffffff'),(0,-.06,0,.3,'#ff4f7b','#ffffff'),(-.03,.1,-.05,.52,'#a05be0','#f5e04a'))): lolli(x,y,.2,.12,a,b,L,h,0,ry)
# ---------- Kaugummiautomat links vorn ----------
A=leer(-1.42,-1.75,0,.25,.9);rt=mat('aut','#d8213c',.2,coat=.8);ch=mat('chrom','#d9dce2',.15,me=1)
zyl(0,0,.05,.3,.1,rt,par=A,bev=.03);zyl(0,0,.4,.07,.62,ch,par=A);lathe([(.1,.7),(.27,.74),(.3,.82),(.3,1.1),(.26,1.17),(.2,1.2)],0,0,0,rt,par=A);box(0,-.3,.95,.2,.05,.24,ch,.02,par=A);zyl(0,-.335,1.0,.06,.03,rt,(pi/2,0,0),par=A);box(0,-.36,1.0,.1,.02,.025,ch,.006,(0,.5,0),A);box(0,-.33,.85,.12,.05,.08,schwarz,.01,par=A)
ball(0,0,1.52,.41,gl,par=A,seg=56);zyl(0,0,1.95,.17,.07,rt,par=A,bev=.03);ball(0,0,2.01,.05,ch,par=A,seg=20)
pts=[]
for v in range(9000):
    p=Vector((RR.uniform(-.36,.36),RR.uniform(-.36,.36),RR.uniform(-.36,.17)))
    if p.length<.345 and all((p-o).length>.083 for o in pts): pts.append(p)
    if len(pts)>210: break
for i,p in enumerate(pts): ball(p.x,p.y,1.52+p.z,.046,mat('bo'+PA[i%9],PA[i%9],.22,coat=.6),par=A,seg=14)
# ---------- Teddy rechts vorn ----------
def teddy(X,Y,s,rz):
    e=leer(X,Y,0,rz,s);fell=mat('tfell','#a8662f',.95,var=.15,bs=30,bump=.7);hell=mat('thell','#efd2a2',.95,bump=.6,bs=40)
    for x,y,z,r,sc in((0,0,.36,.34,(1,.88,1.05)),(0,-.03,.87,.285,(1.06,.95,.96)),(-.22,.0,1.08,.105,(1,.6,1)),(.22,.0,1.08,.105,(1,.6,1)),(-.22,-.3,.13,.14,(.95,1.5,.95)),(.22,-.3,.13,.14,(.95,1.5,.95))): ball(x,y,z,r,fell,sc,par=e,seg=48)
    for a in(-1,1):
        kurve([(a*.26,-.03,.58),(a*.4,-.12,.48),(a*.34,-.3,.42)] if a<0 else [(a*.26,-.03,.6),(a*.42,-.14,.58),(a*.36,-.32,.66)],.095,fell,e);ball(a*.34,-.32,.42 if a<0 else .67,.105,fell,par=e,seg=28)
        ball(a*.22,-.05,1.08,.07,hell,(1,.5,1),par=e,seg=24);ball(a*.22,-.5,.13,.1,hell,(.95,.25,.95),par=e,seg=24);ball(a*.105,-.275,.93,.036,mat('auge','#0c0a0c',.05,coat=1),par=e,seg=20);ball(a*.105-.012,-.306,.945,.009,mat('gl_','#ffffff',.2,em=3),par=e,seg=8)
    ball(0,-.245,.8,.13,hell,(1.1,.75,.8),par=e,seg=32);ball(0,-.35,.845,.036,schwarz,(1.25,.7,.85),par=e,seg=20);kurve([(-.05,-.335,.765),(-.02,-.35,.75),(0,-.352,.765),(.02,-.35,.75),(.05,-.335,.765)],.006,schwarz,e);ball(0,-.21,.36,.22,hell,(.95,.5,1.05),par=e,seg=36)
    m=mat('schleife','#2f7fe0',.6,bump=.2,bs=80)
    for a in(-1,1): ball(a*.1,-.26,.62,.085,m,(1.15,.5,.8),(0,a*.35,0),e,24)
    ball(0,-.29,.62,.04,m,par=e,seg=16);lolli(.36,-.4,.45,.17,'#ff4f7b','#ffffff',e,.42,.0,.12);return e
teddy(1.2,-1.75,1.0,-.32)
# Korb mit eingewickelten Bonbons vorn
KB=leer(.1,-1.55,0,.12);ho=holz('kiste','#c08a55')
for z in(.08,.2,.32): box(0,-.24,z,.86,.03,.1,ho,.008,par=KB);box(0,.24,z,.86,.03,.1,ho,.008,par=KB);[box(s*.43,0,z,.03,.5,.1,ho,.008,par=KB) for s in(-1,1)]
for i in range(95):
    x=RR.uniform(-.38,.38);y=RR.uniform(-.2,.2);z=.27+.13*(1-(x/.42)**2)*(1-(y/.24)**2)+RR.random()*.05;c=PA[i%9];e=leer(x,y,z,RR.random()*6);e.parent=KB;e.rotation_euler=(RR.uniform(-.5,.5),RR.uniform(-.5,.5),RR.random()*6);m=mat('wi'+c,c,.3,me=.25,coat=.5);ball(0,0,0,.055,m,(1.25,.85,.85),par=e,seg=18)
    for s in(-1,1): zyl(s*.09,0,0,.012,.05,m,(0,s*pi/2,0),0,e,.045,10)
# Ballons
for x,y,z,c,r in((-3.05,.3,2.75,'#ffb21a',.27),(-2.72,.5,3.2,'#35c9c0',.28),(-3.3,.7,3.35,'#ff4f7b',.29),(3.1,.4,2.85,'#a05be0',.28),(3.35,.7,3.4,'#3a9be8',.29),(2.85,.7,3.35,'#ff7a2e',.27)):
    ball(x,y,z,r,mat('bal'+c,c,.18,coat=.7,sss=.1),(1,1,1.18));zyl(x,y,z-r*1.2,.035,.05,mat('bal'+c,c,.18,coat=.7,sss=.1),r2=.01);kurve([(x,y,z-r*1.2),(x*.98,y,z-1.1),(x*.93,y+.05,.9)],.005,creme)
WP=[(x,1.6,5.0-.35*(1-(x/2.6)**2)) for x in [(-2.6+i*.2) for i in range(27)]];kurve(WP,.008,creme)
for i in range(1,26,2):
    x,y,z=WP[i];flaeche([(x-.15,y,z),(x+.15,y,z),(x,y,z-.34)],[(0,1,2)],mat('w'+PA[i//2%9],PA[i//2%9],.7),.012)
# Haengelampen
for x,c in((-1.3,'#ffe3b0'),(1.3,'#ffe3b0')): zyl(x,.1,5.5,.008,3.2,schwarz,bev=0);lathe([(.03,.24),(.07,.22),(.26,.0),(.25,-.004),(.06,.2)],x,.1,3.66,mint);ball(x,.1,3.7,.085,mat('lamp',c,.3,em=16),seg=24);licht('POINT',x,-.05,3.5,60,'#ffd9a0',.12)
w=bpy.data.worlds.new('W');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs['Color'].default_value=lin('#ffe9dc');w.node_tree.nodes['Background'].inputs['Strength'].default_value=.38
licht('AREA',-3.2,-4.6,4.8,330,'#fff1e0',2.6,(0,0,1));licht('AREA',3.4,-4.2,3.6,130,'#ffd6e0',2.4,(0,0,1.1));licht('AREA',0,.9,3.25,55,'#ffe0b5',2.8,(0,1.9,2.0))
# ---------- Kamera ----------
cd=bpy.data.cameras.new('C');co=bpy.data.objects.new('C',cd);sc.collection.objects.link(co);sc.camera=co;r=sc.render;r.resolution_x,r.resolution_y=1080,1920;cd.sensor_fit='HORIZONTAL';cd.sensor_width=36
Zx=Vector((MX[1],-.08,1.43))
if MODE=='tasse': r.resolution_x=r.resolution_y=560;co.location=Zx+Vector((.15,-2.2,.45));ziel=Zx+Vector((0,0,.03));cd.lens=104
else: co.location=(-.2,-7.3,2.15);ziel=Vector((0,0,1.92));cd.lens=57
co.rotation_euler=(Vector(ziel)-co.location).to_track_quat('-Z','Y').to_euler();cd.dof.use_dof=True;cd.dof.focus_distance=(Vector(ziel)-co.location).length-(0 if MODE=='tasse' else .5);cd.dof.aperture_fstop=1.6 if MODE!='tasse' else 2.8
r.engine='CYCLES';cy=sc.cycles;cy.device='CPU';cy.samples=SMP;cy.use_adaptive_sampling=True;cy.adaptive_threshold=.02;cy.use_denoising=True;cy.denoiser='OPENIMAGEDENOISE';cy.max_bounces=7;cy.diffuse_bounces=3;cy.glossy_bounces=3;cy.transparent_max_bounces=12;cy.sample_clamp_indirect=6;cy.use_light_tree=True;cy.seed=3
r.resolution_percentage=PCT;r.image_settings.file_format='PNG';r.filepath=OUT;sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Punchy';sc.view_settings.exposure=.35
from bpy_extras.object_utils import world_to_camera_view as wc
bpy.context.view_layer.update();q=[wc(sc,co,Vector((MX[1]+d,-.2,h))) for d,h in((-.22,1.16),(.22,1.84))];print('ZIEL',[(round(v.x*1080),round((1-v.y)*1920)) for v in q])
if MODE=='ausschnitt':
    r.use_border=True;r.use_crop_to_border=False;xs=[v.x for v in q];ys=[v.y for v in q];r.border_min_x=max(0,min(xs)-.08);r.border_max_x=min(1,max(xs)+.08);r.border_min_y=max(0,min(ys)-.05);r.border_max_y=min(1,max(ys)+.05)
bpy.ops.render.render(write_still=True)
