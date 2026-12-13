import {Color,MathUtils} from 'three';
import {regionAt} from '../world/districts.js';

// Sky and bounce stay in a common colour family. Practical lights belong to
// fixtures, so crossing a district edge never repaints a lamp across the road.
const climate={
 south:   [0xe3e8f3,2.13,0x515e69,0xffce8b],
 market:  [0xe1e6ef,1.91,0x525962,0xffb779],
 metro:   [0xe2eaf4,2.06,0x485a68,0xcbe2fa],
 medical: [0xe4eaf1,2.03,0x4c5c61,0xe3f3ff],
 homes:   [0xe4e7ed,2.01,0x555c61,0xffcc8a],
 freight: [0xe2e9f3,2.12,0x495860,0xc2dcff],
 platform:[0xc0d4df,.22,0x263742,0xffac57]
};
const tones=Object.fromEntries(Object.entries(climate).map(([key,[sun,strength,mist,lamp]])=>
 [key,{sun:new Color(sun),strength,mist:new Color(mist),lamp:new Color(lamp)}]));
export function lampColour(lamp){
 return tones[regionAt(lamp.x,lamp.y)].lamp;
}
export class CityLighting{
 constructor(sky,sun,fog){
  Object.assign(this,{sky,sun,fog});
  sky.color.setHex(0xc3d6e7);
  sky.groundColor.setHex(0x948678);
 }
 update(p,indoor,dt){
  const below=p.layer==='platform',palette=tones[below?'platform':regionAt(p.x,p.y)];
  // Snap on initial placement and discontinuous QA jumps. Walks, doorways
  // and switches between the matching stair coordinates use elapsed time.
  const snap=this.x===undefined||Math.hypot(p.x-this.x,p.y-this.y)>12;
  const blend=snap?1:1-Math.exp(-3.6*Math.max(dt,0));
  this.x=p.x;this.y=p.y;
  this.sun.color.lerp(palette.sun,blend);
  this.sun.intensity=MathUtils.lerp(this.sun.intensity,palette.strength*(indoor ? .54 : 1),blend);
  this.sky.intensity=MathUtils.lerp(this.sky.intensity,below ? 1.29 : indoor ? 1.06 : .84,blend);
  this.fog.color.lerp(palette.mist,blend);
 }
}
