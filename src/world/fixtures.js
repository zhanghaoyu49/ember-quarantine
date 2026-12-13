import {stationFixtures} from './stationPlan.js';
// Local footprint, height and gameplay role of each floor-mounted asset.
const catalog={
 ticket:[1.06,.94,2.05,'cover'],pier:[.86,.86,2.55,'cover'],seatBank:[2.82,.84,1.1,'obstacle'],queue:[.12,2.16,.9,'obstacle'],
 cart:[1.02,.63,.98,'obstacle'],waste:[.65,.62,.94,'obstacle'],pump:[1.72,.68,1.5,'cover'],
 bed:[1.16,2.32,.83,'obstacle'],screen:[1.8,.15,1.5,'cover'],bench:[2.8,.65,1,'obstacle'],
 turnstile:[.48,2.15,1.25,'cover'],rack:[3.1,1.45,1.85,'cover'],counter:[2.4,.95,1.3,'cover'],
 sofa:[2,.94,1.03,'obstacle'],locker:[.85,.75,1.85,'cover'],strip:[2.1,.16,.02,'decor']
};
export function fixtures(b){
 const out=[],add=(kind,u,v,state)=>{const [w,d,h,role]=catalog[kind];out.push({kind,w,d,h,role,state,x:b.x+u-w/2,y:b.y+v-d/2,material:'metal'});};
 const {w,d}=b;
 if(b.interior==='ward'){
  // Twin observation berths NW, screened isolation NE. Keep the N-S spine
  // and the cross-transfer route from the east door free of furniture.
  add('bed',2.25,2.57,'prepared');add('bed',5.12,2.57,'turned');
  add('screen',4.99,4.46);add('bed',18.66,3.15,'isolation');
  add('screen',18.42,5.18);add('locker',21.71,1.41);
  add('counter',11.5,2.12,'nurse');add('pump',14.02,1.04);
  add('cart',9.15,3.1);add('counter',7.97,11.22,'triage');
  add('bench',3.15,15.6);add('locker',1.2,10.5);
  add('bed',20.68,12.78,'turned');add('waste',21.94,15.84);
 }else if(b.interior==='hall'){
  stationFixtures(add);
 }else if(b.interior==='shed'){
  for(const z of [2,6,d-3])for(let x=4;x<w-4;x+=6)if(Math.abs(x-w/2)>3)add('rack',x,z);
 }else if(b.interior==='lobby'){
  for(const x of [3,w-3])add('sofa',x,d*.45);
  add('counter',w*.68,1.4);
 }else if(b.recess){
  const z=d-b.recess;
  const kind=({'medical-lab':'counter','medical-isolation':'bed','medical-ambulance':'cart','homes-bakery':'counter','homes-workshop':'counter'})[b.uid];
  add(kind??(b.region==='homes'?'sofa':b.region==='market'?'counter':'locker'),w*.23,z+Math.min(2,b.recess*.45));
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
