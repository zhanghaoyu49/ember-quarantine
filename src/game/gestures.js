// Pointer Events drive play. Suppress compatibility gestures only on surfaces
// that never need a synthesized click or native scrolling.
export function protectControls(reset, active) {
  const viewport = window.visualViewport;
  const recovery = document.querySelector('#recover-view');
  const meta = document.querySelector('meta[name=viewport]');
  const original = meta.content;
  const lock = original + ', maximum-scale=1';
  const app = document.querySelector('#app');
  let restoring = 0, fitView=false;
  const prevent = event => { if (event.cancelable) event.preventDefault(); };
  for (const zone of document.querySelectorAll('#fire,#stick,#stick-zone,#world')) {
    for (const event of ['touchstart','touchmove','touchend','gesturestart','gesturechange','dblclick','contextmenu']) {
      zone.addEventListener(event, prevent, {passive:false});
    }
  }
  function sync() {
    const abnormal = active() && viewport && (Math.abs(viewport.scale-1)>.02 || Math.abs(viewport.offsetLeft)>2 || Math.abs(viewport.offsetTop)>2);
    if(!abnormal)fitView=false;
    // Some embedded views keep the browser zoom despite viewport metadata.
    // Present the complete game inside the actual visual viewport in that case.
    app.style.transformOrigin='0 0';
    app.style.transform=fitView?'translate('+viewport.offsetLeft+'px,'+viewport.offsetTop+'px) scale('+1/viewport.scale+')':'';
    recovery.hidden = !abnormal || fitView;
    if (abnormal) {
      recovery.style.left = (viewport.offsetLeft + 8) + 'px';
      recovery.style.top = (viewport.offsetTop + 8) + 'px';
    }
  }
  recovery.onclick = () => {
    reset();
    clearTimeout(restoring);
    meta.content = lock;
    window.scrollTo(0,0);
    restoring = setTimeout(()=>{
      meta.content = original;fitView=true;
      sync();

    },350);
  };
  viewport?.addEventListener('resize',sync);
  viewport?.addEventListener('scroll',sync);
  window.addEventListener('pagehide',reset);
  document.addEventListener('freeze',reset);
  screen.orientation?.addEventListener('change',reset);
  matchMedia('(orientation:portrait)').addEventListener('change',reset);
  return sync;
}
