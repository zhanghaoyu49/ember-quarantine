import {Color,MathUtils} from 'three';
import {regionAt} from '../world/districts.js';

// Sky and bounce stay in a common colour family. Practical lights belong to
// fixtures, so crossing a district edge never repaints a lamp across the road.
const climate={
 south:   [0xdde3ee,2.02,0x52606a,0xffbb75],
 market:  [0xd4deed,1.91,0x534f5c,0xffad64],
 metro:   [0xdceafa,1.95,0x445767,0xb4dcfa],
 medical: [0xd2e6e9,1.94,0x435956,0xc4f9ee],
 homes:   [0xe0dedb,1.93,0x585b55,0xffcb84],
 freight: [0xdde6ee,2.02,0x495860,0xc2dcff],
 platform:[0xb2cfdb,1.12,0x263742,0xffac57]
};
const tones=Object.fromEntries(Object.entries(climate).map(([key,[sun,strength,mist,lamp]])=>
 [key,{sun:new Color(sun),strength,mist:new Color(mist),lamp:new Color(lamp)}]));
export function lampColour(lamp){
 return tones[regionAt(lamp.x,lamp.y)].lamp;
}
export class CityLighting{
 constructor(sky,sun,fog){
  Object.assign(this,{sky,sun,fog});
 }
 update(p,indoor,dt){
  const below=p.layer==='platform',palette=tones[below?'platform':regionAt(p.x,p.y)];
  // Snap on initial placement and discontinuous QA jumps. Walks, doorways
  // and switches between the matching stair coordinates use elapsed time.
  const snap=this.x===undefined||Math.hypot(p.x-this.x,p.y-this.y)>12;
  const blend=snap?1:1-Math.exp(-3.6*Math.max(dt,0));
  this.x=p.x;this.y=p.y;
  this.sun.color.lerp(palette.sun,blend);
  this.sun.intensity=MathUtils.lerp(this.sun.intensity,palette.strength*(indoor ? .76 : 1),blend);
  this.sky.intensity=MathUtils.lerp(this.sky.intensity,below ? .93 : indoor ? 1.32 : 1.08,blend);
  this.fog.color.lerp(palette.mist,blend);
 }
}
