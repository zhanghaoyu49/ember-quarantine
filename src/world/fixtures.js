// Local footprint, height and gameplay role of each floor-mounted asset.
const catalog={
 bed:[1.16,2.32,.83,'obstacle'],screen:[1.8,.15,1.5,'cover'],bench:[2.8,.65,1,'obstacle'],
 turnstile:[.48,2.15,1.25,'cover'],rack:[3.1,1.45,1.85,'cover'],counter:[2.4,.95,1.3,'cover'],
 sofa:[2,.94,1.03,'obstacle'],locker:[.85,.75,1.85,'cover'],strip:[2.1,.16,.02,'decor']
};
export function fixtures(b){
 const out=[],add=(kind,u,v)=>{const [w,d,h,role]=catalog[kind];out.push({kind,w,d,h,role,x:b.x+u-w/2,y:b.y+v-d/2,material:'metal'});};
 const {w,d}=b;
 if(b.interior==='ward'){
  for(const u of [.18,.48,.81])for(const v of [.22,.8]){add('bed',w*u,d*v);add('screen',w*u+.65,d*v+1.5);}
  add('counter',w*.5,d*.13);add('locker',w*.9,1);
 }else if(b.interior==='hall'){
  for(let x=3;x<w-2;x+=4)add('bench',x,d*.29);
  for(let x=6;x<w-5;x+=5)add('turnstile',x,d*.72);
  for(let x=5;x<w-3;x+=8)add('counter',x,2);
 }else if(b.interior==='shed'){
  for(const z of [2,6,d-3])for(let x=4;x<w-4;x+=6)if(Math.abs(x-w/2)>3)add('rack',x,z);
 }else if(b.interior==='lobby'){
  for(const x of [3,w-3])add('sofa',x,d*.45);
  add('counter',w*.68,1.4);
 }else if(b.recess){
  const z=d-b.recess;
  add(b.region==='medical'?'bed':b.region==='homes'?'sofa':b.region==='market'?'counter':'locker',w*.23,z+Math.min(2,b.recess*.45));
 }
 if(b.recess||b.interior)add('strip',w*.51,d-.55);
 return out;
}
export function insideRoom(b,x,y,pad=0){
 return x>=b.x+pad&&x<=b.x+b.w-pad&&y>=b.y+(b.interior?0:b.d-b.recess)+pad&&y<=b.y+b.d-pad;
}
export function roomAt(city,p){
 if(p.layer==='platform')return null;
 return city.roofIndex(p.x,p.y,0).find(b=>insideRoom(b,p.x,p.y));
}
