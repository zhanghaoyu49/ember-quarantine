import {playerSees} from './playerVision.js';
import * as THREE from 'three';

export function impactSurface(city,x,y){
  const solid=(city.solidIndex?.(x,y,.08)||city.solids).find(b=>x>=b.x-.08&&x<=b.x+b.w+.08&&y>=b.y-.08&&y<=b.y+b.d+.08);
  return solid?.material|| (solid?'wall':'ground');
}

const surfaces={
 wall:{color:0xc6bfaa,height:.76,speed:1.5,count:5},
 metal:{color:0xffd178,height:.72,speed:3.2,count:7},
 ground:{color:0x91c8cb,height:.09,speed:1.25,count:4},
 armor:{color:0xe0c89a,height:.96,speed:2.4,count:5},
 actor:{color:0xd78b67,height:.92,speed:1.9,count:5}
};
export function impactPool(root){
  const capacity=64,positions=new Float32Array(capacity*3),colors=new Float32Array(capacity*3);
  const velocity=new Float32Array(capacity*3),life=new Float32Array(capacity);
  const geometry=new THREE.BufferGeometry(),color=new THREE.Color();
  for(let i=0;i<capacity;i++)positions[3*i+1]=-100;
  geometry.setAttribute('position',new THREE.BufferAttribute(positions,3).setUsage(THREE.DynamicDrawUsage));
  geometry.setAttribute('color',new THREE.BufferAttribute(colors,3).setUsage(THREE.DynamicDrawUsage));
  const points=new THREE.Points(geometry,new THREE.PointsMaterial({size:.105,vertexColors:true,transparent:true,opacity:.88,depthWrite:false}));
  points.frustumCulled=false;root.add(points);let cursor=0,last=0;
  let lastLayer,lastCity;const origins=new Array(capacity);const tested=new Map();
  return (shot,dt,layer,city,observer)=>{
    if(layer!==lastLayer||city!==lastCity){
      life.fill(0);for(let i=0;i<capacity;i++)positions[i*3+1]=-100;
      last=0;lastLayer=layer;lastCity=city;
    }
    if(shot&&(shot.layer||'street')!==layer)shot=null;
    tested.clear();
    if(shot&&shot.serial!==last){
      last=shot.serial;if(!observer||playerSees(city,observer,shot)){const s=surfaces[shot.surface];color.setHex(s.color);
      for(let n=0;n<s.count;n++){
        const index=cursor++%capacity,k=index*3,a=(n+last)*2.39996;
        origins[index]=shot;positions.set([shot.x,s.height,shot.y],k);color.toArray(colors,k);
        velocity.set([Math.sin(a)*s.speed,1.2+.38*n,Math.cos(a)*s.speed],k);life[index]=.18+n*.026;
      }
      geometry.attributes.color.needsUpdate=true;}
    }
    points.visible=false;
    for(let i=0;i<capacity;i++)if(life[i]>0){const k=i*3;const origin=origins[i];
      if(observer&&!tested.has(origin))tested.set(origin,playerSees(city,observer,origin));
      if(tested.get(origin)===false)life[i]=0;life[i]-=dt;velocity[k+1]-=9*dt;
      for(let j=0;j<3;j++)positions[k+j]+=velocity[k+j]*dt;
      if(life[i]<=0)positions[k+1]=-100;else points.visible=true;
    }
    geometry.attributes.position.needsUpdate=true;
  };
}
