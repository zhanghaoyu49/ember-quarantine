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
export function lineEquipment(batch){
 const a=batch,body=mat(0x577b78,.56,.24),dark=mat(0x303d48),glass=mat(0x263e4e,.3,.3),rust=mat(0xa38160),light=mat(0xffa166,.5,.1,1.65);
 // The disused consist sits on a siding outside the walking corridor.
 for(const y of [81,89]){
  a.box(125.8,.38,y,2.25,2.15,7.7,body);a.box(125.8,2.54,y,2.35,.23,7.8,dark);
  for(let n=-3;n<=3;n++){a.box(124.66,1.45,y+n,.09,.68,.78,glass);a.box(126.95,1.45,y+n,.09,.68,.78,glass);}
  for(const dz of [-2.5,2.5])a.box(125.8,.06,y+dz,2,.37,.8,dark);
 }
 for(const y of [81,86,91]){
  a.box(123.5,.1,y,.48,2.85,.48,body);a.box(123.5,2.85,y,.64,.22,.64,rust);
  a.box(123.2,2.2,y,.15,.27,.3,light);
 }
 for(let z=52;z<98;z+=3)a.box(114.23,1.55,z,.07,.08,2.98,dark);
 for(let n=0;n<4;n++){a.box(98.6+n*1.22,.06,71.5,1.05,1.45,.8,body);a.box(98.6+n*1.22,.82,71.98,.78,.5,.12,glass);a.box(98.6+n*1.22,1.16,72.06,.42,.06,.05,light);}
 a.box(105,.08,76,2.4,.055,1.17,mat(0x4b7278,.16,.5));a.box(101,.1,79,1.45,.8,.68,rust);
}
