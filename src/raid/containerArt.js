import {Batch,mat,crateAsset} from '../game/art.js';
import * as THREE from 'three';
const looks={medical:[.85,1.25,.55,0xc4bca8],tools:[1.15,.45,.62,0xc47e43],terminal:[.65,1.3,.52,0x427777],locker:[.73,1.6,.62,0x74877b],body:[.85,.32,1.3,0x68604e],vault:[1.1,1,.92,0x444957],loose:[.4,.23,.34,0xb2a883]};
export function containerAsset(type,site={}){
 if(!looks[type])return crateAsset();
 const [w,h,d,color]=looks[type],a=new Batch(),metal=mat(0x303b43,.5,.3),signal=mat(type==='medical'?0xe38974:0xe0ae62,.6,0,.7);
 a.box(0,0,0,w,h,d,mat(color));a.box(0,h*.07,d/2,w*.8,h*.83,.045,metal);
 if(type==='medical'){a.box(0,h*.4,d/2+.04,w*.47,.09,.04,signal);a.box(0,h*.29,d/2+.04,.09,.37,.04,signal);}
 else if(type==='terminal')a.box(0,h*.55,d/2+.04,w*.7,.34,.05,mat(0x61d6bc,.5,0,1));
 else for(let n=0;n<3;n++)a.box(-w*.28+n*w*.28,h*.42,d/2+.04,.055,h*.34,.035,signal);
 if(type==='terminal'){for(let k=0;k<4;k++)a.box(-.2+k*.115,h*.43,d/2+.055,.075,.045,.065,signal);}
 if(type==='medical'){for(const x of [-.2,.2])a.box(x,h*.78,d/2+.05,.26,.18,.035,mat(0xa1bcbc));}
 if(site.region==='market'&&type==='locker'){for(let k=0;k<3;k++)a.box(0,.3+k*.37,d/2+.045,w*.9,.035,.08,signal);}
 if(site.region==='freight'&&type==='tools'){a.box(0,h,0,w*.87,.09,d*.8,metal);for(const x of [-.43,.43])a.box(x,h+.09,0,.09,.16,d*.75,signal);}
 const group=a.finish(),lid=new THREE.Group();group.add(lid);return {group,lid};
}
