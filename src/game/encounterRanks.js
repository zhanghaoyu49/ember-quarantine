// Fixed district quotas. A separate seeded order leaves loot and event RNG untouched.
import {rng} from './config.js';
const quotas={south:[1,0],homes:[4,0],market:[4,0],medical:[4,2],metro:[4,2],freight:[6,4]};

export function encounterRanks(sites,seed){
 const ranks=new Map(),random=rng(seed^0x51d13417);
 for(const [region,[veterans,elites]] of Object.entries(quotas)){
  const posts=sites.filter(s=>s.region===region&&s.type!=='boss')
   .map(s=>({site:s,order:random()})).sort((a,b)=>a.order-b.order);
  const priority=[...posts].sort((a,b)=>Number(b.site.duty==='watch')-Number(a.site.duty==='watch'));
  for(const {site} of priority.slice(0,elites))ranks.set(site.id,'elite');
  for(const {site} of posts.filter(p=>!ranks.has(p.site.id)).slice(0,veterans))ranks.set(site.id,'veteran');
 }
 return ranks;
}
export const firingSlots={south:2,homes:2,market:3,medical:3,metro:3,freight:3};
