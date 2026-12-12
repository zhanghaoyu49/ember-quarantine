import {finish} from '../world/finishes.js';
import {sideWalls} from '../world/access.js';
import {Batch,mat} from '../game/art.js';
// A recessed shopfront shares its wall dimensions with the collision model.
export function fitRoom(group,b){
 const a=new Batch(),back=b.d-b.recess,wall=mat(0x455b60),trim=mat(0x85a290),tile=finish(b.region==='medical'?'tile':'floor');
 a.box(b.w/2,.015,back+b.recess/2,b.w,.07,b.recess,tile);
 for(const w of sideWalls(b))a.box(w.x-b.x+w.w/2,.08,w.y-b.y+w.d/2,w.w,2.55,w.d,wall);
 a.box(b.w/2,2.63,back+.34,b.w,.16,.75,trim);
 for(const x of [.75,b.w-.75]){
  a.box(x,.1,back+.5,.65,.85,.7,wall);
  for(let j=0;j<3;j++)a.box(x-.22+j*.22,1,back+.48,.14,.22,.2,mat(0xd7a972));
 }
 a.box(b.w/2,2.48,back+.22,b.w*.6,.06,.12,mat(0xffcb87,.5,0,2));
 group.add(a.finish());
}
