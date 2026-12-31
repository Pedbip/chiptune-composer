'use strict';
const {qualities,aliases}=require('../assets/chords.json');
const pc={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
function check(ok,msg){if(!ok)throw Error(msg)}
function chord(input,defaults={}){
 const obj=typeof input==='string'?{chord:input}:input;
 const {chord:symbol,octave=3,inversion=0}={...defaults,...obj};
 const m=typeof symbol==='string'&&/^([A-Ga-g])([#b]?)(.*)$/.exec(symbol.replaceAll('♭','b').replaceAll('♯','#'));
 check(m&&Number.isInteger(octave),'Expected a chord symbol and integer octave');
 const q=Object.hasOwn(aliases,m[3])?aliases[m[3]]:m[3];
 check(Object.hasOwn(qualities,q),'Unknown chord: '+symbol);
 const root=12*(octave+1)+pc[m[1].toUpperCase()]+(m[2]==='#'?1:m[2]==='b'?-1:0);
 const keys=qualities[q].map(v=>root+v);
 check(Number.isInteger(inversion)&&inversion>=0&&inversion<keys.length,'Invalid inversion for '+symbol);
 for(let i=0;i<inversion;i++){
  let k=keys.shift();
  while(k<=keys.at(-1))k+=12;
  keys.push(k);
 }
 check(root>=0&&keys.at(-1)<=127,'Chord outside MIDI range');
 return {root,keys};
}
function follow(track,harmony,beats,startBar=0){
 const {follow,octave=3,inversion=0,step=follow==='arp'?.5:beats,gate=.9,velocity=.8}=track;
 check(Array.isArray(harmony)&&harmony.length,'Missing harmony');
 check(['root','bass','chords','arp'].includes(follow),'Unknown follow mode');
 check(Number.isFinite(step)&&step>=1/24&&step<=beats&&gate>0&&gate<=1&&velocity>0&&velocity<=1,'Invalid step, gate or velocity');
 return harmony.slice(startBar).map(symbol=>{
  if(symbol===null)return [];
  const {keys,root}=chord(symbol,{octave,inversion});
  const notes=[];
  for(let j=0;j*step<beats-1e-7;j++){
   const key=follow==='root'?root:follow==='bass'?keys[0]:follow==='arp'?keys[j%keys.length]:keys;
   const dur=Math.min(step*gate,beats-j*step);
   check(dur>=1/24-1e-6,'Follower notes must last at least 1/24 beat');
   notes.push([j*step,key,dur,velocity]);
  }
  return notes;
 });
}
function expand(track,score){
 if(track.follow===undefined)return track.notes;
 check(track.notes===undefined,'Use either notes or follow');
 const beats=score.beats??4;
 return follow(track,score.harmony,beats).flatMap((bar,i)=>bar.map(([at,k,len,v])=>[i*beats+at,len,k,v]));
}
function stylo(score,harmony,beats,startBar){
 for(const t of score.tracks||[]){
  if(t.follow===undefined)continue;
  check(!t.bars&&['cross','pad','sub','blip','saw','pluck','arp'].includes(t.voice),'Use follow on a Stylophone synth without written bars');
  t.bars=follow(t,harmony,beats,startBar);
  for(const k of ['follow','octave','inversion','step','gate','velocity'])delete t[k];
 }
 return score;
}
module.exports={chord,expand,follow,stylo};
if(require.main===module){
 try{
  const data=JSON.parse(require('node:fs').readFileSync(0,'utf8'));
  console.log(JSON.stringify(stylo(data.score,data.harmony,data.beats,data.startBar)));
 }catch(e){console.error(e.message);process.exitCode=1}
}
