"""Original enamel lettering and cloth panels, packed 4 x 8 for near and mid LOD."""
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
font='/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc'
atlas=Image.new('RGB',(2048,2048))
rng=np.random.default_rng(22)
titles=['南岸检疫','医 疗','消 杀','车辆维修','封控登记','野战食堂','军需转运','急 救',
        '云川照相','双鹤药房','百货商行','春禾便利','旧城戏院','夜航旅店','渡口咖啡','河景饭店',
        '绸布行','七街夜市','汀洲茶庄','修配行','旧书局','食 坊','营 地','通信站']
palette=['#7b3a25','#207370','#475956','#594c37','#394541','#475241','#4c5952','#276557',
 '#345e64','#23624f','#90432e','#237775','#9e3629','#304765','#824a31','#366578',
 '#744d55','#913d28','#47614c','#365261','#654733','#a25134','#475241','#435161']
for i in range(32):
    im=Image.new('RGB',(512,256),(palette+['#73765a','#7a8068','#74745d','#978263','#813a2a','#296966','#bd975e','#344f60'])[i])
    p=ImageDraw.Draw(im)
    ivory='#f7e7c0'
    def text(x,y,s,size,c=ivory):
        p.text((x,y),s,font=ImageFont.truetype(font,size,index=2),fill=c,anchor='mm')
    if i<24:
        p.rectangle((9,34,502,222),outline='#dfa56b' if i<8 else ivory,width=4)
        for x in [18,493]:
            for y in [44,212]:p.ellipse((x-3,y-3,x+3,y+3),fill='#211b18')
        text(256,118,titles[i],102)
        p.rectangle((105,196,405,199),fill='#ffad51')
    elif i==27:
        im.paste('#777874',(0,0,512,256))
        for x in range(0,512,72):
            p.line((x,0,x,255),fill='#434847',width=2)
            p.line((x+2,0,x+2,255),fill='#939285')
        for j in range(160):
            x=rng.integers(0,512)
            p.line((x,255,x+1,255-rng.integers(6,95)),fill='#616561')
        p.rectangle((16,16,495,239),outline='#a29670',width=3)
    elif i<28:
        for x in [12,500]:
            p.rectangle((x-8,0,x+8,255),fill='#e4ac5d')
        if i==24:
            p.ellipse((160,34,352,226),fill='#197269',outline=ivory,width=8)
            p.rectangle((192,111,320,150),fill=ivory)
            p.rectangle((235,62,277,198),fill=ivory)
        else:text(256,118,['','07','02','仓 储'][i-24],148)
    else:
        for x in range(0,512,64):p.rectangle((x,0,x+19,255),fill=ivory)
    y,x=np.mgrid[:256,:512]
    grain=rng.normal(0,3,(256,512))
    blotches=np.array(Image.fromarray(rng.normal(0,9,(8,23)).astype('f')).resize(im.size))
    lighting=1-.24*(np.abs(y-128)/128)**5
    if i==27:
        lighting-=.36*(np.abs(x-256)/256)**10+.16*(np.abs(y-128)/128)**8
        for cx,cy in [(138,83),(371,88)]:
            lighting-=.52*np.exp(-((x-cx)/54)**2-((y-cy)/46)**2)
    elif i>=24:
        lighting+=.055*np.sin(x*.23+y*.02)-.18*(x%128<4)-.15*(y%121<3)
        lighting-=.1*np.cos(.12*np.hypot(x%128-64,y))**4
    value=np.array(im)*lighting[:,:,None]+(blotches+grain)[:,:,None]
    atlas.paste(Image.fromarray(np.clip(value,0,255).astype('uint8')),((i%4)*512,(i//4)*256))
atlas.save(Path(__file__).resolve().parents[1]/'public/art/city/frontages.webp',quality=78)
