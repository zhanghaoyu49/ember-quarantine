import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';

// Include the half-width of each object measured perpendicular to each road span.
// Cordon gates and defensive barriers deliberately span the inspection lane.
async function survey(root){
 const load=path=>import(pathToFileURL(resolve(root,'src',path+'.js')));
 const {createCity}=await load('game/city'),{COVER_SIZES}=await load('game/layout'),{roads}=await load('world/geography');
 const city=createCity(),counts={},roadsideIntrusions=[];
 for(const p of city.props){
  counts[p.kind]=(counts[p.kind]||0)+1;
  if(!['car','truck','bus','marketstall','container','lamp','tree','crane'].includes(p.kind))continue;
  const [w,d]=COVER_SIZES[p.kind]||[.1,.1];let clearance=Infinity;
  for(const [width,line] of roads)for(let i=1;i<line.length;i++){
   const [x,y]=line[i-1],[u,v]=line[i],dx=u-x,dy=v-y,len=Math.hypot(dx,dy);
   const t=Math.min(1,Math.max(0,((p.x-x)*dx+(p.y-y)*dy)/(len*len)));
   const halfExtent=(Math.abs(dy/len)*w+Math.abs(dx/len)*d)/2;
   clearance=Math.min(clearance,Math.hypot(p.x-x-dx*t,p.y-y-dy*t)-width/2-halfExtent);
  }
  if(clearance<-.05)roadsideIntrusions.push([p.kind,p.x,p.y,+clearance.toFixed(2)]);
 }
 const hall=city.rooms.find(b=>b.interior==='hall');
 const hallCount=city.fixtures.filter(f=>hall&&f.x>=hall.x&&f.y>=hall.y&&f.x<hall.x+hall.w&&f.y<hall.y+hall.d).length;
 return {hallCount,counts,covers:city.covers.length,fixtures:city.fixtures.length,buildings:city.buildings.length,roadsideIntrusions};
}
if(!process.env.BASELINE_ROOT)throw Error('Set BASELINE_ROOT to the unmodified worktree');
const before=await survey(process.env.BASELINE_ROOT),after=await survey(process.cwd());
assert.equal(after.covers,before.covers);// Only the declared station refit may change the fixture count.
assert.equal(after.fixtures-after.hallCount,before.fixtures-before.hallCount);
if(after.hallCount!==before.hallCount)assert.deepEqual([before.hallCount,after.hallCount],[23,34]);
assert.equal(after.roadsideIntrusions.length,0);
writeFileSync(process.env.FOOTPRINT_REPORT||'docs/environment/footprints.json',JSON.stringify({before,after},null,2)+'\n');
