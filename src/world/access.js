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
 if(sidePassage(b)){
  walls.push({x:b.x+b.w-.2,y:z,w:.2,d:1.5});
  if(sz>4.2)walls.push({x:b.x+b.w-.2,y:z+4.2,w:.2,d:sz-4.2});
 }
 else walls.push({x:b.x+b.w-.2,y:z,w:.2,d:sz});
 if(b.uid==='market-grocer'||b.uid==='homes-garage'){
  walls.push({x:b.x+b.w*.66,y:z,w:.2,d:sz*.49});
 }
 if(b.uid==='medical-isolation'){
  walls.push({x:b.x+3.57,y:z,w:.18,d:3.27},{x:b.x+6.9,y:z+4.28,w:2.9,d:.18});
 }else if(b.uid==='medical-lab'){
  walls.push({x:b.x+6,y:z,w:.2,d:3.05},{x:b.x+12,y:z+4.32,w:5.8,d:.2});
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
 if(b.interior==='hall'){
  wall(9.45,0,t,5.8);wall(0,5.45,4.45,t);wall(7.6,5.45,1.85,t);
  wall(33.62,0,t,5.35);wall(33.97,5,4.1,t);wall(41.3,5,3.7,t);
  wall(0,19.06,7.32,t);wall(38.56,22.3,6.44,t);
 }
 if(b.interior==='ward'){
  wall(7.13,0,t,5.8);wall(15.18,0,t,6.52);
  wall(0,7.31,4.83,t);wall(17.3,6.18,5.7,t);
  wall(7.13,12.48,t,4.52);wall(15.18,11.56,t,5.44);
  wall(18.72,10.63,4.28,t);
 }
 return walls;
}
