"""Bake station wayfinding, terrazzo and the service-line light field from game footprints."""
from pathlib import Path
import json, subprocess
from PIL import Image, ImageDraw, ImageFont,ImageFilter
import numpy as np
root=Path(__file__).resolve().parents[1]
out=root/'public/art/city'
data=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
import {platforms,track,undergroundObstacles,stairs} from './src/world/transit.js';
import {createCity} from './src/game/city.js';
import {boundaryRuns} from './src/world/tunnelShell.js';
import {fixtures} from './src/world/fixtures.js';
import {interiorWalls} from './src/world/access.js';
const b=createCity().buildings.find(b=>b.uid==='metro-concourse');
console.log(JSON.stringify({platforms,track,stairs,undergroundObstacles,lining:boundaryRuns().filter(r=>r.side<0).map(({axis,line,from,to})=>axis?[line,from,line,to]:[from,line,to,line]),fixtures:fixtures(b),walls:interiorWalls(b)}));
"""],cwd=root))
rng=np.random.default_rng(343)
def font(size):return ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc',size,index=2)
def printat(p,x,y,label,size,c):p.text((x,y),label,font=font(size),fill=c,anchor='mm')
def aged(im,name,level):
    v=np.asarray(im,dtype=np.float32)
    w,h=im.size
    for res,strength in [(1,level),(9,level*.72),(61,level*.74)]:
        patch=Image.fromarray(rng.normal(0,strength,(h//res,w//res)).astype('f')).resize((w,h))
        v+=np.asarray(patch)[:,:,None]
    Image.fromarray(np.uint8(v.clip(0,255))).save(out/(name+'.webp'),quality=86,method=5)
# Use the same 4:1 modular enamel panels on the roof, equipment and totems.
labels=['中央车站','进站　↑','售票处','问 询','01　候车','出站　→','公交接驳','出租车','夜市通道','中央信号站','货场维修梯','维修站台','信号控制','高压配电','风机室','检修工具','中央站桥','行李寄存','应急出口','牵引变电所','调度室','设备间','停运检修','北港　→']
im=Image.new('RGB',(1024,384));p=ImageDraw.Draw(im)
for i,t in enumerate(labels):
    x,y=i%4*256,i//4*64
    c='#ad5a26' if i in (7,8,9,10,13,15,22) else '#1e645f' if i in (1,5,18) else '#1d3948'
    p.rectangle((x,y,x+255,y+63),c)
    p.rectangle((x+5,y+4,x+251,y+59),outline='#88aaa4')
    p.rectangle((x+9,y+9,x+14,y+54),'#f6bf65')
    printat(p,x+132,y+30,t,min(42,208//len(t)),'#f1efdb')
aged(im,'transit-signs',1.2)
def setup(x0,z0,w,d,ppm,c):
    global img,p,m,u,v
    m=ppm;u=x0;v=z0
    img=Image.new('RGB',(int(w*m),int(d*m)),c);p=ImageDraw.Draw(img)
def xy(x,z):return (round((x-u)*m),round((z-v)*m))
def box(x,z,w,d,c):p.rectangle([xy(x,z),xy(x+w,z+d)],c)
def text(x,z,s,h,c):printat(p,*xy(x,z),s,int(h*m),c)
def glow(x,z,r,gain,rz=None):
    X,Y=xy(x,z);w=int(m*r);h=int(m*(rz or r))
    clip=(X-w,Y-h,X+w,Y+h)
    val=np.asarray(img.crop(clip),dtype=np.float32)
    j,i=np.ogrid[-1:1:complex(2*h),-1:1:complex(2*w)]
    val+=np.maximum(0,1-j*j-i*i)[:,:,None]**2*np.array(gain)
    img.paste(Image.fromarray(np.uint8(val.clip(0,255))),clip)
def contacts(items):
    for a in items:
        x,z,w,d=a['x'],a['y'],a['w'],a['d']
        if a.get('role')=='decor':continue
        # Distance to the nearest edge preserves long contact shadows.
        pad=round(.83*m)
        a,b=xy(x,z);e,f=xy(x+w,z+d)
        clip=(a-pad,b-pad,e+pad,f+pad)
        j,i=np.ogrid[b-pad:f+pad,a-pad:e+pad]
        dist=np.hypot(np.maximum(np.maximum(a-i,i-e),0),np.maximum(np.maximum(b-j,j-f),0))/m
        dark=.56*np.exp(-dist*5)+.15*np.exp(-dist*2)
        crop=np.asarray(img.crop(clip))*(1-dark[:,:,None])
        img.paste(Image.fromarray(crop.astype('uint8')),clip)
def bands(x,z,w,d):
    box(x,z,w,d,'#303940')
    for i in np.arange(.08,w,.19):box(x+i,z,.04,d,'#70797a')
setup(97,39,45,28,32,'#666d6b')
for i in range(45):
    for j in range(28):
        k=int(rng.integers(-5,6))-(13 if i<10 or i>33 else 0)
        box(97+i,39+j,.912,.912,(136+k,146+k,141+k))
for x in [107.6,129.6]:box(x,39,1.58,28,'#586f72')
for z in [44.8,57.9,63.6]:box(97,z,45,.37,'#647675')
for x in [117.25,121.51]:
    box(x,45,.22,22,'#d2ad65')
    box(x-.07,45,.04,22,'#504e42')
box(99,58.82,10,.36,'#d4b572')
for x in [111,112.95,114.9,116.85,122.15,124.1,126.05]:
    box(x-.43,56.8,.86,3.4,'#567576')
    for j in range(3):box(x-.39,60.36+j*.28,.78,.09,'#debd74')
for x,z,t in [(102.6,46.2,'01　候车'),(104,65,'售票'),(132,65,'行李'),(119.5,62,'进站'),(138,52,'出口')]:
    text(x,z,t,1.23,'#455d60')
for z in [47,51,55,64]:
    p.polygon([xy(119,z),xy(119.5,z-.6),xy(120,z),xy(119.5,z-.27)],'#496c71')
for x in [102,109,119,130,137]:
    for z in [40,48,56,64]:glow(x,z,4.75,[18,27,31] if z!=48 else [8,13,15],3.8)
for x,z in [(103,61),(133,63),(119,66)]:glow(x,z,4.6,[60,28,-4])
contacts(data['fixtures']+data['walls'])
aged(img,'station-floor',4)
# One opaque lighted plate. Outside passages are unlit foundation bays, not a second traversable floor.
setup(76,32,108,128,14,'#101a21')
for i in range(76,184,4):
    for j in range(32,160,4):
        box(i,j,3.89,3.89,'#19262e')
        box(i+.22,j+.22,3.5,3.5,'#111c24')
for (x,z),(a,b) in zip(data['track'],data['track'][1:]):
    p.line([xy(x,z),xy(a,b)],'#717778',width=round(5.6*m))
    for cx,cz in [(x,z),(a,b)]:p.ellipse([xy(cx-2.8,cz-2.8),xy(cx+2.8,cz+2.8)],'#717778')
    horiz=x!=a
    for i in np.arange(0,abs(x-a)+abs(z-b),1.5):
        X=min(x,a)+(i if horiz else 0);Z=min(z,b)+(0 if horiz else i)
        box(X if horiz else X-2.7,Z-2.7 if horiz else Z, .04 if horiz else 5.4,5.4 if horiz else .04,'#444f50')
    for side in [-2.14,2.14]:
        box(min(x,a)+(0 if horiz else side),min(z,b)+(side if horiz else 0),abs(x-a)+.09,abs(z-b)+.09,'#ca9c51')
for X,start,end in [(89,102,139),(117,47,81),(117,94,99),(125.9,76,95)]:
    box(X-1.32,start,2.64,end-start,'#494e4e')
    for z in np.arange(start,end,.71):
        box(X-1.19,z,2.38,.23,'#282f35');box(X-1.19,z,2.38,.14,'#66605b')
    for s in [-1,1]:
        x=X+2.44*s
        if X!=125.9:box(x-.1,start,.2,end-start,'#293b41')
for a in data['platforms']:
    x,z,w,d=[a[k] for k in ('x','y','w','d')]
    box(x,z,w,d,'#7d8380')
    for i in np.arange(0,w,1.25):box(x+i,z,.04,d,'#596066')
    for j in np.arange(0,d,1.25):box(x,z+j,w,.04,'#5a6363')
    for side in [x+.31,x+w-.58]:box(side,z,.18,d,'#d5ad58')
for x,z,w,d in [(96.8,72.1,6,.19),(110.6,91,3,.22),(123.7,83,.19,10),(162,49.3,10,.19),(82.4,148,7,.19)]:
    bands(x,z,w,d)
for z in np.arange(82.2,93.9,.69):box(122.4,z,.91,.32,'#efd487')
for x,z,t in [(112.68,92.3,'02'),(102,77.9,'信号'),(87,147.5,'01'),(171,43,'03'),(146,46,'风机'),(137,46,'配电')]:text(x,z,t,1.42,'#cbb685')
for x,z in [(87,108),(116,66),(122,90),(114,85),(165,49),(104,78),(150,43)]:
    for i in range(12):glow(x+rng.random()*1.5,z+rng.random()*.73,rng.uniform(.36,1.4),[-11,-7,-4],rng.uniform(.18,.41))
for x,z in [(89,z) for z in range(104,140,7)]+[(117,z) for z in range(49,82,7)]+[(x,45) for x in range(122,163,7)]+[(x,100) for x in range(90,118,7)]+[(99,73),(105,73),(111,75),(112,89),(175,42),(84,142),(117,95)]:
    glow(x,z,3.9,[24,42,55] if (x+z)%4 else [54,30,8],3.4)
for s in data['stairs']:glow(s['x'],s['y'],3.35,[83,54,19])
for z in (83,87,91):glow(122.7,z,3.42,[61,38,12])
for z in (81,89):glow(126,z,5.7,[59,56,44])
# Recessed service covers and non-slip access treads, only along the machinery.
for x,z in [(137,45),(148,45),(89,125),(117,62),(172,46),(102,74)]:
    box(x-1.48,z-.78,2.96,1.56,'#323e40')
    for i in range(3):
        box(x-1.41+i*.94,z-.71,.87,1.42,'#606f71')
        for j in range(6):box(x-1.29+i*.94,z-.57+j*.19,.62,.047,'#435053')
    for j in range(8):box(x-1.41+j*.36,z+.84,.21,.14,'#e9ad5b')
for x,z in [(86,147),(168,48),(104,73),(120,92)]:
    box(x-.5,z-1.16,1.15,2.3,'#465150')
    bands(x-.43,z-.95,1,.53);bands(x-.43,z+.35,1,.53)
for u0,v0,u1,v1 in data['lining']:
    # Interior offset strips of increasing density down to the waterproof toe.
    for offset in (.59,.31,.12):
        box(u0,v0,max(offset,u1-u0),max(offset,v1-v0),'#38434a' if offset<.2 else '#525b60')
contacts(data['undergroundObstacles'])
aged(img,'service-deck',3.4)
