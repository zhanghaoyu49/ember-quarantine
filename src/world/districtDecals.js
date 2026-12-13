import {plaza as stations} from './stationPlan.js';
import {campusPaving} from './campusPaving.js';
import {stalls} from './marketFrontage.js';
import * as T from 'three';
import {rng} from '../game/config.js';
// World-sized local floor overlays. Worn ink, cast light and contact dirt share a single draw.
function sheet(w,d,paint,size=768){
 const c=document.createElement('canvas');c.width=size;c.height=Math.round(c.width*d/w);
 const g=c.getContext('2d');g.scale(c.width/w,c.height/d);paint(g);
 const r=rng(704);g.globalCompositeOperation='destination-out';
 for(let i=0;i<2300;i++){g.fillStyle='rgba(0,0,0,'+(r()*.65)+')';g.fillRect(r()*w,r()*d,.012+r()*.085,.018+r()*.06);}
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 const m=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}));
 m.rotation.x=-Math.PI/2;return m;
}
function stripe(g,x,y,w,h,color){g.fillStyle=color;g.fillRect(x,y,w,h);}
function ink(g,text,x,y,size,color){g.fillStyle=color;g.font='bold '+size+'px sans-serif';g.fillText(text,x,y);}
function spill(g,x,y,r,color){const grad=g.createRadialGradient(x,y,.12,x,y,r);grad.addColorStop(0,color);grad.addColorStop(1,'transparent');g.fillStyle=grad;g.fillRect(x-r,y-r,r*2,r*2);}
export function districtDecals(city){
 // Local metre coordinates, origin (2,229). Keep the painted crossing clear.
 const inspection=sheet(36,19,g=>{
  const white='#f7e9c7ac',yellow='#e9a444bf';
  for(const x of [3.4,8.6]){
   stripe(g,x,0,.16,7.66,yellow);stripe(g,x,10.4,.16,4.4,yellow);
   for(let k=0;k<6;k++)stripe(g,x-.29,2.55+k*.48,.73,.19,white);
   spill(g,x,4.8,1.85,'#ffa4473b');
  }
  stripe(g,4,6.86,4.1,.22,white);
  for(const y of [1,11.2]){
   g.beginPath();g.moveTo(6,y);g.lineTo(6.82,y+.94);g.lineTo(6.22,y+.94);
   g.lineTo(6.22,y+1.83);g.lineTo(5.78,y+1.83);g.lineTo(5.78,y+.94);
   g.lineTo(5.18,y+.94);g.closePath();g.fillStyle=white;g.fill();
  }
  for(const x of [23,32]){
   stripe(g,x,12.5,2.55,.09,white);stripe(g,x,12.5,.1,2.64,white);
   stripe(g,x,15.14,2.55,.09,white);stripe(g,x+2.45,12.5,.1,2.64,white);
  }
  for(let i=0;i<8;i++)stripe(g,26.04+i*.61,12.7,.32,1.32,'#d6e7d682');
  g.save();g.translate(28.46,12);g.scale(1.9,.59);spill(g,0,0,2.5,'#c6f2e936');g.restore();
  ink(g,'07',12.65,13.14,1.32,white);
 });
 inspection.position.set(20,.077,238.5);city.add(inspection);
 const market=sheet(34,17,g=>{
  for(const [key,[x,z]] of Object.entries(stalls)){
   const warm=['cloth','lantern','news'].includes(key);
   for(const side of [-1,1])stripe(g,x-90+side*1.12,z-163-.87,.056,1.91,'#e5cca389');
   spill(g,x-90,z-163+.86,2.14,warm?'#ffaf5a49':'#69c5b134');
  }
 });
 market.position.set(107,.075,171.5);city.add(market);
 campusPaving(city,{sheet,stripe,ink,spill});
 const plaza=sheet(43,18,c=>{
  for(const [,u,v,w] of stations){
   const x=u-98,y=v-67;
   c.save();c.translate(x,y);c.scale(w*.8+.81,1.49);spill(c,0,0,1,'#07131cdd');c.restore();
  }
  for(const x of [16,21.5,27])spill(c,x,1.75,4,'#cee6ff6b');
  for(const x of [3.6,31.6,19])spill(c,x,x===3.6?9.23:15.47,3.5,'#ffc56659');
  for(const x of [15.8,24.55]){
   for(let j=0;j<7;j++)stripe(c,x,.52+j*.264,2.58,.123,'#c4ccc7');
   stripe(c,x,2.32,2.58,.13,'#ebbc69');
  }
  for(const x of [24.9,29.5,34.1]){
   stripe(c,x,16.36,4.39,.091,'#e1ded0');stripe(c,x,16.38,.09,1.54,'#e1ded0');
   for(let j=0;j<5;j++)stripe(c,x+1.12+j*.45,16.53,.24,.19,'#efb45d');
  }
  ink(c,'出租车',29.9,17.62,.91,'#e5cea4');
  ink(c,'公交',1.52,8.23,.81,'#e5cea4');
  for(let j=0;j<6;j++)stripe(c,18.12+j*1.21,3.84,.75,.13,'#eee5d4');
 });plaza.position.set(119.5,.081,76);city.add(plaza);
}
