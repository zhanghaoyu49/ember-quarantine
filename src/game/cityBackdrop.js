import { Group } from 'three';
import { Batch, mat } from './art.js';
import { rng, SIZE } from './config.js';

export function buildBackdrop(){
  const a=new Batch(), random=rng(407), span=SIZE+200;
  const road=mat(0x3a424d,.48,.12), concrete=mat(0x384955), cornice=mat(0x59636b);
  const window=mat(0x1c3040,.36,.16), lit=mat(0xcf9c69,.55,0,.6);
  const marking=mat(0x9f9582), rail=mat(0x5e7376,.42,.3);
  a.box(SIZE/2,-.23,SIZE/2,span,.16,span,road);
  const group=new Group(),tiles=new Map();
  for(let i=-5;i<=Math.ceil(SIZE/14)+4;i++)for(let j=-5;j<=Math.ceil(SIZE/14)+4;j++){
    const x=i*14+7,z=j*14+7;
    if(x>0 && x<SIZE && z>0 && z<SIZE)continue;
    const dx=Math.max(0,-x,x-SIZE),dz=Math.max(0,-z,z-SIZE),distance=Math.max(dx,dz);
    const key=Math.floor(i/2)+','+Math.floor(j/2);
    if(!tiles.has(key))tiles.set(key,new Batch());
    const tile=tiles.get(key);
    if(distance<14){
      // The perimeter service road keeps near-field buildings below the sight line.
      if(dx>0)tile.box(x,.006,z,.09,.015,3.8,marking);
      if(dz>0)tile.box(x,.006,z,3.8,.015,.09,marking);
      // Low canal-side workshops line the far kerb, with an uninterrupted
      // service lane between their facades and the playable cordon.
      const bx=x+(dx?Math.sign(x-SIZE/2)*1.2:0);
      const bz=z+(dz?Math.sign(z-SIZE/2)*1.2:0);
      const bw=dx?4.9:9,bd=dz?4.9:8,h=1.8+random()*2.1;
      tile.box(bx,-.1,bz,bw,h,bd,concrete);
      tile.box(bx,h-.1,bz,bw+.22,.16,bd+.22,cornice);
      tile.box(bx-.5,h+.06,bz,bw*.38,.53,bd*.28,rail);
      for(const facing of [-1,1])for(let k=-1;k<=1;k++){
        const glass=k===0?lit:window;
        tile.box(bx+k*1.2,1.1,bz+facing*(bd/2+.035),.82,.52,.06,glass);
        tile.box(bx+facing*(bw/2+.035),1.1,bz+k*1.2,.06,.52,.82,glass);
      }
      for(let k=-5;k<6;k+=2){
        if(dx)tile.box(x-Math.sign(x-SIZE/2)*3.7,.01,z+k,.08,.012,1.2,marking);
        if(dz)tile.box(x+k,.01,z-Math.sign(z-SIZE/2)*3.7,1.2,.012,.08,marking);
      }
      continue;
    }
    const w=7+random()*3,d=7+random()*3,h=distance<30?2+random()*2:5+random()*12;
    tile.box(x,-.05,z,w,h,d,concrete);tile.box(x,h-.05,z,w+.28,.18,d+.28,cornice);
    tile.box(x+1,h+.13,z-.8,w*.33,.6,d*.3,road);
    for(let y=1;y<h-.6;y+=2.3)for(let k=-2;k<=2;k++){
      tile.box(x+k*1.3,y,z+d/2+.025,.75,.62,.05,random()<.23?lit:window);
      tile.box(x+w/2+.025,y,z+k*1.3,.05,.62,.75,random()<.16?lit:window);
    }
  }
  for(let k=1;k<SIZE;k+=3.5)for(const side of [-.65,SIZE+.65]){
    for(const vertical of [true,false]){
      const x=vertical?side:k,z=vertical?k:side;
      a.box(x,0,z,vertical?.32:3.42,.46,vertical?3.42:.32,concrete);
      a.box(x,.46,z,.09,.55,.09,rail);
      a.box(x,.89,z,vertical?.065:3.5,.08,vertical?3.5:.065,rail);
    }
  }
  group.add(a.finish(false));
  for(const tile of tiles.values())group.add(tile.finish(false));
  return group;
}
