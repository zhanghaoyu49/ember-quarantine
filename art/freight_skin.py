"""Six original freight finishes in the unused tail of operations.webp."""
import numpy as np
from PIL import Image, ImageDraw, ImageFont

def bake_boxes(atlas, regions):
    # 6 columns. Three rows per column: side, roof, paired short ends.
    assert all(z+h<=1152 for x,z,w,h in regions.values())
    rng=np.random.default_rng(3517)
    ink='#e6dec2'
    steel='#293437'
    gold='#edac43'
    def font(n):
        return ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',n)
    for k,color in enumerate(['#366984','#ab5338','#b2aa8a','#406d66','#7d8e8f','#945a2d']):
        shade=steel if k==2 else ink
        for row in range(3):
            tile=Image.new('RGB',(256,128),color)
            p=ImageDraw.Draw(tile)
            for i in range(15,250,15):
                p.rectangle((i,11,i+8,116),'#1f2a30')
                p.rectangle((i+3,11,i+8,116),color)
                p.line((i+8,12,i+8,115),'#d1cfae',2)
            tile=Image.blend(Image.new('RGB',tile.size,color),tile,.48)
            p=ImageDraw.Draw(tile)
            # Folded perimeter. Landing sockets and hinges receive most wear.
            for a,b in ([(5,249)] if row!=2 else [(5,123),(132,249)]):
                p.rectangle((a,5,b,122),outline=steel,width=5)
                p.rectangle((a,5,b,122),outline='#999582',width=2)
                for x in (a,b-9):
                    for z in [6,113]:
                        p.rectangle((x,z,x+9,z+8),gold)
                        p.rectangle((x+3,z+3,x+6,z+5),steel)
            code=str([42,17,64,28,51,93][k])
            if row==0:
                p.rectangle((13,19,113,50),steel)
                p.text((19,18),'NP / '+code,font=font(22),fill=ink)
                p.rectangle((201,16,234,29),shade)
                for i in range(3):p.rectangle((192+i*15,102,199+i*15,110),gold)
            elif row==1:
                p.text((64,62),code,font=font(66),anchor='mm',fill=shade)
                p.rectangle((180,22,228,36),gold)
                p.rectangle((180,39,228,46),steel)
                p.rectangle((183,97,226,103),ink)
            else:
                p.line((64,9,64,118),steel,6)
                for x in (18,47,78,108):
                    p.line((x,10,x,119),steel,7)
                    p.line((x+1,11,x+1,118),'#bbc3b8',3)
                    for z in [14,52,101]:p.rectangle((x-3,z,x+4,z+4),steel)
                p.rectangle((25,28,40,44),ink)
                p.polygon([(95,68),(103,78),(95,88),(86,78)],fill=gold)
                p.text((192,64),code,font=font(38),anchor='mm',fill=shade)
            for _ in range([12,44,18,27,57,72][k]):
                x=int(rng.integers(6,248))
                z=int(rng.choice([11,105]))+int(rng.integers(-2,9))
                p.ellipse((x,z,x+int(rng.integers(2,9)),z+3),'#753b26')
                if z<30 and row!=1:p.line((x,z,x,z+int(rng.integers(8,31))),'#824a30',1)
            # Filter padding extends edge colours into adjacent mip levels.
            tex=np.asarray(tile,dtype='f')
            fleck=rng.normal(size=(128,256))
            tex+=np.asarray(Image.fromarray(fleck.astype('f')).resize((28,14)).resize((256,128)))[:,:,None]*58
            tex+=fleck[:,:,None]*6
            atlas.paste(Image.fromarray(tex.clip(0,255).astype('uint8')),(k*256,1152+128*row))
