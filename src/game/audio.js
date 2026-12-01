export class AudioFx {
  constructor(){this.ctx=null;}
  init(){try{this.ctx ||= new (window.AudioContext||window.webkitAudioContext)();this.ctx.resume();}catch{}}
  tone(freq=120,duration=.08,type='triangle',volume=.08){
    const a=this.ctx;if(!a||a.state!=='running')return;
    const o=a.createOscillator(),g=a.createGain(),t=a.currentTime;
    o.type=type;o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(Math.max(35,freq*.35),t+duration);
    g.gain.setValueAtTime(volume,t);g.gain.exponentialRampToValueAtTime(.001,t+duration);
    o.connect(g);g.connect(a.destination);o.start();o.stop(t+duration);
  }
}
