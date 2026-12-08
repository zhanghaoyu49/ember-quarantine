import {acousticPath,obstruction} from './events.js';
import {heading} from '../game/viewBasis.js';
const defaults={master:.75,ambience:.33,spatial:1,combat:.8,footsteps:.75,ui:.45};
const url=name=>import.meta.env.BASE_URL+'audio/'+name;
const ramp=(param,value,t)=>param.setTargetAtTime(value,t,.035);
export class AudioManager{
 constructor(){
  this.levels={...defaults};try{const old=JSON.parse(localStorage.getItem('ember-mix'))||{};for(const key in defaults)if(Number.isFinite(old[key]))this.levels[key]=Math.max(0,Math.min(1,old[key]));}catch{}
  this.positioning='auto';try{const saved=localStorage.getItem('ember-audio-positioning');if(['auto','stereo','mono'].includes(saved))this.positioning=saved;}catch{}
  this.voices=new Set();this.loops=new Set();this.buffers=new Map();this.walls=new Map();this.serial=0;this.generation=0;this.bytes=0;
  this.limit=matchMedia('(pointer:coarse)').matches?14:28;
  const resume=()=>{if(!document.hidden)this.init();};
  // Touch activation is granted on release in Safari. Mouse activation is granted on press.
  document.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')resume();},{capture:true});
  document.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')resume();},{capture:true});
  document.addEventListener('keydown',resume,{capture:true});
  window.addEventListener('blur',()=>this.ctx?.suspend().catch(()=>{}));window.addEventListener('focus',()=>{if(this.ctx)resume();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)this.ctx?.suspend().catch(()=>{});else if(this.ctx)resume();});
 }
 init(){
  try{if(!this.ctx){
   const a=this.ctx=new (window.AudioContext||window.webkitAudioContext)();this.bus={};
   for(const key in defaults){const g=this.bus[key]=a.createGain();g.gain.value=this.levels[key];}
   this.bus.master.connect(a.destination);
   for(const key of ['ambience','spatial','ui'])this.bus[key].connect(this.bus.master);
   for(const key of ['combat','footsteps'])this.bus[key].connect(this.bus.spatial);
   this.echo=a.createDelay(.2);this.echo.delayTime.value=.069;this.roomGain=a.createGain();this.roomGain.gain.value=0;
   this.bus.spatial.connect(this.echo).connect(this.roomGain).connect(this.bus.master);
  }if(this.ctx.state!=='running')this.ctx.resume().catch(()=>{});
   if(this.ambient?.blocked&&performance.now()>=(this.ambient.retryAfter||0)){
    this.ambient.retryAfter=performance.now()+1000;
    this.startAmbience(this.ambient);
   }
  }catch{/* Text cues remain available without an audio device. */}
 }
 settings(host){
  const selector=document.createElement('select'),label=document.createElement('label');label.textContent='定位方式';
  for(const [v,text] of [['auto','设备自动'],['stereo','立体声'],['mono','居中单声道']])selector.add(new Option(text,v));
  selector.value=this.positioning;label.append(selector);host.append(label);selector.onchange=()=>{this.positioning=selector.value;try{localStorage.setItem('ember-audio-positioning',selector.value);}catch{}};

  for(const [key,label] of Object.entries({master:'总音量',ambience:'环境',combat:'战斗',footsteps:'脚步',ui:'界面',spatial:'空间声源'})){
   const row=document.createElement('label'),slider=document.createElement('input');row.textContent=label;slider.type='range';slider.min=0;slider.max=100;slider.value=Math.round(this.levels[key]*100);slider.setAttribute('aria-label',label);row.append(slider);host.append(row);
   slider.oninput=()=>{this.levels[key]=Number(slider.value)/100;if(this.ctx)ramp(this.bus[key].gain,this.levels[key],this.ctx.currentTime);try{localStorage.setItem('ember-mix',JSON.stringify(this.levels));}catch{}};
  }
 }
 startAmbience(loop){
  // Retry the same decoder from a user gesture or lifecycle resume, never from the frame loop.
  loop.blocked=false;
  loop.media.play().catch(()=>{if(this.ambient===loop)loop.blocked=true;});
 }
 releaseAmbience(loop){
  clearTimeout(loop.timer);
  loop.media.pause();
  for(const node of loop.nodes)node.disconnect();
  loop.media.removeAttribute('src');loop.media.load();this.loops.delete(loop);
 }
 environment(zone,inside=false){
  const a=this.ctx;if(!a)return;
  const key=zone+'-'+inside;if(key===this.zone)return;
  this.zone=key;
  const t=a.currentTime;ramp(this.roomGain.gain,inside?.13:.012,t);
  if(this.ambient?.name===zone){
   ramp(this.ambient.filter.frequency,inside?850:8800,t);
   return;
  }
  // Only the current loop and the most recent fade-out need live media elements.
  for(const loop of this.loops)if(loop!==this.ambient)this.releaseAmbience(loop);
  const previous=this.ambient;this.ambient=null;
  if(previous){
   if(zone==='off'||previous.blocked)this.releaseAmbience(previous);
   else{
    previous.gain.gain.setTargetAtTime(0,t,.23);
    previous.timer=setTimeout(()=>this.releaseAmbience(previous),1000);
   }
  }
  if(zone==='off')return;
  const media=new Audio(url(zone+'.mp3'));media.loop=true;
  const source=a.createMediaElementSource(media),filter=a.createBiquadFilter(),gain=a.createGain();
  filter.frequency.value=inside?850:8800;gain.gain.value=0;
  source.connect(filter).connect(gain).connect(this.bus.ambience);gain.gain.setTargetAtTime(.52,t,.3);
  const loop={name:zone,media,filter,gain,nodes:[source,filter,gain]};
  this.ambient=loop;this.loops.add(loop);this.startAmbience(loop);
 }
 buffer(key){
  if(!this.buffers.has(key))this.buffers.set(key,fetch(url(key+'.wav')).then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer();}).then(b=>this.ctx.decodeAudioData(b)).then(b=>{this.bytes+=b.length*b.numberOfChannels*4;return b;}).catch(()=>{this.buffers.delete(key);return null;}));
  return this.buffers.get(key);
 }
 async play(e,path){
  const a=this.ctx;if(!a||a.state!=='running'||path.gain<=0)return;
  const generation=this.generation;const variants=e.type==='step'?4:e.type==='shot'?3:2;
  const clip=await this.buffer(e.sample+'-'+(this.serial++%variants));
  if(!clip||generation!==this.generation||a.state!=='running')return;
  if(this.voices.size>=this.limit){
   const weakest=[...this.voices].sort((x,y)=>x.priority-y.priority||x.gain-y.gain)[0];
   if(weakest.priority>e.priority)return;weakest.stop();
  }
  const source=a.createBufferSource(),level=a.createGain(),nodes=[source,level];
  source.buffer=clip;level.gain.value=e.gain*path.gain;source.connect(level);
  if(e.bus==='ui')level.connect(this.bus.ui);
  else{
   const filter=a.createBiquadFilter(),pan=a.createPanner();filter.frequency.value=path.cutoff;
   pan.panningModel=this.positioning==='auto'&&this.limit>16?'HRTF':'equalpower';pan.rolloffFactor=0;
   pan.setPosition(e.x,.8,e.y);level.connect(filter);if(this.positioning==='mono')filter.connect(this.bus[e.bus]);else filter.connect(pan).connect(this.bus[e.bus]);nodes.push(filter,pan);
  }
  const voice={priority:e.priority,gain:level.gain.value,stop:()=>{source.onended=null;try{source.stop();}catch{}dispose();}};
  const dispose=()=>{for(const n of nodes)n.disconnect();this.voices.delete(voice);};
  this.voices.add(voice);source.onended=dispose;source.start();
 }
 ui(rare=false){this.play({type:'ui',sample:rare?'rare':'ui',bus:'ui',priority:3,gain:.3},{gain:1});}
 update(game,zone,room){
  const events=game.audioEvents.splice(0);if(!this.ctx)return;
  const p=game.player,listener=this.ctx.listener;
  if(p.x!==this.listenerX||p.y!==this.listenerY){
   listener.setPosition(p.x,.9,p.y);this.listenerX=p.x;this.listenerY=p.y;
  }
  if(!this.oriented){listener.setOrientation(-Math.sin(heading),0,-Math.cos(heading),0,1,0);this.oriented=true;}
  this.environment(zone,room);
  for(const e of events){
   let wall=this.walls.get(e.sourceId);if(!wall||wall.layer!==e.layer||wall.time+.22<game.elapsed||Math.hypot(wall.x-e.x,wall.y-e.y)>1.5){
    wall={time:game.elapsed,layer:e.layer,x:e.x,y:e.y,blocked:obstruction(game.city,p,e)};this.walls.set(e.sourceId,wall);
   }
   e.occluded=wall.blocked;this.play(e,acousticPath(p,e,e.occluded));
  }
 }
 clear(){this.listenerX=undefined;this.generation++;this.walls.clear();for(const v of this.voices)v.stop();this.environment('off');}
 stats(){return {voices:this.voices.size,budget:this.limit,loops:this.loops.size,decodedBytes:this.bytes,cached:this.buffers.size,state:this.ctx?.state};}
}
