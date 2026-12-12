"""Original B03 surface plates. Run from repo root with Pillow + NumPy, DejaVu Sans Bold."""
from pathlib import Path
import random
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

out = Path('public/art/port')
out.mkdir(exist_ok=True, parents=True)
s = 32  # pixels/metre
rng = np.random.default_rng(806)
random.seed(806)
ochre, ivory = '#f6b746', '#e9e3ca'

def rect(x,z,w,d,c):
    draw.rectangle((x*s,z*s,(x+w)*s,(z+d)*s),fill=c)

def line(points,c,width=.06):
    draw.line([(x*s,z*s) for x,z in points],fill=c,width=max(1,round(s*width)))

def stamp(x,z,txt,size,c):
    font = ImageFont.truetype('DejaVuSans-Bold.ttf', round(s*size))
    draw.text((x*s,z*s),txt,font=font,anchor='mm',fill=c)

def pool(x,z,rx,rz,colour):
    distance=((X-x)/rx)**2+((Z-z)/rz)**2
    return np.exp(-distance)[:,:,None]*np.array(colour,dtype='f')

def noise(nx,nz):
    return np.array(Image.fromarray(rng.standard_normal((nz,nx)).astype('f')).resize(image.size,Image.Resampling.BICUBIC))

def shadow(x,z,w,d):
    ao.rectangle((x*s,z*s,(x+w)*s,(z+d)*s),fill=220)

def lane(x,z,w,d):
    for edge in (x,x+w):
        line([(edge,z),(edge,z+d)],ochre,.105)
    for i in np.arange(z,z+d-.33,.48):
        line([(x,i),(x+w,i+.32)],ochre,.13)

def concrete(depth):
    for z in range(0,depth,4):
        for x in range(0,49,5):
            v=random.randrange(-7,7)
            rect(x+.04,z+.04,4.96,3.96,(126+v,130+v,123+v))
            line([(x+.06,z+4),(x+.06,z+.06),(x+5,z+.06)],'#98998d',.03)
    for i in range(depth*2):
        x,z=random.randrange(10)*5,random.uniform(0,depth)
        pts=[(x,z)]
        for j in range(10):
            x+=random.uniform(.04,.29)
            z+=random.uniform(-.2,.24)
            pts.append((x,z))
        line(pts,'#535956',.03)

for kind,depth in [('floor',22),('apron',8),('roof',22)]:
    image=Image.new('RGB',(49*s,depth*s),'#474d48')
    draw=ImageDraw.Draw(image)
    mask=Image.new('L',image.size)
    ao=ImageDraw.Draw(mask)
    Z,X=np.ogrid[:depth:1/s,:49:1/s]
    light=np.zeros((depth*s,49*s,3),'f')
    if kind=='roof':
        for i in range(70):
            shade=random.randint(-9,9)
            x=i*.7
            rect(x,0,.69,22,(101+shade,115+shade,113+shade))
            rect(x+.05,0,.04,22,'#879993')
            z=random.choice([3,8,13,18])
            rect(x,z,.68,.06,'#475253')
        for x in [16.4,32.6]:
            shadow(x-.68,3.9,1.36,14.2)
            for z in [5,11,17]:
                shadow(x-1.2,z-1.2,2.4,2.4)
        for x in [7,35]:
            shadow(x-.3,4,7.6,14)
        rect(20.2,13.85,8.6,5.8,'#904e37')
        stamp(24.5,16.5,'B03',3.54,ivory)
        for z in [14.08,19.34]:
            rect(20.5,z,8,.1,ivory)
        for z in [0,21.65,10.9]:
            shadow(0,z,49,.3)
    else:
        concrete(depth)
    if kind=='floor':
        for x in [0,48.7]:shadow(x,0,.3,22)
        for z in [0,21.7]:shadow(0,z,49,.3)
        for x in (4,10,16,28,34,40):
            for z in (2,6,19):
                shadow(x-1.55,z-.72,3.1,1.45)
                for side in (-1,1):
                    line([(x+side*1.78,z-.98),(x+side*1.78,z+.98),(x+side*1.2,z+.98)],ivory,.08)
        shadow(26.26,14.65,1.48,2.7)
        for x in [4,10,16,28,34,40]:
            for z in (2,6,19):
                light+=pool(x-.1,z+.3,2.2,1.04,[-57,-54,-52])
        for x,z in [(10,4),(18,19),(29,6),(42,17)]:
            light+=pool(x,z,6,3,[-23,-19,-12])
        shadow(13.23,0,.35,4.1)
        shadow(0,8.8,6,.35)
        for x in (22.45,26.55):
            rect(x,13,.12,9,ochre)
        for z in (8.71,12.8):
            rect(6.5,z,15.95,.11,ochre)
            rect(26.55,z,22.45,.11,ochre)
        for x in (7,15,32,40):
            for z in (9.9,11.7):
                rect(x,z,3,.18,ivory)
        for x,z,text in [(14,15,'03'),(34,15,'04'),(44,6,'05')]:
            stamp(x,z,text,2.3,ivory)
            rect(x-1.56,z+1.14,3.1,.09,ivory)
        lane(20.9,16.9,1,5)
        lane(27.1,17.8,1,4.2)
        for z in (18,19,20):
            line([(23.3,z+.53),(24.5,z),(25.7,z+.53)],ochre,.21)
        for x in [23.7,25.25]:
            for delta in (0,.13):
                pts=[(x+delta,22),(x+delta,15),(x+.5+delta,13),(x+2+delta,11.8),(x+4+delta,11.5),(49,11.5)]
                line(pts,'#51524c',.09)
        for x,z in [(24.5,21),(48,11),(9,1),(40,1)]:
            light+=pool(x,z,3.3,2.6,[122,52,2])
        for x in (10,38):
            light+=pool(x,12,4,8,[7,30,38])
    if kind=='apron':
        shadow(0,0,49,.4)
        for z in [3,5.5]:
            rect(0,z-1.14,49,2.28,'#494c48')
            for dz in [-.72,.72]:shadow(0,z+dz-.12,49,.24)
        for x in (21.7,27.15):lane(x,.1,.62,7.15)
        for z in (3,5.5):
            for x in [22.35,24.52]:
                rect(x,z-.61,2.1,1.22,'#898979')
                rect(x,z-.55,2.1,.07,'#d1b678')
        for x in (3,14.8,34.2,46):
            light+=pool(x,.6,1.23,.74,[-67,-56,-45])
        for x in (12,36):
            for dx in (0,1.75):
                rect(x+dx,0,.11,1.5,ivory)
        for x in (8,24.5,41):
            light+=pool(x,.66,3,2.7,[150,73,13])
    base=np.array(image,dtype='f')
    # Paint wears off preferentially on forklift runs; long rain streaks on folded metal.
    wear=noise(155,85)+.9*noise(*image.size)
    paint=base[:,:,0]>180
    base[paint & (wear>1.22)] *=.54
    grain=noise(18,7)*6+noise(95,38)*4+noise(*image.size)*6
    if kind=='roof':
        grain+=noise(430,4)*7
    occlusion=np.asarray(mask.filter(ImageFilter.GaussianBlur(10)),dtype='f')*.0027
    occlusion+=np.asarray(mask.filter(ImageFilter.GaussianBlur(2)),dtype='f')*.0013
    result=(base+light+grain[:,:,None])*(1-occlusion[:,:,None])
    Image.fromarray(np.uint8(np.clip(result,0,255))).save(out/(kind+'.webp'),quality=88)
