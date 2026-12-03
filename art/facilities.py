"""Bake the five shelter stations at all three construction levels."""
from pathlib import Path
import sys
sys.path.insert(0,str(Path(__file__).parent))
from studio import *
def crate(x,y,z):
    box(x,y,z+.22,.72,.54,.44,'khaki')
    for dx in [-.23,.23]:box(x+dx,y,z+.22,.075,.55,.45,'iron')
    box(x,y-.28,z+.25,.23,.015,.095,'paper')
def monitor(x,y,z):
    box(x,y,z,.81,.09,.51,'iron');box(x,y-.055,z,.72,.014,.42,'glass')
    for j in range(3):box(x-.14,y-.068,z+.09-j*.07,.25-j*.035,.01,.017,'teal')
    cyl(x,y,z-.38,.036,.29,'steel')
def table(x=0,y=0):
    box(x,y,.91,2.85,.85,.12,'leather')
    for a in [-1.28,1.28]:
        for b in [-.32,.32]:box(x+a,y+b,.46,.095,.095,.9,'iron')
def build(k,lv):
    box(0,0,-.09,4.4,2.8,.17,'iron')
    for i in range(6):box(0,-1.18+i*.47,.012,4.18,.445,.026,'rubber')
    box(0,1.25,1.28,4.4,.16,2.56,'blue')
    for x in [-2,-1,0,1,2]:box(x,1.13,1.26,.075,.09,2.53,'iron')
    path([(-2.05,1.1,.6),(-2.05,1.1,2.2),(1.95,1.1,2.2)],'copper',.035)
    box(0,1,2.36,1.7,.24,.14,'iron');box(0,.86,2.31,1.48,.035,.065,'paper')
    if k=='store':
        for a in [-1.52,1.52]:
            for b in [-.22,.56]:box(a,b,1,.09,.09,2,'iron')
        for j in range(3):
            z=.14+j*.73;box(0,.15,z,3.14,.87,.1,'steel')
            for n in range(1+lv):crate(-1.12+n*.73,.13,z+.05)
    elif k=='shop':
        table();box(0,.94,1.57,2.55,.06,.69,'khaki')
        for n in range(3+lv):cyl(-.98+n*.28,.86,1.58,.038,.36,'steel');box(-.98+n*.28,.86,1.44,.12,.1,.09,'iron')
        box(-.76,.12,1.09,.46,.35,.24,'blue');cyl(-.74,-.15,1.11,.045,.32,'steel','x');crate(.81,.19,.99)
        if lv>1:box(-1.16,-.12,.43,.71,.62,.7,'teal')
        if lv==3:cyl(.28,0,1.33,.25,.46,'iron','x')
    elif k=='med':
        box(-.35,-.18,.53,2.1,.75,.13,'steel');box(-.35,-.18,.67,2.1,.74,.19,'teal',.085);box(-1.04,-.16,.82,.5,.62,.14,'paper',.06)
        for x in [-1.18,.45]:
            for y in [-.41,.07]:cyl(x,y,.24,.045,.48,'steel')
        box(1.34,.2,.65,.59,.5,1.29,'white');box(1.34,-.06,.81,.31,.03,.08,'red');box(1.34,-.06,.81,.08,.03,.31,'red')
        if lv>=2:monitor(.5,.67,1.48)
        if lv==3:cyl(-1.6,.47,.86,.037,1.72,'steel');box(-1.52,.45,1.55,.21,.12,.34,'white')
    elif k=='intel':
        table()
        for j in range(lv):monitor(-.86+j*.85,.15,1.5)
        for j in range(4):box(-.43+j*.14,-.22,1,.12,.21,.038,'rubber')
        for j in range(lv):box(1.68,.2,.36+j*.43,.48,.58,.39,'iron');box(1.68,-.1,.38+j*.43,.31,.03,.045,'amber')
        cyl(-.9,-.72,.33,.3,.12,'leather');cyl(-.9,-.72,.16,.06,.3,'steel')
    else:
        for j in range(lv):
            x=-1.19+j*1.16;box(x,.18,.91,1.04,.79,1.82,'iron');box(x,-.23,.91,.91,.07,1.57,'blue')
            ring(x,-.31,1.05,.19,.038,'steel',True);cyl(x,-.33,1.05,.047,.12,'brass','y')
            for n in [0,1]:box(x+.37,-.3,.51+n*.86,.075,.08,.16,'steel')
    camera((0,.05,1.04),5.5,(3.1,-7,3.4))
init(540,324)
for k in ['store','shop','med','intel','security']:
    for lv in [1,2,3]:
        clear();build(k,lv);render('studio/'+k+'-'+str(lv)+'.webp')
