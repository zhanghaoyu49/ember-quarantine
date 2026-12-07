import * as T from 'three';
import {rng} from '../game/config.js';
import {bays} from './layout.js';
// Single baked floor sheet. Installation bays, hazard markings and lamp spill align with the 3D pads.
export function shelterFloor(){
 const c=document.createElement('canvas');c.width=1280;c.height=960;
 const g=c.getContext('2d'),r=rng(917);g.scale(40,40);
 g.fillStyle='#526260';g.fillRect(0,0,32,24);
 for(let z=0;z<24;z+=1.5)for(let x=0;x<32;x+=2){
  g.fillStyle=['#455557','#566363','#4c5957','#526163'][Math.floor(r()*4)];g.fillRect(x+.018,z+.014,1.966,1.47);
 }
 for(let i=0;i<34000;i++){g.fillStyle=i%3?'#1f2b301c':'#c8baa51e';g.fillRect(r()*32,r()*24,.025+r()*.11,.022);}
 g.fillStyle='#273a3f';g.fillRect(1.2,10.9,29.6,2.2);
 for(const z of [10.95,12.96]){g.fillStyle='#bfac79';g.fillRect(1.2,z,29.6,.06);}
 g.font='bold .54px sans-serif';g.fillStyle='#c4bca3';g.fillText('物资仓库　◂',2.8,12.15);g.fillText('战备大厅',13.4,12.15);g.fillText('出击　▸',25,12.15);
 for(const [i,b] of bays.slice(0,6).entries()){
  const x=b.x-3.45,z=b.y-2.25;g.fillStyle=['#604d3e','#615343','#45635b','#405a65','#534e47','#635844'][i];g.fillRect(x,z,6.9,4.5);
  g.strokeStyle='#bcad88';g.lineWidth=.055;g.strokeRect(x,z,6.9,4.5);
  for(let j=0;j<10;j++){g.fillStyle=j%2?'#a68f5b':'#474741';g.fillRect(x+j*.22,z+4.2,.18,.25);}
  g.fillStyle='#d5c9a7';g.font='bold .44px sans-serif';g.fillText(b.title,x+.14,z+.52);
  const shadow=g.createRadialGradient(b.x,b.y,0,b.x,b.y,3);shadow.addColorStop(0,'#101c20cd');shadow.addColorStop(1,'transparent');g.fillStyle=shadow;g.fillRect(x,z,6.9,4.5);
 }
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
 const m=new T.Mesh(new T.PlaneGeometry(32,24),new T.MeshStandardMaterial({map:tex,roughness:.84}));
 m.rotation.x=-Math.PI/2;m.position.set(16,.028,12);m.userData.ownsSignMaterial=true;return m;
}
