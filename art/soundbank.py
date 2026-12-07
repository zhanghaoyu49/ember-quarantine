"""Rebuild the original Ember Quarantine sound library. Requires numpy, scipy and ffmpeg."""
from pathlib import Path
import hashlib, json, subprocess, wave
import numpy as np
from scipy.signal import butter, sosfilt
root=Path(__file__).resolve().parents[1]
out=root/'public/audio'
out.mkdir(exist_ok=True)
sr=22050
manifest=[]
def render(name,group,index,variant,seconds,description):
    rng=np.random.default_rng(int.from_bytes(hashlib.sha256(name.encode()).digest()[:4],'little'))
    t=np.arange(round(sr*seconds))/sr
    noise=rng.standard_normal(len(t))
    def band(lo,hi):
        return sosfilt(butter(2,[lo,hi],btype='bandpass',fs=sr,output='sos'),noise)
    def ring(hz,decay):
        return np.sin(2*np.pi*hz*t)*np.exp(-decay*t)
    if group=='ambience':
        motor=[57,99,43,82,25,38,61,36][index]
        signal=band(60,[690,2100,540,490,2500,930,510,340][index])*(.5+.18*np.sin(t*1.07))
        signal+=.16*np.sin(2*np.pi*t*motor)*(1+.2*np.sin(t*6))
        if index in (1,2,5,7):
            for start in rng.uniform(.2,seconds-.6,15):
                u=np.maximum(t-start,0)
                signal+=np.sin(u*2*np.pi*(320+600*rng.random()))*np.exp(-u*26)*.1
        if index in (0,4): signal+=band(450,3700)*(.5+.5*np.sin(t*3.8))**6*.24
        # A cyclic overlap avoids a click at the boundary.
        m=sr//5;mix=np.linspace(0,1,m);signal[:m]=signal[-m:]*(1-mix)+signal[:m]*mix;signal=signal[:-m]
    elif group=='step':
        low=[93,130,184,106,72,86][index]*(.93+variant*.04)
        signal=.65*ring(low,23)+band(260,[2600,3300,4700,1300,6900,5700][index])*np.exp(-t*[36,41,34,29,18,13][index])
        if index==2:signal+=.35*ring(890+variant*31,16)
        if index==4:signal+=band(950,6300)*(.4+.4*np.sin(t*175))**4*np.exp(-t*15)
        if index==5:signal+=.38*np.sin(t*2*np.pi*(455-280*t))*np.exp(-t*13)
    elif group=='shot':
        body=[122,175,104,79,146,68][index]*(1+variant*.025)
        signal=band(190,[3400,4500,3200,2700,3900,2800][index])*np.exp(-t*(18-index))
        signal+=.75*np.sin(2*np.pi*(body*t+1.4*(1-np.exp(-t*32))))*np.exp(-t*(14-index))
        signal+=.22*ring(body*3.11,20)
    else:
        base=[380,1170,520,190,760,160,620,970][index]*(1+variant*.07)
        signal=ring(base,20)+.4*ring(base*1.58,27)+band(200,4300)*np.exp(-t*24)
        if index in (0,4,5):signal+=np.roll(band(700,3100)*np.exp(-t*28),sr//10)*.7
    if group!='ambience':
        signal*=np.minimum(t/.0015,1)*np.minimum((seconds-t)/.012,1)
    pcm=np.int16(23500*signal/max(.001,np.abs(signal).max()))
    ext='mp3' if group=='ambience' else 'wav'
    path=out/(name+'.'+ext)
    if ext=='mp3':
        subprocess.run(['ffmpeg','-loglevel','error','-y','-f','s16le','-ar',str(sr),'-ac','1','-i','pipe:0','-b:a','48k',str(path)],input=pcm.astype('<i2').tobytes(),check=True)
    else:
        with wave.open(str(path),'wb') as f:
            f.setparams((1,2,sr,0,'NONE',''));f.writeframes(pcm.astype('<i2').tobytes())
    manifest.append(dict(file=path.name,event=group,content=description,bytes=path.stat().st_size))
for i,(key,desc) in enumerate(zip('south market metro medical homes freight shelter platform'.split(),['风与发电机、帆布','雨棚滴水与灯牌电流','通风与管道滴水','诊区低频设备','树叶与穿堂风','河风与吊链共鸣','排风与设备底噪','深层井道共振'])):
    render(key,'ambience',i,0,8.2,desc)
for i,key in enumerate('asphalt tile metal wood gravel water'.split()):
    for v in range(4):render(f'{key}-{v}','step',i,v,.32,key)
for i,key in enumerate('reed pulse larch kiln orbit zenith'.split()):
    for v in range(3):render(f'{key}-{v}','shot',i,v,.46,key)
for i,key in enumerate('reload casing impact hit medical gear ui rare'.split()):
    for v in range(2):render(f'{key}-{v}','effect',i,v,.29,key)
(out/'catalog.json').write_text(json.dumps(dict(author='Ember Quarantine project',source='art/soundbank.py · original procedural synthesis',license='CC0-1.0',samples=manifest),ensure_ascii=False,indent=2)+'\n')
