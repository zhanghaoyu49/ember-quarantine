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
 if(b.region==='medical'){
  walls.push({x:b.x+b.w*.35,y:z,w:.18,d:2.7},{x:b.x+b.w*.69,y:z+3.65,w:b.w*.26,d:.18});
 }
 return walls;
}
