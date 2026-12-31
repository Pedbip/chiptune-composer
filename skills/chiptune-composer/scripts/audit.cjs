const {bank,parse,peak,render,balance}=require('./synth.cjs');
const fs=require('node:fs'),path=require('node:path');
const dir=process.argv[2], exportWav=process.argv.includes('--wav');
const {wav}=require('./chip.cjs');
if(dir)fs.mkdirSync(dir,{recursive:true});
let bad=0;
for(const b of bank)try{
 const key=b.drum?4:/bass|baixo|kick|bumbo/i.test(b.name)?40:60;
 const ctx=parse({bars:1,bpm:160,tracks:[{id:b.id,gain:.68,notes:[[0,3,key]]}]});
 const part=ctx.parts[0], data=balance(render(part,ctx),part);
 const pcm=new Int16Array(ctx.frames);
 let pow=0;
 for(let i=0;i<pcm.length;i++){
  const s=(data[0][i]+data[1][i])*.5*Math.min(1,(pcm.length-i)/1500);
  pcm[i]=Math.round(s*32767);pow+=s*s;
 }
 if(!Number.isFinite(pow)||pow<.01)throw Error('Silêncio ou cancelamento de fase');
 if(dir&&exportWav){
  const folder=path.join(dir,b.engine);
  fs.mkdirSync(folder,{recursive:true});
  for(const channel of data)for(let j=0;j<channel.length;j++)
    channel[j]*=Math.min(1,j/60,(channel.length-1-j)/1500);
  fs.writeFileSync(path.join(folder,b.id.replace(':','_')+'.wav'),wav(data,1),{flag:'wx'});
 }else if(dir)fs.writeFileSync(path.join(dir,b.id.replace(':','_')+'.pcm'),Buffer.from(pcm.buffer));
}catch(e){console.error(b.id,e.message,e.stack.split('\n')[1]);bad++}
if(dir)fs.writeFileSync(path.join(dir,'bank.json'),JSON.stringify(bank.map(({patch,...b})=>b)));
console.log(bank.length-bad,'/',bank.length,'OK');
if(bad)process.exitCode=1;

