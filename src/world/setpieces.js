import {Batch,mat,label} from '../game/art.js';
import {legs} from './yard.js';
export function freightHall(){
 const a=new Batch(),iron=mat(0x465962,.48,.48),paint=mat(0xb7834e,.56,.28),stripe=mat(0xd7ac65),light=mat(0xf2c17e,.5,.15,1.3);
 for(const l of legs){
  a.box(l.x+.425,.03,l.y+.425,l.w,5.5,l.d,iron);
  for(let h=.3;h<2;h+=.5)a.box(l.x+.425,h,l.y+.425,.88,.18,.88,stripe);
 }
 for(const x of [218.42,232.42]){
  a.box(x,5.45,20.9,.7,.72,18.8,paint);
  for(let y=13;y<30;y+=2)a.box(x+.38,5.55,y,.08,.24,1.2,iron);
 }
 a.box(225.42,5.84,14.45,15,.67,.85,paint);a.box(226,5.25,14.45,1.55,.65,1.3,iron);
 a.cylinder(226,3.42,14.45,.045,1.85,iron);a.box(226,3.31,14.45,.49,.25,.3,paint);
 for(let x=219;x<233;x+=1.1)a.box(x,.07,30.1,.7,.025,.16,stripe);
 for(const x of [218.4,232.4])a.box(x,4.9,12.85,.44,.24,.18,light);
 const group=a.finish(),tag=label('北港吊装场 · 03','#ecc597');tag.position.set(225,6.8,14);tag.scale.set(4,.7,1);group.add(tag);return group;
}
