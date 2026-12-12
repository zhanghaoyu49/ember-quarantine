import {finish} from './finishes.js';
import {lineEquipment} from './setpieces.js';
import {Batch,mat,label} from '../game/art.js';
import {stairs,track,platforms,inTransit} from './transit.js';
const concrete=mat(0x677177),light=mat(0xffc174,.5,.1,1.6);
export function passageArt(){
 const a=new Batch(),rail=finish('rust'),tile=finish('floor');a.box(126,-.64,98,200,.34,200,finish('concrete'));
 // Service galleries sit outside the traversable tunnel, with alternating
 // retaining bays, cable trays and warm marker lights along the far wall.
 for(let z=38;z<=152;z+=3)for(let x=77;x<=181;x+=3){
  if(inTransit(x,z,0)||![[3,0],[-3,0],[0,3],[0,-3]].some(([u,v])=>inTransit(x+u,z+v,0)))continue;
  a.box(x,-.26,z,2.78,.48,2.78,finish('concrete'));
  if(!inTransit(x+3,z,0)&&!inTransit(x,z+3,0))continue;
  a.box(x,.22,z,1.05,1.65,1.05,finish('steel'));a.box(x,1.87,z,1.32,.18,1.32,concrete);
  a.box(x,.98,z+.56,.59,.12,.1,light);
 }
 for(const [i,[x,y]] of track.slice(1).entries()){
  const [ax,ay]=track[i],longX=x!==ax,midX=(x+ax)/2,midY=(y+ay)/2,length=Math.hypot(ax-x,ay-y);
  a.box(midX,-.05,midY,longX?length+5.6:5.6,.09,longX?5.6:length+5.6,tile);
  for(const side of [-1,1])a.box(midX+(longX?0:side),.05,midY+(longX?side:0),longX?length:.09,.1,longX?.09:length,rail);
  for(let n=2;n<length;n+=4){
   const px=ax+(x-ax)*n/length,py=ay+(y-ay)*n/length;
   a.box(px,.03,py,longX?.33:2.9,.06,longX?2.9:.33,concrete);
   const wx=px-(longX?0:2.76),wy=py-(longX?2.76:0);
   if(inTransit(wx-(longX?0:.85),wy-(longX?.85:0),0))continue;
   a.box(wx,0,wy,longX?3.5:.26,2.45,longX?.26:3.5,concrete);
   a.box(wx,1.9,wy+.16,longX?1.5:.16,.14,longX?.14:1.5,light);
  }
 }
 for(const p of platforms){
  a.box(p.x+p.w/2,-.04,p.y+p.d/2,p.w,.1,p.d,finish('concrete'));
  for(let n=1;n<p.w;n+=3)a.box(p.x+n,.06,p.y+.4,.9,.04,.35,light);
 }
 lineEquipment(a);const group=a.finish();for(const s of stairs){const sign=label(s.name+' ↑','#c7dccd');sign.position.set(s.x,2.6,s.y);sign.scale.set(3.4,.64,1);group.add(sign);}return group;
}
export function stairArt(s){
 const rail=finish('rust');
 const a=new Batch();for(let n=0;n<6;n++)a.box(0,.04,n*.35-1,2.3,.12+n*.055,.36,concrete);
 for(const x of [-1.38,1.38]){a.box(x,.1,0,.12,.88,2.6,rail);a.box(x,.99,0,.13,.09,2.8,light);}
 const g=a.finish();g.position.set(s.x,0,s.y);const l=label('地铁入口 ↓','#9fd2c5');l.position.set(0,2.1,0);l.scale.set(2.6,.55,1);g.add(l);return g;
}
