# Renders the wall and the screen (pip install bpy==4.5.4, Python 3.11).
#   python render.py /abs/out.png 1 open|dark|lit     (2nd value: scale)
# "open" is the wall with no screen, "dark" and "lit" the screen with the
# lamp off and on. Then run export.py.
import sys; sys.path.insert(0,sys.path[0]); from common import *
import bpy,math,os,numpy as np
out,q,mode=sys.argv[1],float(sys.argv[2]),sys.argv[3]   # open | dark | lit
MARK=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../public/brand/mark.png')
R=int(2600*q); s=reset(R,R,int(48 if q<1 else 200)); s.world.node_tree.nodes['Background'].inputs[1].default_value=.04
def mat(name,col,rough,bump=0,scale=40,coat=0):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*col,1); b.inputs['Roughness'].default_value=rough; b.inputs['Coat Weight'].default_value=coat; b.inputs['Coat Roughness'].default_value=.35
    tc=nt.nodes.new('ShaderNodeTexCoord')
    n=nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=scale; n.inputs['Detail'].default_value=9; n.inputs['Roughness'].default_value=.68; nt.links.new(tc.outputs['Object'],n.inputs[0])
    n2=nt.nodes.new('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value=2.2; n2.inputs['Detail'].default_value=8; nt.links.new(tc.outputs['Object'],n2.inputs[0])
    mr=nt.nodes.new('ShaderNodeMapRange'); mr.inputs[1].default_value=.3; mr.inputs[2].default_value=.7; mr.inputs[3].default_value=.86; mr.inputs[4].default_value=1.1; nt.links.new(n2.outputs[0],mr.inputs[0])
    mx=nt.nodes.new('ShaderNodeVectorMath'); mx.operation='SCALE'; mx.inputs[0].default_value=col; nt.links.new(mr.outputs[0],mx.inputs['Scale']); nt.links.new(mx.outputs[0],b.inputs['Base Color'])
    if bump:
        bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=bump; bp.inputs['Distance'].default_value=.02; nt.links.new(n.outputs[0],bp.inputs['Height']); nt.links.new(bp.outputs[0],b.inputs['Normal'])
    return m
wall=mat('wall',(.16,.008,.012),.7,.5,7); step=mat('step',(.10,.005,.008),.5,.2,20); metal=mat('metal',(.085,.004,.006),.42,.05,60)
def obj(v,f,m,bevel=0):
    me=bpy.data.meshes.new('m'); me.from_pydata(v,[],f); me.materials.append(m); o=bpy.data.objects.new('m',me); bpy.context.collection.objects.link(o)
    if bevel:
        b=o.modifiers.new('b','BEVEL'); b.width=bevel; b.segments=3; b.limit_method='ANGLE'
    return o
def ring(a,b,y0,y1,m):  # square frame: outer half-size b, hole a, front y0 back y1
    v=[];f=[]
    for y in (y0,y1):
        for h in (a,b): v+=[(-h,y,-h),(h,y,-h),(h,y,h),(-h,y,h)]
    for k in range(4):
        n=(k+1)%4; f+=[(k,n,4+n,4+k),(8+k,12+k,12+n,8+n),(k,8+k,8+n,n),(4+k,4+n,12+n,12+k)]
    return obj(v,f,m,.006)
# wall with a stepped reveal down to a 1.0 half-size opening
ring(1.18,9,0,.12,wall); ring(1.12,1.6,.12,.22,step); ring(1.06,1.6,.22,.32,step); ring(1.0,1.6,.32,.42,step)
# dark room behind
obj([(-3,2.4,-3),(3,2.4,-3),(3,2.4,3),(-3,2.4,3)],[(0,1,2,3)],mat('back',(.03,.002,.003),.9))
if mode!='open':
    px=2.12/44; pz=px*math.sqrt(3)/2; r=px*.36; seg=18; v=[];f=[]
    rows=int(2.14/pz)+1; hexa=[(math.cos(math.pi/6+k*math.pi/3)*px/math.sqrt(3),math.sin(math.pi/6+k*math.pi/3)*px/math.sqrt(3)) for k in range(6)]
    for j in range(rows):
        for i in range(-1,45):
            cx=-1.06+px*(i+.5+(.5 if j%2 else 0)); cz=-1.07+pz*(j+.5); b=len(v)
            for k in range(seg):
                e=k//3; t=(k%3)/3; h0,h1=hexa[e],hexa[(e+1)%6]; ox,oz=h0[0]+(h1[0]-h0[0])*t,h0[1]+(h1[1]-h0[1])*t; l=math.hypot(ox,oz)
                v.append((cx+r*ox/l,.36,cz+r*oz/l)); v.append((cx+ox,.36,cz+oz))
            for k in range(seg):
                n=(k+1)%seg; f.append((b+2*k,b+2*k+1,b+2*n+1,b+2*n))
    o=obj(v,f,metal); w=o.modifiers.new('w','WELD'); w.merge_threshold=.0005; so=o.modifiers.new('s','SOLIDIFY'); so.thickness=.022; so.offset=0; be=o.modifiers.new('b','BEVEL'); be.width=.0025; be.segments=2; be.limit_method='ANGLE'
    # the mark itself is the lamp: supplied artwork on a plane just behind the screen
    h=.80; wd=h*566/1000; y=.42
    pl=obj([(-1.05,y,-1.05),(1.05,y,-1.05),(1.05,y,1.05),(-1.05,y,1.05)],[(0,1,2,3)],bpy.data.materials.new('e')); m=pl.data.materials[0]; m.use_nodes=True; nt=m.node_tree; nt.nodes.clear()
    o2=nt.nodes.new('ShaderNodeOutputMaterial'); em=nt.nodes.new('ShaderNodeEmission'); nt.links.new(em.outputs[0],o2.inputs[0])
    im=nt.nodes.new('ShaderNodeTexImage'); im.image=bpy.data.images.load(MARK); im.extension='CLIP'
    tc=nt.nodes.new('ShaderNodeTexCoord'); sp=nt.nodes.new('ShaderNodeSeparateXYZ'); cb=nt.nodes.new('ShaderNodeCombineXYZ'); nt.links.new(tc.outputs['Object'],sp.inputs[0])
    for ax,half,sock in ((0,wd,0),(2,h,1)):
        q1=nt.nodes.new('ShaderNodeMapRange'); q1.clamp=False; q1.inputs[1].default_value=-half; q1.inputs[2].default_value=half; nt.links.new(sp.outputs[ax],q1.inputs[0]); nt.links.new(q1.outputs[0],cb.inputs[sock])
    nt.links.new(cb.outputs[0],im.inputs[0])
    mix=nt.nodes.new('ShaderNodeMix'); mix.data_type='RGBA'; nt.links.new(im.outputs['Alpha'],mix.inputs['Factor'])
    lit=mode=='lit'
    mix.inputs[6].default_value=(.045,.001,.002,1) if lit else (.012,.0004,.0007,1)
    mix.inputs[7].default_value=(.012,.0004,.0007,1)
    if lit:
        gr=nt.nodes.new('ShaderNodeVectorMath'); gr.operation='DISTANCE'; gr.inputs[1].default_value=(.05,.42,-.12); nt.links.new(tc.outputs['Object'],gr.inputs[0])
        rm=nt.nodes.new('ShaderNodeMapRange'); rm.inputs[1].default_value=0; rm.inputs[2].default_value=1.05; rm.inputs[3].default_value=1; rm.inputs[4].default_value=.16; nt.links.new(gr.outputs['Value'],rm.inputs[0])
        cr=nt.nodes.new('ShaderNodeVectorMath'); cr.operation='SCALE'; cr.inputs[0].default_value=(3.1,.42,.17); nt.links.new(rm.outputs[0],cr.inputs['Scale']); nt.links.new(cr.outputs[0],mix.inputs[7])
    nt.links.new(mix.outputs[2],em.inputs[0]); em.inputs[1].default_value=1
area((-1.5,-1.5,4.3),(.15,.1,-.3),.35,62,(1,.34,.2)); area((.5,-7,-1.5),(0,0,-.5),3,16,(1,.2,.15))
cam((0,-17,0),(0,0,0),lens=60); 
s.render.filepath=out; bpy.ops.render.render(write_still=True)
