import * as T from 'three';
import {Batch,mat,label} from '../game/art.js';
import {stairs,plantSites} from './transit.js';
import {boundaryRuns,lining,train,trackBed} from './tunnelShell.js';
import {board,deck,cabinet,post,extinguisher,enamel,silver,tube,go,signal,rubber} from './transitParts.js';
import {ink,rim,steel,gold,warm} from './frontageParts.js';


function machine(a,[kind,x,z,w,d]){
 const turn=w<d;
 if(kind==='column'){post(a,x,z,w,2.68);return;}
 if(kind==='barrier'){
  for(const u of [-.46,0,.46])a.box(x+w*u,.04,z,.13,1.17,d,steel);
  for(const y of [.41,1.12])a.box(x,y,z,w,.095,d,gold);
  a.box(x,.04,z,w,.28,d,ink);
  return;
 }
 if(kind==='fan'){
  a.box(x,.03,z,w,.31,d,ink);
  a.box(x,.34,z,w,.86,d,enamel);
  for(const side of [-1,1]){
   const X=x+(turn?0:side*.83),Z=z+(turn?side*.83:0);
   a.cylinder(X,1.2,Z,.52,.19,silver);a.cylinder(X,1.39,Z,.45,.047,ink);
   for(let i=0;i<4;i++)a.box(X,1.45,Z,.81,.038,.11,steel,Math.PI*i/4);
   a.cylinder(X,1.49,Z,.13,.055,rim);
   a.box(X,1.01,Z,turn?1.7:.42,.4,turn?.42:1.73,steel);
   a.box(X-(turn?.72:0),1.15,Z-(turn?0:.72),turn?.32:.55,1.96,turn?.55:.32,steel);
  }
  board(a,14,x, .48,z+.49,turn?1:2.51);
 }else if(turn){
  for(let k=0;k<3;k++){
   const v=z+(k-1)*d/3;
   cabinet(a,x,v,w,d/3-.026,kind==='tools'?1.36:2.07);
   a.box(x,1.07,v,w+.04,.27,d/3-.08,rubber);
   a.box(x,1.15,v,w+.06,.088,.16,k===1?warm:go);
  }
  board(a,kind==='tools'?15:kind==='relay'?12:13,x,kind==='tools'?1.39:2.08,z,Math.min(d,2.34),Math.PI/2);
 }else{
  cabinet(a,x,z,w,d,2.16);
  board(a,13,x,2.15,z,2.93);
 }
}
function stairFrame(a,header,below,i){
 const h=below?.04:.068;
 a.box(0,h,0,3.41,.041,2.71,rubber);
 for(let k=0;k<9;k++){
  const y=h+.044+(below?k:8-k)*.042;
  a.box(0,h+.041,k*.29-1.16,3.26,y-h-.01,.284,k<4?steel:silver);
  a.box(0,y+.032,k*.29-1.03,3.19,.017,.051,k%4?rim:gold);
 }
 for(const s of [-1,1]){
  const x=s*1.78;
  a.box(x,h,0,.16,.92,2.55,enamel);
  a.box(x,.97,0,.19,.116,2.56,rim);
  a.box(x,1.088,0,.185,.044,2.49,warm);
  a.box(x,h,-1.11,.165,2.76,.26,steel);
 }
 a=header;
 a.box(0,2.65,-1.07,3.89,.18,.74,ink);
 a.box(0,2.57,-.77,3.38,.09,.149,tube);
 if(!below){
  a.box(0,2.84,-.88,3.96,.095,1.3,mat(0x427480,.28));
  board(a,i+8,0,2.96,-.67,3.87);
 }else board(a,18,0,2.83,-.99,3.38);
}
export function stairArt(s,below=false){
 const a=new Batch(),header=new Batch();stairFrame(a,header,below,stairs.indexOf(s));
 const g=a.finish(false);g.position.set(s.x,0,s.y);
 if(below&&s.id==='depot-steps')g.rotation.y=Math.PI/2;
 const top=header.finish(false);g.add(top);g.userData.header=top;
 const l=label(below?'↑ 返回地面':'↓ 地下维修线','#ffcf80',176);
 l.position.set(0,4.65,-1.66);l.scale.set(2.97,.67,1);g.add(l);return g;
}
// Coarse sectors give Three.js bounded draw ranges without a second streamer.
// All assets are immutable and built once, on first descent.
export function passageArt(){
 const root=new T.Group(),chunks=new Map();
 const chunk=(x,z)=>{
  const id=Math.floor((x-78)/27)+','+Math.floor((z-33)/30);
  if(!chunks.has(id))chunks.set(id,new Batch());return chunks.get(id);
 };
 const slab=new Batch();deck(slab,true);root.add(slab.finish(false));
 for(const e of boundaryRuns()){
  const n=Math.ceil((e.to-e.from)/24);
  for(let i=0;i<n;i++){
   const size=(e.to-e.from)/n,from=e.from+i*size,to=from+size,m=(from+to)/2;
   lining(e.axis?chunk(e.line,m):chunk(m,e.line),{...e,from,to});
  }
 }
 for(const [x,u,v] of [[89,102,139],[117,47,81],[117,94,99]])trackBed(chunk(x,(u+v)/2),x,u,v);
 for(const f of plantSites)machine(chunk(f[1],f[2]),f);
 const platform=chunk(122,86);train(platform);
 for(const z of [81,86,91])post(platform,123.5,z,.48,2.95);
 board(platform,11,123.5,2.29,86,3.61,Math.PI/2);
 for(const z of [83,88,92]){
  platform.box(123.8,.044,z,.18,.067,2.62,warm);
  platform.box(122.1,.044,z,.09,.046,2.62,gold);
 }
 const control=chunk(100,75);
 for(let i=0;i<4;i++){
  const x=98.6+i*1.22;
  cabinet(control,x,71.54,1.05,.88,1.49);
  control.box(x,1.5,71.57,.94,.73,.24,ink);
  control.box(x,1.59,71.7,.78,.56,.06,i===2?rubber:enamel);
  for(let j=0;j<3;j++)control.box(x,1.69+j*.143,71.74,.61-j*.105,.069,.024,i===2?signal:go);
 }
 board(control,12,100.32,2.29,71.53,4.18);
 control.box(101,.04,79,1.45,.8,.68,mat(0x9d623e));control.box(101,.84,79,1.52,.073,.74,rim);
 for(const [x,z] of [[102.68,70.16],[168,39.14],[85,139.17]]){
  const a=chunk(x,z);extinguisher(a,x,z);
  a.box(x+2.05,.01,z,2.19,2.47,.14,ink);
  for(const dx of [-.53,.53])a.box(x+2.05+dx,.06,z+.1,1,2.31,.13,steel);
  board(a,21,x+2.05,1.44,z+.24,1.78);
 }
 root.userData.landings=stairs.map(s=>stairArt(s,true));
 root.add(...root.userData.landings);
 for(const [id,batch] of chunks){const g=batch.finish(false);g.name='lining-'+id;root.add(g);}
 return root;
}
