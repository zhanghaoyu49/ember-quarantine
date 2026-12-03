// Pointer Events drive play. Suppress compatibility gestures only on surfaces
// that never need a synthesized click or native scrolling.
export function protectControls(reset, active) {
  const viewport = window.visualViewport;
  const recovery = document.querySelector('#recover-view');
  const meta = document.querySelector('meta[name=viewport]');
  const original = meta.content;
  const lock = original + ', maximum-scale=1';
  let restoring = 0;
  const prevent = event => { if (event.cancelable) event.preventDefault(); };
  for (const zone of document.querySelectorAll('#fire,#stick,#stick-zone,#world')) {
    for (const event of ['touchstart','touchmove','touchend','gesturestart','gesturechange','dblclick','contextmenu']) {
      zone.addEventListener(event, prevent, {passive:false});
    }
  }
  function sync() {
    const abnormal = active() && viewport && (Math.abs(viewport.scale-1)>.02 || Math.abs(viewport.offsetLeft)>2 || Math.abs(viewport.offsetTop)>2);
    recovery.hidden = !abnormal;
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
      meta.content = original;
      sync();
      if (!recovery.hidden) recovery.textContent = '双指缩小，或暂停后切换横屏';
    },350);
  };
  viewport?.addEventListener('resize',sync);
  viewport?.addEventListener('scroll',sync);
  window.addEventListener('pagehide',reset);
  screen.orientation?.addEventListener('change',reset);
  return sync;
}
