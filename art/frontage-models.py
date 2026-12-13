"""blender -b --factory-startup -t 1 -P art/frontage-models.py
Local dimensions in gameplay metres, positive Z points towards the customer.
"""
import bpy, math
from pathlib import Path
out=Path(__file__).resolve().parents[1]/'public/art/city'
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete()
materials={}
for name,rgb in dict(bone='e6dcc1',red='b8432f',iron='303e41',aqua='497d76',brass='d89846',paper='b3a987').items():
    m=bpy.data.materials.new(name)
    m.diffuse_color=[(int(rgb[i:i+2],16)/255)**2.2 for i in [0,2,4]]+[1]
    m.roughness=.54
    materials[name]=m
def part(col,x,y,z,w,h,d,r=.01,round=False):
    if round:bpy.ops.mesh.primitive_cylinder_add(vertices=20,rotation=(math.pi/2,0,0))
    else:bpy.ops.mesh.primitive_cube_add()
    o=bpy.context.object
    o.location=(x,-z,y)
    o.dimensions=(w,d,h)
    o.data.materials.append(materials[col])
    bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
    if r:
        bevel=o.modifiers.new('rolled edge','BEVEL')
        bevel.width=r
        bevel.segments=2
        bpy.ops.object.modifier_apply(modifier=bevel.name)
def export(name):
    for m in materials.values():
        bpy.ops.object.select_all(action='DESELECT')
        picked=[obj for obj in bpy.context.scene.objects if obj.active_material==m]
        if not picked:continue
        for obj in picked:obj.select_set(True)
        bpy.context.view_layer.objects.active=picked[0]
        bpy.ops.object.join()
        picked[0].name=name+'-'+m.name
    bpy.ops.export_scene.gltf(filepath=str(out/(name+'.glb')),export_format='GLB',export_yup=True,export_texcoords=False)
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.object.delete()
part('aqua',0,.15,0,.67,.30,.46,.033)
part('bone',0,.335,0,.69,.08,.48,.023)
for s in [-1,1]:
    part('iron',s*.24,.32,.235,.065,.102,.035)
    part('iron',s*.12,.406,0,.04,.07,.056)
part('iron',0,.448,0,.278,.045,.06)
part('bone',0,.16,.232,.21,.18,.012)
part('red',0,.16,.241,.14,.047,.012)
part('red',0,.16,.242,.047,.14,.012)
export('coldchain')
part('bone',0,.38,.155,1.28,.76,.31,.048)
for s in [-1,1]:
    part('iron',s*.299,.382,.313,.556,.556,.036,0,True)
    for j in range(-4,5):
        part('paper',s*.299,.38+j*.054,.343,2*math.sqrt(.27**2-(.054*j)**2),.014,.016,0)
    part('paper',s*.299,.38,.36,.11,.11,.04,.005,True)
    part('iron',s*.42,.02,.22,.07,.04,.44)
export('condenser')
part('iron',0,.34,0,.61,.64,.51,.028)
part('brass',0,.69,0,.64,.086,.55,.021)
for z in [-.21,-.04,.13]:
    for y in [.15,.35,.55]:
        part('aqua',0,y,z,.56,.156,.163,.006)
        for x in [-.22,-.07,.07,.22]:part('bone',x,y,z+.082,.115,.12,.018,0)
for x in [-.26,.26]:part('brass',x,.04,.242,.04,.62,.04)
export('dispensary')
