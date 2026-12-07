import {districts} from './geography.js';
import {rng} from '../game/config.js';

const yards={south:'#686b5f',market:'#625d56',medical:'#777e75',metro:'#666f70',homes:'#68675a',freight:'#69665e'};

// Ground finishes continue from each building to its verge. Roads are painted last.
export function parcelGround(c,city){
 const random=rng(314),blocks=new Map();
 for(const [id,d] of Object.entries(districts)){
  c.beginPath();for(const [i,[x,y]] of d.outline.entries())i?c.lineTo(x,y):c.moveTo(x,y);
  c.closePath();c.fillStyle=yards[id];c.fill();
 }
 for(const b of city.buildings){
  const p=blocks.get(b.site)||{left:b.x,right:b.x+b.w,top:b.y,bottom:b.y+b.d,region:b.region};
  p.left=Math.min(p.left,b.x);p.top=Math.min(p.top,b.y);
  p.right=Math.max(p.right,b.x+b.w);p.bottom=Math.max(p.bottom,b.y+b.d);blocks.set(b.site,p);
 }
 for(const p of blocks.values()){
  const x=p.left-1.6,y=p.top-1.3,w=p.right-x+1.6,d=p.bottom-y+2.3;
  c.fillStyle=p.region==='freight'?'#797973':p.region==='homes'?'#797366':'#82847a';c.fillRect(x,y,w,d);
  c.fillStyle='#454c453d';c.fillRect(x,y+d-.12,w,.12);
  // Expansion joints run perpendicular to the frontage, including shared courtyards.
  for(let u=x+2.2;u<x+w;u+=p.region==='freight'?5.4:2.8)c.fillRect(u,y,.065,d);
 }
 for(const o of city.props){
  if(o.kind!=='tree')continue;
  const radius=2+random()*1.9;
  const soil=c.createRadialGradient(o.x,o.y,.25,o.x,o.y,radius);
  soil.addColorStop(0,'#454631');soil.addColorStop(.45,'#565d45ba');soil.addColorStop(1,'#626b4e00');
  c.fillStyle=soil;c.fillRect(o.x-radius,o.y-radius,radius*2,radius*2);
 }
}
