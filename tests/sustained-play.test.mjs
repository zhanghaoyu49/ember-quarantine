import {test} from 'node:test';
import assert from 'node:assert/strict';
import {CityStream} from '../src/world/spatial.js';
import {RenderCadence} from '../src/game/renderCadence.js';

test('low-tier touch rendering is paced independently of the presentation refresh rate',()=>{
  for(const hz of [30,60,90,120]){
    const cadence=new RenderCadence();
    let submitted=0;
    for(let tick=0;tick<hz*10;tick++){
      if(cadence.sample(tick*1000/hz,true)!==null)submitted++;
    }
    assert.equal(submitted,300);
    assert.equal(cadence.sample(120000,true),.05);
    assert.equal(cadence.sample(120001,true),null);
    cadence.reset();
    assert.ok(cadence.sample(120002,true)>0);
    assert.ok(cadence.sample(120010,false)>0);
  }
});

test('adjacent building models stream separately and retain spanning footprints',()=>{
  const records=Array.from({length:5},(_,i)=>({uid:'wing-'+i,x:8+i,y:4,w:20,d:6}));
  const builds=[],released=[];
  const stream=new CityStream(records,rows=>{builds.push(rows);return rows;},rows=>released.push(rows),16);
  const player={x:29,y:8};
  for(let i=0;i<5;i++)assert.equal(stream.update(player,4,1),1);
  assert.equal(stream.update(player,4,1),0);
  assert.ok(builds.every(rows=>rows.length===1));
  assert.deepEqual(new Set(builds.flat()),new Set(records));
  stream.update({x:120,y:120},4);
  assert.equal(released.length,5);
});

test('unloading a sign releases its canvas backing store and preserves shared sprite textures',async()=>{
  const THREE=await import('three');
  const {releaseNode}=await import('../src/world/cityScenery.js');
  const group=new THREE.Group();
  function sprite(owned){
    const image={width:256,height:64};
    const map=new THREE.CanvasTexture(image);map.userData.ownedCanvas=owned;
    group.add(new THREE.Sprite(new THREE.SpriteMaterial({map})));
    return image;
  }
  const sign=sprite(true),glow=sprite(false);
  releaseNode(group);
  assert.deepEqual(sign,{width:0,height:0});
  assert.deepEqual(glow,{width:256,height:64});
});
