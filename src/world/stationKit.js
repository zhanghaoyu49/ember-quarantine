import * as T from 'three';
import {Batch,mat} from '../game/art.js';
import {finish} from './finishes.js';
import {interiorWalls} from './access.js';
import {fixtures} from './fixtures.js';
import {board,deck,cabinet,post,extinguisher,signal,enamel,silver,tube,go,rubber} from './transitParts.js';
import {ink,rim,steel,gold,warm,blower} from './frontageParts.js';
import {canopyFrame} from './neighbourhoodParts.js';
import {plaza} from './stationPlan.js';
const glass=mat(0x376271,.23,0,.09),aqua=mat(0x62888c,.31),seat=mat(0x986141);
function fit(a,b){
 for(const f of fixtures(b)){
  const x=f.x-b.x+f.w/2,z=f.y-b.y+f.d/2;
  switch(f.kind){
   case 'pier':
    post(a,x,z,.86,2.69);a.box(x,1.7,z+.39,.37,.48,.14,ink);
    a.box(x,1.84,z+.47,.28,.095,.04,rim);break;
   case 'turnstile':
    a.box(x,.075,z,.47,.25,2.14,ink);a.box(x,.32,z,.4,.79,2.04,silver);
    a.box(x,1.11,z,.49,.118,2.16,ink);a.box(x,1.23,z+.48,.26,.066,.34,enamel);
    a.box(x,1.24,z+.93,.41,.042,.13,x>28?signal:go);
    a.box(x,.79,z+.98,.23,.17,.142,ink);break;
   case 'seatBank':
    for(const u of [-1,1])a.box(x+u,.08,z,.107,.42,.71,steel);
    a.box(x,.405,z,2.78,.108,.24,ink);
    for(const dx of [-.945,0,.945]){
     a.box(x+dx,.512,z,.858,.13,.77,seat);
     a.box(x+dx,.621,z-.304,.858,.46,.14,enamel);
     a.box(x+dx,.99,z-.304,.858,.077,.15,rim);
    }break;
   case 'ticket':
    cabinet(a,x,z,1.03,.91,2);
    a.box(x,1.14,z+.54,.8,.64,.13,rubber);a.box(x,1.22,z+.619,.65,.49,.03,tube);
    a.box(x,.83,z+.55,.75,.16,.22,gold);a.box(x,1.98,z,1.05,.12,.94,enamel);break;
   case 'queue':
    for(const u of [-1,0,1])a.cylinder(x,.06,z+u,.059,.91,steel);
    a.box(x,.78,z,.08,.15,2.1,enamel);break;
   case 'counter':
    a.box(x,.1,z,2.32,1.04,.86,enamel);a.box(x,1.14,z,2.4,.17,.97,rim);
    a.box(x,1,z+.426,2.21,.061,.078,warm);a.box(x-.52,1.31,z,.74,.49,.19,ink);
    a.box(x-.52,1.398,z+.107,.6,.34,.02,aqua);
    board(a,f.state==='help'?3:f.state==='dispatch'?20:f.state==='office'?12:17,x,.413,z+.57,2.08);break;
   case 'locker':cabinet(a,x,z,f.w,f.d);break;
   case 'strip':a.box(x,.113,z,3.84,.025,.14,gold);break;
  }
 }
 // Public address and departure boards are tied to the column grid.
 for(const x of [11.9,33.1]){
  board(a,x<20?4:5,x,2.28,16.91,3.96);
  a.box(x,1.46,6.59,1.97,.76,.19,ink);
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)a.box(x+j*.53-.5,1.57+i*.19,6.71,.43,.062,.06,i?warm:tube);
 }
 board(a,2,6.4,2.08,21.7,4.17);
 board(a,1,22.5,1.56,.63,5.4);
 for(const x of [2,14,25,39])a.box(x,2.34,.45,3.2,.094,.19,tube);
 for(const x of [1.6,24.5,43.2])extinguisher(a,x,.45);
 // A marked equipment door in the sealed north wall.
 a.box(30.5,.07,.37,2.56,2.31,.07,ink);
 for(const dx of [-.57,.57])a.box(30.5+dx,.11,.418,1.09,2.21,.06,steel);
 board(a,21,30.5,1.56,.572,1.53);
}
function vault(a){
 // A segmented steel and glass barrel vault, lower plant galleries on either side.
 const y=x=>5.64+3.72*(1-((x-22.5)/10.8)**2);
 for(const x of [5.85,39.15]){
  a.box(x,2.57,14,11.7,2.75,28,finish('cement'));
  a.box(x,5.32,14,11.77,.21,28.5,finish('roof'));
  for(const z of [3,12,21]){
   a.box(x,5.53,z,6,.3,2.8,ink);
   for(const u of [-1.9,0,1.9])blower(a,x+u,5.83,z);
  }
  for(const s of [-1,1])a.box(x+s*4.45,5.53,14,.46,.48,27,rim);
 }
 for(let i=0;i<12;i++){
  const u=11.7+1.8*i,v=u+1.8,mid=(u+v)/2;
  const g=new T.BoxGeometry(1.812,.16,28.45).toNonIndexed();
  const p=g.attributes.position;
  for(let j=0;j<p.count;j++)p.setY(j,p.getY(j)+p.getX(j)*(y(v)-y(u))/1.8);
  g.computeVertexNormals();
  a.part(g,mid,(y(v)+y(u))/2-.5,14,1,1,1,i%4===0?aqua:glass);g.dispose();
  for(const z of [0,28]){
   a.box(mid,2.55,z,1.81,y(mid)-2.57,.2,glass);
   a.box(u,2.55,z+.1,.139,y(u)-2.55,.25,steel);
  }
  a.box(u,y(u)-.06,14,.16,.26,28.74,silver);
 }
 for(let z=0;z<29;z+=3.5){
  for(let i=0;i<12;i++){
   const u=11.7+i*1.8,x=u+.9;
   const b=new T.BoxGeometry(Math.hypot(1.8,y(u)-y(u+1.8))+.04,.155,.18).toNonIndexed();
   b.rotateZ(Math.atan2(y(u+1.8)-y(u),1.8));
   a.part(b,x,(y(u)+y(u+1.8))/2-.36,z,1,1,1,rim);b.dispose();
  }
 }
 for(let x=1.25;x<45;x+=2.5){
  a.box(x,2.61,28.04,2.4,2.5,.22,glass);
  a.box(x-1.2,2.55,28.18,.12,2.78,.26,silver);
  a.box(x,4.57,28.18,2.36,.081,.08,steel);
 }
 for(const x of [11.9,33.1])for(const z of [6.2,16.5,24.8])a.box(x,2.69,z,.69,3.24,.69,silver);
 a.box(22.5,5.11,28.18,45,.27,.46,ink);
 canopyFrame(a,22.5,3.13,28,19.74,3.65,enamel);
 for(let i=-3;i<=3;i++)a.box(22.5+i*2.73,3.37,29.78,2.47,.11,3.21,glass);
 for(let i=-3;i<=3;i++)a.box(22.5+i*2.73,3.48,29.78,.19,.063,3.3,silver);
 board(a,0,22.5,3.46,30.93,6.93);
 for(const x of [14,31])a.box(x,3.391,31.39,2.38,.08,.31,warm);
 a.box(45.48,2.94,13.26,1.61,.21,5.61,enamel);
}
export function stationBuilding(b){
 const root=new T.Group(),base=new Batch(),roof=new Batch();
 deck(base,false);fit(base,b);
 for(const [i,r] of interiorWalls(b).entries()){
  const near=i>=2,a=near?new Batch():base,x=r.x-b.x+r.w/2,z=r.y-b.y+r.d/2;
  a.box(x,.048,z,r.w,2.5,r.d,i===4||i===5?glass:silver);
  a.box(x,0,z,r.w+.014,.43,r.d+.012,steel);
  a.box(x,1.34,z,r.w+.031,.21,r.d+.033,enamel);
  a.box(x,2.54,z,r.w+.065,.072,r.d+.065,ink);
  if(i===4||i===5)for(let j=1;j<r.w;j+=2.41)a.box(x-r.w/2+j,.45,z,.112,2.12,.42,silver);
  if(near){const g=a.finish();g.userData.independentWall=true;root.add(g);}
 }
 for(const x of [20.41,24.59]){
  base.box(x,.09,27.92,.19,2.51,.49,steel);base.box(x,.2,28.18,.12,2.31,.08,warm);
 }
 for(let k=0;k<6;k++)for(const x of [16,29])base.box(x,.056,28.41+k*.264,2.56,.104-k*.014,.26,rim);
 base.box(22.5,.084,28.38,3.98,.034,.86,rim);
 vault(roof);
 const cap=roof.finish();cap.name='cutawayRoof';
 const lower=base.finish();lower.traverse(n=>n.userData.keepVisible=true);
 root.add(lower,cap);root.position.set(b.x,0,b.y);root.name=b.uid;return root;
}
export function plazaArt(){
 const a=new Batch();
 for(const [kind,x,z,w,d] of plaza){
  if(kind==='power'){
   cabinet(a,x,z,w,d,2.22);board(a,19,x,2.21,z,4.42);
   for(let k=-2;k<=2;k++)a.cylinder(x+k*.72,2.21,z-.29,.12,.8,ink);
  }else if(kind==='island'){
   a.box(x,.04,z,w,.59,d,finish('concrete'));a.box(x,.63,z,w,.14,d,rim);
   for(let k=-1;k<=1;k++)a.sphere(x+k*w*.29,.68,z,w*.39,.84,d*.85,mat(0x506446));
  }else if(kind==='clock'){
   post(a,x,z,w,3.14);a.box(x,3.14,z,1.66,.23,.9,gold);board(a,1,x,2.33,z+.39,2.86);
  }else{
   const bus=kind==='busStop',map=kind==='mapBoard';
   for(const u of [-.42,.42])a.box(x+u*w,.04,z,.15,2.65,.24,steel);
   a.box(x,.29,z,w,map?1.87:1.26,d*.81,enamel);
   if(!map){
    a.box(x,2.55,z,w+.13,.17,1.69,ink);a.box(x,2.72,z,w-.14,.056,1.47,aqua);
    a.box(x,2.48,z+.73,w-.3,.09,.094,tube);
   }
   board(a,map?0:bus?6:7,x,map?1.5:2.69,z+.43,w*.96);
  }
 }
 for(const x of [100,110]){
  a.box(x,.22,110,.18,2.14,.23,steel);board(a,16,x,1.62,110,2.56);
  for(let i=0;i<8;i++)a.box(x,.42,109+i*2.24,.21,.096,1.06,i%2?tube:gold);
 }
 return a.finish();
}
