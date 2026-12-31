'use strict';
const engines={bb:require('../assets/engines/beepbox.cjs'),jb:require('../assets/engines/jummbox.cjs')};
const bank=[];
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
function add(engine,group,name,id,patch={},drum=false,program=80){
  let key=engine+':'+id, i=2;
  while(bank.some(b=>b.id===key)) key=engine+':'+id+'-'+i++;
  bank.push({id:key,engine,group,name,drum,program,patch});
}
for(const [k,{Config,EditorConfig,Instrument}] of Object.entries(engines)){
  function custom(n){
    const drum=n===2||n===4;
    const v=new Instrument(drum,false);
    v.setTypeAndReset(n,drum,false);
    return v.toJsonObject();
  }
  for(const g of EditorConfig.presetCategories) for(const p of g.presets){
    add(k,g.name,p.name,slug(p.name),p.settings||custom(p.customType),
        !!p.isNoise||[2,4].includes(p.customType),p.midiProgram);
  }
  for(const [type,waves] of [[0,Config.chipWaves],[2,Config.chipNoises]]){
    for(const wave of waves) add(k,type?'Raw noise':'Raw wave',wave.name,
      (type?'noise-':'wave-')+slug(wave.name),{...custom(type),wave:wave.name},!!type);
  }
}
for(const [id,name] of Object.entries({pulse12:'12.5% pulse',pulse25:'25% pulse',square:'50% square',triangle:'Stepped triangle',random4:'4bit Pure Random',long:'1bit Long Cycle',short:'1bit Short Cycle'})){
  add('m8','Magical 8bit Plug 2',name,id,{sample:id});
}
for(const name of ['pickupCoin','laserShoot','explosion','powerUp','hitHurt','jump','blipSelect','synth','tone','click','random'])
  add('sfxr','jsfxr',name,slug(name));
for(const name of ['Default','Pickup','Powerup','Jump','Shoot','Blip','Hit','Explosion','Music','Random'])
  add('zz','ZzFX',name,slug(name));

function patch(group,id,name,wave,params={},program=80){
  add('chip',group,name,id,{wave,...params},false,program);
}
const pluck={decay:.145,sustain:.17,release:.082};
const soft={attack:.06,decay:.22,sustain:.65,release:.27,vibrato:.09};
const kit={decay:.095,sustain:0,release:.018};
patch('NES','nes-lead','Beacon · 25%','pulse',{duty:.25,steps:16,decay:.075,sustain:.65,vibrato:.12});
patch('NES','nes-echo','Rain · 12.5%','pulse',{...pluck,duty:.125,steps:16});
patch('NES','nes-tri','Triangle bass','tri',{bits:4,table:32},38);
patch('NES','nes-kick','Triangle kick','tri',{...kit,sweep:28,sweepTime:.046,bits:4,table:32},116);
patch('NES','nes-snare','LFSR snare','noise',{...kit,noiseHz:7600,decay:.145,sweep:7},116);
patch('NES','nes-hat','LFSR hat','noise',{...kit,noiseHz:19000,decay:.045},116);
patch('Game Boy','gb-sweep','Leap','pulse',{duty:.25,sweep:-9,sweepTime:.085,steps:16});
patch('Game Boy','gb-wave','Lake · 4-bit table','table',{...soft,table:32,bits:4,harmonics:[1,.22,.3,0,.1]},89);
patch('Game Boy','gb-bass','Bass · 4-bit table','table',{table:32,bits:4,harmonics:[1,.4,.32,.25,.21]},38);
patch('Game Boy','gb-short','Short noise','noise',{...kit,noiseHz:6400,lfsr:7,decay:.21},115);
patch('C64 / SID','sid-pwm','Mist · PWM','pulse',{...soft,duty:.31,pwm:.23,rate:1.2,cutoff:3200});
patch('C64 / SID','sid-ring','Orbit · ring','tri',{...pluck,ring:2.5},10);
patch('C64 / SID','sid-saw','Filtered saw','saw',{cutoff:1050,decay:.24,sustain:.45},39);
patch('C64 / SID','sid-sync','Hard sync','saw',{sync:2.36,cutoff:4200,vibrato:.15},81);
patch('AY / YM2149','ay-arp','50 Hz arpeggio','pulse',{steps:16,arp:[0,7,12],arpHz:50});
patch('AY / YM2149','ay-bell','Square bell','pulse',{...pluck,steps:16,decay:.39,sustain:0,ring:3},10);
patch('Sega PSG','sms-bass','Square bass','pulse',{steps:16,decay:.16,sustain:.5},38);
patch('Sega PSG','sms-harp','Crystal','pulse',{...pluck,steps:16,decay:.21});
patch('Sega PSG','sms-buzz','Periodic noise','noise',{lfsr:7,noiseHz:3600,decay:.26,sustain:.14});
patch('VRC6','vrc6-saw','Seven-level saw','saw',{table:7,decay:.15,sustain:.63},81);
patch('VRC6','vrc6-thin','Narrow pulse','pulse',{duty:.0625,steps:16,...pluck});
patch('FDS','fds-air','Breeze · 6-bit table','table',{...soft,bits:6,table:64,harmonics:[1,0,.37,0,.17]},73);
patch('N163','n163-glass','Glass · 4-bit table','table',{...pluck,table:48,bits:4,harmonics:[1,.04,0,.6,.11,.16]},10);
patch('PC Engine','pce-organ','Organ · 5-bit table','table',{table:32,bits:5,harmonics:[1,.65,0,.5,0,.19]},16);
patch('PC Engine','pce-reed','Reed · 5-bit table','table',{...soft,table:32,bits:5,harmonics:[1,0,.6,0,.25,0,.15]},71);
patch('PC Speaker','beeper','Dry beep','pulse',{attack:.0003,release:.002});
patch('Atari / POKEY','pokey-buzz','4-bit buzz','noise',{lfsr:4,noiseRatio:15});
patch('Atari / POKEY','pokey-fx','5-bit spark','noise',{...kit,lfsr:5,noiseRatio:31,sweep:19});
patch('FM 16-bit','fm-bell','FM drop','fm',{...pluck,ratio:3.01,index:3.2,decay:.53,release:.48},14);
patch('FM 16-bit','fm-bass','FM bass','fm',{ratio:1,index:5.5,decay:.17,sustain:.6},38);
patch('FM 16-bit','fm-pad','FM dawn','fm',{...soft,ratio:2,index:1.7,release:.46},89);
patch('Tracker','duty','Stepped pulse width','pulse',{duties:[.125,.25,.5,.25],dutyHz:12,steps:16});
patch('Tracker','arp-min','Minor arpeggio','pulse',{...pluck,duty:.25,arp:[0,3,7,12],arpHz:18,decay:.45});
patch('Tracker','arp-maj','Major arpeggio','pulse',{...pluck,duty:.125,arp:[0,4,7,12],arpHz:18,decay:.45});
require('./pulse.cjs').register(add);
module.exports={bank,engines};
