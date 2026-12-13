"""Bake original signs, roof tiles and the ward's matte floor. Pillow + numpy."""
from pathlib import Path
import numpy as np
from PIL import Image,ImageFont,ImageDraw
out=Path(__file__).resolve().parents[1]/'public/art/city'
rng=np.random.default_rng(225)
def title(p,x,y,text,size,ink):
    p.text((x,y),text,anchor='mm',fill=ink,font=ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc',size,index=2))
def patina(im,n):
    h,w=im.height,im.width
    val=np.array(im).astype(float)
    for scale,v in [(1,n),(17,n*.82),(74,n*1.46)]:
        val+=np.array(Image.fromarray(rng.normal(0,v,(max(2,h//scale),w//scale)).astype('f')).resize((w,h)))[:,:,None]
    return Image.fromarray(np.clip(val,0,255).astype('uint8'))
# 4 x 4 fascia panels above two rows of roof and cladding.
im=Image.new('RGB',(1536,1536))
labels=['急诊中心','住 院 部','检验中心','手 术 部','急救车库','隔离病区','医用氧气','中心药房','分 诊','护 士 站','清洁通道','观 察','南苑面包','东巷修鞋','地下车库','桑 树 里']
for i,name in enumerate(labels):
    tile=Image.new('RGB',(384,128),{0:'#a53623',4:'#88402e',5:'#9a632b',12:'#9b542d',13:'#385268',14:'#3a4956',15:'#435c4a'}.get(i,'#225e61'))
    p=ImageDraw.Draw(tile)
    p.rectangle((7,7,376,120),outline='#f0e3bf',width=3)
    title(p,192,59,name,74,'#fff4db')
    im.paste(tile,(384*(i%4),128*(i//4)))
for i,base in enumerate(['#804f3b','#667569','#889495','#aab4ac']):
    tile=Image.new('RGB',(768,512),base)
    p=ImageDraw.Draw(tile)
    if i==0:
        for y in range(0,512,32):
            for x in range(-16,768,32):
                k=x+(y//32)%2*16
                v=int(rng.integers(-18,16))
                p.rectangle((k,y,k+31,y+31),fill=(139+v,82+v,58+v))
                p.line((k,y,k,y+32),fill='#543931',width=4)
                p.line((k+5,y,k+5,y+32),fill='#bc7960',width=2)
            p.rectangle((0,y+28,768,y+31),fill='#452c26')
    elif i==1:
        for x in range(0,768,38):
            p.rectangle((x,0,x+3,511),fill='#4a5152')
            p.rectangle((x+4,0,x+7,511),fill='#95a399')
        for x in range(120):
            u=int(rng.integers(768));p.line((u,512,u,512-rng.integers(185)),fill='#66594d',width=3)
    elif i==2:
        for y in range(0,512,64):
            p.line((0,y,768,y),fill='#525d63',width=3)
            for x in range((y//64)%2*93,768,192):p.line((x,y,x,y+62),fill='#646d6a',width=2)
        p.rectangle((24,25,742,486),outline='#cebc7a',width=4)
    else:
        for y in range(0,512,64):
            for x in range(0,768,96):p.rectangle((x,y,x+95,y+63),outline='#747e77')
        for k in range(480):
            x=int(rng.integers(768));y=round(512*rng.random()**.15)
            p.rectangle((x,y,x+3,y+rng.integers(8,68)),fill='#787e74')
    y,x=np.mgrid[:512,:768]
    dark=1-.27*(abs(y-256)/256)**6-.19*(abs(x-384)/384)**8
    im.paste(Image.fromarray((np.asarray(tile)*dark[:,:,None]).astype('uint8')),(768*(i%2),512+512*(i//2)))
patina(im,5).save(out/'neighbourhood.webp',quality=84)
# Emergency hall. Keep the cross-transfer path and the main desk at plan coordinates.
im=Image.new('RGB',(23*40,17*40),'#9eaaa3')
p=ImageDraw.Draw(im)
def rect(x,y,w,h,c):p.rectangle((round(x*40),round(y*40),round((x+w)*40),round((y+h)*40)),fill=c)
for u,v,w,h,col in [(0,0,7.13,7.31,'#9fb5af'),(15.2,0,8,6.3,'#b7ad8d'),(0,11,7.4,6,'#a1947c'),(15.2,10.67,8,7,'#94acae'),(7.4,0,7.8,4,'#839896')]:rect(u,v,w,h,col)
for i in range(1,23):rect(i,0,.01,17,'#7e8e89')
for j in range(1,17):rect(0,j,23,.01,'#818b83')
for x in [10.1,12.96]:rect(x,5,.12,12,'#37696c')
for y in [7.66,9.9]:rect(13,y,10,.1,'#386768')
for y in [11.4,14.3,5.5]:
    p.polygon([(460,int(y*40)-18),(479,int(y*40)+3),(460,int(y*40)-5),(441,int(y*40)+3)],fill='#f3eed8')
for u,v,s in [(3,5.8,'01'),(21,5,'02'),(17.5,14.2,'03')]:title(p,u*40,v*40,s,49,'#e5e4c8')
for u,v in [(7.2,5.6),(15.3,6.36),(7.2,12.5),(15.3,11.56)]:
    for t in range(4):rect(u-.52+t*.29,v,.14,.43,'#bc963d')
y,x=np.mgrid[:680,:920]
shade=1-.42*(abs(x-460)/460)**10-.3*(abs(y-340)/340)**10
v=np.array(im)*shade[:,:,None]
for u,z,r,col in [(3.3,2.7,2.6,[19,31,38]),(11.6,2.36,3,[26,39,45]),(8,11.5,2.64,[65,39,8]),(20,3,3,[37,32,14]),(21,8.8,2,[27,45,49]),(11.5,15.8,2,[20,40,41])]:
    v+=np.exp(-((x/40-u)**2+(y/40-z)**2)/(r*r))[:,:,None]*col
patina(Image.fromarray(np.clip(v,0,255).astype('uint8')),3).save(out/'triage.webp',quality=86)
