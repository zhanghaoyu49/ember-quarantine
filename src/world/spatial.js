// Expand each solid by the maximum walking radius once, avoiding allocations on ray steps.
export function collisionIndex(solids,cell=8,pad=1){
 const buckets=new Map(),key=(x,y)=>x+','+y;
 for(const b of solids)for(let y=Math.floor((b.y-pad)/cell);y<=Math.floor((b.y+b.d+pad)/cell);y++)
  for(let x=Math.floor((b.x-pad)/cell);x<=Math.floor((b.x+b.w+pad)/cell);x++){
   const k=key(x,y);if(!buckets.has(k))buckets.set(k,[]);buckets.get(k).push(b);
  }
 const empty=[];return (x,y,r)=>r>pad?solids:buckets.get(key(Math.floor(x/cell),Math.floor(y/cell)))||empty;
}

// Scene nodes are disposable. Their authoritative raid records live in the simulation.
export class CityStream{
 constructor(records,build,release,size=42){
  this.cells=new Map();this.active=new Map();this.build=build;this.release=release;this.size=size;
  for(const r of records){
   const x=Math.floor((r.x+(r.w||0)/2)/size),y=Math.floor((r.y+(r.d||0)/2)/size),key=x+','+y;
   if(!this.cells.has(key))this.cells.set(key,{x,y,records:[]});this.cells.get(key).records.push(r);
  }
 }
 update(p,radius=40){
  for(const [key,cell] of this.cells){
   const s=this.size,dx=Math.max(cell.x*s-p.x,p.x-(cell.x+1)*s,0),dy=Math.max(cell.y*s-p.y,p.y-(cell.y+1)*s,0),distance=Math.hypot(dx,dy);
   if(distance<radius&&!this.active.has(key))this.active.set(key,this.build(cell.records));
   if(distance>radius+14&&this.active.has(key)){this.release(this.active.get(key));this.active.delete(key);}
  }
 }
}
