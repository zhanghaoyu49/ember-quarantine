"""Build the North Pier shared apron and sign sheets. Run from the repo root."""
import json, subprocess, math
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import numpy as np

out=Path('public/art/port')
data=json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
import {portSites,pads} from './src/world/portPlan.js';
import {roads} from './src/world/geography.js';
import {createCity} from './src/game/city.js';
import {crossings} from './src/world/quay.js';
import {legs} from './src/world/yard.js';
const city=createCity();
console.log(JSON.stringify({roads,pads,portSites,legs,crossings,covers:city.covers}));
"""]))
rng=np.random.default_rng(806)
S=24
def font(n):return ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc',n,index=2)
def xy(x,z):return (round((x-X)*S),round((z-Z)*S))
def box(x,z,w,d,c):p.rectangle([xy(x,z),xy(x+w,z+d)],fill=c)
def line(points,w,c):p.line([xy(x,z) for x,z in points],fill=c,width=max(1,int(S*w)),joint='curve')
def word(x,z,t,h,c):p.text(xy(x,z),t,font=font(round(S*h)),anchor='mm',fill=c)
def glow(x,z,w,d,rgb):
    rad=((xx-x)/w)**2+((zz-z)/d)**2
    light[:]+=np.exp(-rad)[:,:,None]*np.asarray(rgb)
def edge(x,z,w,d,c):
    line([(x,z),(x+w,z),(x+w,z+d),(x,z+d),(x,z)],.085,c)
def band(x,z,w):
    box(x,z,w,.48,'#232d2f')
    for u in np.arange(.16,w-.1,.58):line([(x+u-.12,z+.45),(x+u+.1,z+.04)],.26,yellow)
def drain(x,z,w):
    box(x,z,w,.28,'#243033')
    for u in np.arange(0,w,.14):box(x+u,z,.06,.28,'#626d6b')
    glow(x+w*.48,z,w*.54,.63,[-25,-21,-15])
yellow,white,slate='#ddb367','#c2c5b4','#545e5e'
cold,warm=[46,70,82],[86,50,14]
atlas=Image.new('RGB',(1536,1536))
regions={}
left=top=row=0
for key,(X,Z,W,D,_) in data['pads'].items():
    w,h=round(W*S),round(D*S)
    if left+w+4>atlas.width:left=0;top+=row+8;row=0
    assert top+h+4<=atlas.height,key
    img=Image.new('RGB',(w,h),'#656e6d');p=ImageDraw.Draw(img)
    zz,xx=np.ogrid[Z:Z+D:1j*h,X:X+W:1j*w]
    light=np.zeros((h,w,3),np.float32)
    pitch=4.5 if key=='lift' else 2.9
    for i in np.arange(X,X+W,pitch):
        for j in np.arange(Z,Z+D,pitch):
            tone=int(rng.integers(-7,7))
            box(i,j,pitch,pitch,(102+tone,108+tone,106+tone))
            line([(i,j+pitch),(i,j),(i+pitch,j)],.046,'#424f52')
    if key=='lift':
        for width,path in data['roads']:
            line(path,width+.22,'#88908a');line(path,width,'#3b484e')
        for k,x in enumerate([200,204.4,209.1,213.5]):
            for j,z in enumerate([12,18.55]):
                edge(x-1.48,z-2.47,2.96,5.15,yellow)
                word(x,z+2.05,'D'+str(4*j+k+1),.65,white)
        for x in [218.425,232.425]:
            box(x-.24,9,.48,23,'#303b40');box(x-.066,9,.132,23,'#aab1a5')
            for z in [12.425,29.425]:
                edge(x-1,z-1,2,2,yellow);glow(x,z,4.1,5,warm)
        for z in (10,30.1):band(218.9,z,12.93)
        for i in range(4):box(225,14.7+i*3,.14,1.64,'#e2d399')
        word(221.4,18,'G07',1.63,white)
        for x in [216.6,224.2]:
            for j in range(8):box(x,10+j*2.5,.09,1.41,yellow)
        drain(201,22,13.34);drain(217.5,32.7,8.6)
        for x in [200,205,210]:
            edge(x-1,26,2.7,6,white)
            for side in [-1,1]:
                for _ in range(6):line([(x+.3+side*.82+rng.uniform(-.1,.1),26),(x+.41+side*.82,31.4),(x+2+side*.85,34.3)],.089,slate)
        for z in (12,20,28):edge(236.5,z-2.9,7.3,5.6,white)
        for x,z in [(198,24),(232,18),(221,11),(213,26)]:glow(x,z,3.6,3,[32,48,54])
        for x,z in [(203,17),(215,23),(206,29),(234,33)]:glow(x,z,2,1,[-23,-19,-19])
    elif key=='work':
        for i in range(2):
            a=184+i*6.4;edge(a,13.6,5.6,9.7,yellow);band(a,22.68,5.6)
            for u in [1.52,3.83]:box(a+u,16,.21,6.4,slate)
            word(a+2.8,20.65,'M0'+str(i+1),1.1,white)
            glow(a+2.72,14.7,2.7,4,warm)
        for _ in range(16):glow(186.4+rng.normal()*.47,17.22+rng.normal()*.85,.56,.32,[-11,-10,-8])
        drain(190,16.7,4)
    elif key=='chill':
        for i,x in enumerate([219,225.7,231.5,237.5,243.7]):
            edge(x-2.43,80.93,4.86,5.77,white);band(x-2.38,86.28,4.76)
            word(x,84.72,str(i+1).zfill(2),1.35,white)
            glow(x,81.6,2.6,4.3,cold)
        drain(217,83.66,8.8);drain(237.6,83.66,8.8)
        for x in [228.9,233.98]:box(x,81,.15,5.86,yellow)
    elif key in ('east','west'):
        cross,width=data['crossings'][int(key=='east')]
        for z in ([66,68.5] if key=='east' else [66]):
            box(X,z-1.12,W,2.24,'#434947')
            for i in np.arange(X,X+W,.47):
                for k in range(20):
                    v=int(rng.integers(54,92))
                    box(i+rng.random()*.47,z+rng.uniform(-1,1),.09,.073,(v,v,v-5))
            for j in [-1,1]:box(X,z+.72*j-.12,W,.24,'#20262a')
            box(cross-width/2,z-1.2,width,2.4,'#717978')
            for j in [-1,1]:box(cross+(width/2-.18)*j,z-1.16,.12,2.32,yellow)
        glow(cross+1,Z+2,2,2,[10,16,19])
    elif key=='stack':
        for x in (179.5,185.5,191.5):
            edge(x,71.4,4.8,3.1,yellow)
            for j in (0,4.14):
                box(x+j,74.34,.66,.16,yellow)
        # The last slot is a live transfer pad. Keep the approach empty.
        band(191.55,71.47,4.65)
        for x in (192.68,194.88):
            glow(x,73.6,.24,1.6,[-21,-20,-17])
        word(193.93,73.03,'T3',1.24,white)
        drain(185.65,74.62,4.5)
        drain(179.65,74.62,4.5)
    elif key in ('check','weight'):
        box(X,Z,W,D,'#424e51')
        if key=='check':
            for x in [191.4,196.5]:box(x,Z,.13,D,yellow)
            band(191.55,116.26,4.86);word(194,113.95,'STOP',1.28,white)
            glow(194,115,4,2.08,warm)
        else:
            for x in np.arange(168,179,.6):box(x,Z,.11,D,'#687471')
            for z in [101.43,104.38]:box(168,z,W,.16,yellow)
    else:
        band(X+.6,Z+D-.67,W-1.2);glow(X+W/2,Z+1.6,3.8,5,cold if key=='office' else warm)
    # Broad baked AO remains inside the tile, never shadows moving actors.
    mask=Image.new('L',(w,h));m=ImageDraw.Draw(mask)
    for kind,x,z,a,b in data['portSites']:
        m.rectangle([xy(x-a/2,z-b/2),xy(x+a/2,z+b/2)],fill=255)
    for r in data['covers']+data['legs']:
        m.rectangle([xy(r['x'],r['y']),xy(r['x']+r['w'],r['y']+r['d'])],fill=255)
    def field(scale):return np.array(Image.fromarray(rng.normal(0,1,(max(2,h//scale),max(2,w//scale))).astype('f')).resize((w,h)))
    base=np.asarray(img,dtype=np.float32)
    base[(base[:,:,0]>175)&(field(3)>.91)]*=.56
    base+=light+(field(1)*5+field(20)*4+field(65)*6)[:,:,None]
    for r,v in [(10,.51),(3,.56)]:base*=1-v*np.asarray(mask.filter(ImageFilter.GaussianBlur(r)))[:,:,None]/255
    atlas.paste(Image.fromarray(base.clip(0,255).astype('uint8')),(left+3,top+3))
    regions[key]=[left+3,top+3,w,h]
    left+=w+8;row=max(row,h)
from freight_skin import bake_boxes
bake_boxes(atlas,regions)
atlas.save(out/'operations.webp',quality=86)
Path('src/world/portUV.json').write_text(json.dumps(regions,indent=1)+'\n')
im=Image.new('RGB',(1024,256));p=ImageDraw.Draw(im)
for i,name in enumerate(['北港货运','冷链月台','吊装机修','港务调度','军用密库','计量过磅','燃油供应','道岔控制','G 07','C 12','M 01','停止装卸','-18°C','入港检查','北线货运','高压配电']):
    x=i%4*256;z=i//4*64
    p.rectangle([x,z,x+255,z+63],fill=['#87402b','#235465','#9c532e','#2b494a'][i%4])
    p.rectangle([x+3,z+3,x+252,z+60],outline='#d1bb8a',width=2)
    p.text((x+128,z+30),name,font=font(43),anchor='mm',fill='#fff2d3')
im.save(out/'quay.webp',quality=92)
