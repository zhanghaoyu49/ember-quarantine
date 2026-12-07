import test from 'node:test';
import assert from 'node:assert/strict';
import {bays,walkable,stationAt} from '../src/base/layout.js';
test('every installation can be reached from the hub without crossing a fixed pad',()=>{
 const queue=[[16,12]],seen=new Set(),reached=new Set();
 for(let i=0;i<queue.length;i++){
  const [x,y]=queue[i],key=x+','+y;if(seen.has(key))continue;seen.add(key);
  const b=stationAt({x,y});if(b)reached.add(b.id);
  for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]])if(walkable(x+dx,y+dy)&&!seen.has([x+dx,y+dy].join(',')))queue.push([x+dx,y+dy]);
 }
 assert.equal(reached.size,bays.length);assert(!walkable(5,4));
});
