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
import {setFurnishing,removeFurnishing,exhibit,sockets} from '../src/base/construction.js';
import {readSave} from '../src/raid/save.js';
import {instance} from '../src/raid/items.js';
test('old inventory and levels survive furnishing placement, rotation and locked exhibit return',()=>{
 const s=readSave({getItem:()=>null}),old=s.cash,item=instance('jade',1,{locked:true});s.stock.push(item);
 setFurnishing(s,0,'case',1);exhibit(s,0,item.id);assert(!s.stock.includes(item));assert.throws(()=>exhibit(s,0,item.id));
 setFurnishing(s,0,'case',3);assert.equal(s.furnishings[0].item.id,item.id);
 removeFurnishing(s,0);assert.equal(s.stock.filter(i=>i.id===item.id&&i.locked).length,1);assert.equal(s.cash,old);
 for(const pad of sockets)assert(bays.every(b=>Math.hypot(b.x-pad.x,b.y-pad.y)>3));
});
