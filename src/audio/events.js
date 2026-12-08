import {roomAt} from '../world/fixtures.js';
import {bridges,riverY,places} from '../world/geography.js';
import {regionAt} from '../world/districts.js';
import {layerOf} from '../world/transit.js';
import {heading} from '../game/viewBasis.js';
import {shotContact} from '../game/shotContact.js';

export function surfaceAt(city,p){
 if(layerOf(p)==='platform')return 'metal';
 const room=roomAt(city,p);
 if(room)return ['homes','market'].includes(regionAt(p.x,p.y))?'wood':'tile';
 if(bridges.some(b=>Math.abs(p.x-b.x)<b.width/2&&Math.abs(p.y-riverY(p.x))<10))return 'metal';
 if([[6.5,242.4],[9.2,237],[13.5,240],[4,248],[11,233]].some(([x,y])=>Math.hypot(x-p.x,y-p.y)<1.4))return 'water';
 if(places.some(([kind,x,y,w,d])=>['works','park','yard'].includes(kind)&&p.x>x&&p.x<x+w&&p.y>y&&p.y<y+d))return 'gravel';
 return 'asphalt';
}
export const eventTypes={
 step:['footsteps',10,.42,1],shot:['combat',30,.78,5],casing:['combat',6,.12,0],
 impact:['combat',15,.32,2],reload:['combat',7,.26,2],gear:['footsteps',5,.14,0],
 medical:['combat',6,.24,2],hit:['combat',7,.43,4]
};
export function emitSound(game,source,type,sample=type){
 const [bus,range,gain,priority]=eventTypes[type];
 if(layerOf(source)!==layerOf(game.player)||Math.hypot(source.x-game.player.x,source.y-game.player.y)>range)return;
 const queue=game.audioEvents??=[];
 const event={sourceId:source===game.player?'player':source.id??source.uid??'impact',type,sample,bus,range,gain,priority,
  x:source.x,y:source.y,layer:layerOf(source),time:game.elapsed,occluded:null};
 if(queue.length>=64){const weakest=queue.reduce((i,e,n)=>e.priority<queue[i].priority?n:i,0);if(queue[weakest].priority>priority)return;queue.splice(weakest,1);}
 queue.push(event);return event;
}
export function acousticPath(player,event,blocked){
 const dx=event.x-player.x,dy=event.y-player.y,d=Math.hypot(dx,dy);
 return {distance:d,right:dx*Math.cos(heading)-dy*Math.sin(heading),gain:layerOf(player)!==event.layer||d>event.range?0:(1-d/event.range)*(blocked?.38:1),cutoff:blocked?820:16000};
}
export function obstruction(city,p,s){
 const d=Math.hypot(s.x-p.x,s.y-p.y);
 return d>.8&&shotContact(city,p,(s.x-p.x)/d,(s.y-p.y)/d,d,[]).surface!=='ground';
}
