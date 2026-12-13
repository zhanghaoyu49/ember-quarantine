import {stationModels} from './station-models.mjs';
import {clinicModels} from './clinic-models.mjs';
// Offline originals. Run with Node from the repository root.
import {interiorKits} from './interior-kits.mjs';
import * as T from 'three';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {mkdir,writeFile} from 'node:fs/promises';
globalThis.FileReader=class{
 readAsArrayBuffer(blob){blob.arrayBuffer().then(b=>{this.result=b;this.onloadend?.();});}
};
const paint=(color,metalness=.25,roughness=.55,emissive=0)=>new T.MeshStandardMaterial({color,metalness,roughness,emissive});
const steel=paint(0x526371,.66),dark=paint(0x25363b),cream=paint(0xd9d2b7),red=paint(0xa64c35),glass=paint(0x588c84,.42,.2),amber=paint(0xe3a15e,.25,.38,0x49300c);
const models={
 ...stationModels({dark,steel,cream,amber,red,paint}),
 ...clinicModels({dark,steel,cream,amber,paint}),
 ...interiorKits({steel,dark,cream,red,glass,amber,paint}),
 ventilator(add){
  add('box',[0,0,0],[1.9,1.8,.23],dark);
  add('dial',[0,0,.17],[.82,.82,.28],steel);
  for(let i=0;i<8;i++){const t=i*Math.PI/4;add('blade',[.39*Math.cos(t),.39*Math.sin(t),.36],[.83,.32,.09],cream,t+.29);}
  add('dial',[0,0,.41],[.15,.15,.1],red);
  for(let i=-3;i<=3;i++)add('box',[0,i*.21,.52],[1.62,.034,.04],steel);
 },
 marquee(add){
  add('box',[0,0,0],[3.6,1.12,.42],steel);
  for(let i=-1;i<=1;i++)add('box',[0,i*.39,.26],[3.7,.075,.13],amber);
  for(let i=-7;i<=7;i++){add('box',[i*.22,0,.34],[.07,.23+(i%3)*.035,.09],cream);}
  for(const s of [-1,1])add('box',[s*1.86,0,.07],[.11,1.36,.53],red);
 },
 oxygen(add){
  for(const x of [-.53,.06,.64]){
   add('tank',[x,0,0],[.22,.75,.22],glass);
   add('tank',[x,.45,0],[.08,.17,.08],steel);
   add('dial',[x,.52,.13],[.115,.115,.052],cream);
   add('box',[x,-.03,.21],[.24,.19,.025],cream);
  }
  add('box',[.055,-.35,0],[1.7,.12,.6],dark);
 },
 drum(add){
  for(const x of [-.65,.65])add('box',[x,-.34,0],[.21,.85,1.22],amber);
  add('reel',[0,0,0],[.54,1.29,.54],steel);
  for(let i=-5;i<=5;i++)add('reel',[i*.106,0,0],[.59,.067,.59],dark);
  for(const x of [-.7,.7])add('reel',[x,0,0],[.68,.1,.68],red);
 }
};
const dest='public/art/city';await mkdir(dest,{recursive:true});
for(const [id,build] of Object.entries(models)){
 if(process.argv.length>2&&!process.argv.slice(2).includes(id))continue;
 const batches=new Map();
 function add(shape,pos,scale,m,angle=0){
  let geo=shape==='tyre'?new T.TorusGeometry(.5,.043,5,22):shape==='box'?new T.BoxGeometry(1,1,1):shape==='blade'?new T.SphereGeometry(.5,8,4):new T.CylinderGeometry(1,1,1,16);
  if(geo.index)geo=geo.toNonIndexed();geo.scale(...scale);
  if(shape==='dial')geo.rotateX(Math.PI/2);
  if(shape==='reel')geo.rotateZ(Math.PI/2);
  geo.rotateZ(angle);geo.translate(...pos);
  if(!batches.has(m))batches.set(m,[]);batches.get(m).push(geo);
 }
 build(add);const root=new T.Group();root.name=id;
 for(const [mat,gs] of batches)root.add(new T.Mesh(mergeGeometries(gs,false),mat));
 const bytes=await new GLTFExporter().parseAsync(root,{binary:true,onlyVisible:true});
 await writeFile(dest+'/'+id+'.glb',Buffer.from(bytes));
}
