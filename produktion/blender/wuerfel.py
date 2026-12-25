# Wuerfel-Sprites von oben. python wuerfel.py <ordner> <px> <samples> 0 alle
import os
q=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'markt.py')).read();exec(q[q.index('import bpy'):q.index('# ---------- Stand ----------')])
RR=random.Random(9);os.makedirs(OUT,exist_ok=True)
from mathutils import Euler,Matrix
w=bpy.data.worlds.new('W');sc.world=w;w.use_nodes=True;nt=w.node_tree;b=nt.nodes['Background'];b.inputs[0].default_value=lin('#8fa3c8');b.inputs[1].default_value=.55
def L(x,y,z,e,c,s):
    l=bpy.data.lights.new('l','AREA');l.energy=e;l.color=lin(c)[:3];l.size=s;o=bpy.data.objects.new('l',l);sc.collection.objects.link(o);o.location=(x,y,z);o.rotation_euler=(-Vector((x,y,z))).to_track_quat('-Z','Y').to_euler()
L(-3,3,5,420,'#fff2dc',2);L(4,-1,4,120,'#cfe0ff',2.5);L(0,-4,3,70,'#ffe0c0',2)
cd=bpy.data.cameras.new('C');co=bpy.data.objects.new('C',cd);sc.collection.objects.link(co);sc.camera=co;cd.type='ORTHO';cd.ortho_scale=2.9;co.location=(0,0,10);r=sc.render;r.resolution_x=r.resolution_y=PCT;r.resolution_percentage=100
r.engine='CYCLES';r.film_transparent=True;cy=sc.cycles;cy.device='CPU';cy.samples=SMP;cy.use_denoising=True;cy.denoiser='OPENIMAGEDENOISE';cy.max_bounces=5;r.image_settings.file_format='PNG';r.image_settings.color_mode='RGBA';sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Punchy';sc.view_settings.exposure=.35
auge=mat('auge','#1a1210',.5);augh=mat('augh','#fff4d8',.4)
def d6(m,p,rot):
    e=leer(0,0,0);e.rotation_euler=rot;box(0,0,0,1.5,1.5,1.5,m,.17,par=e);h=.752;s=.34
    P={1:[(0,0)],2:[(-s,-s),(s,s)],3:[(-s,-s),(0,0),(s,s)],4:[(-s,-s),(s,s),(-s,s),(s,-s)],5:[(-s,-s),(s,s),(-s,s),(s,-s),(0,0)],6:[(-s,-s),(-s,0),(-s,s),(s,-s),(s,0),(s,s)]}
    for n,(ax,sg) in {1:('z',1),6:('z',-1),2:('x',1),5:('x',-1),3:('y',1),4:('y',-1)}.items():
        for u,v in P[n]:
            c={'z':(u,v,sg*h),'x':(sg*h,u,v),'y':(u,sg*h,v)}[ax];q=.24 if n==1 else .145;t={'z':(q,q,.05),'x':(.05,q,q),'y':(q,.05,q)}[ax];ball(*c,1,p,t,par=e,seg=20)
def poly(art,m,rot,kerbe):
    bm=bmesh.new()
    if art=='d20': bmesh.ops.create_icosphere(bm,subdivisions=1,radius=1.02)
    elif art=='d8':
        v=[bm.verts.new(c) for c in((1.05,0,0),(-1.05,0,0),(0,1.05,0),(0,-1.05,0),(0,0,1.05),(0,0,-1.05))];[bm.faces.new([v[i] for i in f]) for f in((0,2,4),(2,1,4),(1,3,4),(3,0,4),(2,0,5),(1,2,5),(3,1,5),(0,3,5))]
    elif art=='d10':
        t=[bm.verts.new((0,0,1.02)),bm.verts.new((0,0,-1.02))];R=[bm.verts.new((.95*math.cos(i*pi/5),.95*math.sin(i*pi/5),.11*(1 if i%2 else -1))) for i in range(10)]
        for i in range(5): bm.faces.new((t[0],R[(2*i-1)%10],R[2*i],R[(2*i+1)%10]));bm.faces.new((t[1],R[(2*i+2)%10],R[(2*i+1)%10],R[2*i]))
    else:
        bmesh.ops.create_icosphere(bm,subdivisions=1,radius=1);pt=[f.calc_center_median().normalized() for f in bm.faces];bm.clear();vv=[bm.verts.new(p*1.0) for p in pt];bmesh.ops.convex_hull(bm,input=vv);bmesh.ops.dissolve_limit(bm,angle_limit=.05,verts=bm.verts,edges=bm.edges)
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces);F=[(f.calc_center_median().copy(),f.normal.copy()) for f in bm.faces];o=neu(bm,0,0,0);fin(o,m,False,.035);o.rotation_euler=rot
    for c,n in F:
        z=ball(0,0,0,1,kerbe,(.11,.17,.02),seg=14);z.parent=o;z.location=c*1.005;z.rotation_mode='QUATERNION';z.rotation_quaternion=n.to_track_quat('Z','Y')
def leeren():
    for o in list(bpy.data.objects):
        if o.type in('MESH','EMPTY'): bpy.data.objects.remove(o)
def shot(n): r.filepath=f'{OUT}/{n}.png';bpy.ops.render.render(write_still=True);leeren()
hz=[holz('hz'+str(i),c,(1.2,7,7)) for i,c in enumerate(('#b9854f','#a87240','#c4935c'))]
ku=mat('kupfer','#e8703a',.27,me=.8,em=.06);sg=[mat('sg'+str(i),c,.52,me=.75) for i,c in enumerate(('#7d5a33','#6d4d2b','#8a663c'))];gg=mat('glanz','#ffb514',.16,me=.75,em=.22);br=[mat('br'+str(i),c,.5,coat=.25) for i,c in enumerate(('#6e4426','#5f3a20','#7b4e2d'))];hh=holz('hell','#ecc07a',(1.2,7,7))
A=((0,0),(pi,0),(pi/2,0),(-pi/2,0),(0,pi/2),(0,-pi/2))
for i in range(10): a=A[i%6];d6(hz[i%3],auge,(a[0],a[1],0) if i<6 else (a[0]+.25,a[1]+.2,0));shot(f'a{i}')
d6(ku,augh,(0,0,.3));shot('az')
AR=['d20','d12','d8','d10']
for i in range(10): poly(AR[i%4],sg[i%3],(RR.random()*6,RR.random()*6,0),auge);shot(f'b{i}')
poly('d20',gg,(.35,.2,.3),auge);shot('bz')
for i in range(10): poly(AR[(i+1)%4],br[i%3],(RR.random()*6,RR.random()*6,0),augh);shot(f'c{i}')
poly('d12',hh,(.3,.25,.2),auge);shot('cz')
