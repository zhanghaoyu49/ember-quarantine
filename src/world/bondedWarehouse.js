import {yardKits} from './yardFixtures.js';
import {DoubleSide} from "three";
import {Batch} from '../game/art.js';
import {interiorWalls} from './access.js';
import {fixtures} from './fixtures.js';
import {pavementTiers,plate,port,cargoRack,loadingPortal,verge,extractor,canopySpill,liftTruck,dado,weatherStrip,windowLight} from './portKit.js';

// The B03 clerestory and all upper wall sections leave with the roof.
// Near returns fade independently; the ground and the stock are never ghosted.
export function bondedWarehouse(b){
 const {w,d,h}=b,mid=w/2;
 const fixed=new Batch(),south=new Batch(),east=new Batch(),cap=new Batch();
 for(const wall of interiorWalls(b)){
  const x=wall.x-b.x+wall.w/2,z=wall.y-b.y+wall.d/2;
  const outside=x<.35||x>w-.35||z<.35||z>d-.35;
  const a=z>d-.35?south:x>w-.35?east:fixed;
  dado(a,x,z,wall.w,wall.d);
  if(outside){
   cap.box(x,2.5,z,wall.w,h-2.5,wall.d,port.trim);
   cap.box(x,h-.3,z,wall.w+.1,.3,wall.d+.1,port.frame);
  }
 }
 for(const back of [false,true]){
  const z=back ? .16 : d-.16;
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
 loadingPortal(cap,south,mid,d,4,h);
 loadingPortal(cap,east,w,d*.42+1.5,3,h,true);
 for(const x of [8,41]){
  cap.box(x,3,d+.2,1.72,.29,.5,port.frame);
  cap.box(x,3.02,d+.47,1.42,.15,.1,port.glow);
 }
 for(const x of [3,14,31,46])verge(fixed,x,d+.31);
 const stock=new Batch();
 fixtures(b).forEach((f,i)=>{if(f.kind==='rack')cargoRack(stock,b,f,i);});
 // Small flashing, continuous parapet and north-light frames.

 weatherStrip(cap,mid,d/2,w,d,h);
 for(const x of [10.5,38.5])windowLight(cap,x,d/2,7,14,h);
 // Twin banks exhaust to the service side, well clear of the painted roof ID.
 for(const x of [16.4,32.6]){
  cap.box(x,h+.04,11,1.16,.36,14,port.trim);
  for(const z of [5,11,17])extractor(cap,x,h+.09,z);
  for(const z of [7,9,13,15])cap.box(x,h+.39,z,1.19,.065,.09,port.zinc);
 }
 for(const x of [3,14.8,34.2,46]){
  cap.cylinder(x,2.46,d+.14,.095,h-2.37,port.zinc);
  south.cylinder(x,.09,d+.14,.095,2.37,port.zinc);
  for(const y of [.46,2.08])south.box(x,y,d+.14,.24,.075,.24,port.frame);
  south.box(x,.143,d+.48,.48,.028,.57,port.frame);
  for(let i=-2;i<=2;i++)south.box(x+i*.087,.173,d+.48,.035,.018,.54,port.trim);
 }
 for(const x of [9,40]){
  fixed.box(x,2.12,.37,2.1,.23,.28,port.frame);
  fixed.box(x,2.14,.52,1.93,.12,.06,port.glow);
 }
 for(const z of [2.8,18.9]){
  east.box(w-.13,.17,z,.44,1.63,.86,port.teal);
  for(const q of [-.28,0,.28])east.box(w+.12,1.3,z+q,.07,.32,.115,port.stripe);
 }
 // Edge marks stop short of the traffic lane and continue the two door openings.
 for(const sign of [-1,1]){
  const u=mid+sign*2.75,v=d*.42+1.5+sign*1.65;
  fixed.box(u,.027,d+8.87,.13,.009,1.45,port.stripe);
  fixed.box(u-sign*.35,.027,d+9.59,.82,.009,.14,port.stripe);
  fixed.box(w+1.34,.027,v,1.65,.009,.11,port.stripe);
  fixed.box(w+2.15,.027,v-sign*.25,.1,.009,.55,port.stripe);
 }
 const shell=fixed.finish();
 // Keep the truck, floor and racks in one switchable group. Only the
 // threshold strips need to shade through the two open doors when sealed.
 const [,forkX,forkY,fw,fd]=yardKits.find(r=>r[0]==='forklift');
 liftTruck(stock,forkX-b.x,forkY-b.y,fw,fd);
 const goods=stock.finish();
 const floor=plate('floor',w,d,mid,.104,d/2);
 goods.add(floor);
 const sill=new Batch();
 for(const [x,z,width,depth] of [[mid,d-1.03,4,2.06],[w-1.03,d*.42+1.5,2.06,3]]){
  const cut=floor.geometry.clone().toNonIndexed(),uv=cut.attributes.uv;
  for(let i=0;i<uv.count;i++)uv.setXY(i,(x+(uv.getX(i)-.5)*width)/w,1-(z-(uv.getY(i)-.5)*depth)/d);
  sill.part(cut,x,.104,z,width/w,1,depth/d,floor.material);cut.dispose();
 }
 const lips=sill.finish(false);lips.name='closedThresholds';shell.add(lips);
 goods.name='shelteredStock';
 shell.add(goods,canopySpill(w,d*.42+1.5));
 const apron=plate('apron',w,8,mid,.022,d+4);
 shell.add(apron);
 shell.userData.surfaceQuality=pavementTiers(floor,apron,...lips.children);
 shell.traverse(n=>{n.userData.keepVisible=true;});
 for(const batch of [east,south]){
  const part=batch.finish();part.userData.independentWall=true;shell.add(part);
 }
 const roof=cap.finish();
 roof.name='cutawayRoof';
 // Opaque panels can reject concealed fragments early on tile-based GPUs.
 roof.renderOrder=-1;
 const panel=plate('roof',w,d,mid,h,d/2);
 panel.renderOrder=-2;panel.material.side=DoubleSide;panel.castShadow=true;roof.add(panel);
 shell.add(roof);shell.position.set(b.x,0,b.y);
 return shell;
}
