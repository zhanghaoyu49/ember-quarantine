export function createInput(canvas,renderer,game){
  const keys=new Set(),state={x:0,y:0,fire:false,aim:null,auto:false};
  let joy={x:0,y:0},mouse=false,touchFire=false,fireId=null,jid=null;
  const stick=document.querySelector('#stick'),knob=stick.querySelector('i');
  window.addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright',' '].includes(k))e.preventDefault();keys.add(k);if(e.repeat)return;if(k==='e')game.interact();if(k==='r')game.reload();if(k==='q')game.heal();});
  window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
  window.addEventListener('blur',()=>{keys.clear();mouse=false;touchFire=false;joy={x:0,y:0};knob.style.transform='';});
  let screenAim=null;
  canvas.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')screenAim={x:e.clientX,y:e.clientY};});
  canvas.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0){mouse=true;screenAim={x:e.clientX,y:e.clientY};}});
  window.addEventListener('pointerup',()=>{mouse=false;});
  function moveStick(e){const r=stick.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2,n=Math.max(1,Math.hypot(x,y)/35);joy={x:x/n/35,y:y/n/35};knob.style.transform='translate('+joy.x*35+'px,'+joy.y*35+'px)';}
  stick.addEventListener('pointerdown',e=>{jid=e.pointerId;stick.setPointerCapture(jid);moveStick(e);});
  stick.addEventListener('pointermove',e=>{if(e.pointerId===jid)moveStick(e);});
  function clearStick(e){if(e.pointerId===jid){jid=null;joy={x:0,y:0};knob.style.transform='';}}
  stick.addEventListener('pointerup',clearStick);stick.addEventListener('pointercancel',clearStick);
  const fire=document.querySelector('#fire');fire.addEventListener('pointerdown',e=>{fireId=e.pointerId;fire.setPointerCapture(fireId);touchFire=true;});
  const off=e=>{if(e.pointerId===fireId){touchFire=false;fireId=null;}};fire.addEventListener('pointerup',off);fire.addEventListener('pointercancel',off);
  document.querySelector('#reload').onclick=()=>game.reload();document.querySelector('#heal').onclick=()=>game.heal();document.querySelector('#interact').onclick=()=>game.interact();
  return ()=>{state.x=joy.x+(keys.has('d')||keys.has('arrowright')?1:0)-(keys.has('a')||keys.has('arrowleft')?1:0);state.y=joy.y+(keys.has('s')||keys.has('arrowdown')?1:0)-(keys.has('w')||keys.has('arrowup')?1:0);state.fire=mouse||touchFire||keys.has(' ');state.auto=touchFire||keys.has(' ');state.aim=screenAim?renderer.unproject(screenAim.x,screenAim.y):null;return state;};
}
