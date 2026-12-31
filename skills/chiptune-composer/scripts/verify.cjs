'use strict';
const assert=require('node:assert/strict');
const {chord,follow,stylo}=require('./harmony.cjs');
const {parse,render,peak}=require('./synth.cjs');
const {qualities,aliases}=require('../assets/chords.json');
const make=(id,voice)=>({bpm:120,bars:1,tracks:[{id,...voice}]});
for(const [suffix,intervals] of Object.entries(qualities)){
 const name='C'+suffix;
 const expected=intervals.map(n=>n+48);
 assert.deepEqual(chord(name).keys,expected);
 for(let i=0;i<intervals.length;i++){
  const keys=chord({chord:name,inversion:i}).keys;
  assert.equal(keys[0],expected[i]);
  assert.ok(keys.every((k,j)=>!j||k>keys[j-1]));
 }
 const ctx=parse(make('chip:glass',{notes:[[0,1,{chord:name}]]}));
 assert.deepEqual(ctx.parts[0].notes[0].keys,expected);
 assert.ok(peak(render(ctx.parts[0],ctx))>0);
}
for(const [alias,q] of Object.entries(aliases))assert.deepEqual(chord('F#'+alias),chord('Gb'+q));
assert.deepEqual(chord('Dm7').keys,[50,53,57,60]);
assert.deepEqual(follow({follow:'arp',step:1},['Am',null],4)[0].map(n=>n[1]),[57,60,64,57]);
assert.deepEqual(follow({follow:'bass',inversion:1},['Cm'],4)[0][0][1],51);
for(const voice of ['cross','pad','blip','saw','arp','sub','pluck']){
 const t=stylo({tracks:[{voice,follow:'root'}]},['F',null,'Am'],4,1).tracks[0];
 assert.deepEqual(t.bars,[[],[[0,57,3.6,.8]]]);
}
assert.throws(()=>chord('Cunknown'));
assert.throws(()=>chord({chord:'C',inversion:3}));
assert.throws(()=>parse(make('bb:chip-wave',{notes:[[0,1,{chord:'D9'}]]})));
assert.throws(()=>parse(make('chip:thump',{notes:[[0,1,{chord:'Dm'}]]})));
assert.throws(()=>parse({...make('chip:glass',{follow:'arp',step:0}),harmony:['C']}));
console.log('Passed',Object.keys(qualities).length,'chord qualities,',Object.keys(aliases).length,'aliases, inversions and synth followers');
