const step=1/60;
export class FrameClock{
 constructor(){this.reset();}
 reset(){this.remainder=0;this.pulse=null;}
 advance(g,dt,input){
  if(g.mode!=='playing')return;
  const before=g.shots,extracting=g.extract>0,budget=Math.min(dt,.2);
  g.elapse(dt);
  this.remainder+=budget;
  if(input.pulseOnly)this.pulse={auto:input.auto,aim:input.aim};
  const controls=this.pulse?{...input,...this.pulse,fire:true}:{...input};
  while(this.remainder+1e-9>=step&&g.mode==='playing'){
   g.step(step,controls,false);
   if((this.pulse||dt>.2)&&g.shots!==before)controls.fire=false;
   this.remainder=Math.max(0,this.remainder-step);this.pulse=null;
  }
  if(extracting&&g.extract>0&&g.mode==='playing'&&dt>budget){
   g.extract=Math.max(0,g.extract-(dt-budget));
   if(!g.extract)g.mode='win';
  }
 }
}
