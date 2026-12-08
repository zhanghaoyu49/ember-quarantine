// Sample a real, reachable firing lane at an authored post, leaving every other actor live.
import {writeFileSync} from 'node:fs';
import {Game} from '../src/game/engine.js';
import {blocked,lineClear} from '../src/game/city.js';
import {layerOf} from '../src/world/transit.js';
const ids=['south-post-radio-yard','market-post-inn-desk','homes-post-garage','medical-post-emergency','metro-post-ticket-hall','metro-post-control','freight-post-bonded-east'];
const rows=[];
for(const seed of [806,910,919,1729])for(const id of ids){
 const g=new Game();g.start(seed);const e=g.enemies.find(a=>a.id===id);
 let position;
 for(const r of [6,5,4,3]){for(let i=0;i<24;i++){
  const a=i*Math.PI/12,x=e.x+r*Math.cos(a),y=e.y+r*Math.sin(a),p={x,y,layer:e.layer};
  if(!blocked(g.city,x,y,.45,e.layer)&&lineClear(g.city,e,p)&&
    !g.enemies.some(n=>layerOf(n)===layerOf(p)&&Math.hypot(n.x-x,n.y-y)<1.5)){position=p;break;}
 }if(position)break;}
 if(!position)throw Error(id);
 Object.assign(g.player,position);const shooters=new Set();let hits=0,shots=0;
 for(let t=0;t<240&&g.mode==='playing';t++){
  const hp=g.player.hp,ammo=g.enemies.map(e=>e.ammo);
  g.step(.05,{x:0,y:0});
  for(const [i,n] of g.enemies.entries())if(n.ammo<ammo[i]){shooters.add(n.id);shots++;}
  if(g.player.hp<hp)hits++;
 }
 rows.push({seed,id,x:position.x,y:position.y,layer:layerOf(position),deployed:g.enemies.length,shooters:[...shooters],shots,hits,hp:g.player.hp,seconds:+g.elapsed.toFixed(2)});
}
writeFileSync(process.env.DISTRICT_REPORT||'docs/combat/after/districts.json',JSON.stringify(rows,null,2)+'\n');
