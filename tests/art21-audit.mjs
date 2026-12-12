import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';

if(!process.env.BASELINE_ROOT)throw Error('Set BASELINE_ROOT to the Art 2.0 worktree');
async function load(root){
 const get=path=>import(pathToFileURL(resolve(root,'src',path+'.js')));
 const {Game}=await get('game/engine');
 const {createCity,blocked}=await get('game/city');
 const {SPAWN,EXITS}=await get('game/config');
 const {stairs,track}=await get('world/transit');
 const {bridges,channel,cordon,roads,piers}=await get('world/geography');
 const {searchPoints,encounters,buildings}=await get('world/plan');
 const city=createCity(),game=new Game();
 const lengths=roads.map(([w,p])=>p.slice(1).reduce((v,[x,y],i)=>v+Math.hypot(x-p[i][0],y-p[i][1]),0));
 let blockedMetres=0;
 for(const [,p] of roads)for(let i=1;i<p.length;i++){
  const [x,y]=p[i-1],[u,v]=p[i],length=Math.hypot(x-u,y-v),n=Math.ceil(10*length);
  for(let k=0;k<n;k++){
   const a=x+(u-x)*(k+.5)/n,b=y+(v-y)*(k+.5)/n;
   if(Math.min(a,b,252-a,252-b)>.45&&blocked(city,a,b))blockedMetres+=length/n;
  }
 }
 return {game,anchors:{SPAWN,EXITS,stairs,track,bridges,channel,piers,searchPoints,encounters,handles:city.gates.map(g=>g.handle)},
  layout:{cordon,buildings,props:city.props},roads:{paths:roads.length,metres:+lengths.reduce((v,n)=>v+n,0).toFixed(1),blockedMetres:+blockedMetres.toFixed(1)}};
}
const old=await load(process.env.BASELINE_ROOT),now=await load(process.cwd());
assert.deepEqual(now.anchors,old.anchors);
const report={unchanged:Object.keys(now.anchors),roads:{before:old.roads,after:now.roads},layout:{},placements:[]};
for(const name of Object.keys(now.layout)){
 const a=old.layout[name],b=now.layout[name];
 const changed=(x,y)=>x.filter(o=>!y.some(p=>JSON.stringify(p)===JSON.stringify(o)));
 report.layout[name]={removed:changed(a,b),added:changed(b,a)};
}
for(const seed of [...Array(250).keys(),806,902,807,910,808,919,918,920]){
 old.game.start(seed);now.game.start(seed);
 const a=old.game.city,b=now.game.city;
 for(const group of ['boxes','enemies','operations']){
  assert.equal(a[group].length,b[group].length);
  for(const [i,p] of a[group].entries()){
   const q=b[group][i];
   for(const field of ['id','type','style','kind','table','key','room','region','layer','site','fixed'])assert.deepEqual(q[field],p[field]);
   const coords=t=>[t.x,t.y,...(t.parking?[t.parking.x,t.parking.y]:[])].map(n=>+n.toFixed(4));
   const from=coords(p),to=coords(q);
   if(JSON.stringify(from)!==JSON.stringify(to))report.placements.push({seed,group,id:p.id,from,to});
  }
 }
}
writeFileSync(process.env.REPORT||'docs/art21/audit.json',JSON.stringify(report,null,2)+'\n');
console.log(report.roads,report.placements.length,[...new Set(report.placements.map(p=>p.id))].slice(0,30));
