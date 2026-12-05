import {exchange} from '../raid/fieldEquipment.js';
import {fieldSlots,comparison} from './fieldGear.js';
import {items,rarity} from '../raid/items.js';
import {place,split,organize,transfer} from '../raid/inventory.js';
import {tables} from '../raid/containers.js';
import {patch} from './domPatch.js';
import {card,detail,gridView} from './itemCards.js';
export function mountInventory(game,audio){
 const panel=document.querySelector('#raid-pack'),toggle=document.querySelector('#bag-toggle');
 let revision=-1,selection=null,rotation=false,oldPack=null,notice='',grade=0,inspect=null,dropId=null,swap=null,worn=null,tab=null,source=null;
 function message(text,tier=0){notice=text;grade=tier;}
 function togglePack(){if(game.mode!=='playing')return;if(game.pack.panel)game.pack.close();else{game.pack.panel=true;game.pack.revision++;}refresh();}
 toggle.onclick=()=>{togglePack();toggle.blur();};
 window.addEventListener('keydown',e=>{if(e.code==='Tab'&&game.mode==='playing'){e.preventDefault();if(!e.repeat)togglePack();}});
 function selected(){for(const g of [game.pack.bag,game.pack.safe]){const i=g.items.find(i=>i.id===selection);if(i)return {g,i};}return {};}
 function refresh(){
  const p=game.pack;panel.hidden=game.mode!=='playing'||!p.panel;toggle.hidden=game.mode!=='playing';
  if(panel.hidden){if(panel.contains(document.activeElement))document.activeElement.blur();selection=null;inspect=null;swap=null;worn=null;tab=null;source=null;notice='';dropId=null;revision=-1;return;}
  if(revision===p.revision&&p===oldPack)return;
  revision=p.revision;oldPack=p;
  const b=p.search,{i}=selected(),revealed=b?.contents.slice(0,b.revealed)||[];
  const loot=b?'<section class="search-results"><h4>'+tables[b.kind][0]+' · '+(b.opened?'搜索完成':'正在辨认')+'</h4><div class="finds">'+revealed.map(o=>'<div data-node="find-'+o.id+'">'+card(o,'data-take="'+o.id+'" draggable="true" title="快捷拾取"')+'<button data-info="'+o.id+'" aria-label="查看'+items[o.type].name+'详情">详情</button>'+(items[o.type].equip?'<button data-equip="'+o.id+'">装备</button>':'')+'</div>').join('')+(!b.opened?'<span class="unknown">辨认中…</span>':!revealed.length?'已清空':'')+'</div></section>':'';
  const equipped=worn&&game.equipment[worn];panel.dataset.search=String(!!b);
  const inspected=inspect&&(revealed.find(o=>o.id===inspect)||i?.id===inspect&&i);
  if(b!==source){tab=b?'loot':'bag';source=b;}
  tab??='bag';panel.dataset.tab=tab;
  const tabs='<nav class="pack-tabs">'+[['gear','装备'],['bag','携行'],...(b?[['loot','搜索']]:[])].map(([k,v])=>'<button data-tab="'+k+'" aria-pressed="'+(tab===k)+'">'+v+'</button>').join('')+'</nav>';
  patch(panel,'<header><b>'+(b?'现场搜索':'随身背包')+'</b>'+tabs+'<button data-action="close">关闭 ×</button></header><div class="pack-scroll">'+loot+fieldSlots(game)+'<section class="pack-pair">'+[p.bag,p.safe].map(g=>'<div><h4>'+(g.secure?'安全箱':'背包')+' · '+g.w+'×'+g.h+'</h4>'+gridView(g,g.secure?'safe':'bag',selection)+'</div>').join('')+'</section>'+(equipped?'<div class="gear-compare"><b>'+items[equipped.type].name+'</b><button data-remove="'+worn+'">卸下装备</button></div>':'')+(inspected?comparison(game,inspected)+detail(inspected,[...p.bag.items,...p.safe.items].filter(o=>o.type===inspected.type).reduce((a,o)=>a+o.qty,0)):'')+'<footer>'+['整理',...(i?.type&&items[i.type].equip?['装备']:[]),...(i?.type&&items[i.type].use==='heal'&&p.bag.items.includes(i)?['选为医疗品']:[]),...(i?['详情','旋转','拆分','转移',dropId===i.id?'确认丢弃':'丢弃']:[])].map(a=>'<button data-action="'+a+'">'+a+'</button>').join('')+'</footer></div><output class="raid-notice tier'+grade+'" role="status">'+notice+(swap?'<div><button data-route="cancel">取消更换</button>'+(p.search?'<button data-route="container">放回容器</button>':'')+'<button data-route="ground">确认放在脚边</button></div>':'')+'</output>');
 }
 function pick(id){const p=game.pack,i=p.search?.contents.find(o=>o.id===id);if(!i)return;
  if(!p.take(id)){message('背包没有足够的连续空格');return;}
  const d=items[i.type];message('已拾取 · '+rarity[d.tier]+'　'+d.name,d.tier);
  audio?.tone(d.tier>=3?790:430,.09,'sine',.04);if(d.tier>=3)setTimeout(()=>audio?.tone(1030,.13,'sine',.035),85);
 }
 function position(target,id){
  const gridEl=target.closest('[data-grid]');if(!gridEl)return;
  const dest=game.pack[gridEl.dataset.grid],{g,i}=selected();if(!i||i.id!==id)return;
  const n=Number(target.closest('[data-cell]')?.dataset.cell);
  if(Number.isInteger(n)){
   if(place(dest,i,n%dest.w,Math.floor(n/dest.w),rotation)){if(dest!==g)g.items.splice(g.items.indexOf(i),1);message('已移动');}
   else message(dest.secure&&!items[i.type].secure?'此物品不能放入安全箱':'此处空间不足或格子已占用');
  }else{
   const other=dest.items.find(j=>j.id===target.closest('[data-item]')?.dataset.item);
   if(other&&other!==i&&other.type===i.type&&!!other.bound===!!i.bound&&!!other.found===!!i.found&&!!other.locked===!!i.locked){
    const n=Math.min(items[i.type].stack-other.qty,i.qty);i.qty-=n;other.qty+=n;if(!i.qty)g.items.splice(g.items.indexOf(i),1);message(n?'已合并物品':'目标堆叠已满');
   }else message('只能合并相同物品');
  }
 }
 panel.onclick=e=>{
  const t=e.target.closest('button');if(!t)return;const p=game.pack,{i,g}=selected();
  function equip(request){
   const outcome=exchange(game,request);swap=outcome.decision?request:null;
   if(outcome.ok){selection=null;inspect=null;worn=null;}message(outcome.text);
  }
  if(t.dataset.tab){tab=t.dataset.tab;worn=null;inspect=null;}
  else if(t.dataset.route){if(t.dataset.route==='cancel'){swap=null;message('已取消更换');}else if(swap)equip({...swap,route:t.dataset.route});}
  else if(t.dataset.equip)equip({id:t.dataset.equip});
  else if(t.dataset.remove)equip({remove:t.dataset.remove});
  else if(t.dataset.worn){worn=t.dataset.worn;inspect=null;swap=null;selection=null;}
  else if(t.dataset.take)pick(t.dataset.take);
  else if(t.dataset.info)inspect=inspect===t.dataset.info?null:t.dataset.info;
  else if(t.dataset.item){selection=t.dataset.item;worn=null;swap=null;rotation=!!selected().i?.rot;inspect=null;dropId=null;}
  else if(t.hasAttribute('data-cell'))position(t,selection);
  else switch(t.dataset.action){
   case 'close':p.close();break;case '整理':message(organize(p.bag)?'背包已整理':'未找到更合适的布局');break;
   case '装备':equip({id:i.id});break;
   case '选为医疗品':p.medType=i.type;message('快捷治疗已选 · '+items[i.type].name);break;
   case 'cancel-gear':inspect=null;swap=null;break;
   case '详情':inspect=inspect===i.id?null:i.id;break;
   case '旋转':rotation=!i.rot;message(place(g,i,i.x,i.y,rotation)?'已旋转':'当前格无法旋转，请选择另一片空位');break;
   case '拆分':message(split(g,i)?'已拆分堆叠':'需要至少两件物品和一块空位');break;
   case '转移':message(transfer(g.items,g===p.bag?p.safe:p.bag,i.id)?'转移成功':g===p.bag&&!items[i.type].secure?'此物品禁止进入安全箱':'目标没有连续空位');break;
   case '丢弃':dropId=i.id;message('再次确认后，将留在当前位置');break;
   case '确认丢弃':p.drop(g,i);selection=null;dropId=null;message('已放在脚边');break;
  }
  if(e.detail>0&&document.activeElement===t)t.blur();p.sync();refresh();
  if(t.dataset.info||t.dataset.worn||t.dataset.action==='详情')panel.querySelector('.gear-compare,.item-detail')?.scrollIntoView({block:'nearest'});
 };
 panel.ondragstart=e=>{const t=e.target.closest('[data-item],[data-take]');if(!t)return;selection=t.dataset.item||null;rotation=!!selected().i?.rot;e.dataTransfer.setData('text/plain',t.dataset.take||selection);};
 panel.ondragover=e=>e.preventDefault();
 panel.ondrop=e=>{e.preventDefault();const id=e.dataTransfer.getData('text/plain');
  if(game.pack.search?.contents.some(i=>i.id===id)&&e.target.closest('[data-grid=bag]'))pick(id);else position(e.target,id);
  game.pack.sync();refresh();};
 return refresh;
}
