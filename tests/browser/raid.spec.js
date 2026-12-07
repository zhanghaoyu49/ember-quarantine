import {test,expect} from '@playwright/test';
const snap=page=>page.evaluate(()=>window.gameSnapshot());
async function start(page){await page.goto('./');await expect(page.locator('#start')).toBeVisible();await page.locator('#start').click();await expect.poll(async()=> (await snap(page)).mode).toBe('playing');}
async function walkNorth(page,target){await page.keyboard.down('w');await page.keyboard.down('d');try{await expect.poll(async()=>(await snap(page)).player.y,{timeout:90000,intervals:[50,100,200]}).toBeLessThanOrEqual(target);}finally{await page.keyboard.up('w');await page.keyboard.up('d');}}
test('renderer initializes and displays a playable scene',async({page},testInfo)=>{
  const errors=[];page.on('pageerror',e=>errors.push(String(e)));
  await start(page);await expect.poll(async()=>(await snap(page)).left).toBeLessThan(1200);
  const renderer=(await snap(page)).renderer;if(process.env.REQUIRE_WEBGL)expect(renderer).toBe('webgl');
  else expect(['webgl','canvas']).toContain(renderer);
  if(renderer!=='webgl')testInfo.annotations.push({type:'renderer',description:'Canvas fallback; true WebGL not verified by this run'});
  await page.screenshot({path:testInfo.outputPath('start-district.png')});expect(errors).toEqual([]);
});
test('desktop loot, extraction and local persistence',async({page},testInfo)=>{
  test.skip(testInfo.project.name!=='desktop','Desktop keyboard workflow');
  test.setTimeout(180000);await start(page);await walkNorth(page,241.5);await page.keyboard.press('e');await page.locator('[data-take]').first().click({force:true});await expect.poll(async()=>(await snap(page)).value).toBeGreaterThan(0);
  await walkNorth(page,157.5);await page.keyboard.press('e');await expect(page.locator('#result-title')).toHaveText('撤离成功',{timeout:30000});
  await page.locator('[data-op=plan]').first().click();
  if(await page.locator('[data-op=supply]').count())await page.locator('[data-op=supply]').click();
  await page.locator('[data-op=launch]').click();
  await expect.poll(async()=>(await snap(page)).value).toBe(0);
  await page.mouse.move(720,475);await page.mouse.down();
  try{await expect.poll(async()=>(await snap(page)).player.ammo).toBeLessThan(30);}
  finally{await page.mouse.up();}
  await page.keyboard.press('r');
  await expect.poll(async()=>(await snap(page)).player.ammo).toBe(30);
  const bank=await page.evaluate(()=>JSON.parse(localStorage.getItem('ember-shelter-v5')).cash);await page.reload();await expect(page.locator('#cash')).toContainText(bank.toLocaleString());
});
test('touch HUD and mobile movement',async({page},testInfo)=>{
  test.skip(testInfo.project.name!=='mobile','Mobile touch workflow');
  await start(page);await expect(page.locator('#stick')).toBeVisible();await expect(page.locator('#fire')).toBeVisible();await expect(page.locator('#interact')).toBeVisible();
  // Use actual pointer capture on Chromium's mobile-emulated viewport.
  const r=await page.locator('#stick').boundingBox();const x=r.x+r.width/2,y=r.y+r.height/2;
  await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x+25,y-25);
  try{await expect.poll(async()=>(await snap(page)).player.y,{timeout:90000,intervals:[50,100,200]}).toBeLessThanOrEqual(241.5);}finally{await page.mouse.up();}
  await page.locator('#interact').tap();await page.locator('[data-take]').first().click({force:true});await expect.poll(async()=>(await snap(page)).value).toBeGreaterThan(0);
  await page.screenshot({path:testInfo.outputPath('mobile-loot.png')});
});

test('landscape accepts two independent thumb contacts',async({page},testInfo)=>{
  test.skip(testInfo.project.name!=='mobile','Touchscreen workflow');
  await page.setViewportSize({width:844,height:390});
  await start(page);
  const stick=await page.locator('#stick').boundingBox();
  const fire=await page.locator('#fire').boundingBox();
  expect(stick.width).toBeGreaterThanOrEqual(112);
  expect(fire.height).toBeGreaterThanOrEqual(84);
  const left={id:1,x:stick.x+stick.width*.72,y:stick.y+stick.height*.28};
  const right={id:2,x:fire.x+fire.width/2,y:fire.y+fire.height/2};
  const touch=await page.context().newCDPSession(page);
  try{
    await touch.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[left,right]});
    await expect.poll(async()=>{
      const {player}=await snap(page);
      return player.ammo<30&&player.y<242.5;
    }).toBe(true);
    // End just the right thumb. The left pointer stays captured by the stick.
    await touch.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[right]});
    await expect(page.locator('#fire')).not.toHaveClass(/held/);
    const {y}= (await snap(page)).player;
    await expect.poll(async()=>(await snap(page)).player.y).toBeLessThan(y-.2);
  }finally{
    await touch.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
    await touch.detach();
  }
});
