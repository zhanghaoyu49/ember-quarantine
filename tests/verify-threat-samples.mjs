// Call after running threat-lab on the baseline and candidate. Both inputs must use the same fixture.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const [oldFile,newFile]=process.argv.slice(2);
const read=path=>JSON.parse(readFileSync(path));
const baseline=read(oldFile),candidate=read(newFile);
const bands={one:[7,12],two:[4.5,7],three:[3.5,6],boss:[4,6]};
for(const [group,[min,max]] of Object.entries(bands)){
 const result=candidate.pressure[group+'-regular'];
 assert(result.seconds.mean>=min&&result.seconds.mean<=max,group);
 assert.equal(result.under2s,0,group+' immediate deaths');
 assert.equal(result.censored60,0);
}
const aim={reed:[.93,.85,.65],pulse:[.93,.85,.65],larch:[.96,.90,.75],orbit:[.96,.90,.75],kiln:[.95,.88,.70],zenith:[.98,.95,.88]};
for(const [weapon,rates] of Object.entries(aim)){
 const rows=candidate.accuracy[weapon];
 for(const [i,range] of [.25,.50,.85].entries()){
  const still=rows[range+'-still'],moving=rows[range+'-moving'];
  assert(Math.min(still.shots,moving.shots)>=500);
  assert(Math.abs(still.hitRate-rates[i])<.045,weapon+' '+range);
  assert(moving.hitRate/still.hitRate>=.8&&moving.hitRate/still.hitRate<=.95);
 }
}
const ratio=candidate.metric/baseline.metric;
assert(ratio>=1.4&&ratio<=1.6,'five-unit sustained output '+ratio);
console.log('Validated 36 weapon/range/motion combinations and four exposure windows.');
