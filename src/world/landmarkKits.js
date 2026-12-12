import {liftTruck} from './portKit.js';
import {stalls} from './marketFrontage.js';
import {yardKits} from './yardFixtures.js';
import {Batch,mat,label} from '../game/art.js';
import {finish} from './finishes.js';
import {bridges,riverY} from './geography.js';
const lit=mat(0xffc478,.35,.1,1.65),cool=mat(0x8bdcce,.38,.08,1.35),dark=mat(0x31434b),amber=mat(0xc59654),red=mat(0xb66354);
function plate(g,t,x,y,z,w=3.3){const p=label(t,'#e8d3a4');p.position.set(x,y,z);p.scale.set(w,.56,1);p.material.depthTest=true;g.add(p);}
export function marketStand(o){
 const a=new Batch(),variant=Math.abs(Math.round(o.x+o.y))%3,w=1.82,d=1.38;
 const tint=[mat(0xad7453),mat(0x578987),mat(0xad965b)][variant];
 a.box(0,.08,0,w*.91,.72,d*.74,finish('brick'));a.box(0,.8,0,w,.12,d,finish('steel'));
 for(const x of [-.77,.77])a.cylinder(x,.1,-.42,.055,2.13,dark);
 for(let k=0;k<7;k++){const x=(k-3)*.29;a.box(x,2.15,0,.3,.13,d+.35,k%3?tint:finish('canvas'));a.box(x,1.95,.81,.3,.23,.08,k%3?tint:finish('canvas'));}
 // Match the fixture to its pool of light on the baked market paving.
 const warm=['cloth','lantern','news'].some(k=>stalls[k][0]===o.x&&stalls[k][1]===o.y);
 a.box(0,1.88,.8,1.16,.085,.096,warm?lit:cool);
 for(let n=0;n<10;n++){
  const x=n%5*.29-.59,z=Math.floor(n/5)*.4-.2;
  if(variant===0)a.sphere(x,.92,z,.26,.23,.23,n%2?amber:red);
  if(variant===1)a.cylinder(x,.92,z,.09,.3+(n%3)*.08,finish('glass'));
  if(variant===2)a.box(x,.92,z,.21,.13,.29,n%2?finish('plastic'):amber);
 }const g=a.finish();g.position.set(o.x,0,o.y);return g;
}
export function buildingTrim(b){
 const a=new Batch(),{w,d,h}=b;let title='',tx=w*.5,ty=2.4,tz=d-.48;
 if(b.uid==='medical-emergency'){
  for(let x=1.5;x<w-1;x+=2.1){a.box(x,1.22,.32,2.08,.87,.12,finish('tile'));a.box(x,2.17,.32,2.08,.07,.14,cool);}
  a.box(w*.5,1.8,.4,1.24,.25,.18,lit);a.box(w*.5,1.33,.4,.26,1.2,.18,lit);
  title='急诊留观 / 护士台';tz=1;ty=2.9;
 }else if(b.uid==='metro-concourse'){
  for(let x=1;x<w-1;x+=4){
   a.box(x,h*.61,.48,3.65,h*.35,.13,finish('glass'));a.box(x,h*.61,.56,.12,h*.38,.14,dark);
   a.box(x,2.3,.59,2.4,.1,.21,lit);
  }
  for(const u of [.28,.7]){
   const x=w*u,z=d*.65;
   a.box(x,3.05,z,4.4,.82,.22,dark);a.box(x,3.02,z,4.42,.09,.25,amber);
   for(const side of [-1,1])a.box(x+side*1.73,3.87,z,.055,2.35,.055,dark);
   for(let row=0;row<3;row++)for(let col=0;col<12;col++)if((row+col)%3)a.box(x-1.8+col*.29,3.25+row*.14,z+.13,.17,.055,.03,row===0?lit:cool);
  }title='中央站   02  /  换乘';tz=2;
 }else if(b.uid==='freight-bonded'){
  for(let x=1;x<w-1;x+=4){a.box(x,1.8,.43,3.92,1.3,.12,finish('steel'));a.box(x,3.3,.48,2.4,.12,.18,lit);}
  title='保税库   B—03';tz=1.1;
 }else if(b.uid==='market-inn'||b.uid==='market-cinema'){
  const cinema=b.uid.endsWith('cinema');a.box(w-.9,2.1,d-.22,1.15,3.1,.23,finish('steel'));
  for(let j=0;j<5;j++)a.box(w-.9,2.3+j*.6,d-.02,.73,.1,.12,cinema?lit:cool);
  title=cinema?'旧城戏院 · 停映':'夜航旅店 · 接待';tx=w*.55;
 }else if(b.region==='homes'){
  for(let x=1.4;x<w-1;x+=4.6){a.box(x,1.56,d+.1,.84,.51,.34,finish('concrete'));a.box(x,1.66,d+.29,.58,.23,.03,dark);}
  a.cylinder(.33,.07,d+.09,.075,h*.91,finish('steel'));
 }else if(b.style==='tent'){
  for(let z=.2;z<d;z+=2)a.box(w/2,.64,z,w+.08,.13,.12,finish('canvas'));
 }
 const g=a.finish();if(title)plate(g,title,tx,ty,tz);
 g.traverse(n=>{n.userData.keepVisible=true;});return g;
}
// Ground equipment dimensions are also used by the collision builder.
export function streetKits(){
 const a=new Batch();
 for(const [kind,x,z,w,d] of yardKits){
  if(kind==='garden'){
   a.box(x,0,z,w,.36,d,finish('brick'));a.box(x,.36,z,w-.23,.08,d-.2,dark);
   for(let i=0;i<8;i++)a.sphere(x+(i%4-1.5)*w*.18,.44,z+(i<4?-.22:.22),.54,.51+i%3*.11,.51,mat(i%2?0x708350:0x526b59));
  }else if(kind==='generator'||kind==='workbench'){
   a.box(x,.08,z,w,1.03,d,finish('steel'));a.box(x,1.11,z,w+.05,.1,d+.04,amber);
   for(let n=0;n<8;n++)a.box(x+(n-3.5)*.18,.35,z+d/2,.09,.45,.07,dark);
   a.cylinder(x-w*.34,1.21,z,.1,.54,dark);
  }else if(kind==='forklift'){
   liftTruck(a,x,z,w,d);
  }else if(kind==='wash'){
   for(const k of [-.31,.31])a.cylinder(x+k,0,z,.32,1.52,finish('plastic'));
   a.box(x,1.54,z,w,.13,.3,cool);
  }else{a.box(x,0,z,w,kind==='bench'?.55:1.11,d,finish('concrete'));a.box(x,kind==='bench'?.55:1.11,z,w,.1,d,kind==='bench'?amber:finish('brick'));}
 }
 // Strings hang from the existing market awnings above head height.
 for(const [from,to] of [['tea','cloth'],['scale','cloth'],['provisions','repair']]){
  const [x0,z0]=stalls[from],[x1,z1]=stalls[to],dx=x1-x0,dz=z1-z0;
  // The cable connects actual awning corners. Short spans need no freestanding poles.
  const length=Math.hypot(dx,dz),angle=-Math.atan2(dz,dx),zOffset=-.42;
  a.box((x0+x1)/2,2.25,(z0+z1)/2+zOffset,length,.032,.035,dark,angle);
  for(const t of [.25,.75]){
   const x=x0+dx*t,z=z0+dz*t+zOffset;
   a.box(x,2.12,z,.035,.13,.035,dark);a.sphere(x,1.98,z,.15,.14,.15,lit);
  }
 }
 for(const [i,b] of bridges.entries()){
  const y=riverY(b.x);
  for(const side of [-1,1])for(const dz of [-8,8]){
   const x=b.x+side*b.width/2,z=y+dz,h=[1.9,3.8,5][i];
   a.box(x,.06,z,.37,h,.35,i===0?finish('brick'):finish('steel'));a.box(x,h,z,.5,.25,.51,i===2?red:lit);
   if(i===2){a.box(b.x,h-.35,z,b.width,.35,.32,amber);for(let n=0;n<4;n++)a.box(x,1+n*.7,z,.4,.15,.39,amber);}
  }
 }
 const g=a.finish();plate(g,'西湾  /  救护渡口',31,2.25,144);plate(g,'中央站  ↑',105,3.2,127);plate(g,'北港起重线  03',194,4.65,riverY(194)+8);return g;
}
