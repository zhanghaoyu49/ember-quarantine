// Geometry in metres inside the yardFixtures rectangles. The GLB bicycles
// attach to the rack rather than claiming another square of ground.
import {Batch,mat} from '../game/art.js';
import {ink,rim,steel,gold,warm,rail} from './frontageParts.js';
import {finish} from './finishes.js';
import {jade,white} from './neighbourhoodParts.js';

const red=mat(0x994f36),wood=mat(0x9a6f4e),leaf=mat(0x52684a),light=mat(0x869353);
export function courtyardAsset(o){
 const a=new Batch(),{kind,w,d}=o;
 const ends=(w-.13)/2;
 if(kind==='planter'||kind==='fruit'){
  a.box(0,.04,0,w,.42,d,finish('brick'));
  a.box(0,.46,0,w-.19,.06,d-.19,ink);
  for(let i=0;i<8;i++)a.sphere((i%4-1.5)*w*.21,.51,i<4?-.28:.28,w*.23,.67+(i%3)*.14,d*.46,i%3?leaf:light);
  if(kind==='fruit'){
   a.cylinder(0,.5,0,.16,1.93,wood);
   for(let i=0;i<6;i++)a.sphere(Math.sin(i*1.7)*.61,1.9+.19*(i%3),Math.cos(i*1.7)*.48,1.44,1.21,1.32,i%2?leaf:light);
  }
 }else if(kind==='cycle'){
  a.box(0,.06,-.21,w,.16,.22,steel);
  for(const x of [-ends,ends])a.box(x,.08,-.21,.09,.89,.11,ink);
  a.box(0,.91,-.21,w,.086,.11,steel);
 }else if(kind==='screening'){
  a.box(0,.07,0,w,1.06,d,jade);a.box(0,1.13,0,w,.09,d,rim);
  for(const x of [-ends,ends])a.box(x,.01,-.38,.12,2.65,.13,ink);
  a.box(0,2.56,0,w,.19,d+.14,finish('canvas'));a.box(0,2.46,.49,w*.75,.08,.09,white);
 }else if(kind==='laundry'){
  for(const x of [-ends,ends])a.cylinder(x,.07,0,.053,2.19,steel);
  a.box(0,2.11,0,w,.042,.049,rim);
  for(let j=0;j<4;j++)a.box((j-1.5)*.68,1.16+j%2*.37,0,.57,.98-j%2*.37,.091,[rim,wood,jade,rim][j]);
 }else if(kind==='seats'){
  for(let j=0;j<4;j++)a.box(0,.52,(j-1.5)*.148,w,.105,.138,wood);
  for(const x of [-w*.36,w*.36])a.box(x,.06,0,.12,.48,d*.88,ink);
  a.box(0,.61,-d*.425,w,.45,.099,wood);
 }else if(kind==='fence'){
  for(const x of [-ends,0,ends])a.box(x,.02,0,.101,1.95,.116,ink);
  for(const y of [.26,1.11,1.82])a.box(0,y,0,w,.105,.13,rim);
  for(let x=-ends;x<ends;x+=.27)a.box(x,.24,0,.039,1.53,.06,steel);
  a.box(0,.79,.073,1.37,.49,.063,red);
 }else if(kind==='steps'){
  for(let i=0;i<11;i++){
   a.box(-w/2+(i+.5)*w/11,0,0,w/11,.23+i*.19,d,steel);
   a.box(-w/2+(i+.5)*w/11,.23+i*.19,0,w/11,.046,d,rim);
  }
  a.box(1.28,2.17,.54,1.09,.081,.87,steel);
  rail(a,1.28,2.27,-.61,1.05);
 }else if(kind==='gardenWall'){
  a.box(0,.05,0,w,1.33,d,finish('brick'));a.box(0,1.38,0,w,.13,d+.09,steel);
  for(const x of [-ends,ends])a.box(x,1.51,0,.185,.21,.2,warm);
 }else{
  for(const s of [-1,1]){
   a.box(s*w*.25,.12,0,w*.45,1.03,d-.06,s===1?steel:jade);
   a.box(s*w*.25,1.15,0,w*.48,.12,d,kind==='clinicalBins'?gold:ink);
   a.box(s*w*.25,.73,d*.49,.49,.2,.04,rim);
   for(const u of [-.31,.31])a.box(s*w*.25+u,.03,0,.13,.16,.43,ink);
  }
 }
 const g=a.finish();g.position.set(o.x,0,o.y);return g;
}
