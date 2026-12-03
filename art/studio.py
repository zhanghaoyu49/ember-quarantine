"""Shared offline Blender studio. Coordinates use Z up, front faces point to -Y."""
import bpy, math, os
from mathutils import Vector
from math import pi, sin, cos
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
def init(w=256,h=192):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=12;s.cycles.use_denoising=False
    s.render.resolution_x=w;s.render.resolution_y=h;s.render.resolution_percentage=100
    s.render.film_transparent=True;s.render.image_settings.file_format='WEBP';s.render.image_settings.color_mode='RGBA';s.render.image_settings.quality=90
    s.world=bpy.data.worlds.new('softbox');s.world.use_nodes=True;s.world.node_tree.nodes['Background'].inputs[0].default_value=(.48,.55,.65,1)
    s.world.node_tree.nodes['Background'].inputs[1].default_value=.7
    for pos,power,size,color in [((-4,-5,6),740,4,(1,.86,.68)),((3,2,4),640,3,(.59,.83,1)),((2,-4,1),110,3,(.76,.84,1))]:
        bpy.ops.object.light_add(type='AREA',location=pos);o=bpy.context.object;o.data.energy=power;o.data.shape='DISK';o.data.size=size;o.data.color=color;o.rotation_euler=(-o.location).to_track_quat('-Z','Y').to_euler()
    bpy.ops.object.camera_add();s.camera=bpy.context.object;s.camera.data.type='ORTHO'
palette={'iron':('323a3c',.72),'steel':('8c948e',.88),'brass':('b18b49',.78),'copper':('b16b42',.7),'rubber':('242b2a',0),'canvas':('69705a',0),'khaki':('ab9671',0),'leather':('76553a',0),'paper':('d5c9a9',0),'blue':('436d7b',.35),'teal':('397b6c',.22),'red':('a44f3a',.15),'black':('232929',.42),'glass':('46899c',.82),'amber':('dc9e43',.44),'white':('dedaca',.08),'green':('608547',.24)}
def mat(key):
    if key in bpy.data.materials:return bpy.data.materials[key]
    col,metal=palette[key];rgb=tuple((int(col[i:i+2],16)/255)**2.15 for i in (0,2,4));m=bpy.data.materials.new(key);m.use_nodes=True
    tree=m.node_tree;p=tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*rgb,1);p.inputs['Metallic'].default_value=metal;p.inputs['Roughness'].default_value=.34 if metal else .7
    n=tree.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=65 if metal else 115
    bump=tree.nodes.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.16;bump.inputs['Distance'].default_value=.008
    tree.links.new(n.outputs['Fac'],bump.inputs['Height']);tree.links.new(bump.outputs['Normal'],p.inputs['Normal'])
    return m
def finish(o,c):
    o.data.materials.append(mat(c));return o
def box(x,y,z,w,d,h,c='iron',r=.035,tilt=0):
    bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,z));o=bpy.context.object;o.dimensions=(w,d,h);bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    if r:
        b=o.modifiers.new('machined edge','BEVEL');b.width=min(r,min(w,d,h)*.46);b.segments=3;o.modifiers.new('weighted normals','WEIGHTED_NORMAL')
    o.rotation_euler.y=tilt;return finish(o,c)
def cyl(x,y,z,rad,length,c='steel',axis='z',sides=32,r2=None):
    bpy.ops.mesh.primitive_cone_add(vertices=sides,radius1=rad,radius2=rad if r2 is None else r2,depth=length,location=(x,y,z));o=bpy.context.object
    if axis=='x':o.rotation_euler.y=pi/2
    if axis=='y':o.rotation_euler.x=pi/2
    b=o.modifiers.new('turned lip','BEVEL');b.width=min(rad*.08,.025,length*.15);b.segments=2;o.modifiers.new('normals','WEIGHTED_NORMAL');return finish(o,c)
def ball(x,y,z,w,d,h,c):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=16,location=(x,y,z));o=bpy.context.object;o.scale=(w,d,h)
    for f in o.data.polygons:f.use_smooth=True
    return finish(o,c)
def path(points,c,r=.026,loop=False):
    cv=bpy.data.curves.new('formed tube','CURVE');cv.dimensions='3D';cv.bevel_depth=r;cv.bevel_resolution=3
    sp=cv.splines.new('POLY');sp.points.add(len(points)-1)
    for p,xyz in zip(sp.points,points):p.co=(*xyz,1)
    sp.use_cyclic_u=loop;o=bpy.data.objects.new('tube',cv);bpy.context.collection.objects.link(o);return finish(o,c)
def ring(x,y,z,r,t,c,vertical=False):
    return path([(x+r*cos(a*pi/24),y+(0 if vertical else r*sin(a*pi/24)),z+(r*sin(a*pi/24) if vertical else 0)) for a in range(48)],c,t,True)
def clear():
    for o in list(bpy.context.scene.objects):
        if o.type not in ('CAMERA','LIGHT'):bpy.data.objects.remove(o,do_unlink=True)
def camera(target,span,direction=(3,-7,3.7)):
    s=bpy.context.scene;v=Vector(direction).normalized();s.camera.location=Vector(target)+v*12;s.camera.rotation_euler=(-v).to_track_quat('-Z','Y').to_euler();s.camera.data.ortho_scale=span
def frame():
    bpy.context.view_layer.update();cam=bpy.context.scene.camera;inv=cam.rotation_euler.to_matrix().transposed()
    pts=[inv@(o.matrix_world@Vector(v)) for o in bpy.context.scene.objects if o.type in ('MESH','CURVE') for v in o.bound_box]
    lo=Vector(tuple(min(p[a] for p in pts) for a in range(3)));hi=Vector(tuple(max(p[a] for p in pts) for a in range(3)))
    target=cam.rotation_euler.to_matrix()@((lo+hi)*.5);camera(target,max(hi.x-lo.x,(hi.y-lo.y)*4/3)*1.12)
def render(out):
    bpy.context.scene.render.filepath=str(ROOT/'public/art'/out);bpy.ops.render.render(write_still=True)
