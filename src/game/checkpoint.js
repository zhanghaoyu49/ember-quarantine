import {parcelGround} from '../world/parcelGround.js';
import {gutterSites} from '../world/streetscape.js';
import {paintGround} from '../world/cartography.js';
import * as THREE from 'three';
import { Batch,mat } from './art.js';
import { rng,SIZE } from './config.js';

const iron=mat(0x36444b,.5,.3),cream=mat(0xc4b58b),amber=mat(0xffaa48,.45,0,3);
const ochre=mat(0xb76a33,.62,.14),lamp=mat(0xffe2ac,.45,0,4);
function plate(text,w,h){
  const c=document.createElement('canvas');c.width=512;c.height=128;
  const ctx=c.getContext('2d');ctx.fillStyle='#263235';ctx.fillRect(0,0,512,128);
  ctx.strokeStyle='#d2af76';ctx.lineWidth=5;ctx.strokeRect(6,6,500,116);
  ctx.font='bold 85px sans-serif';ctx.fillStyle='#ffe5ab';ctx.textAlign='center';
  ctx.fillText(text,256,97,470);
  const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;
  const sign=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex}));
  sign.userData.ownsSignMaterial=true;
  return sign;
}

export function gateAsset(){
  const a=new Batch();
  for(const x of [-2.65,2.65]){
    a.box(x,0,0,.95,.42,.98,iron);a.box(x,.42,0,.48,3.65,.62,ochre);
    for(let j=0;j<4;j++)a.box(x,.55+j*.29,.32,.5,.13,.07,cream);
    a.box(x,3.5,0,.83,.28,1.02,iron);a.box(x,3.82,0,.23,.22,.25,amber);
  }
  a.box(0,3.52,0,5.8,.68,.6,iron);a.box(0,4.2,0,5.96,.1,.86,ochre);
  for(let x=-2.3;x<2.6;x+=.61)a.box(x,3.57,-.32,.12,.55,.08,cream);
  for(const x of [-1.9,1.9])a.box(x,3.47,.39,.76,.12,.34,lamp);
  const group=a.finish(),sign=plate('QUARANTINE   /   07',4.5,.66);
  sign.position.set(0,3.88,.325);group.add(sign);return group;
}

export function fitBarracks(group,b){
  const a=new Batch(),h=b.h*.73+.21;
  for(let x=1;x<b.w-1;x+=2.5){
    a.box(x,1.7,b.d+.14,.8,.26,.09,amber);
    a.box(x,1.98,b.d+.19,1.18,.09,.32,iron);
  }
  for(const x of [2.1,b.w-2.2]){
    a.box(x,h+.12,b.d*.46,1.75,.67,1.15,cream);
    for(let k=0;k<6;k++)a.box(x-.61+k*.24,h+.8,b.d*.46,.09,.04,.88,iron);
  }
  for(let z=.4;z<b.d;z+=.64)a.box(b.w*.5,h+.08,z,b.w-.6,.035,.045,iron);
  a.cylinder(.8,h,.8,.055,2,iron);a.box(.8,h+1.5,.8,1.1,.07,.08,cream);
  const sign=plate('MED  /  07',2.3,.74);sign.position.set(b.w+.04,1.55,b.d*.52);sign.rotation.y=Math.PI/2;
  group.add(a.finish(),sign);
}

export function fitTransport(group){
  const a=new Batch(),canvas=mat(0x85734f,.89),rubber=mat(0x24282c);
  for(let z=.06;z<2.1;z+=.4){
    a.box(0,1.84,z,1.98,.12,.09,canvas);
    for(const x of [-.94,.94])a.box(x,.9,z,.075,.96,.08,iron);
  }
  for(const x of [-1,1]){
    a.box(x,.44,-1,.26,.12,1.35,iron);a.box(x,1.21,-1.42,.18,.23,.15,rubber);
    for(const z of [-1.43,1.43])a.sphere(x,.26,z,.19,.32,.33,rubber);
  }
  for(let x=-.6;x<.7;x+=.2)a.box(x,.35,-2.27,.09,.36,.06,iron);
  a.box(0,1.45,-1.15,.65,.1,.36,iron);
  group.add(a.finish());
}

export function fitTower(group){
  const a=new Batch();
  for(let y=.38;y<3.7;y+=.33)a.box(.87,y,0,.09,.055,.54,cream);
  for(const z of [-.31,.31])a.box(.87,0,z,.075,3.84,.075,iron);
  a.box(0,3.92,0,1.44,.82,1.38,iron);
  for(const x of [-.47,0,.47])a.box(x,4.05,.71,.37,.43,.045,amber);
  a.box(-.61,4.82,0,.65,.42,.6,ochre);
  a.box(-.61,4.88,.31,.46,.26,.06,lamp);
  group.add(a.finish());
}

// The printed road surface uses world coordinates. Paint, tyre tracks, drainage
// slots and the soft footprints under static geometry share one shadow-receiving draw.
export function streetSurface(city,grain){
  const c=document.createElement('canvas');c.width=c.height=3072;
  const ctx=c.getContext('2d'),s=c.width/SIZE,r=rng(243);
  ctx.scale(s,s);parcelGround(ctx,city);paintGround(ctx,true,city);
  for(const [i,drain] of gutterSites(city.buildings).entries()){
    if(i%6===0)continue;
    ctx.save();ctx.translate(drain.x,drain.y);ctx.rotate(drain.angle);
    ctx.fillStyle='#273b4482';ctx.beginPath();ctx.ellipse(-.35,0,.8+r()*.75,.12+r()*.18,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#aabcc248';ctx.fillRect(-.67,.1,.64,.055);ctx.restore();
  }
  for(const b of city.buildings){
    for(let n=0;n<6;n++){
      const x=b.x+(n<3?.22:b.w-.95)+r()*.66,z=b.y+b.d+r()*.58;
      ctx.fillStyle=n%2?'rgba(27,34,31,.22)':'rgba(166,158,117,.16)';
      ctx.fillRect(x,z,.13+r()*.45,.04+r()*.16);
    }
  }
  for(const b of [...city.buildings,...city.covers]){
    for(let k=8;k>0;k--){
      const pad=k*.087;ctx.fillStyle='rgba(8,12,17,.055)';
      ctx.fillRect(b.x-pad,b.y-pad,b.w+pad*2,b.d+pad*2);
    }
  }
  for(let i=0;i<8500;i++){
    const x=r()*15,z=231+r()*21;
    ctx.fillStyle=i%4?'rgba(19,27,33,.18)':'rgba(215,210,184,.2)';
    ctx.fillRect(x,z,.023+r()*.16,.022+r()*.055);
  }
  ctx.fillStyle='rgba(200,167,104,.7)';
  ctx.save();ctx.translate(0,168);
  for(let z=64;z<84;z+=1.5)for(const x of [4.3,11.8])ctx.fillRect(x,z,.11,.96);
  ctx.save();ctx.translate(5.2,80);ctx.fillStyle='rgba(223,206,152,.72)';
  ctx.font='bold 1.1px sans-serif';ctx.fillText('SOUTH  /  07',0,0);ctx.restore();
  for(let i=0;i<480;i++){
    const x=r()*15,z=63+r()*21;
    ctx.fillStyle=i%3?'rgba(18,22,25,.32)':'rgba(201,170,127,.48)';
    ctx.fillRect(x,z,.025+r()*.12,.025+r()*.09);
  }
  for(let z=64;z<83;z+=.19)for(const x of [3,4.38]){ctx.fillStyle='rgba(20,27,29,.4)';ctx.fillRect(x,z,.22,.08);}
  for(const z of [65.3,74,80.4])for(let k=0;k<8;k++){ctx.fillStyle='#35434a';ctx.fillRect(12.8+k*.12,z,.07,.44);}
  ctx.restore();
  const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;
  tex.anisotropy=4;
  const material=new THREE.MeshStandardMaterial({map:tex,metalness:0,roughness:.93,roughnessMap:grain,bumpScale:.019});
  const mesh=new THREE.Mesh(new THREE.PlaneGeometry(SIZE,SIZE),material);mesh.receiveShadow=true;
  mesh.rotation.x=-Math.PI/2;mesh.position.set(SIZE/2,-.015,SIZE/2);return mesh;
}

export function towerBeam(){
  const start=new THREE.Vector3(12.09,4.99,79.31),end=new THREE.Vector3(8,.09,75.5);
  const delta=end.clone().sub(start);
  const spot=new THREE.SpotLight(0xffbb79,98,12,.36,.65,1.6);
  spot.position.copy(start);spot.target.position.copy(end);
  const geo=new THREE.ConeGeometry(2.12,delta.length(),36,1,true);
  const material=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,
    vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec2 q;void main(){gl_FragColor=vec4(.98,.60,.25,.06*pow(q.y,.7)*(1.-smoothstep(.88,1.,q.y)));}'});
  const beam=new THREE.Mesh(geo,material);beam.position.copy(start).addScaledVector(delta,.5);
  beam.quaternion.setFromUnitVectors(new THREE.Vector3(0,-1,0),delta.normalize());
  const group=new THREE.Group();group.position.z=168;group.add(spot,spot.target,beam);return group;
}
