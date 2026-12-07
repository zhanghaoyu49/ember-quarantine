import * as THREE from 'three';
import {rng} from '../game/config.js';

// One physical swatch per surface. The final column is the tile width in metres.
export const surfaces={
 wood:['#a28563',.79,0,1.8],asphalt:['#545a59',.74,0,3],concrete:['#93958d',.85,0,3.2],
 brick:['#927461',.85,0,1.8],tile:['#acbab1',.52,0,2.4],glass:['#739b9e',.21,0,2],
 steel:['#93908a',.51,1,2],paint:['#667b79',.55,0,2],canvas:['#9e997e',.94,0,1.4],
 plastic:['#71827b',.46,0,1.5],floor:['#818983',.66,0,3.2],roof:['#69716d',.84,0,3.6]
};
const cache=new Map();let relief=true;
export function materialQuality(quality){
 const next=quality!=='low';if(next===relief)return;relief=next;
 for(const [kind,m] of cache){m.bumpMap=next&&kind!=='glass'?m.roughnessMap:null;m.needsUpdate=true;}
}
function texture(canvas,color=false){
 const t=new THREE.CanvasTexture(canvas);if(color)t.colorSpace=THREE.SRGBColorSpace;
 t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t;
}
export function finish(kind){
 if(cache.has(kind))return cache.get(kind);
 const [base,roughness,metalness,metres]=surfaces[kind],size=128;
 const swatch=document.createElement('canvas'),profile=document.createElement('canvas');
 swatch.width=swatch.height=profile.width=profile.height=size;
 const color=swatch.getContext('2d'),data=profile.getContext('2d'),pixels=color.createImageData(size,size),physical=data.createImageData(size,size);
 const rgb=[1,3,5].map(i=>parseInt(base.slice(i,i+2),16)),r=rng(801+Object.keys(surfaces).indexOf(kind));
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const u=x*Math.PI/64,v=y*Math.PI/64,k=(y*size+x)*4;
  const mottling=Math.sin(u+Math.sin(v))*.42+Math.cos(v*2-u)*.28+Math.sin(3*u+v)*.22;
  let shade=mottling*5+(r()-.5)*4,height=125+mottling*5,grain=roughness,metal=metalness;
  if(kind==='roof'){const lap=y%32<2;shade+=lap?-12:mottling*3;height+=lap?19:0;}
  if(kind==='wood'){const grainLine=Math.sin(v*12+Math.sin(u*2)*.8);shade+=grainLine*5;height+=grainLine*5;}
  if(kind==='tile'||kind==='brick'){
   const brick=kind==='brick',row=brick?16:32,offset=brick&&Math.floor(y/row)%2?16:0;
   if(y%row<2||(x+offset)%32<2){shade+=brick?12:-21;height-=26;grain=.88;}
  }
  if(kind==='canvas'){shade+=((x%3===0)+(y%3===0))*2;height+=(y%3===0?4:0);}
  if(kind==='steel'||kind==='paint'){
   const exposed=kind==='paint'&&mottling>.64&&r()<.15;
   if(exposed){metal=1;shade+=23;grain=.44;}
   if(kind==='steel'&&mottling<-.49){metal=0;shade-=14;grain=.83;}
  }
  for(let i=0;i<3;i++)pixels.data[k+i]=rgb[i]+shade;
  pixels.data[k+3]=255;physical.data.set([height,Math.round(255*Math.min(1,grain+mottling*.035)),metal*255,255],k);
 }
 color.putImageData(pixels,0,0);data.putImageData(physical,0,0);
 const channels=texture(profile),m=new THREE.MeshStandardMaterial({map:texture(swatch,true),roughness:1,roughnessMap:channels,
  metalness:kind==='paint'||kind==='steel'?1:0,metalnessMap:kind==='paint'||kind==='steel'?channels:null,bumpScale:kind==='brick'?.032:.014});
 m.userData.metres=metres;
 m.bumpMap=relief&&kind!=='glass'?channels:null;cache.set(kind,m);return m;
}
