import {chromium} from 'playwright';
import {writeFile} from 'node:fs/promises';
const b=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const rows=[];
try{for(const lens of ['A','B','C']){
 const p=await b.newPage({viewport:{width:1280,height:800}});await p.goto(process.env.QA_URL+'&lens='+lens);await p.locator('#start').waitFor();
 await p.evaluate(()=>{raidQA.seed=806;document.querySelector('#quality').value='medium';});await p.locator('#start').click();await p.waitForFunction(()=>raidQA.render?.player&&gameSnapshot().renderer==='webgl');
 rows.push(await p.evaluate(()=>{
  const {game:g,render:r}=raidQA;g.step=()=>{};g.elapse=()=>{};Object.assign(g.player,{x:104,y:172,angle:.3});Object.assign(r.cam,{x:104,y:172});r.draw(g,.2);raidQA.updateHud();document.querySelector('#feed').style.visibility='hidden';
  const v=r.camera.position.clone(),screenY=h=>v.set(104,h,172).project(r.camera).y*r.h/2;
  const rect={left:0,top:0,width:r.w,height:r.h};const a=r.view.aim(640,0,rect),b=r.view.aim(640,800,rect);
  return {lens:r.view.profile,playerVerticalPx:screenY(1.78)-screenY(0),groundDepth:Math.hypot(a.x-b.x,a.y-b.y)};
 }));
 await p.screenshot({path:'docs/v10c/lens-'+lens+'.jpg',quality:86});await p.close();
}await writeFile('docs/v10c/lenses.json',JSON.stringify(rows,null,2));}finally{await b.close();}
