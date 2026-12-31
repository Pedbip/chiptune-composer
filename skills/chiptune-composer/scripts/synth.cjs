'use strict';
const {bank,engines}=require('./bank.cjs');
const {chord,expand}=require('./harmony.cjs');
const zlib=require('node:zlib');
const R=44100, TAU=Math.PI*2, clip=(v,min,max)=>Math.min(max,Math.max(min,v));
const stereo=n=>[new Float32Array(n),new Float32Array(n)];
const hz=n=>440*2**((n-69)/12);
function check(test,msg){if(!test)throw Error(msg)}
function pitch(n){
 if(Number.isInteger(n))return n;
 const m=/^([A-Ga-g])([#b]?)(-?\d)$/.exec(n);
 check(m,'Invalid note: '+n);
 return 12*(1+Number(m[3]))+({C:0,D:2,E:4,F:5,G:7,A:9,B:11})[m[1].toUpperCase()]+({'':0,'#':1,b:-1})[m[2]];
}
function parse(score){
 const {bpm,bars,beats=4,tracks}=score;
 check(Number.isFinite(bpm)&&bpm>=30&&bpm<=300,'bpm: 30–300');
 check(Number.isInteger(bars)&&bars>0&&bars<=128&&Number.isInteger(beats)&&beats>=3&&beats<=16,'bars: 1–128, beats: 3–16');
 check(Array.isArray(tracks)&&tracks.length,'Missing tracks');
 const endBeat=score.endBeat??bars*beats;
 check(endBeat>0&&endBeat<=bars*beats,'Invalid endBeat');
 const dur=endBeat*60/bpm, tail=score.tail??0;
 check(dur<=360&&tail>=0&&tail<=10,'Maximum 360 seconds plus a 10 second tail');
 const frames=Math.round((dur+tail)*R);
 if(score.harmony!==undefined)check(Array.isArray(score.harmony)&&score.harmony.length===bars,'Use one symbol or null per bar');
 const parts=tracks.map((tr,i)=>{
  const item=bank.find(b=>b.id===tr.id);
  check(item,'Unknown ID: '+tr.id);
  const patch={...item.patch,...require('./contour.cjs').applyProfile(score.profile,item),...tr.patch};
  const native=!!engines[item.engine], fx=['sfxr','zz'].includes(item.engine);
  if(native&&!Number.isInteger(bpm))throw Error('bb and jb require integer BPM');
  const pitched=!item.drum&&!fx&&!patch.kit&&patch.wave!=='noise'&&!['m8:short','m8:long','m8:random4','chip:nes-kick'].includes(item.id);
  if(tr.follow!==undefined)check(pitched,'Choose a pitched voice for harmony');
  const notes=(expand(tr,score)||[]).map(([at,len,n='C4',v=1,bend=0])=>{
   const named=n!==null&&typeof n==='object'&&!Array.isArray(n);
   check(!named||pitched,'Named chords need a pitched voice');
   const keys=named?chord(n).keys:[n].flat().map(pitch);
   check(keys.length<=(native?4:8),'Split the chord across tracks or use follow arp');
   check([at,len,v,bend].every(Number.isFinite)&&v>0&&v<=1&&len>=1/24-1e-6&&at>=0&&at+len<=endBeat+1e-6,'Invalid time or velocity for '+tr.id+' @ '+at);
   const [lo,hi]=item.drum?[0,11]:native?[12,12+engines[item.engine].Config.maxPitch]:item.engine==='m8'?[24,96]:[0,127];
   check(keys.length&&keys.every(k=>k>=lo&&k<=hi),'Pitch outside '+lo+'–'+hi+' in '+tr.id);
   return {at,len,keys,v,bend};
  }).sort((a,b)=>a.at-b.at);
  check(notes.length,'Empty track: '+tr.id);
  if(native)for(let j=1;j<notes.length;j++) check(notes[j].at+1e-6>=notes[j-1].at+notes[j-1].len,'Use a chord or split overlapping voices on '+tr.id);
  const {gain=.7,pan=0}=tr;
  check(gain>=0&&gain<=3&&Math.abs(pan)<=1,'gain 0–3 / pan −1 to 1');
  return {item,patch,notes,gain,pan,fx,native,seed:tr.seed??((score.seed??91)+i*121),name:tr.name||item.name};
 });
 return {frames,endBeat,bars,bpm,beats,tail,parts,seconds:60/bpm};
}
function boxChannel(part,ctx,extra=0){
 const {item,notes,name,patch}=part,{bars,beats}=ctx;
 const patterns=Array.from({length:bars+extra},()=>({notes:[]}));
 for(const {at,len,keys,v,bend} of notes){
  const start=Math.round(at*24), end=Math.round((at+len)*24), bar=beats*24;
  for(let i=start;i<end;){
   const b=Math.floor(i/bar), j=Math.min(end,(b+1)*bar);
   const points=[i,j].map(t=>({tick:t-b*bar,pitchBend:Math.round(bend*(t-start)/(end-start)),volume:Math.round(100*v)}));
   patterns[b].notes.push({pitches:keys.map(k=>item.drum?k:k-12),points,continuesLastPattern:i>start});
   i=j;
  }
 }
 return {type:item.drum?'drum':'pitch',name,octaveScrollBar:Math.max(0,Math.floor(notes[0].keys[0]/12)-2),instruments:[structuredClone(patch)],patterns,sequence:patterns.map((_,i)=>i+1)};
}
function boxSong(parts,ctx,extra=0){
 const k=parts[0].item.engine;
 return {format:k==='bb'?'BeepBox':'JummBox',name:'Chiptune',key:'C',beatsPerMinute:ctx.bpm,beatsPerBar:ctx.beats,ticksPerBeat:24,introBars:0,loopBars:ctx.bars+extra,channels:parts.map(p=>boxChannel(p,ctx,extra))};
}
function box(part,ctx){
 const {Song,Synth,Config}=engines[part.item.engine], song=new Song();
 const extra=Math.min(Config.barCountMax-ctx.bars,Math.ceil(ctx.tail/(ctx.beats*ctx.seconds)));
 song.fromJsonObject(boxSong([part],ctx,extra));
 const synth=new Synth(song); synth.samplesPerSecond=R; synth.loopRepeatCount=0;
 const [l,r]=stereo(ctx.frames);
 for(let i=0;i<l.length;i+=4096){
  const a=l.subarray(i,i+4096);
  synth.synthesize(a,r.subarray(i,i+4096),a.length,true);
 }
 return [l,r];
}
function effect(part){
 const {item,patch}=part;
 if(item.engine==='sfxr'){
  const {sfxr,SoundEffect}=require('../assets/engines/jsfxr.cjs');
  const ps=Object.assign(sfxr.generate(item.name),patch,{sample_rate:R});
  return new SoundEffect(ps).getRawBuffer().normalized;
 }
 const {ZZFX,AddPresetSound}=require('../assets/engines/zzfx.cjs');
 const ps=AddPresetSound(item.name);
 for(const key of Object.keys(ps)) if(Object.hasOwn(patch,key)) ps[key]=patch[key];
 return ZZFX.buildSamples(...Object.values(ps));
}
function voice(sum,offset,len,n,v,bend,p){
 const {attack=.002,decay=.08,sustain=.8,release=.035,wave,duty=.5,steps=0,table=0,bits=0,arp=[0],arpHz=16,cutoff=19000,lfsr=15}=p;
 const f0=hz(n), alpha=1-Math.exp(-TAU*cutoff/R);
 let phi=0,state=1,noise=0,last=0,sample,idx=0,loop;
 if(p.sample){
  const buf=zlib.inflateSync(Buffer.from(require('../assets/magical.json')[p.sample][n],'base64'));
  sample=new Int16Array(buf.buffer,buf.byteOffset,buf.length/2);
  loop=Math.round(Math.floor(.85*f0)*R/f0);
 }
 const norm=p.harmonics?.reduce((a,b)=>a+Math.abs(b),0)||1;
 const stop=Math.min(sum.length-offset,Math.ceil((len+release)*R));
 const env=t=>t<attack?t/attack:1-(1-sustain)*Math.min(1,(t-attack)/Math.max(.00001,decay));
 for(let j=0;j<stop;j++){
  const t=j/R;
  let gain=t<len?env(t):env(len)*Math.max(0,1-(t-len)/release);
  if(steps)gain=Math.round(gain*(steps-1))/(steps-1);
  const semi=(p.sweep||0)*Math.max(0,1-t/(p.sweepTime||.06))+
    (p.vibrato||0)*Math.sin(TAU*(p.vibHz||5.2)*t)*clip((t-.09)*8,0,1)+
    arp[Math.floor(t*arpHz)%arp.length]+bend*Math.min(1,t/len);
  const rate=2**(semi/12), f=f0*rate;
  let x=phi%1; if(table)x=Math.floor(x*table)/table;
  let a=0;
  if(sample){
   while(idx>=sample.length)idx-=loop;
   a=sample[Math.floor(idx)]/16384; idx+=rate;
  }else if(wave==='pulse'){
   const d=p.duties?p.duties[Math.floor(t*p.dutyHz)%p.duties.length]:duty+(p.pwm||0)*Math.sin(TAU*(p.rate||1)*t);
   a=x<d?1:-1;
  }else if(wave==='tri')a=1-4*Math.abs(x-.5);
  else if(wave==='saw')a=2*((x*(p.sync||1))%1)-1;
  else if(wave==='fm')a=Math.sin(TAU*phi+p.index*Math.exp(-t*7)*Math.sin(TAU*phi*p.ratio));
  else if(wave==='table')a=p.harmonics.reduce((s,h,k)=>s+h*Math.sin(TAU*x*(k+1)),0)/norm;
  else if(wave==='noise'){
   noise+=Math.min(1,p.noiseRatio?f*p.noiseRatio/R:p.noiseHz*rate/R);
   if(noise>=1){noise--;const tap=lfsr===5?2:1;state=(state>>1)|(((state^(state>>tap))&1)<<(lfsr-1))}
   a=state&1?1:-1;
  }else throw Error('Unknown wave: '+wave);
  if(bits){const q=2**bits-1;a=Math.round((a+1)*.5*q)*2/q-1}
  if(p.ring)a*=Math.sin(TAU*phi*p.ring);
  last+=alpha*(a-last); sum[offset+j]+=v*gain*last; phi+=f/R;
 }
}
function render(part,ctx){
 const save=Math.random;
 let seed=part.seed>>>0;
 Math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
 try{
  if(part.native)return box(part,ctx);
  if(part.patch.wave==='analytic')return require('./pulse.cjs').renderAnalytic(part,ctx);
  const mono=new Float32Array(ctx.frames), fx=part.fx?effect(part):null;
  for(const {at,len,keys,v,bend} of part.notes){
   const offset=Math.round(at*ctx.seconds*R);
   if(fx){
    const end=Math.min(mono.length-offset,Math.round(len*ctx.seconds*R),fx.length);
    for(let j=0;j<end;j++)mono[offset+j]+=fx[j]*v*Math.min(1,(end-j)/100);
   }else for(const n of keys)voice(mono,offset,len*ctx.seconds,n,v,bend,part.patch);
  }
  return [mono,mono.slice()];
 }finally{Math.random=save}
}
function peak(data){
 let max=0;
 for(const channel of data)for(const a of channel)max=Math.max(max,Math.abs(a));
 check(Number.isFinite(max),'Invalid audio');
 return max;
}
function balance(data,part){
 for(const a of data){
  let x=0,y=0;
  for(let i=0;i<a.length;i++){const s=a[i];y=s-x+.9979*y;x=s;a[i]=y}
 }
 const m=peak(data); check(m>1e-7,'Silence in '+part.item.id);
 data.forEach((ch,j)=>{
  const divisor=part.patch.wave==='analytic'&&part.patch.fixedLevel?1:m;
  const scale=part.gain*Math.sqrt(1+(j?1:-1)*part.pan)/divisor;
  for(let i=0;i<ch.length;i++)ch[i]*=scale;
 });
 return data;
}
module.exports={check,bank,parse,boxSong,peak,render,balance,stereo,R,clip};
