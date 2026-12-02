import {drawShelter} from './shelterArt.js';
import {items,gear,total,worth,rarity} from '../raid/items.js';
import {icon,itemTitle,info} from './itemView.js';
import {presets,missing,shortageCost,supply,listPlan,depart,relief} from '../raid/loadout.js';
import {capacity,used,price,buy,sell,claim,deposit,allowed} from '../raid/economy.js';
import {readSave,transact} from '../raid/save.js';
import {settle} from '../raid/settlement.js';

import {upgrade,craft,needsFor,requirement} from '../raid/hideout.js';
import {facilitiesView,intelText} from './facilitiesView.js';
const sections={home:'安全屋',stock:'仓库',plan:'出击配装',shop:'商人',facilities:'设施建设'};
const money=n=>'¥'+Math.round(n).toLocaleString();
const btn=(key,label,attrs='')=>'<button data-op="'+key+'" '+attrs+'>'+label+'</button>';
const option=(v,label,sel)=>'<option value="'+v+'" '+(v===sel?'selected':'')+'>'+label+'</option>';
export function shelter(game,launch){
 const host=document.querySelector('#shelter');
 let tab='home',filter='全部',order='value',status='',checked=new Set(),activeId=null,lastSafe='',busy=false;
 function current(){return readSave(localStorage);}
 let demand={};
 let confirmLoss=false;
 function row(i,action,select=false){
  const d=items[i.type];
  return '<article class="stock-row tier'+d.tier+'" title="'+info(i)+'">'+(select?'<input type="checkbox" data-check="'+i.id+'" '+(checked.has(i.id)?'checked':'')+'>':'')+icon(i.type)+'<div><b>'+itemTitle(i)+'</b><small>'+d.category+' · '+rarity[d.tier]+(i.bound?' · 救济专用':'')+(demand[i.type]?' · 建设所需':'')+'</small></div><em>'+money(worth(i))+'</em>'+action+'</article>';
 }
 function listText(list){return list.length?list.map(itemTitle).join('、'):'无';}
 function draw(){
  if(host.hidden)return;const s=current(),p=s.plan,needs=missing(s);
  demand=needsFor(s);let content='';
  if(tab==='home'){
   content='<div class="base-hero"><canvas id="base-art" aria-label="地下避难所等距剖面"></canvas><small>第七街区 · 地下应急避难所</small><h1>余烬<span>封锁区</span></h1><p>'+intelText(s)+'</p></div>';
   content+='<div class="load-strip"><div><small>当前主武器</small><b>'+items[p.weapon].name+'</b></div><div><small>携行弹药</small><b>'+p.rounds+' 发</b></div><div><small>战备估值</small><b>'+money(listPlan(p).reduce((v,[t,n])=>v+items[t].value*n,0))+'</b></div></div>';
   content+=s.active?btn('recover',confirmLoss?'确认放弃普通战备，保留安全箱':'结算中断的行动'):needs.length?btn('plan','前往战备台 · 缺少 '+needs.length+' 项'):btn('launch','进入封锁区 ↗','id="start" class="primary"');
  content+='<div class="base-settings"><label>画质 <select data-quality>'+['auto','high','medium','low'].map((k,n)=>option(k,['自动','高','中','低'][n],document.querySelector('#quality').value)).join('')+'</select></label>'+btn('orient','切换横屏')+'</div>';
  }else if(tab==='plan'){
   content='<h2>出击配装</h2><div class="tabbar">'+Object.keys(presets).map(k=>btn('preset',k,'data-key="'+k+'"')).join('')+'</div><div class="kit-select">';
   for(const [key,label] of Object.entries({weapon:'主武器',helmet:'头盔',armor:'护甲',pack:'背包',med:'医疗用品'})){
    content+='<label>'+label+'<select data-slot="'+key+'">'+Object.values(items).filter(d=>key==='med'?d.use==='heal':d.equip===key).map(d=>option(d.type,d.name,p[key])).join('')+'</select></label>';
   }
   content+='<label>弹药<select data-slot="rounds">'+[30,60,90,120].map(n=>option(n,n+' 发',p.rounds)).join('')+'</select></label><label>安全箱 · '+s.levels.security+' 格</label></div>';
   const [damage,interval,mag,reload,range]=gear[p.weapon];
   content+='<p>战备估值 '+money(listPlan(p).reduce((sum,[t,n])=>sum+items[t].value*n,0))+' · '+p.rounds+' 发 · 医疗 '+p.meds+' 件</p><p>伤害 '+damage+' · 间隔 '+interval+' 秒 · 弹匣 '+mag+' · 换弹 '+reload+' 秒 · 射程 '+range+'</p><p>'+ (needs.length?'缺少 '+needs.map(([t,n])=>items[t].name+' ×'+n).join('、'):'仓库已备齐')+'</p>';
   content+=needs.length?btn('supply','购买缺少物品 '+money(shortageCost(s))):btn('launch','开始行动 ↗','class="primary"');
   content+=btn('relief','领取基础救济');
  }else if(tab==='stock'){
   content='<h2>物资仓库 <small>'+used(s)+' / '+capacity(s)+' 格</small></h2><div class="tabbar"><select data-filter>'+['全部',...new Set(Object.values(items).map(i=>i.category))].map(k=>option(k,k,filter)).join('')+'</select><select data-order>'+option('value','按估值',order)+option('name','按名称',order)+'</select>'+btn('select','选中本页')+btn('sell','出售选中')+'</div>';
   content+=filtered(s).map(i=>row(i,items[i.type].secure?btn('pocket','存入安全箱','data-id="'+i.id+'"'):'',true)).join('')||'<p>当前分类无库存。</p>';
   content+='<h3>安全箱</h3>'+s.pocket.map(i=>row(i,btn('unpack','转回仓库','data-id="'+i.id+'"'))).join('')+'<h3>待领取 · '+s.pending.length+'</h3>'+listText(s.pending)+(s.pending.length?btn('claim','领取至仓库'):'');
  }else if(tab==='shop'){
   content='<h2>避难所商人</h2><p>固定价格 · 装备解锁取决于设施等级</p>'+Object.values(items).filter(d=>d.equip||d.use).map(d=>{
    const n=d.type==='round'?30:1;
    return row({type:d.type,qty:n},btn('buy',allowed(s,d.type)?'购买 '+money(price(d.type,s)*n):'设施未解锁','data-type="'+d.type+'" '+(!allowed(s,d.type)?'disabled':'')));
   }).join('');
  }else if(tab==='facilities'){content=facilitiesView(s);
  }else if(tab==='report'&&s.last){
   const r=s.last;content='<h2 id="result-title">'+(r.win?'撤离成功':'行动失败')+'</h2><p>行动 '+Math.floor(r.elapsed/60)+' 分 '+Math.floor(r.elapsed%60)+' 秒 · 击败 '+r.kills+'</p><dl>'+Object.entries({'带入估值':money(r.entry),'搜获物资':listText(r.found),'已消耗':listText(r.spent),'已保留':listText(r.kept),'已损失':listText(r.lost),'资产净变化':money(r.net),'建设材料库存':requirement(s,needsFor(s))}).map(([k,v])=>'<dt>'+k+'</dt><dd>'+v+'</dd>').join('')+'</dl>'+btn('stock','查看仓库')+btn('home','返回安全屋');
  }
  host.innerHTML='<div class="shelter-shell"><header><strong>地下避难所 <small>／ 07</small></strong><b id="cash">资金 '+money(s.cash)+'</b></header><nav>'+Object.entries(sections).map(([k,v])=>btn(k,v,'aria-current="'+(k===tab)+'"')).join('')+(s.last?btn('report','行动记录'):'')+'</nav><main>'+content+'<output role="status">'+status+'</output></main></div>';
  drawShelter(host.querySelector('#base-art'),s.levels);
 }
 function filtered(s){return s.stock.filter(i=>filter==='全部'||items[i.type].category===filter).sort((a,b)=>order==='value'?worth(b)-worth(a):items[a.type].name.localeCompare(items[b.type].name,'zh'));}
 async function action(fn){if(busy)return;busy=true;try{await transact(fn);status='';}catch(e){status=e.message;}finally{busy=false;draw();}}
 host.onchange=e=>{
  const t=e.target;
  if(t.hasAttribute('data-quality')){const q=document.querySelector('#quality');q.value=t.value;q.dispatchEvent(new Event('change'));}
  if(t.dataset.slot)action(s=>{s.plan[t.dataset.slot]=t.dataset.slot==='rounds'?Number(t.value):t.value;});
  if(t.hasAttribute('data-filter')){filter=t.value;checked.clear();draw();}
  if(t.hasAttribute('data-order')){order=t.value;draw();}
  if(t.dataset.check){if(t.checked)checked.add(t.dataset.check);else checked.delete(t.dataset.check);}
 };
 host.onclick=async e=>{
  const t=e.target.closest('[data-op]');if(!t||busy)return;const op=t.dataset.op;
  if(op in sections||op==='report'){tab=op;status='';confirmLoss=false;draw();return;}
  if(op==='recover'&&!confirmLoss){confirmLoss=true;status='上次离开时行动仍在进行。确认后将按撤离失败结算。';draw();return;}
  if(op==='orient'){await document.querySelector('#landscape').onclick();status=document.querySelector('#rotate-hint').textContent;draw();return;}
  if(op==='launch'){let kit;await action(s=>{kit=depart(s);});if(kit&&!status){activeId=kit.id;lastSafe='';host.hidden=true;launch(kit);}return;}
  await action(s=>{
   if(s.active&&op!=='recover')throw Error('请先结算上次行动');
   switch(op){
    case 'upgrade':upgrade(s,t.dataset.key);break;case 'craft':craft(s,t.dataset.type);break;
    case 'recover':settle(s,s.active.id,null);confirmLoss=false;tab='report';break;
    case 'preset':s.plan={...presets[t.dataset.key]};break;
    case 'supply':supply(s);break;case 'relief':relief(s);break;
    case 'buy':buy(s,t.dataset.type,t.dataset.type==='round'?30:1);break;
    case 'select':checked=new Set(filtered(s).filter(i=>!i.bound).map(i=>i.id));break;
    case 'sell':sell(s,[...checked]);checked.clear();break;case 'claim':claim(s);break;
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
 transact(()=>{}).then(draw).catch(e=>host.textContent='存档读取失败 · '+e.message);
 window.addEventListener('storage',()=>{if(!host.hidden)draw();});
 return {finish,checkpoint};
}
import {grid,transfer} from '../raid/inventory.js';
function makePocket(s){return {...grid(s.levels.security,1,true),items:s.pocket};}
