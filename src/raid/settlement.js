import {record} from '../operations/archive.js';
import {total} from './items.js';
import {deposit} from './economy.js';
export function settle(s,id,game){
 if(!s.active||s.active.id!==id)return null;
 const win=game?.mode==='win',pack=game?.pack,safe=pack?pack.safe.items:s.active.safe;
 const carried=pack?[...Object.values(game.equipment).filter(Boolean),...pack.bag.items]:s.active.carried||[];
 const kept=structuredClone(win?[...carried,...safe]:safe);
 const summary={win,elapsed:game?.elapsed||0,kills:game?.kills||0,entry:s.active.entry,found:structuredClone(pack?.finds||[]),spent:structuredClone(pack?.spent||[]),kept,lost:win?[]:structuredClone(carried),net:total(kept)-s.active.entry};
 record(s,id,game,summary);
 if(win)for(const i of structuredClone(carried))deposit(s,i);
 s.pocket=structuredClone(safe).map(i=>({...i,found:false}));s.active=null;s.last=summary;return summary;
}
