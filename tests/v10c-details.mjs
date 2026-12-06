import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
const b=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 const page=await b.newPage({viewport:{width:1280,height:800}}),report=[];
 await page.goto(process.env.QA_URL);await page.locator('#start').waitFor();await page.evaluate(()=>{raidQA.seed=806;document.querySelector('#quality').value='medium';});await page.locator('#start').click();
 await page.waitForFunction(()=>raidQA.render?.player&&gameSnapshot().renderer==='webgl');
 for(const [id,x,y,layer] of [['market-canopy',104,172,'street'],['ward-gases',33,86,'street'],['service-exhaust',117,86,'platform'],['port-cable',215,34,'street'],['cinema-board',145,181,'street']]){
  await page.evaluate(({x,y,layer})=>{const {game:g,render:r}=raidQA;g.step=()=>{};g.elapse=()=>{};Object.assign(g.player,{x,y,layer});Object.assign(r.cam,{x,y});r.draw(g,.2);raidQA.updateHud();},{x,y,layer});
  await page.waitForFunction(id=>raidQA.render.scene.getObjectByName(id)?.visible,id);
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  report.push(await page.evaluate(id=>{const n=raidQA.render.scene.getObjectByName(id);return {asset:id,children:n.children.length,camera:raidQA.render.camera.type};},id));
  await page.screenshot({path:'docs/v10c/detail-'+id+'.jpg',quality:86});
 }
 await writeFile('docs/v10c/assets.json',JSON.stringify(report,null,2)+'\n');
}finally{await b.close();}
