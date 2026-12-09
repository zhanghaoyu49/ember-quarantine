import {buildMenu} from '../ui/baseBuild.js';
import {SceneManager} from '../base/sceneManager.js';
import {stationAt} from '../base/layout.js';
import '../ui/styles/base.css';
import {RenderCadence} from './renderCadence.js';
import {FrameClock} from './frameClock.js';
import {roomAt} from '../world/fixtures.js';
import {regionAt,regions} from '../world/districts.js';
import {emitSound} from '../audio/events.js';
import {controlSettings} from './controlSettings.js';
import { Game } from './engine.js';
import { createRenderer } from './renderer3d.js';
import { createInput } from './input.js';
import {AudioManager} from '../audio/manager.js';
import { ZONES,dist } from './config.js';
import { DISTRICT_INFO } from './layout.js';
import {tables} from '../raid/containers.js';
import {items} from '../raid/items.js';
import {shelter} from '../ui/shelter.js';
import {mountInventory} from '../ui/raidInventory.js';
const $=id=>document.getElementById(id);
const audio=new AudioManager();audio.settings($('mix-settings'));

let feedTime=0;
const game=new Game(msg=>{$('feed').textContent=msg;feedTime=3;if(msg.startsWith('获得'))audio.ui();});
let render=null;
const scenes=new SceneManager();const construction=buildMenu(scenes,audio);
const clock=new FrameClock();
const cadence=new RenderCadence();
let scheduled=false;
function schedule(){if(!scheduled&&!document.hidden){scheduled=true;requestAnimationFrame(frame);}}
document.addEventListener('visibilitychange',()=>{clock.reset();cadence.reset();last=performance.now();if(!document.hidden&&['base','playing'].includes(game.mode))schedule();});
const quality=$('quality');

quality.onchange=()=>render?.setQuality?.(quality.value);
const settings=controlSettings();
const input=createInput({unproject:(x,y)=>scenes.active?scenes.aim(x,y):render?.unproject(x,y)},game,settings,()=>scenes.active?openStation():game.interact());
const refreshPack=mountInventory(game,audio);
game.onEquipmentChanged=()=>{emitSound(game,game.player,'gear');input.reset();updateHud();};
let prior='ready',last=performance.now(),uiTime=0;
function setOverlay(mode){
  clock.reset();cadence.reset();input.reset();input.syncViewport();if(mode!=='playing')document.querySelector('.mapbox').classList.remove('expanded');
  $('overlay').classList.toggle('hidden',mode!=='paused');if(mode!=='paused'){if(mode==='win'||mode==='lose')render?.parkRaid?.();if(mode==='win'||mode==='lose')base.finish().catch(e=>{document.querySelector('#shelter').hidden=false;document.querySelector('#shelter').textContent='结算保存失败，请保留此页面 · '+e.message;});return;}
  if(mode==='paused'){$('headline').innerHTML='行动<span>暂停</span>';$('sub').textContent='战场时间已冻结';$('bodycopy').textContent='继续行动，或调整设备方向后返回战场。';$('resume').innerHTML='继续行动 <span>↗</span>';}

}
function ensureRenderer(){render??=createRenderer($('world'),$('map'));return render;}
function baseHud(on){$('base-hud').hidden=!on;document.body.classList.toggle('inside-base',on);}
function visit(save){
 audio.init();if(!scenes.enter(ensureRenderer(),save))return false;
 input.reset();clock.reset();game.mode='base';baseHud(true);last=performance.now();audio.environment('shelter',true);schedule();return true;
}
function openMenu(page='home',station){
 if(construction.active)construction.close();scenes.leave();baseHud(false);input.reset();game.mode='ready';base.open(page,station);
}
function openStation(){if(construction.active)return;const b=stationAt(scenes.p);if(b)openMenu(b.page,b.id);}
$('base-build').onclick=()=>{input.reset();construction.open();};
$('base-menu').onclick=()=>openMenu();$('base-action').onclick=openStation;
$('base-map').onclick=()=>{scenes.overview=!scenes.overview;$('base-map').textContent=scenes.overview?'跟随':'全景';};
const base=shelter(game,kit=>{scenes.leave(true);baseHud(false);audio.clear();audio.init();ensureRenderer();quality.disabled=!render.setQuality;render.setQuality?.(quality.value);schedule();game.start(import.meta.env.DEV?window.raidQA?.seed:undefined,kit,import.meta.env.DEV?window.raidQA?.tuning:undefined);render.cam={x:game.player.x,y:game.player.y};last=performance.now();prior='playing';setOverlay('playing');},visit);
$('resume').onclick=()=>{schedule();game.mode='playing';last=performance.now();prior='playing';setOverlay('playing');};
$('landscape').onclick=async()=>{
  const hint=$('rotate-hint');
  try{
    if(document.documentElement.requestFullscreen&&!document.fullscreenElement)
      await document.documentElement.requestFullscreen();
    if(screen.orientation?.lock)await screen.orientation.lock('landscape');
  }catch{ /* A browser can require the user to rotate the device. */ }
  hint.textContent=matchMedia('(orientation: portrait)').matches?'请将手机横放，横屏布局会自动启用。':'';
};
$('pause').onclick=()=>{if(game.mode==='playing'){audio.clear();game.mode='paused';prior='paused';setOverlay('paused');}};
const mapBox=document.querySelector('.mapbox');
function toggleMap(){if(game.mode==='playing'){mapBox.classList.toggle('expanded');mapBox.setAttribute('aria-expanded',String(mapBox.classList.contains('expanded')));render?.minimap(game);}}
mapBox.onclick=toggleMap;mapBox.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.stopPropagation();e.preventDefault();toggleMap();}};
function back(){
  if(construction.active){construction.close();return true;}if(scenes.active){openMenu();return true;}
  if(mapBox.classList.contains('expanded')){toggleMap();return true;}
  if(base.back())return true;
  if(game.pack.panel){game.pack.close();return true;}
  if(game.mode==='playing'){$('pause').click();return true;}
  if(game.mode==='paused'){$('resume').click();return true;}
  return false;
}
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&back()){e.preventDefault();}});
let armBack=false,removingBackEntry=false;
function syncBack(){
 if(removingBackEntry||((game.mode==='win'||game.mode==='lose')&&$('shelter').hidden))return;
 const active=scenes.active||base.backAvailable()||game.mode==='playing'||game.mode==='paused';
 if(active&&!armBack){if(!history.state?.eqPanel)history.pushState({eqPanel:true},'');armBack=true;}
 else if(!active&&armBack){armBack=false;if(history.state?.eqPanel){removingBackEntry=true;history.back();}}
}
window.addEventListener('popstate',()=>{if(removingBackEntry){removingBackEntry=false;syncBack();return;}if(armBack){armBack=false;back();syncBack();}});
function updateHud(){
  const p=game.player,sec=Math.ceil(game.left);
  $('time').textContent=String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');
  $('weapon-name').textContent=items[game.equipment.weapon?.type]?.name||'未装备主武器';
  $('hp').textContent=Math.ceil(p.hp);$('hpbar').style.width=p.hp+'%';$('ammo').innerHTML=p.ammo+' <em>/ '+p.reserve+'</em>';
  $('reloadHint').textContent=p.reload?'换弹中…':'R 换弹 · Q 医疗 '+p.med;
  $('value').textContent='¥'+game.value.toLocaleString();$('kills').textContent='击败 '+game.confirmedKills+' · 医疗 '+p.med;
  const z=regions[regionAt(p.x,p.y)];$('district').textContent=p.layer==='platform'?'地下维修线':z.name;
  const n=game.near();$('objective').textContent=game.value?'前往撤离点，或继续搜集':'搜集物资，安全撤离';
  $('hint').textContent=game.confirmedBoss?'重装守卫已击败 · 返回撤离点':(DISTRICT_INFO[z.name]||'北部货运港')+(z.name==='北部货运港'?' · 可选挑战':'');
  const bag=game.pack.bag,used=bag.items.reduce((n,i)=>n+items[i.type].w*items[i.type].h,0);
  $('bag-toggle').textContent='背包 '+used+'/'+bag.w*bag.h;
  $('interact').textContent=n.action==='gate'?'解锁':n.action==='box'&&n.box.discovered?(n.box.kind==='loose'?'拾取':'搜索'):n.action==='exit'?'撤离':n.action==='stairs'?(p.layer==='platform'?'上楼':'下楼'):'交互';
  $('heal').textContent=p.treatment?'治疗 '+p.treatment.left.toFixed(1)+'s':'治疗 '+p.med;
  $('reload').textContent=p.reload?Math.ceil(100*(1-p.reload/game.stats[3]))+'%':p.ammo===0?'空仓':'换弹';
  $('fire').classList.toggle('empty',p.ammo===0);
  $('sound-cue').textContent=game.wound&&(game.wound.layer||'street')===(p.layer||'street')&&game.elapsed-game.wound.time<.9?game.wound.direction+' · 受击':game.warning&&game.warning.layer===(p.layer||'street')&&game.elapsed-game.warning.time<.8?game.warning.direction+' · 举枪警戒':game.sound&&(game.sound.layer||'street')===(p.layer||'street')&&game.elapsed-game.sound.time<1?game.sound.direction+' · '+(game.sound.type==='shot'?'枪声':'脚步'):'';
  const interactHint=matchMedia('(pointer:coarse)').matches?'点按交互':'[E]';
  $('prompt').textContent=game.mode!=='playing'?'':game.extract>0?'撤离中 '+Math.ceil(game.extract)+' 秒':n.action==='gate'?interactHint+' 解锁 · '+items[n.gate.box.key].name:n.action==='box'&&n.box.discovered?interactHint+' '+tables[n.box.kind][0]+(n.box.key?' · '+items[n.box.key].name:''):n.action==='stairs'?interactHint+' '+n.stair.name:n.exit?interactHint+' 启动撤离 · 3秒':'';
  $('prompt').classList.toggle('visible',!!$('prompt').textContent);if(game.mode!=='playing')render?.minimap(game);
}
window.addEventListener('shelterview',syncBack);
function frame(now){
  scheduled=false;
  if(document.hidden||game.mode==='paused')return;
  const begin=performance.now();
  const realElapsed=Math.max(0,(now-last)/1000);

  const elapsed=Math.min(.25,realElapsed);
  const dt=Math.min(.05,elapsed);
  last=now;
  if(scenes.active){
   const b=scenes.step(input(),Math.min(.1,realElapsed));
   const p=scenes.p;
   if(scenes.footDistance>=1.25){scenes.footDistance%=1.25;audio.play({type:'step',sample:'tile',bus:'footsteps',gain:.28,priority:1,x:p.x,y:p.y},{gain:1,cutoff:12000});}
   if(audio.ctx)audio.ctx.listener.setPosition(p.x,.9,p.y);
   const action=$('base-action');action.disabled=!b;action.textContent=b?(b.id==='launch'?'出击配装':b.title)+' · 交互':'靠近设施可交互';
   syncBack();schedule();return;
  }
  if(game.mode==='ready')return;
  const controls=input();
  clock.advance(game,realElapsed,controls);
  render?.monitor?.add('logic',performance.now()-begin);
  const below=game.player.layer==='platform';
  if(game.mode==='playing')audio.update(game,below?'platform':regionAt(game.player.x,game.player.y),below||!!roomAt(game.city,game.player));
  else{audio.clear();audio.environment('shelter',true);}
  if(game.mode!==prior){prior=game.mode;setOverlay(prior);}
  if(game.mode==='playing'){
    const visualDt=cadence.sample(now,render.mobile&&render.quality==='low');
    if(visualDt!==null){
      const startDraw=performance.now();
      if(render.view)render.view.lookAhead=settings.look!=='off';
      render.shake=settings.shake==='on';render.measure?.(now);render.draw(game,visualDt);render.minimap(game);
      render.monitor?.add('submit',performance.now()-startDraw);
    }
    render.monitor?.add('frame',realElapsed*1000);
  }
  feedTime-=dt;$('feed').style.opacity=feedTime>0?'1':'0';
  base.checkpoint();refreshPack();uiTime+=realElapsed;if(uiTime>=.1&&game.mode==='playing'){uiTime=0;syncBack();updateHud();}if(game.mode==='playing')schedule();
}
setOverlay('ready');updateHud();
window.gameSnapshot=()=>({mode:game.mode,player:{...(scenes.active?scenes.p:game.player)},value:game.value,kills:game.kills,left:game.left,bossDead:game.bossDead,renderer:document.documentElement.dataset.renderer,camera:render?.view?.camera.type||null,district:game.player.layer==='platform'?'地下维修线':regions[regionAt(game.player.x,game.player.y)].name});

// Vite removes the inspection handle from production bundles.
if(import.meta.env.DEV && new URLSearchParams(location.search).has('qa')){
  window.raidQA={game,audio,scenes,get render(){return render;},updateHud};
}
