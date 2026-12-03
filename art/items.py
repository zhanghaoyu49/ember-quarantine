"""Generate inventory stills: blender -b -t 3 -P art/items.py"""
from pathlib import Path
import sys
sys.path.insert(0,str(Path(__file__).parent))
from studio import *
weapons=['reed','pulse','larch','kiln','orbit','zenith']
def weapon(k):
    i=weapons.index(k);length=[1,.48,1.3,.57,.95,1.65][i];skin=['canvas','blue','leather','red','khaki','iron'][i]
    box(0,0,0,1.08,.29,.32,'iron');box(-.78,0,-.05,.6,.22,.24,skin,.07,-.12);box(-1.08,0,-.12,.13,.31,.37,'rubber')
    box(.52,0,.04,.58,.34,.29,skin);cyl(.76+length/2,0,.06,.065,length,'steel','x')
    cyl(.72+length,0,.06,.095,.2,'black','x');box(-.17,0,-.29,.18,.2,.38,'rubber',.04,-.2)
    box(.19,0,-.25,.23,.22,[.34,.51,.22,.18,.4,.2][i],skin,.04,.14);path([(-.21,-.12,-.12),(-.15,-.12,-.28),(.04,-.12,-.28),(.12,-.12,-.12)],'iron')
    for n in range(5):box(.34+n*.085,-.177,.05,.033,.02,.18,'black',.008)
    for x in [-.38,.06]:cyl(x,-.16,.015,.035,.03,'steel','y')
    if i in (2,5):cyl(-.02,0,.29,.09,.65,'rubber','x');cyl(.27,0,.29,.125,.18,'iron','x')
    elif i in (1,4):box(0,0,.24,.25,.17,.16,'iron');box(-.08,-.09,.25,.08,.012,.07,'glass')
    # Small cast-metal and fabric details retain their silhouettes at inventory scale.
    box(-.025,-.156,.05,.49,.025,.085,'rubber',.014)
    box(.045,-.175,.055,.21,.028,.048,'steel',.008)
    box(-.35,-.161,-.016,.105,.016,.047,'paper',.006)
    for j in range(8):
        box(-.36+j*.102,0,.174,.052,.25,.024,'black',.006)
    for j in range(3):
        box(-.93+j*.11,-.122,-.058,.034,.017,.135,'rubber',.007,-.16)
    for j in range(4):
        box(.143+j*.04,-.118,-.275,.013,.014,.17,'iron',.004)
    for x in [-.49,-.31,.08,.44]:
        cyl(x,-.171,.11,.017,.014,'brass','y',sides=8)
    ring(-.9,-.08,-.19,.047,.012,'steel',True)
    if i==3:cyl(.95,0,-.09,.09,.73,'leather','x')
    if i==4:box(.47,0,-.22,.12,.16,.27,'rubber')
def pack(k):
    i=['sack','field','haul'].index(k);h=[.84,1.3,1.65][i];w=[1.24,1.04,1.14][i];c=['khaki','canvas','blue'][i]
    box(0,0,h/2,w,.62,h,c,.19);path([(-.22,.05,h-.04),(-.19,.05,h+.15),(.19,.05,h+.15),(.22,.05,h-.04)],'leather',.055)
    for x in [-w*.28,w*.28]:
        box(x,-.29,h*.46,.11,.14,h*.89,'leather');box(x,-.38,h*.55,.14,.045,.12,'brass')
    box(0,-.37,h*.23,w*.86,.2,h*.34,c,.08);box(0,-.48,h*.34,w*.85,.04,.055,'rubber')
    if i:box(w*.51,-.02,h*.42,.25,.43,h*.58,c,.09)
    if i==2:
        for x in [-.52,.52]:cyl(x,.32,h*.54,.046,h*1.15,'steel')
        cyl(0,.04,h+.11,.16,1.12,'khaki','x')
def armor(k):
    i=['vest','plate','shell'].index(k);c=['canvas','khaki','iron'][i]
    box(0,0,.48,1.12,.52,.88,c,.15)
    for side in [-1,1]:
        box(side*.33,0,1,.23,.4,.43,c,.075,side*-.17);box(side*.46,-.06,.35,.25,.48,.48,'rubber',.08)
    box(0,-.28,.65,.81,.12,.52,c,.09)
    for j in range(i+2):
        box(0,-.36,.47+j*.105,.67,.028,.042,'rubber',.012)
    for x in [-.32,0,.32]:box(x,-.35,.24,.26,.17,.31,'canvas',.045);box(x,-.45,.32,.23,.04,.08,'leather')
    if i==2:
        for x in [-.62,.62]:ball(x,0,.93,.27,.33,.22,'iron')
def helmet(k):
    ball(0,0,.22,.57,.52,.39,'canvas' if k=='cap' else 'iron');cyl(0,0,.13,.55,.12,'rubber')
    for x in [-.47,.47]:box(x,.02,.02,.15,.52,.27,'canvas');cyl(x,-.19,.08,.05,.04,'brass','y')
    if k=='visor':box(0,-.47,.17,.89,.13,.28,'glass',.09);box(0,-.4,-.06,.69,.18,.23,'iron',.06)
    else:box(0,-.46,.27,.24,.11,.15,'iron')
def model(k):
    if k in weapons:return weapon(k)
    if k in ['vest','plate','shell']:return armor(k)
    if k in ['cap','visor']:return helmet(k)
    if k in ['sack','field','haul']:return pack(k)
    if k=='round':
        for n in range(4):
            x=n*.24;y=(n%2)*.19;cyl(x,y,.34,.096,.62,'brass');cyl(x,y,.75,.086,.23,'copper',r2=.014);cyl(x,y,.065,.106,.045,'brass')
    elif k=='wrap':
        for n in range(6):cyl(n*.082,0,.11,.36,.12,'paper','x')
        box(.41,-.25,-.19,.56,.5,.035,'paper',.01);ring(.2,0,.11,.17,.024,'khaki',True)
    elif k in ['kit','trauma']:
        med=k=='kit';w=1 if med else .76;h=.55 if med else 1
        box(0,0,h/2,w,.58,h,'red' if med else 'canvas',.11)
        box(0,-.31,h*.52,.34,.04,.1,'white');box(0,-.32,h*.52,.105,.04,.32,'white')
        for x in [-w*.4,w*.4]:box(x,0,h*.5,.085,.6,h*1.02,'leather')
        if not med:cyl(.45,.04,.45,.095,.7,'paper')
    elif k=='bolt':
        for x,y,a in [(0,0,0),(.35,.32,0)]:
            cyl(x,y,.41,.135,.78,'steel');cyl(x,y,.86,.25,.2,'iron',sides=6)
            for n in range(9):cyl(x,y,.07+n*.055,.154,.034,'steel')
    elif k in ['wire','spring','coil']:
        turns={'wire':8,'spring':6,'coil':13}[k];r=.31 if k!='coil' else .24
        path([(r*cos(n*.15),r*sin(n*.15),n*(.75/(turns*2*pi/.15))) for n in range(round(turns*2*pi/.15))],'steel' if k=='spring' else 'copper',.034)
        if k=='coil':
            for z in [0,.78]:cyl(0,0,z,.33,.09,'rubber')
        if k=='wire':path([(.32,0,.05),(.54,-.22,.02),(.75,-.22,0)],'copper',.035)
    elif k in ['bearing','gear']:
        count=1 if k=='bearing' else 2
        for i in range(count):
            x=i*.65;r=.46-i*.13;ring(x,0,0,r,.09,'steel');ring(x,0,0,r*.63,.06,'iron')
            for j in range(12):
                a=j*pi/6
                if k=='bearing':ball(x+r*.82*cos(a),r*.82*sin(a),0,.064,.064,.064,'steel')
                else:box(x+r*cos(a),r*sin(a),0,.14,.15,.14,'brass').rotation_euler.z=a
    elif k in ['motor','filter']:
        filt=k=='filter';cyl(0,0,.4,.32,.8,'paper' if filt else 'blue')
        for n in range(22):
            a=n*pi/11;box(.31*cos(a),.31*sin(a),.4,.065,.055,.68,'khaki' if filt else 'iron').rotation_euler.z=a
        for z in [0,.8]:cyl(0,0,z,.36,.1,'iron')
        if not filt:cyl(0,0,1,.11,.33,'steel');box(.3,0,.55,.29,.34,.28,'iron')
    elif k=='alloy':
        for i in range(3):box(i*.07,i*.085,i*.072,1.15,.68,.065,'steel').rotation_euler.z=i*.06
    elif k=='cell':
        for x in [0,.32]:cyl(x,0,.41,.15,.8,'amber');cyl(x,0,.65,.153,.25,'black');cyl(x,0,.84,.07,.06,'steel')
    elif k in ['board','chip','relay','drive']:
        if k=='drive':
            box(0,0,.08,1.12,.73,.16,'iron');box(0,0,.17,.93,.57,.035,'steel');box(-.1,0,.2,.47,.4,.011,'paper')
        elif k=='relay':
            box(0,0,.3,.64,.55,.6,'blue');box(0,0,0,.74,.63,.09,'rubber')
            for x in [-.2,.2]:
                for y in [-.17,.17]:box(x,y,-.14,.08,.055,.24,'brass')
        else:
            board=k=='board';box(0,0,0,1.2 if board else .65,.7,.075,'teal' if board else 'black');box(0,0,.09,.4,.35,.13,'rubber')
            for n in range(9):
                x=-.3+n*.075
                for y in [-.37,.37]:box(x,y,0,.032,.17,.05,'brass')
            if board:
                for x in [-.52,.45]:
                    for y in [-.2,0,.2]:cyl(x,y,.1,.067,.15,'steel')
    elif k=='lens':
        cyl(0,0,.12,.41,.23,'iron');cyl(0,0,.245,.34,.025,'glass');ring(0,0,.266,.37,.035,'brass')
    elif k=='radio':
        box(0,0,.43,.56,.31,.87,'rubber',.075);cyl(-.17,0,1.15,.032,.61,'iron');box(0,-.16,.62,.37,.02,.18,'glass')
        for j in range(5):box(0,-.17,.2+j*.055,.36,.02,.017,'steel')
    elif k in ['cloth','soap','tea','film','water']:
        if k=='cloth':
            for i in range(3):box(i*.04,.02*i,.09*i,1,.67,.13,'canvas',.06)
            box(-.2,0,.095,.14,.71,.34,'khaki')
        if k=='soap':box(0,0,.18,.95,.55,.35,'white',.14);box(.08,0,.18,.37,.56,.36,'paper')
        if k=='tea':box(0,0,.31,.64,.49,.59,'green',.065);box(0,0,.63,.67,.51,.1,'brass');box(0,-.25,.34,.32,.014,.31,'paper')
        if k=='film':cyl(0,0,.3,.27,.58,'black');cyl(0,0,.3,.275,.34,'amber');cyl(0,0,.66,.13,.14,'iron');box(.28,0,.22,.34,.045,.29,'leather')
        if k=='water':box(0,0,.45,.69,.42,.86,'blue',.13);cyl(.19,0,.94,.12,.16,'rubber');path([(-.29,0,.82),(-.24,0,1.1),(.03,0,1.1),(.09,0,.86)],'steel',.045)
    elif k=='key':
        ring(-.4,0,0,.24,.066,'brass');box(.15,0,0,.79,.105,.075,'brass')
        for x in [.29,.47]:box(x,-.09,0,.095,.21,.08,'brass')
    elif k=='card':
        box(0,0,0,1,.61,.055,'paper');box(0,.16,.034,.98,.1,.012,'teal');box(-.27,-.08,.035,.16,.18,.012,'brass')
        for i in range(5):box(.11+i*.047,-.13,.036,.018,.1,.014,'black')
    elif k in ['watch','coin']:
        cyl(0,0,.045,.43,.09,'brass');cyl(0,0,.1,.36,.025,'paper' if k=='watch' else 'amber');ring(0,0,.127,.34,.015,'brass')
        if k=='watch':
            for j in range(12):a=j*pi/6;box(.28*cos(a),.28*sin(a),.13,.02,.055,.016,'iron').rotation_euler.z=a-pi/2
            path([(-.13,.1,.15),(0,0,.15),(.21,.14,.15)],'iron',.016);ring(0,.46,.07,.11,.03,'brass')
        else:box(0,0,.13,.31,.31,.035,'brass').rotation_euler.z=pi/4
    elif k=='jade':ring(0,0,0,.33,.13,'teal');path([(0,.4,.03),(.1,.72,.04),(-.07,.86,.05),(-.14,.63,.04),(0,.4,.03)],'red',.024)
    elif k=='map':
        box(0,0,0,.98,.72,.05,'blue')
        for x in [-.55,.55]:cyl(x,0,.05,.091,.81,'paper','y')
        for x in [-.26,.03,.27]:path([(x,-.25,.034),(x,.22,.034),(x+.17,.22,.034)],'white',.008)
    elif k=='idol':
        box(0,0,.05,.67,.51,.1,'iron');cyl(0,0,.23,.26,.33,'amber',sides=7,r2=.17);ball(0,0,.52,.21,.15,.28,'amber')
        for x in [-.14,.14]:cyl(x,0,.82,.11,.32,'brass',sides=5,r2=.01)
    elif k=='core':
        cyl(0,0,.34,.35,.65,'glass',sides=8)
        for j in range(4):
            a=j*pi/2;box(.32*cos(a),.32*sin(a),.34,.085,.09,.68,'brass')
        for z in [0,.71]:cyl(0,0,z,.44,.15,'iron',sides=8)
    elif k=='seal':
        box(0,0,.11,.68,.62,.22,'brass');box(0,0,.25,.55,.49,.1,'amber');ball(0,0,.42,.21,.17,.21,'brass');ring(0,0,.56,.14,.05,'brass',True)
    else:raise KeyError(k)
if __name__=='__main__':
    import json
    init()
    selection=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else json.loads((ROOT/'art/catalog.json').read_text())
    for k in selection:
        clear();model(k);camera((0,0,0),2);frame();render('items/'+k+'.webp')
