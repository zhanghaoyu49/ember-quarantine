import {Batch} from '../game/art.js';
import {interiorWalls} from './access.js';
import {fixtures} from './fixtures.js';
import {plate,port,cargoRack,loadingPortal,verge} from './portKit.js';

// The B03 clerestory and all upper wall sections leave with the roof.
// Near returns fade independently; the ground and the stock are never ghosted.
export function bondedWarehouse(b){
 const {w,d,h}=b,mid=w/2;
 const fixed=new Batch(),south=new Batch(),east=new Batch(),cap=new Batch();
 for(const wall of interiorWalls(b)){
  const x=wall.x-b.x+wall.w/2,z=wall.y-b.y+wall.d/2;
  const outside=x<.35||x>w-.35||z<.35||z>d-.35;
  const a=z>d-.35?south:x>w-.35?east:fixed;
  a.box(x,.08,z,wall.w,2.35,wall.d,port.cement);
  a.box(x,.1,z,wall.w+.026,.59,wall.d+.026,port.teal);
  a.box(x,2.4,z,wall.w+.05,.13,wall.d+.05,port.frame);
  if(outside){
   cap.box(x,2.5,z,wall.w,h-2.5,wall.d,port.trim);
   cap.box(x,h-.3,z,wall.w+.1,.3,wall.d+.1,port.frame);
  }
 }
 for(const back of [false,true]){
  const z=back?.16:d-.16;
  for(let i=0;i<8;i++){
   const x=mid+(i<4?-1:1)*(2+5.6*((i<4?3-i:i-4)+.5));
   const out=back?-1:1;
   cap.box(x,3.48,z+out*.19,4.94,1.55,.11,port.frame);
   for(let pane=0;pane<5;pane++)
    cap.box(x+(pane-2)*.95,3.6,z+out*.26,.85,1.29,.07,i%3===1&&pane!==3?port.litGlass:port.glass);
   cap.box(x,4.19,z+out*.31,4.88,.055,.065,port.frame);
   cap.box(x,3.4,z+out*.21,5.04,.11,.4,port.zinc);
   const post=x+(x<mid?-2.64:2.64);
   (back?fixed:south).box(post,.08,z,.28,2.45,.48,port.frame);
   cap.box(post,2.52,z,.28,h-2.52,.48,port.frame);
  }
 }
 for(const x of [.15,w-.15]){
  for(const z of [1.5,5.8,15.4,20.5]){
   cap.box(x,3.2,z,.44,1.9,2.3,port.frame);
   for(let k=0;k<6;k++)cap.box(x,3.38+k*.27,z,.51,.115,2.16,port.trim);
  }
 }
 loadingPortal(cap,mid,d,4);
 loadingPortal(cap,w,d*.42+1.5,3,true);
 for(const x of [8,41]){
  cap.box(x,3,d+.2,1.72,.29,.5,port.frame);
  cap.box(x,3.02,d+.47,1.42,.15,.1,port.glow);
 }
 for(const x of [3,14,31,46])verge(fixed,x,d+.31);
 fixtures(b).forEach((f,i)=>{if(f.kind==='rack')cargoRack(fixed,b,f,i);});
 // Small flashing, continuous parapet and north-light frames.
 cap.box(mid,h-.1,d/2,w,.1,d,port.frame);
 for(const z of [0,d])cap.box(mid,h,z,w+.22,.23,.25,port.zinc);
 for(const x of [0,w])cap.box(x,h,d/2,.21,.23,d,port.zinc);
 for(const x of [10.5,38.5]){
  cap.box(x,h,d/2,7,.38,14,port.frame);
  for(let i=0;i<7;i++){
   for(const s of [-1,1])
    cap.box(x+s*1.68,h+.38,5+i*2,3.18,.08,1.8,(i===2||i===5)?port.litGlass:port.glass);
  }
  cap.box(x,h+.38,d/2,.18,.18,14.15,port.zinc);
 }
 const shell=fixed.finish();
 shell.add(plate('floor',w,d,mid,.104,d/2),plate('apron',w,8,mid,.022,d+4));
 shell.traverse(n=>{n.userData.keepVisible=true;});
 for(const batch of [east,south]){
  const part=batch.finish();part.userData.independentWall=true;shell.add(part);
 }
 const roof=cap.finish();
 roof.name='cutawayRoof';roof.add(plate('roof',w,d,mid,h+.012,d/2));
 shell.add(roof);shell.position.set(b.x,0,b.y);
 return shell;
}
