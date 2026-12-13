import {stallMount} from './marketFrontage.js';
// Metres, Y-up. These mount on an existing counter, roof, workbench or tunnel wall.
const fittings=[
 ['lantern',...stallMount('lantern',2.45)],['tea',...stallMount('tea',1.02)],['news',...stallMount('news',.98)],['scale',...stallMount('scale',.98)],
 ['drip',26.6,.11,80.25],['monitor',33.1,1.4,78.1],['linen',33,.98,89.5],['xray',40.8,.44,77.5],
 ['relaypanel',123.25,.22,86],['pump',123.4,.18,91],['isolator',123.27,1.68,81],['hose',122.95,.25,91.7]
];
export const detailAssets=[
 ...fittings.map(([model,x,y,z],i)=>({id:'fitting-'+model,model,layer:i<8?'street':'platform',position:[x,y,z],scale:1,near:24})),
 {id:'market-canopy',model:'marquee',layer:'street',position:stallMount('tea',2.35,.8),scale:.83,near:23},
 {id:'cinema-board',model:'marquee',layer:'street',position:[144,1.77,172.78],scale:.8,near:22},
 {id:'post-hvac',model:'condenser',layer:'street',position:[15.09,.33,240.02],scale:.56,near:19},
 {id:'triage-kit',model:'coldchain',layer:'street',position:[26.99,1.85,238.8],scale:1,near:21},
 {id:'aid-kit',model:'coldchain',layer:'street',position:[18.53,1.85,171],scale:1,near:21},
 {id:'counter-stock',model:'dispensary',layer:'street',position:[100.98,1.30,190.5],scale:1,near:19},
 {id:'ward-gases',model:'oxygen',layer:'street',position:[33.5,1.78,78.12],scale:.88,near:26},
 {id:'service-exhaust',model:'ventilator',layer:'platform',position:[115.25,1.63,86.2],scale:.98,near:26},
 {id:'port-cable',model:'drum',layer:'street',position:[215,1.83,31],scale:1,near:30}
];
const models=new Map();
function load(name){
 if(!models.has(name)){
  const url=new URL('art/city/'+name+'.glb',document.baseURI).href;
  models.set(name,import('three/addons/loaders/GLTFLoader.js').then(({GLTFLoader})=>new GLTFLoader().loadAsync(url)).then(g=>g.scene));
 }
 return models.get(name);
}
export function detailDisplay(street,platform){
 const slots=detailAssets.map(asset=>({asset}));let last=null;
 return p=>{
  const layer=p.layer||'street';
  if(last?.layer===layer&&Math.hypot(last.x-p.x,last.y-p.y)<1.5)return;
  last={x:p.x,y:p.y,layer};
  for(const slot of slots){
   const a=slot.asset,[x,,z]=a.position;
   slot.visible=a.layer===layer&&Math.hypot(x-p.x,z-p.y)<a.near;
   if(slot.node){slot.node.visible=slot.visible;continue;}
   if(!slot.visible||slot.pending)continue;slot.pending=true;
   load(a.model).then(source=>{
    const n=source.clone();n.name=a.id;n.position.set(...a.position);n.scale.setScalar(a.scale);n.visible=slot.visible;
    (a.layer==='street'?street:platform).add(n);slot.node=n;
   }).catch(()=>{models.delete(a.model);slot.pending=false;});
  }
 };
}
