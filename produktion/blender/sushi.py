# Sushi-Laufband (Such dir einen Teller aus). python sushi.py <aus.png> <prozent> <samples> <nr> <bg|item|glocke|katze>   Ortho-Kamera 50 Grad, 200 px = 1 Einheit
import os
q=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'markt.py')).read();exec(q[q.index('import bpy'):q.index('# ---------- Stand ----------')])
RR=random.Random(5);NR=int(U);reis=mat('reis','#fbf6ea',.55,sss=.2,bump=.9,bs=22);nori=mat('nori','#1d2b22',.6,bump=.5,bs=40);aug=mat('aug','#0d0b0e',.08,coat=1);hell=mat('hell','#ffffff',.3,em=.6)
EL=math.radians(50)
def gesicht(par,y,z,dx=.1,s=1,dunkel=False,kipp=.45,mund=True):
    e=leer(0,y,z,0,s);e.parent=par;e.rotation_euler=(-kipp,0,0)
    for a in(-1,1):
        if dunkel: ball(a*dx,0,0,.062,mat('skl','#ffffff',.25,coat=.5),(1,.45,1.08),par=e,seg=24);ball(a*dx,-.024,0,.037,aug,(1,.5,1.1),par=e,seg=20);ball(a*dx-.013,-.043,.017,.012,hell,par=e,seg=10)
        else: ball(a*dx,0,0,.043,aug,(1,.5,1.18),par=e,seg=24);ball(a*dx-.013,-.02,.019,.014,hell,par=e,seg=10)
        ball(a*dx*1.75,.004,-.05,.034,mat('wange','#ff6f8e',.6),(1.2,.3,.75),par=e,seg=16)
    if mund: kurve([(-.036,-.004,-.028),(-.022,-.012,-.056),(0,-.014,-.066),(.022,-.012,-.056),(.036,-.004,-.028)],.0095,mat('mw','#ffffff',.4) if dunkel else aug,e)
def teller(par,c):
    m=mat('t'+c,c,.18,coat=.7);lathe([(0,.0),(.3,.0),(.33,.03),(.5,.075),(.535,.095),(.53,.115),(.49,.1),(.31,.055),(0,.05)],0,0,0,m,72,par);torus(0,0,.107,.515,.012,mat('trand','#fff6e6',.25,coat=.5),par=par)
def item(i):
    e=leer(0,0,0);TC=['#3a7bd5','#f4c542','#e2435b','#35b36b','#ff8a3d','#7ed0e6','#f6a5c0','#ffd978','#58c9b0','#ffffff'][i];teller(e,TC);k=leer(0,0,.05,0,1.12);k.parent=e
    if i in(0,2): 
        ball(0,0,.2,1,reis,(.39,.28,.19),par=k,seg=48)
    if i==0:
        la=mat('lachs','#ff7a33',.25,coat=.6,sss=.15);ball(0,.02,.35,1,la,(.45,.3,.115),par=k,seg=56)
        for j in range(5):
            x=-.28+j*.14;P=[]
            for u in range(13): v=-1+u/6*1;yy=.02+v*.29;w=1-((x+v*.05)/.45)**2-(v*.967)**2;P.append((x+v*.05,yy,.35+.117*math.sqrt(max(0,w)))) 
            kurve([p for p in P if p[2]>.36],.012,mat('fett','#ffd9bf',.3,coat=.5),k)
        gesicht(k,-.275,.215,.1,1,kipp=.3)
    if i==1:
        n=56;R_=[(0,.02),(.3,.02),(.315,.05),(.315,.36),(.3,.37),(.285,.36),(.285,.3),(0,.3)];o=lathe(R_,0,0,0,nori,n,k);o.scale=(1.25,.95,1);im_=[mat('ik','#ff2d1e',.06,coat=1,sss=.5),mat('ik2','#ff4a22',.06,coat=1,sss=.5)];pts=[]
        for _ in range(6000):
            a=RR.random()*6.28;r=math.sqrt(RR.random());p=Vector((r*.33*math.cos(a),r*.245*math.sin(a),.37+.07*(1-r*r)+RR.random()*.05))
            if all((p-o_).length>.093 for o_ in pts): pts.append(p)
            if len(pts)>44: break
        for j,p in enumerate(pts): ball(*p,.058,im_[j%2],par=k,seg=24)
        gesicht(k,-.3,.2,.105,1.05,True,.12)
    if i==2:
        box(0,.01,.37,.82,.5,.19,mat('ei','#ffd02e',.45,sss=.2,coat=.2),.05,par=k)
        for z in(.33,.37,.41): box(0,.01,z,.823,.503,.006,mat('eis','#e8a91c',.6),0,par=k)
        P=[];w=.135
        vs=[];prof=[(-.262,.03),(-.275,.2),(-.262,.44),(-.235,.474),(.255,.474),(.282,.44),(.29,.2),(.28,.03)]
        for y,z in prof: vs+=[(-w/2+.25,y,z),(w/2+.25,y,z)]
        flaeche(vs,[(2*j,2*j+1,2*j+3,2*j+2) for j in range(len(prof)-1)],nori,.012,k,bev=.003);gesicht(k,-.27,.23,.095,1,kipp=.2)
    if i==3:
        t=leer(0,.06,.05);t.parent=k;t.rotation_euler=(-.42,0,0);vs=[];N_=60;pt=[]
        for j in range(N_):
            a=2*pi*j/N_;r=.36*(1+.16*math.cos(3*(a-pi/2)));pt.append((r*math.cos(a),r*math.sin(a)+.3))
        for q_,yy in((.0,-.17),(.7,-.17),(.93,-.145),(1,-.09),(1,.09),(.93,.145),(.7,.17),(0,.17)): vs+=[(p[0]*q_,yy,(p[1]-.3)*q_+.3) for p in pt]
        fs=[(g_*N_+j,g_*N_+(j+1)%N_,(g_+1)*N_+(j+1)%N_,(g_+1)*N_+j) for g_ in range(7) for j in range(N_)];o=flaeche(vs,fs,reis,par=t);[setattr(p,'use_smooth',True) for p in o.data.polygons]
        box(0,0,.1,.3,.36,.24,nori,.02,par=t);f=leer(0,0,0);f.parent=t;gesicht(f,-.178,.37,.1,1.12,kipp=0)
    if i==4:
        zyl(0,0,.2,.37,.38,nori,bev=.02,par=k,v=72);zyl(0,0,.395,.34,.02,reis,bev=.008,par=k,v=72)
        for j in range(70): a=RR.random()*6.28;r=RR.uniform(.19,.33);ball(r*math.cos(a),r*math.sin(a),.405,.024,reis,(1.5,.9,.7),(0,0,RR.random()*3),k,10)
        zyl(-.06,.05,.4,.1,.04,mat('avo','#9ad14b',.35,coat=.4),bev=.012,par=k);box(.08,.03,.4,.13,.17,.04,mat('lachs','#ff7a33',.25,coat=.6),.015,rot=(0,0,.3),par=k);box(-.0,-.09,.4,.2,.08,.04,mat('gurke','#d8f0a0',.3,coat=.4),.015,par=k);gesicht(k,-.372,.23,.11,1.1,True,.0)
    if i==5:
        ball(0,0,.25,1,mat('mochi','#ff9cc0',.6,sss=.4),(.4,.37,.28),par=k,seg=56);ball(.05,.03,.52,1,mat('erdb','#e8203a',.25,coat=.7),(.12,.12,.13),par=k,seg=28)
        for a in range(5): b=leer(.05,.03,.63,a*1.257);b.parent=k;ball(.055,0,-.004,1,mat('blatt','#3f9b45',.5),(.065,.025,.012),(0,.25,0),b,12)
        gesicht(k,-.35,.3,.12,1.2,kipp=.35)
    if i==6:
        zyl(0,0,.21,.35,.38,mat('matcha','#7fb83a',.75,bump=.4,bs=30,var=.12),bev=.04,par=k,v=72);zyl(0,0,.21,.354,.07,mat('sahne','#fffaf0',.4,sss=.2),bev=.02,par=k,v=72);P=[]
        for j in range(90): u=j/89;a=u*2*pi*2.6+.4;r=.15*(1-u)**.8+.003;P.append((r*math.cos(a),r*math.sin(a),.43+u*.16))
        c=kurve(P,.055,mat('sahne','#fffaf0',.4,sss=.2),k)
        for j,p in enumerate(c.data.splines[0].points): p.radius=1.05-.65*j/89
        gesicht(k,-.352,.29,.11,1.1,kipp=.05)
    if i==7:
        g_=mat('gelee','#1d7ff0',.05,coat=1,sss=.6);o=lathe([(0,.02),(.4,.02),(.415,.05),(.4,.14),(.35,.36),(.31,.44),(.26,.47),(0,.475)],0,0,0,g_,72,k)
        for v in o.data.vertices: a=math.atan2(v.co.y,v.co.x);r=math.hypot(v.co.x,v.co.y);kk=1+.035*math.cos(8*a)*(1 if r>.2 else 0);v.co.x*=kk;v.co.y*=kk
        ball(0,0,.5,1,mat('sahne','#fffaf0',.4,sss=.2),(.13,.13,.07),par=k,seg=28);ball(0,0,.59,.055,mat('kir','#d3122a',.12,coat=1),par=k,seg=24);gesicht(k,-.375,.27,.115,1.15,kipp=.2)
    if i==8:
        m=mat('dora','#9a5524',.55,var=.18,bs=14,sss=.1);ball(0,0,.15,1,m,(.43,.41,.12),par=k,seg=56);zyl(0,0,.24,.38,.07,mat('rbohne','#5a1f22',.4,coat=.4),bev=.03,par=k,v=64);ball(0,0,.34,1,m,(.43,.41,.15),par=k,seg=56);gesicht(k,-.335,.42,.13,1.25,kipp=.85)
    if i==9:
        m=mat('tako','#8e3fd0',.35,coat=.4,sss=.2);ball(0,.02,.38,1,m,(.32,.3,.3),par=k,seg=56)
        for j in range(8): a=2*pi*j/8+.39;kurve([(.18*math.cos(a),.18*math.sin(a)+.02,.24),(.31*math.cos(a),.3*math.sin(a)+.02,.13),(.36*math.cos(a),.35*math.sin(a)+.02,.05),(.42*math.cos(a),.4*math.sin(a)+.02,.11)],.066,m,k);ball(.42*math.cos(a),.4*math.sin(a)+.02,.11,.066,m,par=k,seg=20)
        torus(0,.03,.6,.17,.035,mat('band','#ffffff',.6),par=k);gesicht(k,-.262,.43,.115,1.15,kipp=.35)
def glocke():
    e=leer(0,0,0);s=mat('silber','#dfe4ea',.13,me=1);lathe([(.6,.0),(.625,.01),(.63,.035),(.61,.05),(.59,.055),(.585,.12),(.56,.26),(.5,.4),(.4,.51),(.26,.585),(.12,.615),(0,.62)],0,0,0,s,96,e);zyl(0,0,.635,.05,.05,s,bev=.012,par=e);ball(0,0,.7,.075,mat('go','#f2b33a',.2,me=.85),par=e,seg=36);torus(0,0,.075,.592,.017,mat('go','#f2b33a',.2,me=.85),par=e)
def katze():
    e=leer(0,0,0);f=mat('fell','#22212b',.75,bump=.5,bs=60);r_=mat('rosa','#ff8fb0',.5);k=leer(0,0,1.0);k.parent=e;k.rotation_euler=(-.62,0,0)
    ball(0,0,0,1,f,(1.12,.92,.92),par=k,seg=72)
    for a in(-1,1):
        zyl(a*.68,.02,.82,.36,.72,f,(0,a*.36,0),.05,k,.03,40);zyl(a*.67,-.12,.8,.23,.5,r_,(.12,a*.36,0),.03,k,.02,40)
        ball(a*.42,-.76,.12,.3,mat('kaug','#ffd21f',.12,coat=1,em=.35),(1,.45,1.05),(0,0,a*.38),k,40);ball(a*.4,-.885,.1,.13,aug,(.55,.5,1.45),(0,0,a*.3),k,28);ball(a*.4-.05,-.95,.2,.045,hell,par=k,seg=14)
        box(a*.42,-.86,.47,.5,.1,.075,f,.03,(0,-a*.34,0),k)
        for j in(-1,0,1): kurve([(a*.3,-.86,-.2+j*.06),(a*.85,-.95,-.2+j*.16),(a*1.35,-.8,-.22+j*.27)],.012,mat('hbart','#f3f3f6',.5),k)
        ball(a*.62,-1.12,-.62,.33,f,(1,1.1,.85),par=k,seg=40)
        for j in(-1,0,1): ball(a*.62+j*.17,-1.42,-.66,.105,f,par=k,seg=20);zyl(a*.62+j*.17,-1.53,-.7,.032,.13,mat('kralle','#fff3d6',.3),(pi/2+.5,0,0),0,k,.002,12)
    ball(-.12,-.86,-.24,.16,mat('schn','#35343f',.7),(1,.6,.8),par=k,seg=28);ball(.12,-.86,-.24,.16,mat('schn','#35343f',.7),(1,.6,.8),par=k,seg=28);ball(0,-.98,-.13,.075,r_,(1.3,.7,.8),par=k,seg=20)
    ball(0,-.86,-.42,.15,mat('maul','#8a1530',.5),(1.2,.4,.8),par=k,seg=24);[zyl(a*.09,-.94,-.38,.03,.1,weiss,(pi,0,0),0,k,.003,12) for a in(-1,1)]
A,LY=1.42,1.387
def bahn(o,n=40):
    P=[]
    for i in range(n+1): a=pi*i/n;P.append(((A+o)*math.cos(a),LY+(A+o)*math.sin(a)))
    for i in range(n+1): a=pi+pi*i/n;P.append(((A+o)*math.cos(a),-LY+(A+o)*math.sin(a)))
    return P
def ring(oi,oa,z,h,m,bev=0):
    a,b=bahn(oa),bahn(oi);n=len(a);vs=[(*p,z) for p in a]+[(*p,z) for p in b]+[(*p,z-h) for p in a]+[(*p,z-h) for p in b];fs=[]
    for i in range(n): j=(i+1)%n;fs+=[(i,j,n+j,n+i),(2*n+i,2*n+j,j,i),(n+i,n+j,3*n+j,3*n+i)]
    return flaeche(vs,fs,m)
def bg():
    th=holz('theke','#a8693a',(1.2,9,9));
    for i in range(16): box(0,-6+i*.62,-.2,9,.612,.2,th,.012)
    ring(-.74,.74,.0,.3,mat('metb','#b9c0c9',.25,me=.9));ring(-.63,.63,.012,.05,mat('band_','#2c3a44',.55,bump=.15,bs=60))
    for o in(-.69,.69): kurve([(*p,.03) for p in bahn(o)],.045,mat('chrom','#e4e8ee',.14,me=1),cyc=True,bez=False)
    # Insel: Bambusmatte
    v=bahn(-.76);flaeche([(*p,.0) for p in v],[tuple(range(len(v)))],mat('insel','#6b2f22',.35,coat=.4))
    for i in range(-15,16):
        y=i*.105;zyl(0,y,.02,.036,.86,mat('bam'+str(i%3),['#c9b061','#b9a04f','#d6bf74'][i%3],.5),(0,pi/2,0),.008,v=14)
    for x in(-.25,.25): box(x,0,.05,.018,3.3,.012,rot,.0)
    # Rueckwand, Vorhang, Laternen
    wa=mat('wand2','#17374a',.8,var=.1,bs=2);box(0,4.35,3,9,.12,7,wa,0);le=holz('leiste','#6e3d22',(14,14,1))
    for x in(-2.7,-1.8,-.9,0,.9,1.8,2.7): box(x,4.27,3,.07,.08,7,le,.01)
    for z in(.55,1.6): box(0,4.26,z,9,.07,.07,le,.01)
    box(0,4.0,.12,9,.6,.3,holz('leiste','#6e3d22',(14,14,1)),.03)
    for i in range(6):
        x=-2.25+i*.9;vs=[];fs=[];nx,nz=14,8
        for a in range(nx+1):
            for b in range(nz+1): vs.append((x-.43+.86*a/nx,3.75-.05*math.sin(a/nx*pi*3+i)*(1-b/nz*.0)*(b/nz),4.35-1.0*b/nz))
        for a in range(nx):
            for b in range(nz): fs.append((a*(nz+1)+b,(a+1)*(nz+1)+b,(a+1)*(nz+1)+b+1,a*(nz+1)+b+1))
        flaeche(vs,fs,mat('noren','#c9283a',.85,bump=.2,bs=70),.012);torus(x,3.67,3.82,.2,.03,weiss,(pi/2,0,0))
    zyl(0,3.75,4.37,.05,6,le,(0,pi/2,0))
    for x,c in((-2.25,'#ffb347'),(2.25,'#ffb347')):
        lathe([(.12,-.02),(.15,.0),(.3,.1),(.36,.28),(.36,.42),(.3,.6),(.15,.7),(.12,.72)],x,3.3,1.75,mat('lat','#ff7b4a',.7,em=1.6,emc='#ff8a45'));[torus(x,3.3,1.75+z,r,.012,schwarz) for z,r in((.1,.302),(.2,.342),(.35,.366),(.5,.342),(.6,.302))];zyl(x,3.3,1.72,.13,.06,schwarz);zyl(x,3.3,2.49,.13,.06,schwarz);zyl(x,3.3,3.4,.008,1.8,schwarz,bev=0);licht('POINT',x,2.7,1.8,70,'#ffb070',.3)
    # Deko hinten: Bonsai, Teekanne; vorn: Staebchen, Soja, Tee
    b=leer(-2.15,3.35,0);box(0,0,.14,.6,.36,.2,mat('schale','#2c5f8a',.25,coat=.6),.04,par=b);kurve([(0,0,.24),(.1,0,.42),(-.06,0,.6),(.05,0,.8)],.05,mat('stamm','#5a3a22',.8,bump=.5),b)
    for x,y,z,r in((-.22,0,.68,.2),(.2,.0,.78,.2),(.02,0,.97,.22),(-.08,-.1,.8,.16)): ball(x,y,z,r,mat('laub','#3f8f47',.85,bump=1.2,bs=30,var=.3),(1.2,1,.6),par=b)
    t=leer(2.2,3.35,0);km=mat('kanne','#2f7f6d',.2,coat=.7);ball(0,0,.3,.3,km,(1,1,.8),par=t);zyl(0,0,.53,.13,.05,km,par=t);ball(0,0,.58,.045,km,par=t,seg=16);kurve([(-.25,0,.3),(-.42,0,.38),(-.5,0,.52)],.05,km,t);kurve([(.24,0,.42),(.45,0,.5),(.45,0,.18),(.24,0,.16)],.035,km,t)
    for i,(x,y) in enumerate(((-2.35,1.0),(2.4,-.6))): pass
    for d in(0,.09): box(.9,-4.2-d,.09,2.3,.05,.05,mat('stab','#c2352f',.25,coat=.7),.015,(0,.0,.05+d*.3))
    ball(1.75,-4.23,.05,.1,mat('ruhe','#fdf6e8',.25,coat=.6),(1.2,1.6,.5));lathe([(0,.02),(.2,.02),(.26,.06),(.33,.16),(.335,.18),(.31,.175),(.24,.08),(0,.06)],-.35,-4.15,0,mat('sosch','#fdf6e8',.2,coat=.7));lathe([(0,.12),(.27,.12)],-.35,-4.15,0,mat('soja','#2a0e08',.05,coat=1))
    c=leer(-1.75,-3.85,0);cm=mat('becher','#e8dfc8',.35,coat=.5);lathe([(0,.0),(.2,.0),(.24,.05),(.27,.42),(.255,.43),(.235,.4),(.21,.08),(0,.07)],0,0,0,cm,64,c);torus(0,0,.2,.257,.02,mat('bstr','#2c5f8a',.3,coat=.5),par=c);lathe([(0,.34),(.236,.34)],0,0,0,mat('tee','#8fae3a',.05,coat=1),par=c)
    for x,y in((2.45,1.6),(-2.45,-1.3),(2.42,-2.2),(-2.42,2.1)):
        lathe([(0,.0),(.2,.0),(.3,.05),(.32,.07),(.2,.03),(0,.03)],x,y,0,mat('klt','#fdf6e8',.2,coat=.7));[ball(x+.09*math.cos(a),y+.09*math.sin(a),.07,.07,mat('ing','#ffb3a7',.4,sss=.3) if (x>0) else mat('wasa','#9fcf5a',.6,bump=.5),(1.2,.8,.5),(0,0,a),seg=16) for a in(0,2.1,4.2)]
licht('AREA',-3.6,-4.5,6.5,520,'#fff3e2',3.2,(0,0,0));licht('AREA',4.2,-2.5,5,210,'#ffe0ea',3,(0,0,0));licht('AREA',0,4,5.5,190,'#cfe4ff',3.5,(0,0,.3))
w=bpy.data.worlds.new('W');sc.world=w;w.use_nodes=True;nt=w.node_tree;bgn=nt.nodes['Background'];tc=nt.nodes.new('ShaderNodeTexCoord');sx=nt.nodes.new('ShaderNodeSeparateXYZ');rp=nt.nodes.new('ShaderNodeValToRGB');e_=rp.color_ramp.elements;e_[0].position=.42;e_[0].color=lin('#b98f6e');e_[1].position=.95;e_[1].color=lin('#ffffff');x_=e_.new(.55);x_.color=lin('#efe2d4');x_=e_.new(.72);x_.color=lin('#a9b8ca');mp=nt.nodes.new('ShaderNodeMath');mp.operation='MULTIPLY_ADD';mp.inputs[1].default_value=.5;mp.inputs[2].default_value=.5;nt.links.new(tc.outputs['Generated'],sx.inputs[0]);nt.links.new(sx.outputs['Z'],mp.inputs[0]);nt.links.new(mp.outputs[0],rp.inputs[0]);nt.links.new(rp.outputs[0],bgn.inputs[0]);bgn.inputs[1].default_value=.55
if MODE=='bg': bg()
elif MODE=='item': item(NR)
elif MODE=='glocke': glocke()
else: katze()
WH={'bg':(1080,1920,0),'item':(300,320,50),'glocke':(300,320,50),'katze':(760,760,160)}[MODE];SC=1 if MODE=='bg' else 1.5
cd=bpy.data.cameras.new('C');cd.type='ORTHO';co=bpy.data.objects.new('C',cd);sc.collection.objects.link(co);sc.camera=co;r=sc.render;r.resolution_x,r.resolution_y=int(WH[0]*SC),int(WH[1]*SC);cd.sensor_fit='HORIZONTAL';cd.ortho_scale=WH[0]/200;cd.clip_end=60
d=Vector((0,-math.cos(EL),math.sin(EL)));up=Vector((0,math.sin(EL),math.cos(EL)));off=(1050-960)/200 if MODE=='bg' else WH[2]/200
co.location=d*20+up*off;co.rotation_euler=(pi/2-EL,0,0)
r.engine='CYCLES';r.film_transparent=MODE!='bg';cy=sc.cycles;cy.device='CPU';cy.samples=SMP;cy.use_adaptive_sampling=True;cy.adaptive_threshold=.02;cy.use_denoising=True;cy.denoiser='OPENIMAGEDENOISE';cy.max_bounces=6;cy.sample_clamp_indirect=6;cy.seed=3
r.resolution_percentage=PCT;r.image_settings.file_format='PNG';r.image_settings.color_mode='RGBA' if MODE!='bg' else 'RGB';r.filepath=OUT;sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Punchy';sc.view_settings.exposure=.25
bpy.ops.render.render(write_still=True)
