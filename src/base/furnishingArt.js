import {Batch,mat} from '../game/art.js';
import {finish} from '../world/finishes.js';
import {sockets} from './construction.js';
const steel=mat(0x617775,.4,.42),cloth=mat(0x929880),wood=finish('wood'),dark=mat(0x2c3838),lit=mat(0xf2bc77,.36,.1,1);
export function furniture(pad,f){
 const a=new Batch(),b=(...v)=>a.box(...v),legs=(h,w=.65,d=.41)=>{for(const x of [-w,w])for(const z of [-d,d])b(x,0,z,.08,h,.08,steel);};
 switch(f.type){
 case 'rack':b(0,0,0,1.62,1.55,.15,wood);for(const y of [.53,1.05]){b(0,y,.14,1.32,.11,.16,steel);b(-.48,y-.08,.17,.4,.18,.14,dark);b(.09,y-.16,.16,.14,.2,.12,dark);}break;
 case 'case':legs(1.4);b(0,.4,0,1.5,.09,.9,wood);b(0,1.45,0,1.5,.09,.9,steel);b(0,.51,-.43,1.4,.9,.08,dark);if(f.item){a.cylinder(0,.5,0,.33,.13,steel);const type=f.item.type;
    if(type==='jade')a.sphere(0,.63,0,.34,.52,.16,mat(0x64a787,.24,.1));
    else if(type==='coin'||type==='watch')a.cylinder(0,.63,0,.23,.085,lit);
    else if(type==='map')b(0,.64,0,.55,.035,.38,cloth);
    else if(type==='seal'){b(0,.63,0,.36,.2,.3,lit);a.sphere(0,.82,0,.18,.14,.14,lit);}
    else a.sphere(0,.63,0,.35,.48,.32,type==='core'?steel:lit);}break;
 case 'shelves':legs(1.75);for(const y of [.12,.82,1.52]){b(0,y,0,1.5,.09,.91,wood);b(-.32,y+.09,0,.61,.29,.63,cloth);}break;
 case 'cot':legs(.46);b(0,.43,0,1.65,.18,.91,cloth);b(-.53,.61,0,.4,.13,.7,wood);break;
 case 'table':legs(.94);b(0,.94,0,1.6,.11,1.02,wood);b(.45,1.05,.1,.42,.22,.35,steel);break;
 case 'chair':legs(.52,.29,.28);b(0,.49,0,.72,.13,.74,cloth);b(0,.58,-.29,.72,.57,.12,cloth);break;
 case 'radio':b(0,0,0,1.22,.78,.69,wood);b(0,.78,0,.87,.48,.44,dark);for(let i=0;i<6;i++)b(-.33+i*.11,.87,.23,.052,.19,.018,steel);b(.31,1.25,0,.026,.49,.026,steel);break;
 case 'lamp':a.cylinder(0,0,0,.41,.1,steel);a.cylinder(0,.1,0,.045,1.65,steel);a.sphere(0,1.75,0,.65,.34,.65,lit);break;
 case 'locker':b(0,0,0,1.04,1.73,.73,steel);for(const x of [-.23,.23]){b(x,.12,.38,.44,1.48,.04,cloth);b(x+.12,.78,.415,.045,.19,.03,dark);}break;
 case 'plants':for(const x of [-.44,.38]){a.cylinder(x,0,0,.29,.39,wood);for(let i=0;i<5;i++)a.sphere(x+.13*Math.cos(i*1.5),.32+i*.055,.13*Math.sin(i*1.5),.26,.38,.21,mat(0x607f56));}break;
 case 'heater':b(0,0,0,1.16,.83,.63,dark);for(let i=0;i<5;i++)b(-.42+i*.2,.16,.33,.07,.52,.035,lit);break;
 case 'cart':legs(.97);for(const y of [.24,.91])b(0,y,0,1.4,.08,.96,steel);for(const x of [-.43,.2])a.cylinder(x,1,0,.17,.33,cloth);break;
 }
 const obj=a.finish();obj.position.set(sockets[pad].x,.035,sockets[pad].y);obj.rotation.y=f.angle*Math.PI/2;return obj;
}
