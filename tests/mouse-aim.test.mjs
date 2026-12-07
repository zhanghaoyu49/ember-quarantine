import test from 'node:test';
import assert from 'node:assert/strict';
import {Game} from '../src/game/engine.js';
test('strafing and walking backwards preserve mouse aim and spread only affects the projectile',()=>{
 const g=new Game();g.start(806);g.enemies=[];
 for(const [x,y] of [[0,0],[1,0],[-1,-1],[0,1]]){
  const p=g.player,aim={x:p.x-4,y:p.y+2};
  g.step(.05,{x,y,inputMode:'desktop',aim});
  assert.equal(p.angle,Math.atan2(aim.y-p.y,aim.x-p.x));
  g.player.shot=0;g.shoot(aim);
  assert.equal(p.angle,p.aimAngle);assert.notEqual(p.shotAngle,p.aimAngle);
 }
});
