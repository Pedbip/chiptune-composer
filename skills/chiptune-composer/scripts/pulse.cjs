'use strict';
// Analytic oscillators. The only tables used here are computed from harmonics.
const {curve,validateCurve}=require('./contour.cjs');
const R=44100, tau=2*Math.PI, size=4096;
const profiles={
 'glass':['Quadrada de vidro',80,{harmonics:[1,0,0.207,0,0.135,0,0.127,0,0.097,0,0.076,0,0.066,0,0.058,0,0.05,0,0.044,0,0.039,0,0.037,0,0.032,0,0.031,0,0.027,0,0.022,0,0.021,0,0.019],attack:.002,release:.018,detune:0.32}],
 'glass-soft':['Quadrada velada',80,{harmonics:[1,0,0.35,0,0.173,0,0.115,0,0.08,0,0.07],attack:.002,release:.018,detune:0.32,cutoff:2240,slope:10}],
 'octave':['Oitava de pulso',80,{harmonics:[1,0,.26,0,.16,0,.112,0,.073,0,.055,0,.04,0,.032],attack:.003,release:.026,phase:0.05}],
 'pedal':['Pedal · pulso duplo',80,{harmonics:[1,0.73,0.213,0,0.103,0.199,0.105,0,0.078,0.154,0.073,0,0.07,0.123,0.05,0,0.049,0.09,0.042,0,0.041,0.065,0.037,0,0.033,0.051,0.027,0,0.03,0.047],attack:.007,release:.09}],
 'pedal-soft':['Pedal velado',80,{harmonics:[0.37,1,0.32,0,0.181,0.34,0.134,0,0.073,0.12,0.035,0,0.027],attack:.007,release:.09,cutoff:2130,slope:9}],
 'reed':['Palheta curta',71,{harmonics:[1,0,.27,0,.14,0,.125,0,.078,0,.062,0,.05,0,.04,0,.035,0,.03,0,.03,0,.025],attack:.004,release:.07,detune:-0.6}],
 'chop':['Contratempo',81,{harmonics:[.02,.055,.52,.97,.44,0,.08,.11,.28,.16,.07,0,.1,.13,.08],attack:.005,decay:.33,sustain:.63,release:.06,detune:1.8,bite:38,drift:3.2}],
 'sub':['Subgrave · pulso',38,{harmonics:[.29,1,.32,0,.15,.24,.105,0,.09,.12,.061,0,.055,.103,.048,0,.03,.054],attack:.023,decay:.41,sustain:.72,release:.084,detune:-3.6}],
 'body':['Baixo · ataque',38,{harmonics:[1,.16,.035,.014,.029,.009,.01],attack:.016,decay:.27,sustain:0.71,release:.05,detune:1.6}],
 'thump':['Bumbo descendente',116,{kit:'kick',decay:.97,space:0.155,width:0.21}],
 'backbeat':['Caixa difusa',116,{kit:'snare',decay:0.274,space:0.27}],
 'hiss':['Chimbal suave',116,{kit:'hat',decay:.095,space:0.19}]
};
function register(add){
 for(const [id,[name,gm,p]] of Object.entries(profiles)){
  const bass=id==='sub'||id==='body';
  add('chip','Pulso estéreo',name,id,{wave:'analytic',width:bass ? .28 : .31,space:bass ? .15 : .29,drift:bass?2.2:.83,...p},false,gm);
 }
}
function makeWave(f,p){
 const a=new Float32Array(size+1);
 for(const [k,v] of p.harmonics.entries()){
  const freq=f*(k+1);
  if(!v||freq>R*.46)continue;
  const level=v*(p.bands?10**(curve(p.bands,freq)/20):1)/Math.sqrt(1+(freq/(p.cutoff??13800))**(p.slope??6));
  // Slight phase dispersion smooths the edges of a band-limited pulse.
  for(let i=0;i<size;i++)a[i]+=level*Math.sin(tau*(k+1)*i/size+.013*k*k);
 }
 a[size]=a[0];return a;
}
function strike(a,pos,key,level,p){
 const dur=p.decay, kick=p.kit==='kick', snare=p.kit==='snare';
 const f=2**((key-36)/12), length=Math.min(a.length-pos,Math.ceil(R*dur));
 let phase=0,lp=0,hp=0,boom=0,mid=0;
 for(let j=0;j<length;j++){
  const t=j/R,u=t/dur;
  const r=Math.random()*2-1;
  lp+=.66*(r-lp);hp+=.27*(lp-hp);mid+=.085*(hp-mid);
  let y;
  if(kick){
   const hz=(46+104*Math.exp(-t/.053)+72*Math.exp(-t/.008))*f;
   phase+=tau*hz/R;
   const env=Math.min(1,t/.035)*Math.exp(-Math.max(0,t-.078)/.092);
   boom+=.13*(Math.sin(phase)-boom);
   y=env*(boom+.045*Math.sin(phase*2))+.43*(p.click??1)*Math.sin(phase*1.46)*Math.exp(-t/.027)+.19*(hp-mid)*Math.exp(-t/.037)
     +.059*(lp-hp)*Math.exp(-t/.019)+.13*(p.subGain??1)*Math.sin(tau*t*29*f)*Math.min(1,t*5)*Math.exp(-t/.27)
     +.4*(p.tailGain??1)*Math.exp(-t/.29)*Math.min(1,t*6)*(.55*Math.sin(tau*t*73*f)+.33*Math.sin(tau*t*110*f)+.14*Math.sin(tau*t*153*f));
  }else if(snare){
   const tone=Math.sin(tau*(191*t+1.4*(1-Math.exp(-t*50))));
   y=(.29*(lp-hp)+.82*(hp-mid))*(.82*Math.exp(-u*2.45)+.43*Math.exp(-((u-.22)**2)/.019))
       +.29*tone*Math.exp(-u*10);
  }else y=(r-lp)*Math.exp(-u*4);
  a[pos+j]+=y*level*Math.min(1,t*1300,(1-u)*15);
 }
}
function diffuse(a,b,width,space){
 // A tapped predelay feeds four all-pass stages. No recorded impulse response.
 const src=a.slice();
 const buffers=[619,977,1321,1867].map(n=>new Float32Array(n));
 let damp=0;
 for(let j=0;j<a.length;j++){
  const direct=a[j];
  let z=j>=1351?src[j-1351]:0;
  for(const line of buffers){
   const k=j%line.length, out=line[k]-.61*z;
   line[k]=z+.61*out;z=out;
  }
  damp+=.51*(z-damp);
  b[j]=width*(.8*z+.46*(j>4213?src[j-4213]:0));
  a[j]=direct+space*damp;
 }
 for(let j=0;j<a.length;j++){
  const side=b[j];b[j]=a[j]-side;a[j]+=side;
 }
}
function renderAnalytic(part,ctx){
 const p=part.patch, tables=new Map(), a=new Float32Array(ctx.frames);
 const {attack=.004,release=.028,sustain=1,decay=.12,detune=0,width=.3,space=.33}=p;
 for(const c of [p.bands,p.pulseShape,p.register])if(c!==undefined)validateCurve(c);
 if(p.pumpBeats!==undefined&&(!(p.pumpBeats>0)||!(p.duck>=0&&p.duck<=1)))throw Error("Use pumpBeats > 0 e duck de 0 a 1");
 if(!p.kit&&(!Array.isArray(p.harmonics)||!p.harmonics.length||p.harmonics.length>128))throw Error('Informe 1 a 128 harmônicos.');
 if(!(attack>=0&&release>=0&&decay>0&&Math.abs(detune)<=1200&&width>=0&&width<=1&&space>=0&&space<=1))throw Error('Envelope ou estéreo inválido.');
 for(const {at,len,keys,v,bend} of part.notes)for(const key of keys){
  const pos=Math.round(at*ctx.seconds*R);
  if(p.kit){strike(a,pos,key,v,p);continue}
  const f=440*2**((key-69+detune/100)/12);
  if(!tables.has(key))tables.set(key,makeWave(f,p));
  const keyGain=p.register?10**(curve(p.register,key)/20):1;
  const wave=tables.get(key),dur=len*ctx.seconds, end=Math.min(a.length-pos,Math.ceil((dur+release)*R));
  let phase=(((p.phase??0)%1+1)%1)*size;
  for(let i=0;i<end;i++){
   const t=i/R;
   const elapsed=(pos+i)/(ctx.seconds*R)-(p.pumpStart??0);
   const cycle=p.pumpBeats?elapsed-Math.floor(elapsed/p.pumpBeats)*p.pumpBeats:0;
   const swell=p.pumpBeats?(1-Math.exp(-cycle*42))*Math.exp(-cycle*2.15):0;
   const gain=(1-(p.duck||0)*swell)*Math.min(1,t/Math.max(attack,1/R))*
    (sustain+(1-sustain)*Math.exp(-3*Math.max(0,t-attack)/decay))*
    (t<dur?1:Math.max(0,1-(t-dur)/Math.max(1/R,release))**2);
   const k=Math.floor(phase), sample=wave[k]+(phase-k)*(wave[k+1]-wave[k]);
   const shape=p.pulseShape?curve(p.pulseShape,t/ctx.seconds):1;
   a[pos+i]+=sample*gain*v*keyGain*shape;
   const fine=1+.00057762*((p.drift||0)*Math.sin(29*t)+(p.bite||0)*Math.exp(-t/.032));
   phase=(phase+fine*f*size/R*(bend?2**(bend*Math.min(1,t/dur)/12):1))%size;
  }
 }
 const b=new Float32Array(a.length);
 diffuse(a,b,width,space);
 return [a,b];
}
module.exports={register,renderAnalytic};
function room(pair,mix,hpf=0){
 if(!mix)return pair;
 if(!(mix>0&&mix<=1))throw Error('room deve estar entre 0 e 1');
 // Orthogonal reflection matrix with independent stereo taps, darkening each pass.
 const times=[1877,2543,2837,3511,3793,4297,4951,5711];
 const lines=times.map(n=>new Float32Array(n)), taps=new Float64Array(8);
 const loss=times.map(n=>Math.pow(.001,n/(R*1.63)));
 const [l,r]=pair;
 if(!(hpf>=0&&hpf<=3000))throw Error('roomHP must be in 0..3000 Hz');
 const low=1-Math.exp(-tau*hpf/R);
 let lpfL=0,lpfR=0;
 for(let i=0;i<l.length;i++){
  let total=0;
  for(let j=0;j<8;j++){
   const len=times[j], k=i%len;
   const pos=k+13+12*Math.sin(i*(.000074+j*.000018)+j);
   const ii=pos|0, line=lines[j];
   const val=line[ii%len]+(pos-ii)*(line[(ii+1)%len]-line[ii%len]);
   taps[j]+=.61*(val-taps[j]);total+=taps[j];
  }
  lpfL+=low*(l[i]-lpfL);lpfR+=low*(r[i]-lpfR);
  for(let j=0;j<8;j++){
   const src=(j%2?r[i]-lpfR:l[i]-lpfL)*(j&2?-.354:.354);
   lines[j][i%times[j]]=src+(total*.25-taps[j])*loss[j];
  }
  const mid=(taps[0]+taps[3]-taps[4]-taps[6]+taps[1]-taps[2]-taps[5]+taps[7])*.62;
  const side=(taps[0]+taps[2]-taps[7]-taps[5])*.45;
  l[i]+=mix*(mid+side);r[i]+=mix*(mid-side);
 }
 return pair;
}
module.exports.room=room;
