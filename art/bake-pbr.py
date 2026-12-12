"""Seamless original surface swatches. Linear data channels = height / roughness / metal."""
from pathlib import Path
import json
import numpy as np
from PIL import Image

catalog=json.loads(Path('src/world/materials.json').read_text())
out=Path('public/art/pbr')
out.mkdir(exist_ok=True,parents=True)

def noise(nx,ny=None):
    grid=random.normal(size=(ny or nx,nx)).astype('f')
    repeat=Image.fromarray(np.tile(grid,(3,3))).resize((n*3,n*3),Image.Resampling.BICUBIC)
    return np.array(repeat.crop((n,n,n*2,n*2)))

def save(path,values,data=False):
    image=Image.fromarray(np.uint8(np.clip(values,0,255)))
    image.save(out/(path+'.webp'),lossless=data,quality=83,method=4)

for name,(base,rough,metal,metres,relief) in catalog.items():
    n=512 if name in ['tile','brick','floor','concrete','roof','cement'] else 256
    random=np.random.default_rng(806+sum(map(ord,name)))
    y,x=np.mgrid[:n,:n].astype('f')/n
    colour=np.array([int(base[i:i+2],16) for i in (1,3,5)])
    broad=noise(4)*.78+noise(9)*.42
    grain=noise(38)*.48+noise(114)*.42+noise(n)*.32
    shade=7*broad+7*grain
    h=.5+grain*.057
    r=rough+.039*broad+.027*grain
    m=np.full_like(x,metal)
    if name in ('floor','concrete','tile','brick','cement'):
        cols,rows={'floor':(2,2),'concrete':(2,2),'tile':(6,6),'brick':(7,16),'cement':(3,2)}[name]
        u=(x*cols+(.5*(np.floor(y*rows)%2) if name=='brick' else 0))%1
        v=y*rows%1
        dist=np.minimum(np.minimum(u,1-u)/cols,np.minimum(v,1-v)/rows)
        gap=.004 if name in ('tile','brick') else .002
        edge=np.clip(1-dist/(gap*1.9),0,1)
        tint=random.normal(size=(rows,cols))[np.floor(y*rows).astype(int),np.floor(x*cols+(.5*(np.floor(y*rows)%2) if name=='brick' else 0)).astype(int)%cols]
        h-=.29*edge
        shade+=tint*(11 if name=='brick' else 5)+edge*(37 if name=='brick' else -53)
        r+=edge*.23
        if name=='tile':
            shade+=8*np.cos(2*np.pi*y)-10*np.maximum(0,broad-.6)
            h=.5+(h-.5)*.55
        elif name=='cement':
            shade+=noise(92,3)*4
            bolt=((u-.09)**2+(v-.08)**2<.0007)|((u-.91)**2+(v-.92)**2<.0007)
            shade[bolt]-=42
            h[bolt]-=.15
        elif name=='floor':
            wear=noise(8,2)
            shade+=wear*8-22*np.clip(broad-1,0,1)
            r-=np.maximum(wear,0)*.09
    elif name in ('roof','paint'):
        u=(x*(7 if name=='roof' else 10))%1
        rib=(u<.063)
        h+=rib*.36
        shade+=noise(170,5)*4+rib*26-(u>.92)*27
        seam=(y<.009)
        shade-=seam*27
        exposed=(rib|seam)&(grain+broad>.98)
        m[exposed]=1
        r[exposed]=.41
    elif name in ('rust','steel'):
        rust=np.clip((broad+grain*.64+noise(18,4)*.42-(.48 if name=='rust' else 1.43))*2.2,0,1)
        shade+=noise(5,108)*3
        m=1-rust
        r+=rust*.27
        h+=rust*.11
        colour=colour+(np.array([136,76,46])-colour)*rust[:,:,None]
    elif name=='glass':
        shade=3*noise(86,4)+5*broad+np.sin(2*np.pi*(x+y))*13
        h[:]=.5
    elif name=='wood':
        wave=np.sin(2*np.pi*(y*22+noise(3,7)*.5))
        shade+=noise(5,118)*10+wave*6
        h+=wave*.05
    elif name=='canvas':
        shade+=noise(11,2)*8+np.sin(x*np.pi*128)*4
    elif name in ('asphalt','wet','soil','gravel'):
        stone=np.maximum(0,noise(79)+noise(n)*.25-.77)
        h+=stone*.15
        shade+=stone*(27 if name=='gravel' else 16)+grain*6
        if name=='wet':
            r-=np.clip(-broad,0,1)*.21
    save(name,colour+shade[:,:,None])
    # Avoid subsampling data channels. Quantise to limit transfer and decode cost.
    save(name+'-hrm',np.stack([np.round(h*32)*8,np.round(r*32)*8,m*255],axis=2),True)
