# Weihnachtsmarkt als zusammenhaengende 3D-Szene (Blender/Cycles). python markt.py <aus.png> <prozent> <samples> <u 0..1> [voll|tasse|ausschnitt]
import bpy,bmesh,sys,math,random
from mathutils import Vector,noise
OUT,PCT,SMP,U,MODE=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),float(sys.argv[4]),(sys.argv[5] if len(sys.argv)>5 else 'voll')
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;R=random.Random(7);pi=math.pi
def lin(h): h=h.lstrip('#');return tuple(((c/12.92) if c<=.04045 else ((c+.055)/1.055)**2.4) for c in (int(h[i:i+2],16)/255 for i in(0,2,4)))+(1,)
M={}
def mat(n,c,ro=.55,me=0,em=0,emc=None,sss=0,coat=0,bump=0,bs=8,var=0):
    if n in M: return M[n]
    m=bpy.data.materials.new(n);m.use_nodes=True;nt=m.node_tree;b=nt.nodes.get('Principled BSDF');b.inputs['Base Color'].default_value=lin(c) if isinstance(c,str) else c
    b.inputs['Roughness'].default_value=ro;b.inputs['Metallic'].default_value=me
    if coat: b.inputs['Coat Weight'].default_value=coat;b.inputs['Coat Roughness'].default_value=.12
    if sss: b.inputs['Subsurface Weight'].default_value=sss;b.inputs['Subsurface Radius'].default_value=(.6,.7,1.);b.inputs['Subsurface Scale'].default_value=.05
    if em: b.inputs['Emission Color'].default_value=lin(emc or c);b.inputs['Emission Strength'].default_value=em
    if bump or var:
        t=nt.nodes.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=bs;t.inputs['Detail'].default_value=6;co=nt.nodes.new('ShaderNodeTexCoord');nt.links.new(co.outputs['Object'],t.inputs['Vector'])
        if bump: q=nt.nodes.new('ShaderNodeBump');q.inputs['Strength'].default_value=bump;q.inputs['Distance'].default_value=.03;nt.links.new(t.outputs['Fac'],q.inputs['Height']);nt.links.new(q.outputs['Normal'],b.inputs['Normal'])
        if var:
            r=nt.nodes.new('ShaderNodeValToRGB');k=lin(c);r.color_ramp.elements[0].position=.3;r.color_ramp.elements[1].position=.72;r.color_ramp.elements[0].color=tuple(x*(1-var) for x in k[:3])+(1,);r.color_ramp.elements[1].color=tuple(min(1,x*(1+var*.6)) for x in k[:3])+(1,);nt.links.new(t.outputs['Fac'],r.inputs['Fac']);nt.links.new(r.outputs['Color'],b.inputs['Base Color'])
    M[n]=m;return m
def holz(n,c,sc_=(1,14,14)):
    if n in M: return M[n]
    m=mat(n,c,.62);nt=m.node_tree;b=nt.nodes['Principled BSDF'];co=nt.nodes.new('ShaderNodeTexCoord');mp=nt.nodes.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=sc_;t=nt.nodes.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=2.2;t.inputs['Detail'].default_value=8;t.inputs['Distortion'].default_value=1.2
    r=nt.nodes.new('ShaderNodeValToRGB');k=lin(c);r.color_ramp.elements[0].position=.32;r.color_ramp.elements[1].position=.7;r.color_ramp.elements[0].color=tuple(x*.38 for x in k[:3])+(1,);r.color_ramp.elements[1].color=tuple(min(1,x*1.25) for x in k[:3])+(1,)
    oi=nt.nodes.new('ShaderNodeObjectInfo');add=nt.nodes.new('ShaderNodeVectorMath');nt.links.new(co.outputs['Object'],mp.inputs['Vector']);nt.links.new(mp.outputs['Vector'],add.inputs[0]);cx=nt.nodes.new('ShaderNodeCombineXYZ');ml=nt.nodes.new('ShaderNodeMath');ml.operation='MULTIPLY';ml.inputs[1].default_value=37;nt.links.new(oi.outputs['Random'],ml.inputs[0]);nt.links.new(ml.outputs[0],cx.inputs[0]);nt.links.new(cx.outputs[0],add.inputs[1]);nt.links.new(add.outputs[0],t.inputs['Vector']);nt.links.new(t.outputs['Fac'],r.inputs['Fac']);nt.links.new(r.outputs['Color'],b.inputs['Base Color'])
    q=nt.nodes.new('ShaderNodeBump');q.inputs['Strength'].default_value=.35;q.inputs['Distance'].default_value=.01;nt.links.new(t.outputs['Fac'],q.inputs['Height']);nt.links.new(q.outputs['Normal'],b.inputs['Normal']);return m
def neu(bm,x,y,z,rot=(0,0,0),s=(1,1,1)):
    me=bpy.data.meshes.new('m');bm.to_mesh(me);bm.free();o=bpy.data.objects.new('m',me);sc.collection.objects.link(o);o.location=(x,y,z);o.rotation_euler=rot;o.scale=s;return o
def fin(o,m,sm=True,bev=0,sub=0):
    if m: o.data.materials.clear();o.data.materials.append(m)
    if bev: x=o.modifiers.new('b','BEVEL');x.width=bev;x.segments=3;x.limit_method='ANGLE'
    if sub: x=o.modifiers.new('s','SUBSURF');x.levels=x.render_levels=sub
    if sm and o.type=='MESH':
        for p in o.data.polygons:p.use_smooth=True
        o.data.set_sharp_from_angle(angle=.7)
    return o
def box(x,y,z,a,b,c,m,bev=.012,rot=(0,0,0),par=None):
    bm=bmesh.new();bmesh.ops.create_cube(bm,size=1);bmesh.ops.scale(bm,vec=(a,b,c),verts=bm.verts);o=neu(bm,x,y,z,rot);fin(o,m,True,bev);o.parent=par;return o
def ball(x,y,z,r,m,s=(1,1,1),rot=(0,0,0),par=None,seg=40):
    bm=bmesh.new();bmesh.ops.create_uvsphere(bm,u_segments=seg,v_segments=seg//2,radius=r);o=neu(bm,x,y,z,rot,s);fin(o,m,True) ;[setattr(p,'use_smooth',True) for p in o.data.polygons];o.parent=par;return o
def zyl(x,y,z,r,h,m,rot=(0,0,0),bev=.006,par=None,r2=None,v=48):
    bm=bmesh.new();bmesh.ops.create_cone(bm,cap_ends=True,segments=v,radius1=r,radius2=r if r2 is None else r2,depth=h);o=neu(bm,x,y,z,rot);fin(o,m,True,bev);o.parent=par;return o
def torus(x,y,z,R_,r,m,rot=(0,0,0),s=(1,1,1),par=None):
    vs=[];fs=[];A=48;C=16
    for i in range(A):
        a=2*pi*i/A
        for j in range(C): b=2*pi*j/C;vs.append(((R_+r*math.cos(b))*math.cos(a),(R_+r*math.cos(b))*math.sin(a),r*math.sin(b)));fs.append((i*C+j,((i+1)%A)*C+j,((i+1)%A)*C+(j+1)%C,i*C+(j+1)%C))
    me=bpy.data.meshes.new('t');me.from_pydata(vs,[],fs);o=bpy.data.objects.new('t',me);sc.collection.objects.link(o);o.location=(x,y,z);o.rotation_euler=rot;o.scale=s;[setattr(p,'use_smooth',True) for p in o.data.polygons];o.data.materials.append(m);o.parent=par;return o
def lathe(p,x,y,z,m,n=56,par=None,s=1):
    vs=[];fs=[]
    for i in range(n):
        a=2*pi*i/n
        for r,h in p: vs.append((r*math.cos(a)*s,r*math.sin(a)*s,h*s))
    k=len(p)
    for i in range(n):
        for j in range(k-1): a=i*k+j;b=((i+1)%n)*k+j;fs.append((a,b,b+1,a+1))
    me=bpy.data.meshes.new('l');me.from_pydata(vs,[],fs);o=bpy.data.objects.new('l',me);sc.collection.objects.link(o);o.location=(x,y,z);fin(o,m,True);o.parent=par;return o
def kurve(pts,r,m,par=None,cyc=False,bez=True):
    c=bpy.data.curves.new('k','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=5;sp=c.splines.new('NURBS' if bez else 'POLY');sp.points.add(len(pts)-1)
    for q,p in zip(sp.points,pts): q.co=(*p,1)
    sp.use_endpoint_u=True;sp.use_cyclic_u=cyc;sp.order_u=min(4,len(pts));o=bpy.data.objects.new('k',c);sc.collection.objects.link(o);c.materials.append(m);o.parent=par;return o
def leer(x,y,z,rz=0,s=1):
    o=bpy.data.objects.new('e',None);sc.collection.objects.link(o);o.location=(x,y,z);o.rotation_euler=(0,0,rz);o.scale=(s,)*3;return o
def flaeche(vs,fs,m,sol=0,par=None,sub=0,bev=0):
    me=bpy.data.meshes.new('f');me.from_pydata(vs,[],fs);me.update();o=bpy.data.objects.new('f',me);sc.collection.objects.link(o);fin(o,m,False)
    if sol: x=o.modifiers.new('d','SOLIDIFY');x.thickness=sol;x.offset=0
    if bev: x=o.modifiers.new('b','BEVEL');x.width=bev;x.segments=3
    if sub: x=o.modifiers.new('s','SUBSURF');x.levels=x.render_levels=sub
    if sub:
        for p in me.polygons:p.use_smooth=True
    o.parent=par;return o
def licht(t,x,y,z,e,c,size=.2,ziel=None,par=None):
    d=bpy.data.lights.new('L',t);d.energy=e;d.color=lin(c)[:3]
    if t=='AREA': d.size=size
    else: d.shadow_soft_size=size
    o=bpy.data.objects.new('L',d);sc.collection.objects.link(o);o.location=(x,y,z);o.parent=par
    if ziel: o.rotation_euler=(Vector(ziel)-Vector((x,y,z))).to_track_quat('-Z','Y').to_euler()
    return o
schnee=mat('schnee','#e9f0fb',.72,sss=.25,bump=.35,bs=26);hz=holz('hz','#9a6237');hzd=holz('hzd','#6e4224');hzl=holz('hzl','#b57a48');hzv=holz('hzv','#8a5530',(14,14,1))
rot=mat('rot','#c81f2b',.55,bump=.12,bs=90);weiss=mat('weiss','#f3ece0',.6,bump=.12,bs=90);gold=mat('gold','#f2b33a',.28,me=.75);metall=mat('metall','#c9ccd2',.24,me=1);schwarz=mat('schwarz','#15161c',.5);tanne=mat('tanne','#1f5b3a',.8,var=.35,bs=9,bump=.5)
def birne(x,y,z,c,r=.034,e=14,par=None): ball(x,y,z,r,mat('bl'+c+str(e),c,.3,em=e*.42),par=par,seg=16)
def tasse(x,y,z,c,par,s=1,rz=-.35,name=None):
    e=leer(x,y,z,rz,s);e.parent=par;m=mat(name or 'ta'+str(c),c,.16,coat=.6)
    lathe([(0,.012),(.098,.012),(.106,.0),(.118,.014),(.122,.05),(.124,.27),(.127,.286),(.12,.293),(.112,.284),(.11,.05),(.0,.04)],0,0,0,m,par=e)
    h=torus(.135,0,.15,.075,.02,m,(pi/2,0,0),(1,1.12,1),e);lathe([(0,.245),(.111,.245)],0,0,0,mat('wein','#3a0d10',.08,coat=.8),par=e);return e
OR=lin('#ff9106');RT=lin('#c90612');ZF=tuple(OR[i]*(1-U)+RT[i]*U for i in range(3))+(1,)
def herz(x,y,z,s,par,rz=0):
    pts=[]
    for i in range(48): t=2*pi*i/48;pts.append((.0165*16*math.sin(t)**3,0,.0165*(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t))))
    e=leer(x,y,z,rz,s);e.parent=par;K=48;vs=[];fs=[]
    for q,yy in((.93,-.035),(1.,-.018),(1.,.018),(.93,.035)): vs+=[(p[0]*q,yy,p[2]*q) for p in pts]
    for g in range(3): fs+=[(g*K+i,g*K+(i+1)%K,(g+1)*K+(i+1)%K,(g+1)*K+i) for i in range(K)]
    vs+=[(0,-.035,.02),(0,.035,.02)];fs+=[((i+1)%K,i,4*K) for i in range(K)]+[(3*K+i,3*K+(i+1)%K,4*K+1) for i in range(K)]
    o=flaeche(vs,fs,mat('lk','#c98142',.7,var=.2,bs=20,bump=.25),par=e);[setattr(q,'use_smooth',True) for q in o.data.polygons];o.data.set_sharp_from_angle(angle=.7)
    kurve([(p[0]*.8,-.036,p[2]*.8) for p in pts],.0085,mat('guss','#fff6ea',.45),e,True,False);ball(0,-.042,.03,.03,mat('gr','#d8263a',.35,coat=.4),(1,.5,1),par=e,seg=16)
    for dx in(-.1,.1): ball(dx,-.042,.07,.02,mat('gg','#ffd05a',.4),(1,.5,1),par=e,seg=12)
    kurve([(0,0,.2),(0,0,.42)],.006,weiss,e,bez=False);return e
def stern(x,y,z,r,m,par=None,rot=(pi/2,0,0),d=.05):
    v=[];n=10
    for i in range(n): a=pi/2+2*pi*i/n;q=r if i%2==0 else r*.46;v.append((q*math.cos(a),q*math.sin(a),0))
    k=len(v);v=v+[(0,0,d),(0,0,-d)];f=[(i,(i+1)%k,k) for i in range(k)]+[((i+1)%k,i,k+1) for i in range(k)]
    o=flaeche(v,f,m,bev=.004,par=par);o.location=(x,y,z);o.rotation_euler=rot;return o
def schneedecke(xa,xb,ya,yb,zf,dick,par,nx=60,ny=18,seed=0):
    vs=[];fs=[]
    for lage in(0,1):
        for i in range(nx+1):
            for j in range(ny+1):
                u=i/nx;w=j/ny;x=xa+(xb-xa)*u;y=ya+(yb-ya)*w;rand=min(u,1-u)*(xb-xa);rv=min(w,1-w)*(yb-ya);k=min(1,(max(0,min(rand,rv))/.16))**.5;n=noise.noise(Vector((x*1.7+seed,y*2.2,seed)));o=.045*noise.noise(Vector((x*5+seed,1,2)))
                yy=y-(o+.05*max(0,n))*(1 if w==0 else 0)
                vs.append((x,yy,zf(x)+(dick*(.55+.45*k)+.05*n)*k*(1 if lage else 0)+(.0 if lage else -.01)))
    K=(nx+1)*(ny+1)
    for lage in(0,1):
        for i in range(nx):
            for j in range(ny):
                a=lage*K+i*(ny+1)+j;q=(a,a+ny+1,a+ny+2,a+1);fs.append(q if lage else q[::-1])
    o=flaeche(vs,fs,schnee,par=par)
    [setattr(p,'use_smooth',True) for p in o.data.polygons];return o
# ---------- Stand ----------
def stand(e,gross=True,c1=None,c2=None):
    c1=c1 or rot;c2=c2 or weiss;B=3.5
    for sx in(-1,1):
        for y,h in((0,2.42),(1.55,2.42)): box(sx*(B/2-.07),y,h/2,.11,.11,h,hzv,.012,par=e)
    # Rueckwand + Regale
    for i in range(14): box(-B/2+.125+i*.25,1.6,1.22,.242,.04,2.4,hzv,.008,par=e)
    # Tresen
    box(0,-.06,1.02,B+.22,.82,.085,hzl,.018,par=e)
    for i in range(14): box(-B/2+.135+i*.2485,-.24,.5,.24,.045,.95,hzv,.008,par=e)
    box(0,-.19,.5,B-.05,.03,.96,hzd,.002,par=e);box(0,1.64,1.22,B-.05,.03,2.4,hzd,.002,par=e)
    for z in(.12,.9): box(0,-.275,z,B,.035,.11,hzd,.008,par=e)
    for i in range(6): box(-B/2+.06+i*(B-.12)/5,-.278,.51,.1,.04,.86,hzd,.008,par=e)
    # Dach: Giebel mit Streifenstoff
    zf=lambda x: 2.98-.33*abs(x)
    n=16;bb=(B+.5)/n
    for i in range(n):
        xa=-(B+.5)/2+i*bb;xb=xa+bb;m=c1 if i%2 else c2
        flaeche([(xa,-.62,zf(xa)),(xb,-.62,zf(xb)),(xb,1.75,zf(xb)),(xa,1.75,zf(xa))],[(0,1,2,3)],m,.05,e)
        v=[(xa,-.64,zf(xa)+.02),(xb,-.64,zf(xb)+.02)];mx=(xa+xb)/2;q=[]
        for k in range(9): a=pi*k/8;q.append((mx+bb/2*math.cos(a),-.64-.02*math.sin(a),min(zf(xa),zf(xb))*.5+max(zf(xa),zf(xb))*.5-.16-.13*math.sin(a)))
        flaeche(v[::-1][:1]+q+v[:1],[tuple(range(11))],m,.018,e)
    # Giebelbalken
    for s in(-1,1):
        L=math.hypot(B/2+.25,.33*(B/2+.25));box(s*(B/2+.25)/2,-.66,(zf(0)+zf(B/2+.25))/2+.04,L,.07,.09,hzd,.01,(0,s*math.atan(.33),0),e)
    schneedecke(-(B+.62)/2,(B+.62)/2,-.76,1.85,lambda x:zf(x)+.05,.2,e,seed=3 if gross else 9)
    # Eiszapfen
    eis=mat('eis','#dff1ff',.08,coat=.5);RR=random.Random(5)
    for i in range(26):
        x=-(B+.4)/2+i*(B+.4)/25+RR.random()*.05;h=.07+RR.random()*.17;zyl(x,-.74,zf(x)+.045-h/2,.018,h,eis,(pi,0,0),0,e,.002,10)
    # Lichterkette vorn
    fb=['#ffa41e','#ff2418','#10c890','#ffa41e','#ff4f98','#ffa41e','#2f86ff'];P=[]
    for i in range(41): u=i/40;x=-B/2+.1+u*(B-.2);z=2.13-.2*math.sin(pi*((u*2)%1))-.0;P.append((x,-.08,z))
    kurve(P,.007,schwarz,e,bez=False)
    for i in range(1,40,2 if gross else 3): birne(P[i][0],-.09,P[i][2]-.05,fb[(i//2)%7],.036,16,e)
    return zf
S=leer(.12,0,0,math.radians(-13));zf=stand(S)
# Schild
box(0,-.74,2.72,.98,.05,.34,hzl,.03,par=S);stern(0,-.80,2.72,.13,mat('st','#ffc53a',.3,em=1.6),S);[box(s*.33,-.775,2.72,.13,.02,.13,rot,.004,(0,pi/4,0),S) for s in(-1,1)]
# Lebkuchenherzen
for i,(x,z,s) in enumerate(((-1.14,1.74,.86),(-.56,1.66,.9),(.5,1.67,.9),(1.06,1.75,.86))): herz(x,.02,z,s,S,(-.12,.1,-.08,.14)[i])
# Tassen: 3. von links wechselt orange -> rot
TX=[-1.22,-.76,-.28,.2,.66];CC=['#c4182a','#128a7c',None,'#2a62a8','#efe9dd']
for x,c in zip(TX,CC): tasse(x,-.27,1.063,c if c else ZF,S,1.12,-.5,None if c else 'ziel')
# Kessel
K=leer(1.24,-.12,1.063);K.parent=S;lathe([(0,0),(.2,0),(.225,.03),(.23,.4),(.245,.42),(.235,.435),(.21,.43)],0,0,0,metall,par=K);lathe([(.24,.435),(.22,.47),(.1,.53),(0,.545)],0,0,0,metall,par=K);ball(0,0,.575,.035,schwarz,par=K);torus(0,-.0,.3,.232,.012,mat('ku','#c07a3a',.25,me=1),par=K);torus(0,-.235,.12,.03,.014,schwarz,(0,pi/2,0),par=K);zyl(0,-.27,.09,.02,.09,metall,par=K)
# Regal hinten mit Waren
RR=random.Random(11);fa=['#c4182a','#e0a83a','#2d7d5b','#efe9dd','#b5562a','#3a6ea8']
for z in(1.42,1.86):
    box(0,1.42,z,3.0,.3,.04,hzl,.008,par=S)
    x=-1.36
    while x<1.4:
        t=RR.randrange(4);c=RR.choice(fa);m=mat('wa'+c,c,.4)
        if t==0: zyl(x,1.4,z+.12,.075,.2,m,par=S);zyl(x,1.4,z+.235,.06,.04,gold,par=S)
        elif t==1: box(x,1.4,z+.1,.17,.14,.16,m,.012,(0,0,RR.random()*.4-.2),S);box(x,1.325,z+.1,.03,.012,.165,gold,.002,par=S)
        elif t==2: ball(x,1.4,z+.1,.08,m,par=S,seg=24)
        else: zyl(x,1.4,z+.13,.06,.22,m,par=S,r2=.03);ball(x,1.4,z+.27,.045,mat('hk','#f0c49a',.6),par=S,seg=20);zyl(x,1.4,z+.345,.045,.1,rot,par=S,r2=.004)
        x+=.23+RR.random()*.1
# Teller mit Keksen links am Tresen, Zuckerstangen-Glas
lathe([(0,.0),(.13,.0),(.19,.03),(.185,.036),(.12,.012),(0,.012)],-1.6,-.2,1.063,mat('te','#f4efe6',.2,coat=.4),par=S)
for i in range(7): a=i*.9;zyl(-1.6+.07*math.cos(a)*(i>0),-.2+.07*math.sin(a)*(i>0),1.095+.018*(i%3),.05,.022,mat('kk','#c98743',.8,var=.2,bs=30),(.15*math.sin(a),.12*math.cos(a),0),.006,S)
# Warmes Licht im Stand
for x in(-.95,.95):
    zyl(x,.45,2.42,.02,.3,schwarz,par=S,bev=0);lathe([(.03,.16),(.06,.15),(.17,.0),(.165,-.004),(.05,.13)],x,.45,2.12,mat('ls','#22352c',.4,me=.4),par=S);ball(x,.45,2.13,.055,mat('lb','#ffd08a',.3,em=30),par=S,seg=20);licht('POINT',x,.2,2.02,72,'#ffb45e',.09,par=S)
licht('AREA',0,-.35,2.3,34,'#ffb260',1.6,(0,-.2,1),S)
# ---------- Boden ----------
def boden(x,y): 
    h=.10*noise.noise(Vector((x*.35,y*.35,0)))+.035*noise.noise(Vector((x*1.4,y*1.4,4)))
    d=max(0,(-y-3.2))*.05;return h+d-.02
nx,ny=230,230;vs=[];fs=[]
for i in range(nx+1):
    for j in range(ny+1): x=-9+18*i/nx;y=-6+24*(j/ny)**1.35;vs.append((x,y,boden(x,y)))
for i in range(nx):
    for j in range(ny): a=i*(ny+1)+j;fs.append((a,a+ny+1,a+ny+2,a+1))
o=flaeche(vs,fs,schnee);[setattr(p,'use_smooth',True) for p in o.data.polygons]
# Schneewehe am Stand
for x,y,a in((-1.5,-.5,.5),(-.7,-.58,.45),(.3,-.72,.5),(1.2,-.82,.5),(1.75,-.6,.42)): ball(x,y,-.03,a,schnee,(1,.45,.27),par=None)
# ---------- Tanne ----------
def baum(X,Y,s,deko=True,seed=1):
    e=leer(X,Y,boden(X,Y),0,s);RR=random.Random(seed);zyl(0,0,.25,.11,.6,hzv,par=e)
    for L in range(7):
        r=1.0-.125*L;z=.42+L*.36;n=22;vs=[(0,0,z+.62)];fs=[]
        for ring,(q,dz) in enumerate(((.35,.36),(.7,.12),(1.,-.06))):
            for i in range(n*2):
                a=2*pi*i/(n*2)+L*.4;zz=1 if i%2==0 else .8;rr=r*q*(zz if ring==2 else .5+.5*zz)*(1+.05*RR.random());vs.append((rr*math.cos(a),rr*math.sin(a),z+dz-(.07 if ring==2 and i%2==0 else 0)+.02*RR.random()))
        k=n*2
        for i in range(k): fs.append((0,1+i,1+(i+1)%k))
        for g in(0,1):
            for i in range(k): a=1+g*k+i;b=1+g*k+(i+1)%k;fs.append((a,a+k,b+k,b))
        o=flaeche(vs,fs,tanne,.03,e)
        # Schnee auf den Spitzen
        for i in range(0,n*2,2):
            if RR.random()<.62: a=2*pi*i/(n*2)+L*.4;ball(r*.86*math.cos(a),r*.86*math.sin(a),z+.0,.09,schnee,(1.25,.75,.42),(0,.3,a),e,16)
        if deko:
            for i in range(9-L):
                a=2*pi*(i+.5*(L%2))/(9-L)+.3;c=['#c8202c','#f0b030','#2c6ac0','#d8dde6','#c8202c'][RR.randrange(5)];ball(r*.93*math.cos(a),r*.93*math.sin(a),z-.12,.066,mat('ku'+c,c,.12,me=.35,coat=.8),par=e,seg=24)
            for i in range(13-L):
                a=2*pi*(i+.25)/(13-L);birne(r*.8*math.cos(a),r*.8*math.sin(a),z+.07,'#ffa840',.022,20,e)
    if deko: stern(0,0,3.42,.24,mat('sg','#ffc030',.3,em=5),e,(pi/2,0,.2),.07);licht('POINT',0,-1.2,1.8,14,'#ffc070',.5,par=e)
    return e
baum(2.35,.95,.98)
baum(-3.2,2.6,.95,False,4);baum(-4.3,4.6,1.2,False,6)
# ---------- Schneemann ----------
def schneemann(X,Y,s,rz):
    e=leer(X,Y,boden(X,Y)-.04,rz,s);kohle=mat('kohle','#101116',.8,bump=.4,bs=20)
    for z,r in((.42,.5),(1.06,.37),(1.58,.28)): o=ball(0,0,z,r,schnee,(1,1,.93),par=e,seg=48)
    for a in(-.34,.34): ball(.245*math.sin(a),-.245*math.cos(a),1.66,.032,kohle,par=e,seg=16)
    zyl(0,-.40,1.58,.045,.3,mat('karotte','#f0771a',.6,bump=.25,bs=30),(pi/2+.06,0,0),0,e,.004,20)
    for i in range(6): a=-.42+i*.168;ball(.265*math.sin(a),-.26*math.cos(a),1.475+.05*(abs(i-2.5)/2.5)**2,.017,kohle,par=e,seg=12)
    for z,q in((1.18,.355),(1.02,.37),(.72,.41)): ball(0,-q,z,.034,kohle,par=e,seg=16)
    sch=mat('schal','#168c80' if MODE[:5]!='schal' or U<.5 else '#2358c8',.9,bump=.6,bs=60);torus(0,0,1.355,.235,.068,sch,(.05,0,0),(1.05,1.05,.95),e);box(.17,-.3,1.13,.13,.05,.42,sch,.02,(.12,-.1,.1),e);[box(.12+.03*i,-.325,.905,.018,.03,.07,sch,.004,(.12,-.1,.1),e) for i in range(5)]
    hut=mat('hut','#1b1c26',.65,bump=.2,bs=70);zyl(0,0,1.845,.34,.035,hut,(.06,.08,0),.012,e);zyl(.012,.0,2.03,.205,.36,hut,(.06,.08,0),.015,e,.22);zyl(.004,0,1.905,.215,.07,rot,(.06,.08,0),.004,e,.214);ball(.0,.02,2.215,.2,schnee,(1,1,.2),par=e)
    ast=mat('ast','#4b2f1c',.85,bump=.5,bs=30);kurve([(-.33,0,1.16),(-.58,-.05,1.3),(-.8,-.1,1.52)],.02,ast,e);kurve([(-.66,-.06,1.37),(-.82,-.02,1.36)],.012,ast,e);kurve([(-.7,-.08,1.41),(-.7,-.12,1.58)],.012,ast,e)
    kurve([(.33,-.02,1.14),(.55,-.14,1.12),(.74,-.26,1.2)],.02,ast,e)
    # Laterne am Arm
    L=leer(.7,-.24,.72);L.parent=e;dk=mat('dk','#22242e',.35,me=.8);kurve([(0,0,.48),(-.05,0,.4),(0,0,.33),(.05,0,.4),(0,0,.48)],.007,dk,L)
    zyl(0,0,.0,.115,.03,dk,par=L,v=6);zyl(0,0,.29,.12,.08,dk,par=L,r2=.03,v=6)
    for i in range(6): a=i*pi/3;box(.098*math.cos(a),.098*math.sin(a),.13,.013,.013,.25,dk,.002,(0,0,a),L)
    zyl(0,0,.07,.04,.1,mat('ker','#fff0d0',.5,em=1.5,emc='#ffcf80'),par=L);ball(0,0,.155,.022,mat('fl','#ffb040',.3,em=90),(1,1,1.8),par=L,seg=12);licht('POINT',0,0,.16,20,'#ffa54a',.03,par=L);return e
schneemann(-1.42,-1.75,.98,.32)
# ---------- Hund (Metaballs) ----------
def hund(X,Y,s,rz):
    e=leer(X,Y,boden(X,Y)-.01,rz,s);fell=mat('fell','#b8702f',.8,var=.18,bs=14,bump=.45);hell=mat('fellh','#ecc894',.85,bump=.4,bs=18);dun=mat('felld','#6f3d1a',.85,bump=.4,bs=18)
    mb=bpy.data.metaballs.new('hund');mb.resolution=mb.render_resolution=.022;mb.threshold=.1;ob=bpy.data.objects.new('hund',mb);sc.collection.objects.link(ob)
    def k(x,y,z,r,sx=1,sy=1,sz=1):
        q=mb.elements.new(type='ELLIPSOID');q.co=(x,y,z);q.radius=r*1.5;q.size_x,q.size_y,q.size_z=sx,sy,sz;q.stiffness=2
    # sitzt, Blick nach -y (vorn)
    k(0,.17,.24,.26,1,1.05,.95);k(0,.05,.42,.2,.95,.95,1.15);k(0,-.02,.58,.15,.9,.9,1);k(0,-.07,.78,.19,1.02,1,.95);k(0,-.24,.73,.095,1,1.25,.8)
    for a in(-1,1): k(a*.105,-.08,.2,.07,.9,.9,2.4);k(a*.11,-.14,.05,.075,1,1.35,.7);k(a*.21,.13,.13,.13,.75,1.35,1);k(a*.23,-.06,.045,.07,.9,1.6,.65)
    bpy.context.view_layer.update();dg=bpy.context.evaluated_depsgraph_get();me=bpy.data.meshes.new_from_object(ob.evaluated_get(dg));bpy.data.objects.remove(ob);o=bpy.data.objects.new('hund',me);sc.collection.objects.link(o);fin(o,fell,True);[setattr(p,'use_smooth',True) for p in me.polygons];o.parent=e
    def auf(x,z,y0=-2,d=(0,1,0)):
        ok,loc,nr,_=o.ray_cast(Vector((x,y0,z)),Vector(d));return loc if ok else Vector((x,-.25,z))
    for a in(-1,1):
        q=auf(a*.088,.86);ball(q.x,q.y-.002,q.z,.036,mat('auge','#0c0a0c',.05,coat=1),(1,.7,1.12),par=e,seg=24);ball(q.x-.011,q.y-.027,q.z+.014,.0095,mat('gl','#ffffff',.2,em=3),par=e,seg=10);h=auf(a*.092,.945);ball(h.x,h.y,h.z,.03,hell,(1.15,.35,.45),(0,a*.25,0),e,16)
        ok,l2,_,_=o.ray_cast(Vector((a*2,-.05,.84)),Vector((-a,0,0)));l2=l2 if ok else Vector((a*.2,-.05,.84));ball(l2.x+a*.012,-.06,.775,.125,dun,(.36,.72,1.32),(.05,a*.2,0),e,32)
    q=auf(0,.735);ball(0,q.y+.015,.725,.092,hell,(1.05,.8,.72),par=e,seg=32);ball(0,q.y-.052,.768,.036,schwarz,(1.3,.8,.85),par=e,seg=24)
    kurve([(0,q.y-.055,.74),(0,q.y-.058,.705)],.0055,schwarz,e,bez=False);kurve([(-.055,q.y-.04,.71),(-.028,q.y-.054,.695),(0,q.y-.058,.706),(.028,q.y-.054,.695),(.055,q.y-.04,.71)],.0055,schwarz,e);ball(0,q.y-.045,.672,.03,mat('zu','#e0506e',.4,coat=.4),(1,.5,1.15),par=e,seg=20)
    q=auf(0,.42);ball(0,q.y+.035,.41,.13,hell,(.85,.45,1.35),(.1,0,0),e,32)
    torus(0,-.03,.6,.155,.035,rot,(.22,0,0),(1,1,1),e);ball(0,-.2,.555,.035,gold,par=e,seg=20)
    kurve([(0,.36,.12),(.1,.5,.14),(.2,.56,.27),(.2,.53,.4)],.038,fell,e);ball(.2,.53,.41,.045,hell,par=e,seg=16);return e
hund(.28,-1.75,1.12,-.42)
# ---------- Geschenke auf Schlitten / im Schnee ----------
def geschenk(x,y,z,a,b,h,c,cb,rz,par=None,schl=True):
    e=leer(x,y,z,rz);e.parent=par;m=mat('ge'+c,c,.42,coat=.25,bump=.05,bs=50);mb=mat('gb'+cb,cb,.3,me=.2,coat=.4);box(0,0,h/2,a,b,h,m,.018,par=e);box(0,0,h-.03,a+.03,b+.03,.09,m,.014,par=e)
    box(0,0,h/2,.07,b+.036,h+.036,mb,.006,par=e);box(0,0,h/2,a+.036,.07,h+.036,mb,.006,par=e)
    if schl:
        for s in(-1,1): torus(s*.09,0,h+.08,.075,.022,mb,(pi/2,s*.5,0),(1.25,1,1.5),e);box(s*.09,-.05,h+.03,.16,.05,.012,mb,.003,(.1,s*.35,s*.7),e)
        ball(0,0,h+.055,.04,mb,(1,1,.85),par=e,seg=20)
    return e
SL=leer(1.42,-1.62,boden(1.42,-1.62)+.01,-.35)
for s in(-1,1): kurve([(-.62,s*.24,.03),(.1,s*.24,.03),(.5,s*.24,.04),(.72,s*.24,.14),(.74,s*.24,.3),(.62,s*.24,.34)],.022,mat('kufe','#8f959e',.3,me=1),SL);[box(x,s*.24,.12,.045,.045,.18,hzd,.006,par=SL) for x in(-.4,.25)]
for i in range(5): box(-.02,-.24+i*.12,.225,1.15,.1,.035,hz,.008,par=SL)
geschenk(-.24,.0,.245,.46,.44,.38,'#c61c2c','#f2b93a',.08,SL);geschenk(.28,.03,.245,.38,.36,.27,'#14806f','#f3ece0',-.14,SL);geschenk(.22,.02,.56,.24,.24,.17,'#e9e2d2','#c61c2c',.35,SL)
kurve([(.7,-.24,.3),(.95,-.4,.08),(1.1,-.1,.03),(.95,.2,.05),(.7,.24,.3)],.012,mat('seil','#c9a878',.9),SL)
geschenk(-.62,-1.05,boden(-.62,-1.05),.3,.3,.22,'#2a5ca8','#f3ece0',.5)
# ---------- Hintergrund: Haeuser, Staende, Lichterketten ----------
def haus(x,y,b,t,h,c,rz=0,seed=0):
    e=leer(x,y,0,rz);RR=random.Random(seed);w=mat('hw'+c,c,.85,var=.15,bs=3);box(0,0,h/2,b,t,h,w,.02,par=e);d=b*.62;v=[(-b/2-.2,-t/2-.2,h-.1),(b/2+.2,-t/2-.2,h-.1),(0,-t/2-.2,h+d),(-b/2-.2,t/2+.2,h-.1),(b/2+.2,t/2+.2,h-.1),(0,t/2+.2,h+d)];flaeche([v[0],v[2],v[5],v[3]],[(0,1,2,3)],schnee,.16,e);flaeche([v[1],v[4],v[5],v[2]],[(0,1,2,3)],schnee,.16,e);box(b*.22,0,h+d*.75,.32,.32,.9,mat('kam','#7a4534',.9),.02,par=e);box(b*.22,0,h+d*.75+.48,.4,.4,.12,schnee,.04,par=e);flaeche([(-b/2,-t/2-.03,h-.12),(b/2,-t/2-.03,h-.12),(0,-t/2-.03,h+d-.1)],[(0,1,2)],w,0,e)
    g=mat('fe','#ffb347',.5,em=5.5);dk=hzd
    for i in range(int(h//1.35)):
        for j in range(max(2,int(b//1.1))):
            X=-b/2+(j+.5)*b/max(2,int(b//1.1));Z=.95+i*1.35
            on=RR.random()<.8;box(X,-t/2-.02,Z,.5,.05,.72,g if on else mat('fa','#1d2740',.3),.01,par=e);box(X,-t/2-.06,Z,.045,.03,.74,dk,.002,par=e);box(X,-t/2-.06,Z,.52,.03,.045,dk,.002,par=e);box(X,-t/2-.08,Z-.4,.62,.14,.06,schnee,.02,par=e)
    box(0,-t/2-.05,h+d*.33,.46,.05,.6,g,.01,par=e);box(0,-t/2-.08,h+d*.33,.045,.03,.62,dk,.002,par=e);box(0,-t/2-.08,h+d*.33,.48,.03,.045,dk,.002,par=e)
for a in((-4.6,8.6,3.2,3,3.6,'#a8653f',.12,1),(-1.3,10.2,3.0,3,4.6,'#c9a06a',.02,2),(1.9,9.6,3.1,3,3.7,'#8c4b3c',-.05,3),(5.1,8.4,3.3,3,4.4,'#6f7f94',-.16,4),(-7.6,7.4,3,3,4.2,'#8a6a4a',.3,5)): haus(*a)
for x,y,rz,c in((-2.7,4.7,.35,None),(3.9,4.4,-.42,mat('gn','#1f7a50',.6))):
    e=leer(x,y,0,rz,.86);stand(e,False,c);licht('POINT',0,.2,1.9,60,'#ffb45e',.2,par=e);licht('POINT',0,-1.0,1.6,16,'#ffb45e',.3,par=e)
def kette(a,b,d,n,r=.05,e=26):
    P=[]
    for i in range(n+1): u=i/n;P.append((a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u-d*4*u*(1-u)))
    kurve(P,.008,schwarz,bez=False)
    for p in P[1:-1]: birne(p[0],p[1],p[2]-.05,'#ffa03a',r,e)
kette((-5.2,3.4,4.3),(2.3,2.6,4.7),.75,22);kette((-4.4,6.4,5.6),(5.2,6.2,5.4),.9,24,.06);kette((.2,4.4,4.0),(6.2,3.2,4.3),.6,16)
for x,y in((-2.05,1.6),(3.6,.2)):   # Laternenpfaehle
    z0=boden(x,y);dk=mat('dk2','#1c1f2a',.4,me=.7);zyl(x,y,z0+1.5,.045,3.0,dk);zyl(x,y,z0+.12,.11,.24,dk);lathe([(0,0),(.09,0),(.15,.3),(.0,.3)],x,y,z0+3.02,mat('lg','#ffcf8a',.4,em=9));zyl(x,y,z0+3.4,.2,.16,dk,r2=.02);ball(x,y,z0+3.46,.17,schnee,(1,1,.4),seg=20);licht('POINT',x,y-.25,z0+3.1,42,'#ffb868',.12)
# ---------- Himmel + Grundlicht ----------
w=bpy.data.worlds.new('W');sc.world=w;w.use_nodes=True;nt=w.node_tree;bg=nt.nodes['Background'];tc=nt.nodes.new('ShaderNodeTexCoord');sx=nt.nodes.new('ShaderNodeSeparateXYZ');cr=nt.nodes.new('ShaderNodeValToRGB');nt.links.new(tc.outputs['Generated'],sx.inputs[0]);nt.links.new(sx.outputs['Z'],cr.inputs['Fac']);cr.color_ramp.elements[0].color=lin('#33508f');cr.color_ramp.elements[0].position=0;cr.color_ramp.elements[1].color=lin('#0b1233');cr.color_ramp.elements[1].position=.55;nt.links.new(cr.outputs['Color'],bg.inputs['Color']);bg.inputs['Strength'].default_value=.85
licht('AREA',-5,-4.5,6.5,150,'#8fb0ff',4,(0,0,1));licht('AREA',4.5,3.8,6,190,'#9db8ff',3,(0,0,1.4));licht('AREA',.6,-6.2,3.2,135,'#ffd3a0',3,(0,-1,.8))
for i in range(120):
    x=R.uniform(-11,11);z=R.uniform(7.5,17);ball(x,24,z,R.uniform(.009,.026),mat('ster','#dfe8ff',.5,em=7),seg=8)
ball(5.0,24,12.6,.95,mat('mond','#ffeec2',.8,em=2.6),seg=48)
for i in range(9):
    for g in(-1,1): x=-.55+i*.19+g*.0;y=-4.6+i*.27+g*.0;xx=x+g*.09;yy=y+(.12 if g>0 else 0);torus(xx,yy,boden(xx,yy)+.004,.055,.022,schnee,(0,0,.5),(.75,1.35,.6))
# ---------- Kamera ----------
cd=bpy.data.cameras.new('C');co=bpy.data.objects.new('C',cd);sc.collection.objects.link(co);sc.camera=co;r=sc.render;r.resolution_x,r.resolution_y=1080,1920;cd.sensor_fit='HORIZONTAL';cd.sensor_width=36
if MODE=='tasse':
    r.resolution_x,r.resolution_y=560,560;p=S.matrix_basis@Vector((TX[2],-.27,1.24));co.location=p+Vector((.18,-2.2,.42));ziel=p+Vector((.03,0,-.0));cd.lens=112
    for o in list(sc.objects):
        if o.parent and o.parent.type=='EMPTY' and o.parent.parent==S and o.type=='MESH' and any(m and m.name.startswith('ta') for m in o.data.materials): pass
elif MODE=='schalnah': r.resolution_x,r.resolution_y=560,560;co.location=(-1.36,-4.6,1.55);ziel=Vector((-1.36,-1.75,1.36));cd.lens=74
else: co.location=(-.55,-7.35,1.98);ziel=Vector((.2,0,1.86));cd.lens=54*36/36*.93
co.rotation_euler=(Vector(ziel)-co.location).to_track_quat('-Z','Y').to_euler();cd.dof.use_dof=True;cd.dof.focus_distance=(Vector(ziel)-co.location).length-(0 if MODE=='tasse' else .3 if MODE=='schalnah' else .55);cd.dof.aperture_fstop=1.1 if MODE not in('tasse','schalnah') else 2.8
r.engine='CYCLES';cy=sc.cycles;cy.device='CPU';cy.samples=SMP;cy.use_adaptive_sampling=True;cy.adaptive_threshold=.02;cy.use_denoising=True;cy.denoiser='OPENIMAGEDENOISE';cy.max_bounces=6;cy.diffuse_bounces=3;cy.glossy_bounces=3;cy.transmission_bounces=2;cy.sample_clamp_indirect=6;cy.use_light_tree=True;cy.seed=3
r.resolution_percentage=PCT;r.image_settings.file_format='PNG';r.filepath=OUT;sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Punchy';sc.view_settings.exposure=.55
from bpy_extras.object_utils import world_to_camera_view as wc
bpy.context.view_layer.update()
q=[wc(sc,co,S.matrix_basis@Vector((TX[2]+d,-.27,h))) for d,h in((-.15,1.06),(.24,1.41))];print('TASSE',[(round(v.x*1080),round((1-v.y)*1920)) for v in q])
if MODE=='ausschnitt':
    r.use_border=True;r.use_crop_to_border=False;xs=[v.x for v in q];ys=[v.y for v in q];r.border_min_x=max(0,min(xs)-.1);r.border_max_x=min(1,max(xs)+.1);r.border_min_y=max(0,min(ys)-.06);r.border_max_y=min(1,max(ys)+.05)
if MODE=='schal': r.use_border=True;r.use_crop_to_border=False;r.border_min_x,r.border_max_x,r.border_min_y,r.border_max_y=20/1080,300/1080,1-1330/1920,1-1080/1920
bpy.ops.render.render(write_still=True)
