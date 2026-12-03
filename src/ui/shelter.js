import {lobby,fitting} from './lobby.js';
import {stockUI} from './warehouseView.js';
import {reportView} from './reportView.js';
import {trader} from './tradeView.js';
import {patch} from './domPatch.js';
import {total} from '../raid/items.js';
import {presets,supply,depart,relief} from '../raid/loadout.js';
import {claim,deposit} from '../raid/economy.js';
import {readSave,transact,recoverBackup,BACKUP} from '../raid/save.js';
import {settle} from '../raid/settlement.js';

import {upgrade,craft} from '../raid/hideout.js';
import {facilitiesView} from './facilitiesView.js';
const sections={home:'安全屋',stock:'仓库',plan:'出击配装',shop:'商人',facilities:'设施建设'};
const money=n=>'¥'+Math.round(n).toLocaleString();
const btn=(key,label,attrs='')=>'<button data-op="'+key+'" '+attrs+'>'+label+'</button>';
const option=(v,label,sel)=>'<option value="'+v+'" '+(v===sel?'selected':'')+'>'+label+'</option>';
export function shelter(game,launch){
 const host=document.querySelector('#shelter');
 let tab='home',status='',activeId=null,lastSafe='',busy=false;
 function current(){return readSave(localStorage);}
 const stock=stockUI(),shop=trader();let station='store';
 let slot='weapon';
 let confirmLoss=false;
 function draw(){
  if(host.hidden)return;const s=current();
  let content='';
  if(tab==='home'){
   content=lobby(s,confirmLoss);
  content+='<div class="base-settings"><label>画质 <select data-quality>'+['auto','high','medium','low'].map((k,n)=>option(k,['自动','高','中','低'][n],document.querySelector('#quality').value)).join('')+'</select></label>'+btn('orient','切换横屏')+'</div>';
  }else if(tab==='plan'){
   content=fitting(s,slot);
  }else if(tab==='stock'){
   content=stock.draw(s);
  }else if(tab==='shop'){
   content=shop.draw(s);
  }else if(tab==='facilities'){content=facilitiesView(s,station);
  }else if(tab==='report'&&s.last){content=reportView(s);
  }
  host.dataset.tab=tab;
  patch(host,'<div class="shelter-shell"><header><strong class="wordmark"><i></i>余烬封锁区</strong><nav>'+Object.entries(sections).map(([k,v])=>btn(k,v,'aria-current="'+(k===tab)+'"')).join('')+(s.last?btn('report','行动记录'):'')+'</nav><div class="accounts"><span><small>可用现金</small><b id="cash">'+money(s.cash)+'</b></span><span><small>仓库估值</small><b>'+money(total(s.stock))+'</b></span></div></header><main>'+content+'</main><output role="status">'+status+'</output></div>');

 }
 async function action(fn){if(busy)return;busy=true;try{await transact(fn);status='';}catch(e){status=e.message;}finally{busy=false;draw();}}
 host.onchange=e=>{
  const t=e.target;
  if(t.hasAttribute('data-quality')){const q=document.querySelector('#quality');q.value=t.value;q.dispatchEvent(new Event('change'));}
  if(t.dataset.slot)action(s=>{s.plan[t.dataset.slot]=t.dataset.slot==='rounds'?Number(t.value):t.value;});
  if(t.hasAttribute('data-filter')){stock.u.filter=t.value;stock.u.quote=null;draw();}
  if(t.hasAttribute('data-order')){stock.u.sort=t.value;draw();}
  if(t.dataset.check){if(t.checked)stock.u.checked.add(t.dataset.check);else stock.u.checked.delete(t.dataset.check);stock.u.quote=null;draw();}
 };
 host.oninput=e=>{if(e.target.hasAttribute('data-qty')){shop.quantity(e.target.value);draw();return;}if(e.target.hasAttribute('data-query')){stock.u.query=e.target.value;draw();}};
 host.ondragstart=e=>{const t=e.target.closest('[data-item]');if(t){stock.pick(t.dataset.item);e.dataTransfer.setData('text/plain',t.dataset.item);}};
 host.ondragover=e=>{if(e.target.closest('[data-grid=stock]'))e.preventDefault();};
 host.ondrop=e=>{const t=e.target.closest('[data-cell],[data-item]'),id=e.dataTransfer.getData('text/plain');if(!t||!id)return;e.preventDefault();
  action(s=>t.dataset.item?stock.stack(s,id,t.dataset.item):stock.move(s,id,Number(t.dataset.cell)));};
 host.onclick=async e=>{
  if(tab==='stock'){
   const piece=e.target.closest('[data-item]'),cell=e.target.closest('[data-cell]');
   if(piece){stock.pick(piece.dataset.item);if(current().stock.find(i=>i.id===stock.u.id)?.fresh)await action(s=>{s.stock.find(i=>i.id===stock.u.id).fresh=false;});else draw();return;}
   if(cell&&stock.u.id){await action(s=>stock.move(s,stock.u.id,Number(cell.dataset.cell)));return;}
  }
  const t=e.target.closest('[data-op]');if(!t||busy)return;const op=t.dataset.op;
  if(['aisle','offer','cancel-buy'].includes(op)){shop.choose(op,t.dataset.key||t.dataset.type);draw();if(op==='offer')host.querySelector('.trade-confirm').scrollIntoView({block:'nearest'});return;}
  if(op==='station'){station=t.dataset.key;draw();return;}
  if(op==='slot'){slot=t.dataset.key;draw();return;}
  if(op in sections||op==='report'){tab=op;status='';confirmLoss=false;draw();return;}
  if(op==='recover'&&!confirmLoss){confirmLoss=true;status='上次离开时行动仍在进行。确认后将按撤离失败结算。';draw();return;}
  if(op==='orient'){await document.querySelector('#landscape').onclick();status=document.querySelector('#rotate-hint').textContent;draw();return;}
  if(op==='launch'){let kit;await action(s=>{kit=depart(s);});if(kit&&!status){activeId=kit.id;lastSafe='';host.hidden=true;launch(kit);}return;}
  await action(s=>{
   if(s.active&&op!=='recover')throw Error('请先结算上次行动');
   switch(op){
    case 'upgrade':upgrade(s,t.dataset.key);break;case 'craft':craft(s,t.dataset.type);break;
    case 'recover':settle(s,s.active.id,null);confirmLoss=false;tab='report';break;
    case 'equip':s.plan[t.dataset.key]=t.dataset.key==='rounds'?Number(t.dataset.type):t.dataset.type;break;
    case 'preset':s.plan={...presets[t.dataset.key]};break;
    case 'supply':supply(s);break;case 'relief':relief(s);break;
    case 'pay':shop.pay(s);break;
    case 'inspect':case 'layout':case 'arrange':case 'select':case 'sell':case 'sell-one':case 'sell-confirm':case 'cancel':case 'rotate':case 'split':case 'lock':stock.operate(s,op,t);break;
    case 'claim':claim(s);break;
    case 'pocket':{const i=s.stock.find(i=>i.id===t.dataset.id);const g=makePocket(s);if(!i||!transfer(s.stock,g,i.id))throw Error('安全箱空间不足');s.pocket=g.items;break;}
    case 'unpack':{const j=s.pocket.findIndex(i=>i.id===t.dataset.id);if(j>=0)deposit(s,s.pocket.splice(j,1)[0]);break;}
   }
  });
 };
 async function finish(){
  if(!activeId)return;const id=activeId;await transact(s=>settle(s,id,game));activeId=null;tab='report';host.hidden=false;draw();
 }
 function checkpoint(){if(!activeId)return;const safe=JSON.stringify(game.pack.safe.items);if(safe===lastSafe)return;lastSafe=safe;const id=activeId;
  transact(s=>{if(s.active?.id===id)s.active.safe=JSON.parse(safe);}).catch(()=>{lastSafe='';game.notify('安全箱存档失败');});}
 host.hidden=false;
 transact(()=>{}).then(draw).catch(e=>{
  host.textContent='存档读取失败 · '+e.message;
  if(localStorage.getItem(BACKUP)){const b=document.createElement('button');b.textContent='从 V0.5 备份恢复';host.append(b);
   b.onclick=()=>{if(window.confirm('保留当前故障档副本，并恢复迁移前的资产？')){recoverBackup(localStorage);location.reload();}};}
 });
 window.addEventListener('storage',()=>{if(!host.hidden)draw();});
 return {finish,checkpoint};
}
import {grid,transfer} from '../raid/inventory.js';
function makePocket(s){return {...grid(s.levels.security,1,true),items:s.pocket};}
