import {stallMount} from './marketFrontage.js';
// Metres, Y-up. These mount on an existing counter, roof, workbench or tunnel wall.
const fittings=[
 ['lantern',...stallMount('lantern',2.45)],['tea',...stallMount('tea',1.02)],['news',...stallMount('news',.98)],['scale',...stallMount('scale',.98)],
 ['drip',24.65,.11,78],['monitor',33.3,1.3,78.1],['linen',29.67,1.3,87.22],['xray',41.23,.62,76.41],
 ['relaypanel',111.45,.23,90.98],['pump',110.44,.18,88.98],['isolator',137.3,1.63,43.4],['hose',111.07,.27,90.97]
];
export const detailAssets=[
 {id:'valve-block',model:'traction-valve',layer:'platform',position:[111.51,2.07,90.57],scale:.91,near:16},
 {id:'service-tools',model:'service-toolbox',layer:'platform',position:[101,.913,79],scale:1,near:17},
 ...[108.9,130.1].map((x,i)=>({id:'station-pa-'+i,model:'public-address',layer:'street',position:[x,2.69,45.49],scale:.83,near:20})),
 {id:'cycle-mulberry',model:'roadster',layer:'street',position:[188.45,.084,161.19],scale:1,near:19},
 {id:'cycle-bread',model:'roadster',layer:'street',position:[214,.084,196.16],scale:.96,near:19},
 {id:'ward-tray',model:'care-tray',layer:'street',position:[31.15,.98,79.1],scale:1,near:15},
 {id:'bread-display',model:'bread-bin',layer:'street',position:[214.84,1.3,193],scale:1,near:18},
 {id:'lab-bay',model:'monitor',layer:'street',position:[53.14,1.3,95.5],scale:1,near:18},
 ...fittings.map(([model,x,y,z],i)=>({id:'fitting-'+model,model,layer:i<8?'street':'platform',position:[x,y,z],scale:1,near:24})),
 {id:'market-canopy',model:'marquee',layer:'street',position:stallMount('tea',2.35,.8),scale:.83,near:23},
 {id:'cinema-board',model:'marquee',layer:'street',position:[144,1.77,172.78],scale:.8,near:22},
 {id:'post-hvac',model:'condenser',layer:'street',position:[15.09,.33,240.02],scale:.56,near:19},
 {id:'triage-kit',model:'coldchain',layer:'street',position:[26.99,1.85,238.8],scale:1,near:21},
 {id:'aid-kit',model:'coldchain',layer:'street',position:[18.53,1.85,171],scale:1,near:21},
 {id:'counter-stock',model:'dispensary',layer:'street',position:[100.98,1.30,190.5],scale:1,near:19},
 {id:'ward-gases',model:'oxygen',layer:'street',position:[36.02,1.828,77.04],scale:.8,near:26},
 {id:'service-exhaust',model:'ventilator',layer:'platform',position:[148.2,2.31,42.58],scale:.98,near:26},
 {id:'port-cable',model:'drum',layer:'street',position:[215,1.822,31],scale:.8,near:24}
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
