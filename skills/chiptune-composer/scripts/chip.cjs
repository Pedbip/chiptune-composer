#!/usr/bin/env node
'use strict';
const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process');
const {check,bank,parse,boxSong,peak,render,balance,stereo,R,clip}=require('./synth.cjs');
function wav(pair,gain){
 const bytes=pair[0].length*4,buf=Buffer.alloc(44+bytes);
 buf.write('RIFF'); buf.writeUInt32LE(36+bytes,4);buf.write('WAVEfmt ',8);
 buf.writeUInt32LE(16,16);buf.writeUInt16LE(1,20);buf.writeUInt16LE(2,22);
 buf.writeUInt32LE(R,24);buf.writeUInt32LE(R*4,28);buf.writeUInt16LE(4,32);
 buf.writeUInt16LE(16,34);buf.write('data',36);buf.writeUInt32LE(bytes,40);
 for(let s=0;s<2;s++)for(let i=0;i<pair[s].length;i++)
  buf.writeInt16LE(Math.round(32767*clip(pair[s][i]*gain,-1,1)),44+4*i+2*s);
 return buf;
}
function processFx(pair,score){
 const {speed=1,reverb=0,delay=0,echo=.25,lowpass=19000,crush=16,hold=1,fade=.012}=score;
 check(speed>=.4&&speed<=2&&reverb>=0&&reverb<=1&&delay>=0&&delay<=.85&&echo>0&&echo<=4&&lowpass>=30&&lowpass<=22000&&Number.isInteger(crush)&&crush>=2&&crush<=16&&Number.isInteger(hold)&&hold>=1&&hold<=100&&fade>=0,'Invalid effects setting');
 const out=stereo(Math.round(pair[0].length/speed)),q=2**(crush-1);
 if(score.room)pair=require("./pulse.cjs").room(pair.map(channel=>channel.slice()),score.room,score.roomHP??(score.profile==='contour'?170:0));
 for(let s=0;s<2;s++){
  const a=out[s],src=pair[s],d=Math.max(1,Math.round(echo*R));
  const alpha=1-Math.exp(-Math.PI*2*lowpass/R);
  const rooms=[.0331,.0397,.0437,.0517,.0611].map(t=>new Float32Array(Math.round((t+s*.0013)*R)));
  let lp=0,raw=0;
  for(let i=0;i<a.length;i++){
   if(i%hold===0){
    const pos=i*speed,j=Math.min(src.length-1,Math.floor(pos));
    raw=src[j]+((src[j+1]??src[j])-src[j])*(pos-j);
    if(crush<16)raw=Math.round(raw*q)/q;
   }
   lp+=alpha*(raw-lp);
   let y=lp+(i>=d?a[i-d]*delay:0);
   if(reverb){
    let wet=0;
    for(const line of rooms){
     const k=i%line.length,x=line[k];wet+=x;
     line[k]=lp+.68*x;
    }
    y+=wet*.32*reverb;
   }
   a[i]=y;
  }
  if(score.volumeCurve!==undefined){
   const {curve,validateCurve}=require('./contour.cjs');
   validateCurve(score.volumeCurve);
   check(score.volumeCurve.every(([_,db])=>db>=-90&&db<=12),'volumeCurve must use -90..12 dB');
   for(let j=0;j<a.length;j++)a[j]*=10**(curve(score.volumeCurve,j/R)/20);
  }
  const begin=Math.min(a.length,Math.round((score.fadeIn??.0015)*R));
  for(let j=0;j<begin;j++)a[j]*=j/begin;
  const end=Math.min(a.length,Math.round(fade*R));
  for(let j=0;j<end;j++)a[a.length-1-j]*=j/end;
 }
 return out;
}
function midi(ctx,speed){
 const u32=n=>[(n>>>24)&255,n>>>16&255,n>>>8&255,n&255];
 const ascii=s=>Array.from(Buffer.from(s));
 function vl(n){let a=[n&127];while(n>>=7)a.unshift((n&127)|128);return a}
 function chunk(tag,a){return Buffer.from([...ascii(tag),...u32(a.length),...a])}
 const tracks=[];
 function track(events){
  const bytes=[];let last=0;
  for(const [tick,...data] of events.sort((a,b)=>a[0]-b[0])){
   bytes.push(...vl(tick-last),...data);last=tick;
  }
  bytes.push(...vl(Math.max(0,Math.round(ctx.endBeat*480)-last)),255,47,0);
  tracks.push(chunk('MTrk',bytes));
 }
 track([[0,255,81,3,...u32(Math.round(60000000/(ctx.bpm*speed))).slice(1)],[0,255,88,4,ctx.beats,2,24,8]]);
 let c=0;
 for(const part of ctx.parts){
  const kit=part.patch.kit, drum=part.item.drum||!!kit, chan=drum?9:(c++%15), ch=chan>=9&&!drum?chan+1:chan;
  const name=ascii(part.name), ev=[[0,255,3,...vl(name.length),...name],[0,176+ch,10,Math.round((part.pan+1)*63.5)]];
  if(!drum)ev.push([0,192+ch,part.item.program]);
  for(const {at,len,keys,v} of part.notes)for(const key of keys){
   const n=kit?({kick:36,snare:38,hat:42})[kit]:drum?[36,41,38,45,40,47,42,46,49,51,54,57][key]:key;
   ev.push([Math.round(at*480),144+ch,n,clip(Math.round(v*(part.patch.fixedLevel?1:part.gain)*124),1,127)],[Math.round((at+len)*480),128+ch,n,0]);
  }
  track(ev);
 }
 return Buffer.concat([chunk('MThd',[0,1,tracks.length>>8,tracks.length&255,1,224]),...tracks]);
}
function ffmpeg(){return process.env.FFMPEG || 'ffmpeg'}
function masterGain(db,master,peakMix,peakTrack){
 check(Number.isFinite(db)&&db<=-6&&db>=-60,'targetRms must be between -60 and -6 dBFS');
 let power=0;
 for(const channel of master)for(const v of channel)power+=v*v;
 return Math.min(.96/Math.max(peakMix,peakTrack),10**(db/20)/Math.sqrt(power/(2*master[0].length)));
}
function main(args){
 const [action,arg,out]=args;
 if(action==='chords'){
  console.log(JSON.stringify(require('../assets/chords.json'),null,2));return;
 }
 if(action==='chord'){
  console.log(JSON.stringify(require('./harmony.cjs').chord({chord:arg,octave:Number(args[2]??3),inversion:Number(args[3]??0)})));return;
 }
 if(action==='list'){
  for(const b of bank)if([b.id,b.name,b.group].join(' ').toLowerCase().includes((arg||'').toLowerCase()))
    console.log([b.id,b.group,b.name,b.drum?'drum':''].join('\t'));
  return;
 }
 if(action==='show'){
  const b=bank.find(b=>b.id===arg);check(b,'Unknown ID');
  console.log(JSON.stringify(b,(_,v)=>ArrayBuffer.isView(v)?Array.from(v):v,2));return;
 }
 if(!['render','hear'].includes(action)||!arg||!out){
  console.log('node scripts/chip.cjs list [filter] | show ID | hear ID folder | render score.json folder [--stems] [--mp3] [--force]');return;
 }
 const score=action==='render'?JSON.parse(fs.readFileSync(arg,'utf8').replace(/^\uFEFF/,'')):
  {bars:1,bpm:120,tracks:[{id:arg,notes:[[0,3,bank.find(x=>x.id===arg)?.drum?4:60]]}]};
 check(!score.players,'Use ensemble.py --session for a multi-player score');
 const ctx=parse(score),mix=stereo(ctx.frames),stems=args.includes('--stems');
 const file=n=>path.join(out,n),force=args.includes('--force');
 if(!force&&fs.existsSync(out)&&fs.readdirSync(out).length)throw Error('Use an empty folder or --force');
 fs.mkdirSync(out,{recursive:true});
 const save=(n,data)=>fs.writeFileSync(file(n),data,{flag:force?'w':'wx'});
 const json=v=>JSON.stringify(v,null,2)+'\n';
 let max=0;
 for(const [i,p] of ctx.parts.entries()){
  const data=balance(render(p,ctx),p);
  for(let s=0;s<2;s++)for(let j=0;j<ctx.frames;j++)mix[s][j]+=data[s][j];
  if(stems)max=Math.max(max,peak(processFx(data,score)));
 }
 const master=processFx(mix,score),m=peak(master);check(m>1e-6,'Silent mix');
 const gain=(score.targetRms===undefined) ? .89/Math.max(m,max):masterGain(score.targetRms,master,m,max);
 save('mix.wav',wav(master,gain));save('score.json',json(score));
 save('notas.mid',midi(ctx,score.speed||1));
 if(stems)for(const [i,p] of ctx.parts.entries()){
  const name=String(i+1).padStart(2,'0')+'-'+p.item.id.replace(':','-')+'.wav';
  save(name,wav(processFx(balance(render(p,ctx),p),score),gain));
 }
 for(const k of ['bb','jb']){
  const parts=ctx.parts.filter(p=>p.item.engine===k);
  if(parts.length)save((k==='bb'?'beepbox':'jummbox')+'.json',json(boxSong(parts,ctx)));
 }
 console.log(out,ctx.parts.length+' tracks', (master[0].length/R).toFixed(3)+' s', (20*Math.log10(m*gain)).toFixed(2)+' dBFS');
 if(args.includes('--mp3')){
  const r=spawnSync(ffmpeg(),['-v','error',force?'-y':'-n','-i',file('mix.wav'),'-b:a','192k',file('mix.mp3')],{encoding:'utf8'});
  check(r.status===0,'MP3 export failed. Check FFMPEG. '+(r.stderr||r.error));
 }
}
module.exports={wav};
if(require.main===module)try{main(process.argv.slice(2))}catch(e){console.error(e.message);process.exitCode=1}
