export class AudioFx {
  constructor(){this.ctx=null;}
  init(){try{this.ctx ||= new (window.AudioContext||window.webkitAudioContext)();this.ctx.resume();}catch{}}
  ambience(zone){
    const a=this.ctx;if(!a||a.state!=='running'||this.zone===zone)return;this.zone=zone;
    if(!this.noise){
      const buffer=a.createBuffer(1,a.sampleRate*2,a.sampleRate),data=buffer.getChannelData(0);
      let last=0;for(let i=0;i<data.length;i++)data[i]=last=(last+(Math.random()-.5)*.24)/1.035;
      this.noise=a.createBufferSource();this.noise.buffer=buffer;this.noise.loop=true;
      this.filter=a.createBiquadFilter();this.filter.type='lowpass';this.level=a.createGain();this.level.gain.value=0;
      this.noise.connect(this.filter);this.filter.connect(this.level);this.level.connect(a.destination);this.noise.start();
    }
    this.filter.frequency.setTargetAtTime(zone==='platform'?270:zone==='room'?560:2400,a.currentTime,.22);
    this.level.gain.setTargetAtTime(zone==='off'?0:zone==='room'?.021:zone==='platform'?.042:.055,a.currentTime,.22);
  }
  tone(freq=120,duration=.08,type='triangle',volume=.08,pan=0){
    const a=this.ctx;if(!a||a.state!=='running')return;
    const o=a.createOscillator(),g=a.createGain(),t=a.currentTime;
    o.type=type;o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(Math.max(35,freq*.35),t+duration);
    g.gain.setValueAtTime(volume,t);g.gain.exponentialRampToValueAtTime(.001,t+duration);
    o.connect(g);if(pan&&a.createStereoPanner){const stereo=a.createStereoPanner();stereo.pan.value=pan;g.connect(stereo);stereo.connect(a.destination);}else g.connect(a.destination);o.start();o.stop(t+duration);
  }
}
