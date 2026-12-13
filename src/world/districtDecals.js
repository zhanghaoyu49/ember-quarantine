import {stalls} from './marketFrontage.js';
import * as T from 'three';
import {rng} from '../game/config.js';
// World-sized local floor overlays. Worn ink, cast light and contact dirt share a single draw.
function sheet(w,d,paint){
 const c=document.createElement('canvas');c.width=768;c.height=Math.round(c.width*d/w);
 const g=c.getContext('2d');g.scale(c.width/w,c.height/d);paint(g);
 const r=rng(704);g.globalCompositeOperation='destination-out';
 for(let i=0;i<7500;i++){g.fillStyle='rgba(0,0,0,'+(r()*.65)+')';g.fillRect(r()*w,r()*d,.012+r()*.085,.018+r()*.06);}
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 const m=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}));
 m.rotation.x=-Math.PI/2;return m;
}
function stripe(g,x,y,w,h,color){g.fillStyle=color;g.fillRect(x,y,w,h);}
function ink(g,text,x,y,size,color){g.fillStyle=color;g.font='bold '+size+'px sans-serif';g.fillText(text,x,y);}
function spill(g,x,y,r,color){const grad=g.createRadialGradient(x,y,.12,x,y,r);grad.addColorStop(0,color);grad.addColorStop(1,'transparent');g.fillStyle=grad;g.fillRect(x-r,y-r,r*2,r*2);}
export function districtDecals(city,tunnel){
 // Local metre coordinates, origin (2,229). Keep the painted crossing clear.
 const inspection=sheet(36,19,g=>{
  const white='#f7e9c7ac',yellow='#e9a444bf';
  for(const x of [3.4,8.6]){
   stripe(g,x,0,.16,7.66,yellow);stripe(g,x,10.4,.16,4.4,yellow);
   for(let k=0;k<6;k++)stripe(g,x-.29,2.55+k*.48,.73,.19,white);
   spill(g,x,4.8,2.7,'#ffa44776');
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
  spill(g,28.46,12,4.12,'#7bd8c348');
  ink(g,'07',12.65,13.14,1.32,white);
 });
 inspection.position.set(20,.077,238.5);city.add(inspection);
 const market=sheet(34,17,g=>{
  for(const [key,[x,z]] of Object.entries(stalls)){
   const warm=['cloth','lantern','news'].includes(key);
   for(const side of [-1,1])stripe(g,x-90+side*1.12,z-163-.87,.056,1.91,'#e5cca389');
   spill(g,x-90,z-163+.86,2.14,warm?'#ffaf5a90':'#69c5b15f');
  }
 });
 market.position.set(107,.075,171.5);city.add(market);
 const ward=sheet(21,15,g=>{
  for(const x of [4,10.5,17])spill(g,x,7.4,3.4,'#98d6cc42');
  for(const x of [2.4,9.3,17])for(const z of [1.7,11.5]){
   spill(g,x,z,1.55,'#162e35ae');stripe(g,x-.85,z-1.4,1.72,.07,'#5ba29b');}
  for(const x of [6.2,14.1])stripe(g,x,.4,.16,13.8,'#498c7eaa');
  stripe(g,.6,7.4,19.7,.22,'#d1ba7ad0');ink(g,'急诊  +',8,9,1.15,'#407e72');ink(g,'02',17,6.7,.9,'#608d83');
 });
 ward.position.set(33.6,.125,84.6);city.add(ward);
 const metro=sheet(12.3,11.5,g=>{
  for(const z of [1.6,5.2,9.1]){
   spill(g,.5,z,2.35,'#70adc277');
   spill(g,11.6,z,1.88,'#e9994e8a');
  }
  for(const x of [5.15,7.15])stripe(g,x-.17,0,.34,11.5,'#1b27295f');
  for(let z=.4;z<11.4;z+=1.25)stripe(g,4.7,z,2.9,.085,'#22333772');
  stripe(g,.3,0,.27,11.5,'#dcaa5ce8');stripe(g,11.5,0,.14,11.5,'#ddae69');
  for(let z=0;z<11.5;z+=.82){stripe(g,10.65,z,.65,.34,'#e7b65c');stripe(g,1,z,.26,.12,'#e5d1a3');}
  spill(g,10.6,8.8,3,'#efa95277');ink(g,'B2',2.4,4.1,2.55,'#d3c399bb');ink(g,'维修线',2.6,5.3,.76,'#c3c6a9');
 });metro.position.set(117,.23,87.3);tunnel.add(metro);
}
