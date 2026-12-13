import {finish} from '../world/finishes.js';
import {pitchedSection,northlightSection} from '../world/roofSections.js';
import {regionAt} from '../world/districts.js';
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { rng } from './config.js';
export const DISTRICTS={
  residential:{wall:0x958879,trim:0x526457,roof:0x615b57,glass:0x344542,glow:0xfbc77a},
  medical:{wall:0xb3b6a8,trim:0x54847b,roof:0x637977,glass:0x36565a,glow:0xb2f2c8},
  checkpoint:{wall:0x677676,trim:0x344a4c,roof:0x4b5956,glass:0x243a40,glow:0xffbd69},
  commercial:{wall:0x6c797c,trim:0x31404b,roof:0x47545d,glass:0x193944,glow:0x50dfd4},
  metro:{wall:0x777d73,trim:0x374a45,roof:0x54615b,glass:0x24433e,glow:0x9ccfbb},
  freight:{wall:0x817464,trim:0x4f4942,roof:0x514b45,glass:0x323d3e,glow:0xffa451}
};
export function districtAt(x,z){return {south:'checkpoint',market:'commercial',homes:'residential',medical:'medical',metro:'metro',freight:'freight'}[regionAt(x,z)];}
const mats=new Map(),paintSets=new Map();
export function mat(color,roughness=.82,metalness=0,emission=0){
  const key=[color,roughness,metalness,emission].join('/');
  if(!mats.has(key))mats.set(key,new THREE.MeshStandardMaterial({color,roughness,metalness,emissive:emission?color:0x000000,emissiveIntensity:emission}));
  return mats.get(key);
}
const unitBox=new THREE.BoxGeometry(1,1,1),unitCylinder=new THREE.CylinderGeometry(1,1,1,10),unitSphere=new THREE.IcosahedronGeometry(1,1);
const plainBox=unitBox.toNonIndexed(),plainCylinder=unitCylinder.toNonIndexed();
const matrix=new THREE.Matrix4(),quat=new THREE.Quaternion(),pos=new THREE.Vector3(),scale=new THREE.Vector3(),axis=new THREE.Vector3(0,1,0);
export class Batch {
  constructor(){this.buckets=new Map();}
  part(geometry,x,y,z,w,h,d,material,rotation=0){
    pos.set(x,y+h/2,z);scale.set(w,h,d);quat.setFromAxisAngle(axis,rotation);matrix.compose(pos,quat,scale);
    // Normalize indexed/non-indexed geometry before merging mixed shapes.
    const g=(geometry===unitBox?plainBox:geometry===unitCylinder?plainCylinder:geometry).clone();if((geometry===pitchedSection||geometry===northlightSection)&&material.userData.metres){
      const {position,uv,normal}=g.attributes,m=material.userData.metres;
      for(let i=0;i<uv.count;i++){
        const end=Math.abs(normal.getX(i))>.5;
        const u=end?position.getZ(i)*d:position.getX(i)*w;
        const v=Math.abs(normal.getY(i))>.5?position.getZ(i)*d:position.getY(i)*h;
        uv.setXY(i,u/m,v/m);
      }
    }else if(geometry===unitBox&&material.userData.metres){
      // Keep a tile the same size on a cabinet and a forty-metre concourse.
      const uv=g.attributes.uv,norm=g.attributes.normal,m=material.userData.metres;
      for(let i=0;i<uv.count;i++){
        const side=Math.abs(norm.getX(i))>.5,top=Math.abs(norm.getY(i))>.5;
        uv.setXY(i,uv.getX(i)*(side?d:w)/m,uv.getY(i)*(top?d:h)/m);
      }
    }
    g.applyMatrix4(matrix);
    if(!this.buckets.has(material))this.buckets.set(material,[]);this.buckets.get(material).push(g);
  }
  box(x,y,z,w,h,d,m,r=0){this.part(unitBox,x,y,z,w,h,d,m,r);}
  cylinder(x,y,z,r,h,m){this.part(unitCylinder,x,y,z,r,h,r,m);}
  sphere(x,y,z,w,h,d,m){this.part(unitSphere,x,y,z,w,h,d,m);}
  finish(shadows=true){
    const group=new THREE.Group(),sets=new Map();
    // Bake only base colour. Material boundaries for glass, textures and emission remain intact.
    for(const [material,geometries] of this.buckets){
      const plain=material.isMeshStandardMaterial&&!material.map&&!material.emissive.getHex()&&!material.transparent&&!material.vertexColors;
      const key=plain?material.roughness+'/'+material.metalness:material;
      if(!sets.has(key))sets.set(key,[]);
      sets.get(key).push([material,geometries]);
    }
    const batches=[];
    for(const [key,rows] of sets){
      if(rows.length===1){batches.push(rows[0]);continue;}
      if(!paintSets.has(key)){
        const base=rows[0][0].clone();base.color.set(0xffffff);base.vertexColors=true;paintSets.set(key,base);
      }
      const combined=[];
      for(const [m,gs] of rows)for(const g of gs){
        const n=g.attributes.position.count,colors=new Float32Array(n*3);
        for(let i=0;i<n;i++)m.color.toArray(colors,i*3);
        g.setAttribute('color',new THREE.BufferAttribute(colors,3));combined.push(g);
      }
      batches.push([paintSets.get(key),combined]);
    }
    for(const [m,gs] of batches){const geo=mergeGeometries(gs,false);gs.forEach(g=>g.dispose());if(!geo)continue;const mesh=new THREE.Mesh(geo,m);mesh.castShadow=shadows&&m.emissive.getHex()===0;mesh.receiveShadow=true;group.add(mesh);}return group;
  }
}
export function label(text,color='#c9e5df',width=256){
  const c=document.createElement('canvas');c.width=width;c.height=64;const ctx=c.getContext('2d');ctx.fillStyle='#0c1b22e6';ctx.fillRect(0,0,width,64);ctx.strokeStyle=color;ctx.lineWidth=2;ctx.strokeRect(2,2,width-4,60);ctx.fillStyle=color;ctx.font='bold 25px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,width/2,32,width-12);
  const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;tex.userData.ownedCanvas=true;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthTest:false,depthWrite:false,toneMapped:false}));s.scale.set(width/100,.64,1);s.renderOrder=15;return s;
}
export function buildingAsset(b){
  const d=DISTRICTS[districtAt(b.x,b.y)],r=rng(91+b.id*87),a=new Batch();
  const wall=finish(b.region==='homes'?'brick':'cement'),trim=mat(d.trim),roof=finish('roof'),glass=finish('glass'),lit=mat(d.glow,.7,0,1.2),w=b.w,h=b.h,z=b.d;
  a.box(w/2,0,z/2,w,h,z,wall);a.box(w/2,0,z/2,w+.22,.28,z+.22,b.region==='market'||b.region==='homes'?finish('brick'):trim);a.box(w/2,h-.14,z/2,w+.25,.28,z+.25,b.style==='shop'?finish('roof'):roof);
  const bay=b.style==='residential'?2.15:1.62;
  for(let k=1.15;k<h-.35;k+=1.8){a.box(w/2,k-.15,z+.035,w,.12,.14,trim);a.box(w+.035,k-.15,z/2,.14,.12,z,trim);
    for(let x=.68;x<w-.4;x+=bay){a.box(x,k,z+.045,.85,.74,.13,trim);a.box(x,k+.08,z+.12,.67,.56,.035,r()<.13?lit:glass);a.box(x,k+.08,z+.15,.045,.56,.06,trim);}
    for(let y=.68;y<z-.4;y+=bay){a.box(w+.045,k,y,.13,.74,.85,trim);a.box(w+.12,k+.08,y,.035,.56,.67,r()<.11?lit:glass);}}
  for(let x=0;x<=w+.01;x+=Math.max(2,w/4))a.box(x,0,z+.09,.16,h,.22,trim);
  for(let y=0;y<=z+.01;y+=Math.max(2,z/4))a.box(w+.09,0,y,.22,h,.16,trim);
  if(b.style==='residential'&&h<5.5){
    const rise=Math.min(1.48,z*.18),tiles=finish('roof');
    a.part(pitchedSection,w/2,h,z/2,w+.26,rise,z+.24,tiles);
    a.box(w/2,h+rise-.04,z/2,w+.3,.1,.15,roof);
    for(const edge of [0,z])a.box(w/2,h-.03,edge,w+.28,.13,.15,trim);
    a.box(w-.25,.1,z+.09,.12,h-.08,.13,trim);
  }else{
    for(const y of [.12,z-.12])a.box(w/2,h,y,w,.29,.18,trim);
    for(const x of [.12,w-.12])a.box(x,h,z/2,.18,.29,z,trim);
    // One service bay per street frontage; attached wings share their plant.
    if(b.uid===b.site){
      const x=w*.27,y=z*.35;
      a.box(x,h,y,1.84,.16,1.36,trim);a.box(x,h+.16,y,1.66,.61,1.18,roof);
      for(let k=-2;k<=2;k++)a.box(x+k*.26,h+.77,y,.1,.04,.94,wall);
    }
  }
  if(d===DISTRICTS.commercial){a.box(w/2,.3,z+.22,w-.5,.9,.14,glass);a.box(w/2,1.35,z+.6,w+.4,.13,1.3,trim);a.box(w/2,1.49,z+1.2,w+.35,.1,.08,lit);if(b.uid===b.site)a.box(w-.57,2,z+.23,.37,1.4,.15,lit);}
  else if(d===DISTRICTS.freight){for(let x=1;x<w;x+=1.05)a.box(x,0,z+.08,.11,h,.12,trim);a.box(w*.5,.1,z+.1,w*.55,2.4,.2,trim);for(let k=0;k<7;k++)a.box(w*.5,.2+k*.32,z+.24,w*.54,.055,.06,roof);}
  else{a.box(w*.5,.02,z+.15,2.1,2.25,.15,glass);a.box(w*.5,2.25,z+.55,3.2,.18,1.3,trim);}
  const group=a.finish();
  if(b.uid===b.site){
    const sign=label(b.sign,d===DISTRICTS.commercial?'#94c4b5':'#d2c4a6',192);
    sign.position.set(w*.5,Math.min(h+.25,2.65),z+.7);sign.scale.set(1.9,.47,1);
    sign.material.depthTest=true;if(b.uid===b.site)group.add(sign);else{sign.material.map.dispose();sign.material.dispose();}
  }
  group.position.set(b.x,0,b.y);return group;
}
const wheel=new THREE.CylinderGeometry(.5,.5,1,8).rotateZ(Math.PI/2).toNonIndexed();
export function propAsset(o){
  const a=new Batch(),dark=mat(0x25383c),metal=mat(0x63736e,.55,.4),rubber=mat(0x172327);
  if(o.kind==='car'||o.kind==='truck'){
    const truck=o.kind==='truck',len=truck?4.5:2.9,w=truck?1.9:1.45,paint=mat(truck?0x756f5f:[0x687b7b,0x78675c,0x778584][Math.floor(o.x+o.y)%3],.47,0),glass=mat(0x233c48,.22,0);
    a.box(0,.26,0,w,.55,len,paint);a.box(0,.81,truck?-.95:.15,w*.83,.53,truck?1.35:1.4,glass);a.box(0,1.34,truck?-.95:.15,w*.87,.07,truck?1.4:1.45,paint);if(truck)a.box(0,.75,.95,w,1.1,2.2,mat(0x84745a));
    const cabin=truck?-.95:.15;
    for(const side of [-1,1]){
      a.box(side*w*.412,.8,cabin,.058,.55,.091,paint);
      a.box(side*w*.486,.85,cabin-.49,.22,.108,.16,metal);
      a.box(side*w*.41,1.29,cabin,.059,.105,1.36,paint);
      for(const z of [-len*.32,len*.32]){
        const x=side*w*.48;
        a.part(wheel,x,.042,z,.275,.55,.55,rubber);
        a.part(wheel,x+side*.126,.184,z,.052,.266,.266,metal);
      }
    }
    a.box(0,.39,-len*.5,w*.55,.26,.075,rubber);
    for(const y of [.46,.57])a.box(0,y,-len*.5-.04,w*.51,.027,.025,metal);
    if(truck)for(let z=.16;z<2;z+=.65)a.box(0,1.845,z,w,.043,.077,dark);
    else a.box(0,.804,-1.09,w*.8,.042,.65,paint);
    for(const x of [-w*.32,w*.32]){a.box(x,.48,len*.51,.34,.19,.06,mat(0xffdf9b,.7,0,.65));a.box(x,.48,-len*.51,.3,.15,.06,mat(0xb52d22,.7,0,.35));}a.box(0,.2,len*.51,w+.06,.13,.12,metal);
  }else if(o.kind==='lamp'){a.cylinder(0,0,0,.09,3.3,metal);a.box(.25,3.22,0,.63,.1,.14,metal);a.box(.56,3.15,0,.36,.1,.25,mat(0xffc57b,.8,0,2.3));}
  else if(o.kind==='tree'){a.cylinder(0,0,0,.16,2,mat(0x51493c));for(let i=0;i<6;i++){const angle=i*1.9+o.x,w=.76+.18*Math.sin(i+o.y),h=1.59+.12*i+.21*Math.cos(o.x);a.sphere(Math.cos(angle)*.58,h,Math.sin(angle)*.58,w,.72+.07*i,w*.89,mat([0x223930,0x324c3b,0x425640,0x566343,0x516b53,0x637650][i]));}}
  else if(o.kind==='container'){const color=mat(o.color||0x82634c);a.box(0,0,0,2.15,1.95,3.7,color);for(let z=-1.7;z<1.8;z+=.27)for(const x of [-1.09,1.09])a.box(x,.12,z,.08,1.72,.075,dark);for(const x of [-.99,.99])for(const z of [-1.76,1.76])a.box(x,0,z,.13,2.03,.13,metal);a.box(0,1.96,0,2.2,.1,3.75,metal);}
  else if(o.kind==='barrier'){a.box(0,0,0,1.55,.22,.65,mat(0x777c70));a.box(0,.22,0,1.4,.67,.4,mat(0x9b937e));for(let x=-.55;x<.65;x+=.4)a.box(x,.52,.21,.22,.19,.02,mat(0xe3b051));}
  else if(o.kind==='metro'){a.box(0,0,0,3.8,.18,2.8,metal);for(const x of [-1.65,1.65])for(const z of [-1.15,1.15])a.box(x,.18,z,.13,2.4,.13,metal);a.box(0,2.58,0,3.8,.2,2.75,mat(0x729994,.4,.25));a.box(0,2.77,1.39,3.8,.08,.06,mat(0x65eacb,.7,0,2));for(let i=0;i<6;i++)a.box(0,.05+i*.035,-.8+i*.31,2.6,.06,.3,dark);}
  else if(o.kind==='gate'){for(const x of [-2.4,2.4]){a.box(x,0,0,.32,3.4,.32,metal);a.box(x,0,0,.9,.35,.9,dark);}a.box(0,3.28,0,5.1,.26,.32,metal);a.box(0,3.53,0,2.4,.62,.18,mat(0x2b5650));a.box(0,3.75,.12,2.2,.08,.04,mat(0x87e8b6,.7,0,1.5));}
  else{a.box(0,0,0,.65,.73,.68,mat(0x415b4c));a.box(0,.73,0,.72,.09,.74,metal);}
  const g=a.finish();g.position.set(o.x,0,o.y);g.rotation.y=(o.rot||0)*Math.PI/2;
  if(o.kind==='metro'||o.kind==='gate'){const s=label(o.kind==='metro'?'M / 地铁入口':'07 / QUARANTINE','#91efd3');s.position.set(0,o.kind==='metro'?3.08:4.17,0);g.add(s);}return g;
}
export function crateAsset(){const a=new Batch(),base=mat(0x806644),trim=mat(0x423c30),light=mat(0xe8b860,.7,0,.55);a.box(0,.03,0,.95,.49,.72,base);for(const x of [-.34,.34])a.box(x,.02,0,.11,.53,.78,trim);a.box(0,.25,.37,.18,.14,.04,light);const group=a.finish();const lid=new THREE.Group();lid.position.set(0,.52,-.35);const l=new Batch();l.box(0,0,.35,1,.1,.74,base);l.box(0,.09,.35,.82,.035,.58,trim);lid.add(l.finish());group.add(lid);return {group,lid};}
