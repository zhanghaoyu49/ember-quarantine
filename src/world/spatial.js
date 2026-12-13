// Expand each solid by the maximum walking radius once, avoiding allocations on ray steps.
export function collisionIndex(solids,cell=8,pad=1){
 const buckets=new Map(),key=(x,y)=>x+','+y;
 for(const b of solids)for(let y=Math.floor((b.y-pad)/cell);y<=Math.floor((b.y+b.d+pad)/cell);y++)
  for(let x=Math.floor((b.x-pad)/cell);x<=Math.floor((b.x+b.w+pad)/cell);x++){
   const k=key(x,y);if(!buckets.has(k))buckets.set(k,[]);buckets.get(k).push(b);
  }
 const empty=[];const point=(x,y,r)=>r>pad?solids:buckets.get(key(Math.floor(x/cell),Math.floor(y/cell)))||empty;
 point.range=(a,b)=>{
  const result=new Set();
  for(let y=Math.floor(Math.min(a.y,b.y)/cell);y<=Math.floor(Math.max(a.y,b.y)/cell);y++)
   for(let x=Math.floor(Math.min(a.x,b.x)/cell);x<=Math.floor(Math.max(a.x,b.x)/cell);x++)
    for(const rect of buckets.get(key(x,y))||empty)result.add(rect);
  return result;
 };
 return point;
}

// Scene nodes are disposable. Their authoritative raid records live in the simulation.
export class CityStream{
 constructor(records,build,release,size=42){
  this.cells=new Map();this.active=new Map();this.build=build;this.release=release;this.size=size;
  for(const r of records){
   const x=Math.floor((r.x+(r.w||0)/2)/size),y=Math.floor((r.y+(r.d||0)/2)/size);
   // A detailed building is a whole frame's build job. Props can still batch by cell.
   const key=r.uid?'building:'+r.uid:r.portArea?'port:'+r.id:x+','+y;
   if(!this.cells.has(key))this.cells.set(key,{left:Infinity,top:Infinity,right:-Infinity,bottom:-Infinity,records:[]});const cell=this.cells.get(key),margin=r.uid?1.5:3;
   cell.left=Math.min(cell.left,r.x-margin);cell.top=Math.min(cell.top,r.y-margin);
   cell.right=Math.max(cell.right,r.x+(r.w||0)+margin);cell.bottom=Math.max(cell.bottom,r.y+(r.d||0)+margin);
   cell.records.push(r);
  }
 }
 update(p,radius=40,budget=Infinity){
  const pending=[];
  for(const [key,cell] of this.cells){
   const dx=Math.max(cell.left-p.x,p.x-cell.right,0),dy=Math.max(cell.top-p.y,p.y-cell.bottom,0),distance=Math.hypot(dx,dy);
   if(distance<radius&&!this.active.has(key))pending.push({key,cell,distance});
   if(distance>radius+14&&this.active.has(key)){this.release(this.active.get(key));this.active.delete(key);}
  }
  pending.sort((a,b)=>a.distance-b.distance);
  for(const {key,cell} of pending.slice(0,budget))this.active.set(key,this.build(cell.records));
  return Math.min(budget,pending.length);
 }
}
