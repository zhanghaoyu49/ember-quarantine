// A cold software WebGL launch can occupy the page thread longer than a HUD assertion.
// Wait inside the page for an active raid and its surface before sending combat inputs.
export function waitForRaid(page){
 return page.waitForFunction(()=>{
  const state=window.gameSnapshot?.();
  return state?.mode==='playing'&&Boolean(state.renderer);
 },undefined,{timeout:60000});
}
