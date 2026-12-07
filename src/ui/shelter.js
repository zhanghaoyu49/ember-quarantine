import {workshopView} from './workshopView.js';
import {changeModule,repair} from '../raid/workshop.js';
import {archiveView} from './archiveView.js';
import {objectives} from '../operations/archive.js';
import {operationsView,paintBrief} from './operationsView.js';
import {lobby,fitting} from './lobby.js';
import {stockUI} from './warehouseView.js';
import {reportView} from './reportView.js';
import {trader} from './tradeView.js';
import {patch} from './domPatch.js';
import {items,total} from '../raid/items.js';
import {presets,supply,depart,relief} from '../raid/loadout.js';
import {claim,deposit} from '../raid/economy.js';
import {readSave,transact,recoverBackup,recoverV09,V09_BACKUP,BACKUP} from '../raid/save.js';
import {settle} from '../raid/settlement.js';

import {upgrade,craft} from '../raid/hideout.js';
import {facilitiesView} from './facilitiesView.js';
const sections={home:'安全屋',stock:'仓库',plan:'出击配装',shop:'商人',facilities:'设施建设',intel:'行动情报',archive:'档案',bench:'保养台'};
const money=n=>'¥'+Math.round(n).toLocaleString();
const btn=(key,label,attrs='')=>'<button data-op="'+key+'" '+attrs+'>'+label+'</button>';
const option=(v,label,sel)=>'<option value="'+v+'" '+(v===sel?'selected':'')+'>'+label+'</option>';
export function shelter(game,launch,visit){
 const host=document.querySelector('#shelter');
 let tab='home',status='',activeId=null,lastSafe='',busy=false;
 function current(){return readSave(localStorage);}
 const phone=matchMedia('(pointer:coarse) and (max-width:480px), (pointer:coarse) and (orientation:landscape) and (max-height:500px) and (max-width:1000px)');
 let menuOpen=false;
 function closeMenu(){
  menuOpen=false;draw();host.querySelector('#shelter-menu-toggle')?.focus({preventScroll:true});
 }
 phone.addEventListener('change',()=>{menuOpen=false;if(!host.hidden&&host.querySelector('main'))draw();});
 const stock=stockUI(),shop=trader();let station='store';
 const scroll=new Map();
 function navigate(to){
  const main=host.querySelector('main');if(main)scroll.set(tab,main.scrollTop);
  const fromMenu=menuOpen;menuOpen=false;tab=to;status='';stock.u.quote=null;shop.choose('cancel-buy');confirmLoss=false;
  draw();host.querySelector('main').scrollTop=scroll.get(tab)||0;
  if(fromMenu)host.querySelector('#shelter-menu-toggle')?.focus({preventScroll:true});
 }
 function back(){
  if(host.hidden)return false;
  if(menuOpen){closeMenu();return true;}
  if(tab==='home'&&!confirmLoss)return false;
  if(stock.u.quote||shop.hasQuote()||confirmLoss){stock.u.quote=null;shop.choose('cancel-buy');confirmLoss=false;status='';draw();}
  else navigate('home');
  return true;
 }
 let slot='weapon',benchId=null,socket='nose';
 let confirmLoss=false;
 function displaySettings(){
  return '<div class="base-settings"><label>画质 <select data-quality>'+['auto','high','medium','low'].map((k,n)=>option(k,['自动','品质','均衡','性能'][n],document.querySelector('#quality').value)).join('')+'</select></label>'+btn('orient','切换横屏')+'</div>';
 }
 function draw(){
  if(host.hidden)return;const s=current();
  let content='';
  if(tab==='home'){
   content=lobby(s,confirmLoss);
   if(!phone.matches)content+=btn('intel','收听本局行动情报')+displaySettings();
  }else if(tab==='plan'){
   content=fitting(s,slot);
  }else if(tab==='stock'){
   content=stock.draw(s);
  }else if(tab==='bench'){content=workshopView(s,benchId,socket);
  }else if(tab==='archive'){content=archiveView(s);
  }else if(tab==='intel'){content=operationsView(s);
  }else if(tab==='shop'){
   content=shop.draw(s);
  }else if(tab==='facilities'){content=facilitiesView(s,station);
  }else if(tab==='report'&&s.last){content=reportView(s);
  }
  host.dataset.tab=tab;
  const links=Object.entries(sections).map(([k,v])=>btn(k,v,'aria-current="'+(k===tab)+'"')).join('')+(tab!=='home'&&tab!=='report'?btn('visit','进入基地'):'')+(s.last?btn('report','行动记录'):'');
  const menuButton=phone.matches?btn('menu',sections[tab]||'行动记录','id="shelter-menu-toggle" aria-label="避难所导航" aria-controls="shelter-menu" aria-expanded="'+menuOpen+'"'):'';
  const backdrop=menuOpen?btn('dismiss-menu','','class="menu-backdrop" tabindex="-1" aria-label="关闭导航"'):'';
  patch(host,'<div class="shelter-shell"><header><strong class="wordmark"><i></i>余烬封锁区</strong>'+menuButton+backdrop+'<nav id="shelter-menu" aria-label="避难所" '+(phone.matches&&!menuOpen?'hidden':'')+'>'+links+(phone.matches?displaySettings():'')+'</nav><div class="accounts"><span><small>可用现金</small><b id="cash">'+money(s.cash)+'</b></span><span><small>仓库估值</small><b>'+money(total(s.stock))+'</b></span></div></header><main '+(menuOpen?'inert':'')+'>'+content+'</main><output role="status">'+status+'</output></div>');
  if(tab==='intel')paintBrief(host.querySelector('.brief-atlas'),s);
  window.dispatchEvent(new Event('shelterview'));

 }
 async function action(fn,success=''){if(busy)return;busy=true;host.setAttribute('aria-busy','true');try{await transact(fn);status=success;}catch(e){status=e.message;}finally{busy=false;host.removeAttribute('aria-busy');draw();}}
 host.onchange=e=>{
  const t=e.target;
  if(t.hasAttribute('data-quality')){const q=document.querySelector('#quality');q.value=t.value;q.dispatchEvent(new Event('change'));}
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
   if(piece){stock.pick(piece.dataset.item);draw();if(matchMedia('(max-width:700px)').matches)host.querySelector('.stock-detail').scrollIntoView({block:'start'});if(current().stock.find(i=>i.id===stock.u.id)?.fresh)await action(s=>{const i=s.stock.find(i=>i.id===stock.u.id);if(i)i.fresh=false;});return;}
   if(cell&&stock.u.id){await action(s=>stock.move(s,stock.u.id,Number(cell.dataset.cell)));return;}
  }
  const t=e.target.closest('[data-op]');if(!t||busy)return;const op=t.dataset.op;
  if(op==='visit'){if(current().active){status='请先结算中断的行动';draw();return;}if(visit(current()))host.hidden=true;else{status='三维基地需要 WebGL，可继续使用设施快捷菜单';draw();}return;}
  if(op==='menu'){if(menuOpen)closeMenu();else{menuOpen=true;draw();}return;}
  if(op==='dismiss-menu'){closeMenu();return;}
  if(op==='back-grid'){host.querySelector('.stock-surface').scrollIntoView({block:'start'});return;}
  if(['aisle','offer','cancel-buy'].includes(op)){shop.choose(op,t.dataset.key||t.dataset.type);draw();if(op==='offer')host.querySelector('.trade-confirm').scrollIntoView({block:'nearest'});return;}
  if(op==='bench-item'){benchId=t.dataset.id;draw();return;}
  if(op==='bench-slot'){socket=t.dataset.key;draw();return;}
  if(op==='station'){station=t.dataset.key;draw();return;}
  if(op==='slot'){slot=t.dataset.key;draw();return;}
  if(op in sections||op==='report'){navigate(op);return;}
  if(op==='recover'&&!confirmLoss){confirmLoss=true;status='上次离开时行动仍在进行。确认后将按撤离失败结算。';draw();return;}
  if(op==='orient'){await document.querySelector('#landscape').onclick();status=document.querySelector('#rotate-hint').textContent;draw();return;}
  if(op==='launch'){let kit;await action(s=>{kit=depart(s);});if(kit&&!status){activeId=kit.id;lastSafe='';host.hidden=true;launch(kit);}return;}
  await action(s=>{
   if(s.active&&op!=='recover')throw Error('请先结算上次行动');
   switch(op){
    case 'install':changeModule(s,t.dataset.id,socket,t.dataset.key);break;
    case 'remove-mod':changeModule(s,t.dataset.id,socket,null);break;
    case 'repair':repair(s,t.dataset.id);break;
    case 'track':if(objectives[t.dataset.key])s.archive.selected=t.dataset.key;break;
    case 'upgrade':upgrade(s,t.dataset.key);break;case 'craft':craft(s,t.dataset.type);break;
    case 'recover':settle(s,s.active.id,null);confirmLoss=false;tab='report';break;
    case 'equip':s.plan[t.dataset.key]=t.dataset.key==='rounds'?Number(t.dataset.type):t.dataset.type;break;
    case 'preset':s.plan={...presets[t.dataset.key]};break;
    case 'supply':supply(s);break;case 'relief':relief(s);break;
    case 'pay':shop.pay(s);break;
    case 'inspect':case 'layout':case 'arrange':case 'select':case 'sell':case 'sell-one':case 'sell-confirm':case 'cancel':case 'rotate':case 'split':case 'lock':stock.operate(s,op,t);break;
    case 'claim':{const before=s.pending.length;claim(s);if(s.pending.length===before)throw Error('仓库缺少连续空位，请先整理或出售');break;}
    case 'pocket':{const i=s.stock.find(i=>i.id===t.dataset.id);const g=makePocket(s);if(!i)throw Error('物品已移动');if(!items[i.type].secure)throw Error('此物品禁止进入安全箱');if(!transfer(s.stock,g,i.id))throw Error('安全箱内没有连续空位');s.pocket=g.items;break;}
    case 'unpack':{const j=s.pocket.findIndex(i=>i.id===t.dataset.id);if(j>=0)deposit(s,s.pocket.splice(j,1)[0]);break;}
   }
  },({install:'配件已安装','remove-mod':'配件已卸下',repair:'已修复至完好状态',upgrade:'设施升级完成',craft:'制造完成',equip:'已更新战备',preset:'预设已装配',supply:'补给已入库',relief:'救济已领取',pay:'购买完成',arrange:'仓库已整理',rotate:'已旋转',split:'已拆分',lock:'物品锁定状态已更新','sell-confirm':'已出售，资金已入账',claim:'已领取可放入仓库的物品',pocket:'已存入安全箱',unpack:'已移回仓储'})[op]||'');
 };
 async function finish(){
  if(!activeId)return;const id=activeId;await transact(s=>settle(s,id,game));activeId=null;tab='report';host.hidden=false;draw();
 }
 let savedRevision=-1,savedRaid=null;
 function checkpoint(){if(!activeId||savedRaid===activeId&&savedRevision===game.pack.revision)return;savedRaid=activeId;savedRevision=game.pack.revision;const safe=JSON.stringify(game.pack.safe.items);if(safe===lastSafe)return;lastSafe=safe;const id=activeId;
  transact(s=>{if(s.active?.id===id)s.active.safe=JSON.parse(safe);}).catch(()=>{lastSafe='';savedRevision=-1;game.notify('安全箱存档失败');});}
 host.hidden=false;
 transact(()=>{}).then(draw).catch(e=>{
  host.textContent='存档读取失败 · '+e.message;
  if(localStorage.getItem(V09_BACKUP)){const b=document.createElement('button');b.textContent='恢复进入 V0.9 前的资产';host.append(b);b.onclick=()=>{if(window.confirm('保留当前故障档副本并恢复原档？')){recoverV09(localStorage);location.reload();}};}
  else if(localStorage.getItem(BACKUP)){const b=document.createElement('button');b.textContent='从 V0.5 备份恢复';host.append(b);
   b.onclick=()=>{if(window.confirm('保留当前故障档副本，并恢复迁移前的资产？')){recoverBackup(localStorage);location.reload();}};}
 });
 window.addEventListener('storage',()=>{if(!host.hidden)draw();});
 return {open(to,key){host.hidden=false;if(key)station=key;navigate(to);},finish,checkpoint,back,backAvailable:()=>!host.hidden&&(menuOpen||tab!=='home'||confirmLoss)};
}
import {grid,transfer} from '../raid/inventory.js';
function makePocket(s){return {...grid(s.levels.security,1,true),items:s.pocket};}
