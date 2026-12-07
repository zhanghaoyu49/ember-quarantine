import * as THREE from 'three';
import {rng} from '../game/config.js';
// Shared 128px swatches. The same texture survives unloading a city block.
const specs={
 wood:['#a17e58',.84,.01],asphalt:['#465054',.4,.12],concrete:['#8d9189',.86,.02],brick:['#977563',.89,.02],
 tile:['#9ab5a9',.36,.07],glass:['#57959a',.19,.52],steel:['#8d755e',.58,.44],
 canvas:['#95916d',.96,.01],plastic:['#677a75',.39,.08],floor:['#718480',.53,.14]
};
const cache=new Map();let relief=true;
export function materialQuality(quality){
 const next=quality!=='low';if(next===relief)return;relief=next;
 for(const [kind,m] of cache){m.bumpMap=relief&&kind!=='glass'?m.map:null;m.needsUpdate=true;}
}
export function finish(kind){
 if(cache.has(kind))return cache.get(kind);
 const [color,roughness,metalness]=specs[kind],c=document.createElement('canvas');c.width=c.height=128;
 const p=c.getContext('2d'),r=rng(801+Object.keys(specs).indexOf(kind));
 p.fillStyle=color;p.fillRect(0,0,128,128);
 for(let i=0;i<2100;i++){p.fillStyle=i%3?'#16222216':'#e4ddbb21';p.fillRect(r()*128,r()*128,1+r()*2,1);}
 if(kind==='brick'||kind==='tile'){
  const h=kind==='tile'?32:16,w=32;
  p.strokeStyle='#34454292';for(let y=-h;y<128;y+=h)for(let x=-w;x<128;x+=w)p.strokeRect(x+(kind==='brick'&&y%(h*2)?16:0),y,w,h);
 }else if(kind==='wood'){for(let y=0;y<128;y++){p.fillStyle=y%24===0?'#483426':'#57371932';p.fillRect(r()*12,y,75+r()*52,1);}}else if(kind==='canvas'){
  for(let x=0;x<128;x+=4){p.fillStyle='#ddd4a42a';p.fillRect(x,0,1,128);p.fillRect(0,x,128,1);}
 }else if(kind==='steel'||kind==='concrete'||kind==='asphalt'||kind==='floor'){
  for(let n=0;n<18;n++){p.fillStyle=kind==='steel'?'#7d401f52':'#182c2b32';p.fillRect(r()*128,r()*128,1+r()*5,4+r()*18);}
 }else if(kind==='glass'){p.fillStyle='#bbd5cf38';p.beginPath();p.moveTo(10,128);p.lineTo(77,0);p.lineTo(105,0);p.lineTo(34,128);p.fill();}
 const map=new THREE.CanvasTexture(c);map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=4;
 const m=new THREE.MeshStandardMaterial({map,roughness,metalness,bumpMap:relief&&kind!=='glass'?map:null,bumpScale:kind==='brick'?.085:.025});cache.set(kind,m);return m;
}
