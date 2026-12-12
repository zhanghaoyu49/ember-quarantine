import test from 'node:test';
import assert from 'node:assert/strict';
import {createCity,blocked,lineClear} from '../src/game/city.js';
import {roads,bridges,riverY,cordon,piers} from '../src/world/geography.js';
import {walks} from '../src/world/publicRealm.js';
import {sidings,crossings} from '../src/world/quay.js';
import {sidePassage} from '../src/world/access.js';
import {stairs} from '../src/world/transit.js';

const city=createCity();
function sample(paths,check){
 for(const [index,[w,p]] of paths.entries()){
  for(let i=1;i<p.length;i++){
   const [x,y]=p[i-1],[u,v]=p[i],n=Math.ceil(Math.hypot(u-x,v-y)*10);
   assert(n>0);
   for(let k=0;k<=n;k++)check(x+(u-x)*k/n,y+(v-y)*k/n,w,index);
  }
 }
}
test('static streets keep their entire carriageway clear of wings, parked vehicles, piers and stair landings',()=>{
 const solids=[...city.buildings,...city.covers,...piers,...cordon,...stairs.map(p=>({x:p.x-1.5,y:p.y-1.5,w:3,d:3,uid:p.id}))];
 sample(roads,(x,y,w,index)=>{
  for(const s of solids){
   const dx=Math.max(s.x-x,x-s.x-s.w,0),dy=Math.max(s.y-y,y-s.y-s.d,0);
   if(dx*dx+dy*dy<(w/2-.001)**2)assert.fail([index,x,y,s.uid||s.material].join(' '));
  }
 });
});
test('walking radius traverses each authored centreline, all bridge decks and both sides of stairs',()=>{
 sample([...walks,...roads],(x,y,w,i)=>{
  if(Math.min(x,y,252-x,252-y)<.45)return;
  assert(!blocked(city,x,y),[i,x,y].join(' '));
 });
 for(const b of bridges)for(let k=-100;k<=100;k++)assert(!blocked(city,b.x,riverY(b.x)+k/10),b.name);
 for(const s of stairs)for(const layer of ['street','platform'])assert(!blocked(city,s.x,s.y,.45,layer),s.name);
});
test('all doors permit a continuous traversal, including the two vaults after unlock',()=>{
 for(const gate of city.gates)assert(blocked(city,gate.handle.x,gate.y));
 const unlocked={...city,gates:[]};
 for(const b of city.rooms){
  const x=b.x+b.w/2,y=b.y+b.d;
  const paths=[[1,[[x,y+1],[x,y-.7]]]];
  if(b.interior||sidePassage(b)){
   const z=b.y+(b.interior?b.d*.42+1.5:b.d-b.recess+2.85);
   paths.push([1,[[b.x+b.w+1,z],[b.x+b.w-.65,z]]]);
  }
  sample(paths,(u,v)=>assert(!blocked(unlocked,u,v),[b.uid,u,v].join(' ')));
  for(const [,[a,z]] of paths)assert(lineClear(unlocked,{x:a[0],y:a[1]},{x:z[0],y:z[1]}));
 }
});
test('port service lanes cross rails at recessed panels only',()=>{
 const found=new Set();
 sample(roads,(x,y)=>{
  for(const [a,b,z] of sidings){
   if(x<a||x>b||Math.abs(y-z)>.3)continue;
   const gate=crossings.find(([center,w])=>Math.abs(center-x)<w/2);
   assert(gate,[x,y].join(','));found.add(gate);
  }
 });
 assert.equal(found.size,crossings.length);
});
