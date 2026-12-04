"""Render the twelve fictional equipment modules as layered isometric stills."""
import json,subprocess,math
from pathlib import Path
from PIL import Image,ImageDraw
root=Path(__file__).resolve().parents[1]
data=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {modules} from './src/raid/modules.js';console.log(JSON.stringify(modules))"],cwd=root))
catalog=json.loads((root/'art/catalog.json').read_text())
def project(x,y,z):return (270+16*x-10*z,230+6*x+6*z-20*y)
for id,(name,slot,level,price,stats) in data.items():
 im=Image.new('RGBA',(540,400));d=ImageDraw.Draw(im)
 def block(x,y,z,w,h,l,colors):
  a,b,c,e=[project(x+u*w,y,z+v*l) for u,v in [(0,0),(1,0),(1,1),(0,1)]]
  A,B,C,E=[project(x+u*w,y+h,z+v*l) for u,v in [(0,0),(1,0),(1,1),(0,1)]]
  for poly,color in [([A,B,C,E],colors[0]),([B,b,c,C],colors[1]),([E,C,c,e],colors[2])]:d.polygon(poly,fill=color,outline='#303638',width=2)
 metal=['#a4adaa','#4f6062','#708181'];dark=['#626c68','#303b3b','#475055'];paint=[['#a69a73','#695f48','#897c59'],['#87959b','#4f646d','#617700'],['#9f8275','#635149','#7c6459']][level-1]
 if slot=='nose':
  block(-5,0,-2,8+level,3,4,metal)
  for n in range(2+level):block(-4+n*1.8,.2,-2.25,.65,3.15,4.45,dark)
  block(3+level,.25,-1.7,1.5,2.55,3.4,paint)
 elif slot=='optic':
  block(-4,0,-2,8,1.1,4,dark);block(-2,1,-1.2,4,.9,2.4,metal)
  block(-2-level,1.85,-1.7,5+level*1.4,3,3.4,paint);block(2+level*.35,2,-1.9,.7,3.2,3.8,dark)
  block(2.75+level*.35,2.36,-1.4,.15,2.5,2.8,['#95d4c0','#428993','#31747a'])
 elif slot=='mag':
  length=3.5+level;block(-3,-1.8,-2,length,5+level,3.8,paint);block(-3,-1.95,-2.2,length+.3,.6,4.2,dark)
  for n in range(level+1):block(-2.5+n*1.25,-1.1,1.75,.4,3+level,.32,metal)
  block(-3,3.2+level,-1.7,length-.5,.7,3.3,dark)
 else:
  for n in range(5+level):block(-2+n*.19,n*.65-1.8,-1.4,3,.83,2.9,paint if n%2 else dark)
  block(-3,1.5+level*.65,-1.7,7,.95,3.4,metal)
 out='art/items/'+id+'.webp';im=im.crop(im.getbbox());im.thumbnail((220,152),Image.Resampling.LANCZOS);frame=Image.new('RGBA',(256,192));frame.alpha_composite(im,((256-im.width)//2,(192-im.height)//2));frame.save(root/'public'/out,lossless=True)
 catalog[id]={'name':name,'path':out}
(root/'art/catalog.json').write_text(json.dumps(catalog,ensure_ascii=False,indent=2)+'\n')
