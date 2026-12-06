// The vault lock and its scene gate refer to the same raid-owned container.
export function vaultGates(city){
 return city.boxes.filter(box=>box.key&&box.room).map(box=>{
  const b=city.buildings.find(o=>o.uid===box.room);
  return {box,x:b.x,y:b.y+b.d-.28,w:b.w,d:.28,handle:{x:b.x+b.w/2,y:b.y+b.d+.9}};
 });
}
export function lockedAt(city,x,y,r){
 return city.gates?.some(g=>g.box.key&&x>g.x-r&&x<g.x+g.w+r&&y>g.y-r&&y<g.y+g.d+r);
}
export function sidePassage(b){return b.recess&&['homes','market','medical'].includes(b.region);}
export function sideWalls(b){
 const z=b.y+b.d-b.recess,sz=b.recess;
 const walls=[{x:b.x,y:z,w:.2,d:sz}];
 if(sidePassage(b))walls.push({x:b.x+b.w-.2,y:z,w:.2,d:1.5},{x:b.x+b.w-.2,y:z+4.2,w:.2,d:sz-4.2});
 else walls.push({x:b.x+b.w-.2,y:z,w:.2,d:sz});
 if(b.uid==='market-grocer'||b.uid==='homes-garage'){
  walls.push({x:b.x+b.w*.66,y:z,w:.2,d:sz*.49});
 }
 if(b.region==='medical'){
  walls.push({x:b.x+b.w*.35,y:z,w:.18,d:2.7},{x:b.x+b.w*.69,y:z+3.65,w:b.w*.26,d:.18});
 }
 return walls;
}

// Full-depth buildings use the same metres for rendered walls and collision.
// Two breaks in the perimeter stay open between the street and the central aisle.
export function interiorWalls(b){
 const {x,y,w,d}=b,t=.35;
 const walls=[];
 const wall=(dx,dy,width,depth)=>walls.push({x:x+dx,y:y+dy,w:width,d:depth});
 wall(0,0,w,t);wall(0,0,t,d);wall(w-t,0,t,d*.42);wall(w-t,d*.42+3,t,d*.58-3);
 wall(0,d-t,w*.5-2,t);wall(w*.5+2,d-t,w*.5-2,t);
 if(b.interior==='lobby'){wall(w*.35,0,t,d*.46);wall(w*.72,0,t,d*.34);}
 if(b.interior==='shed'){wall(w*.27,0,t,4.1);wall(0,d*.4,6,t);}
 if(b.interior==='hall'){wall(w*.21,0,t,3.8);wall(w*.73,0,t,4.2);}
 if(b.interior==='ward'){
  for(const u of [.31,.66]){wall(w*u,0,t,d*.34);wall(w*u,d*.68,t,d*.32);}
  wall(0,d*.43,w*.21,t);wall(w*.73,d*.6,w*.27,t);
 }
 return walls;
}
