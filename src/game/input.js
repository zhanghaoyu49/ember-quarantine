import {protectControls} from './gestures.js';
export function createInput(renderer,game,settings,interact=()=>game.interact()){
  const keys=new Set(),state={x:0,y:0,fire:false,aim:null,auto:false};
  let joy={x:0,y:0},mouse=false,touchFire=false,tapFire=false,fireId=null,jid=null;
  const stick=document.querySelector('#stick'),knob=stick.querySelector('i');
  window.addEventListener('keydown',e=>{if(!['playing','base'].includes(game.mode)||e.target.closest?.('input,select,textarea,[contenteditable=true],#raid-pack button'))return;const k=e.key.toLowerCase();if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright',' '].includes(k))e.preventDefault();keys.add(k);if(e.repeat)return;if(k==='e')interact();if(k==='r')game.reload();if(k==='q'&&game.mode==='playing')game.heal();});
  window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
  let screenAim=null,inputMode='desktop',mousePulse=false;
  const worldMouse=e=>e.target.id==='world'&&e.pointerType==='mouse'&&['base','playing'].includes(game.mode)&&!game.pack.panel;
  function track(e){inputMode='desktop';screenAim={x:e.clientX,y:e.clientY};}
  function reset(){
    screenAim=null;mousePulse=false;
    for(const [node,id] of [[stick,jid],[fire,fireId]])if(id!==null&&node.hasPointerCapture(id))node.releasePointerCapture(id);
    keys.clear();mouse=false;touchFire=false;tapFire=false;jid=null;fireId=null;
    joy={x:0,y:0};knob.style.transform='';stick.style.translate='';fire.classList.remove('held');
  }
  window.addEventListener('blur',reset);
  window.addEventListener('orientationchange',reset);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)reset();});
  document.addEventListener('pointermove',e=>{if(worldMouse(e))track(e);});
  document.addEventListener('pointerdown',e=>{
    if(worldMouse(e)&&e.button===0){track(e);mouse=true;mousePulse=true;}
    else if(e.pointerType==='mouse'){mouse=false;mousePulse=false;}
  });
  window.addEventListener('pointerup',e=>{if(e.pointerType==='mouse'&&e.button===0)mouse=false;});
  window.addEventListener('pointercancel',e=>{if(e.pointerType==='mouse')reset();});
  function moveStick(e){
    const r=stick.getBoundingClientRect(),radius=(r.width-knob.getBoundingClientRect().width)/2;
    const dx=(e.clientX-r.left-r.width/2)/radius,dy=(e.clientY-r.top-r.height/2)/radius;
    const length=Math.hypot(dx,dy),limited=Math.max(1,length);
    const strength=Math.max(0,(Math.min(length,1)-.09)/.91);
    joy=length?{x:dx/length*strength,y:dy/length*strength}:{x:0,y:0};
    knob.style.transform='translate('+dx/limited*radius*stick.offsetWidth/r.width+'px,'+dy/limited*radius*stick.offsetWidth/r.width+'px)';
  }
  function startStick(e){

    if(jid!==null||!['playing','base'].includes(game.mode))return;
    e.preventDefault();
    if(settings.stick==='floating'){
      const r=stick.getBoundingClientRect();stick.style.translate=(e.clientX-r.left-r.width/2)+'px '+(e.clientY-r.top-r.height/2)+'px';
    }
    inputMode='touch';screenAim=null;jid=e.pointerId;stick.setPointerCapture(jid);moveStick(e);
  }
  stick.addEventListener('pointerdown',startStick);
  document.querySelector('#stick-zone').addEventListener('pointerdown',startStick);
  stick.addEventListener('pointermove',e=>{if(e.pointerId===jid)moveStick(e);});
  function clearStick(e){if(e.pointerId===jid){jid=null;joy={x:0,y:0};knob.style.transform='';stick.style.translate='';}}
  stick.addEventListener('pointerup',clearStick);stick.addEventListener('pointercancel',clearStick);stick.addEventListener('lostpointercapture',clearStick);
  const fire=document.querySelector('#fire');fire.addEventListener('pointerdown',e=>{if(fireId!==null||game.mode!=='playing')return;e.preventDefault();inputMode='touch';screenAim=null;fire.classList.add('held');fireId=e.pointerId;fire.setPointerCapture(fireId);touchFire=true;tapFire=true;});
  const off=e=>{if(e.pointerId===fireId){if(e.type!=='pointerup')tapFire=false;touchFire=false;fireId=null;fire.classList.remove('held');}};fire.addEventListener('pointerup',off);fire.addEventListener('pointercancel',off);fire.addEventListener('lostpointercapture',off);
  document.querySelector('#reload').onclick=()=>game.reload();document.querySelector('#heal').onclick=()=>game.heal();document.querySelector('#interact').onclick=interact;
  const read=()=>{state.x=joy.x+(keys.has('d')||keys.has('arrowright')?1:0)-(keys.has('a')||keys.has('arrowleft')?1:0);state.y=joy.y+(keys.has('s')||keys.has('arrowdown')?1:0)-(keys.has('w')||keys.has('arrowup')?1:0);state.moveVector={x:state.x,y:state.y};
    state.inputMode=inputMode;
    const desktop=inputMode==='desktop';
    if(game.pack.panel){mouse=false;mousePulse=false;}
    state.pulseOnly=desktop?mousePulse&&!mouse:tapFire&&!touchFire;
    state.fire=desktop?mouse||mousePulse:touchFire||tapFire;
    state.auto=!desktop&&state.fire&&settings.aim==='on';
    tapFire=false;mousePulse=false;
    state.aim=desktop&&screenAim&&!game.pack.panel?renderer.unproject(screenAim.x,screenAim.y):null;
    state.aimAngle=state.aim?Math.atan2(state.aim.y-game.player.y,state.aim.x-game.player.x):game.player.angle;
    state.shotAngle=game.player.shotAngle??state.aimAngle;
    return state;};
  read.reset=reset;read.syncViewport=protectControls(reset,()=>['playing','paused'].includes(game.mode));
  return read;
}
