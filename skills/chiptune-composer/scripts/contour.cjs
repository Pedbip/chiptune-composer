'use strict';
// A mix profile made from oscillator and envelope controls only.
// Existing scores keep the original bank unless they request this profile.
const presets={
 glass:{detune:.5,release:.028,drift:1.4,attack:.0025,space:.23,
   bands:[[250,0],[900,-.75],[1550,1.4],[2250,1.7],[3100,-1.6],[5700,.6],[11500,-1]]},
 'glass-soft':{drift:1.15,attack:.002,release:.04,space:.24,
   bands:[[300,0],[750,.8],[1050,1.2],[1700,-1.6],[2900,.2],[5500,1.5]]},
 pedal:{bands:[[205,0],[480,-.5],[670,-3.8],[840,1.8],[1300,.8],[1900,2],[2900,-1.6],[6000,.7]],space:.21},
 'pedal-soft':{bands:[[200,-1],[440,.7],[670,-2.8],[850,1.9],[1250,1.5],[1700,-1],[2200,1.6]],release:.14},
 octave:{attack:.003,release:.043,space:.22,bands:[[580,-.7],[780,1.8],[900,1],[1700,-1.3],[2300,2],[5300,-1.2]]},
 reed:{bands:[[235,0],[655,-2],[825,1.9],[1200,-.9],[1970,1.4],[2300,2.2],[3000,-2]],release:.13,space:.25},
 chop:{attack:.003,decay:.26,sustain:.60,bite:62,drift:5.2,release:.099,space:.30,
   bands:[[295,1.1],[395,1.8],[530,1.6],[730,1.7],[1160,-.8],[1980,1.9],[2300,3.2]]},
 sub:{harmonics:[.43,1,.32,0,.12,.25,.07,0,.055,.097,.031,0,.024,.066,.022,0,.02,.04],
   width:.26,space:.08,attack:.022,release:.07,decay:.4,sustain:.94,detune:-4,
   pulseShape:[[0,.74],[.25,1],[.85,.94],[1.26,.65],[1.5,1],[2,.92],[2.7,.89],[3,.65],[3.8,.6],[4,.46]]},
 body:{space:.06,attack:.018,decay:.42,sustain:.75,release:.059,detune:1.2,
   harmonics:[1,.145,.056,.035,.027,.01],width:.25},
 thump:{space:.1,width:.22,tailGain:1.45,subGain:2.5,click:1.18},
 backbeat:{decay:.34,space:.28,width:.4},
 hiss:{decay:.112,width:.54}
};
function applyProfile(profile,item){
 if(!profile)return {};
 if(profile!=='contour')throw Error('Unknown mix profile: '+profile);
 return item.patch.wave==='analytic'?presets[item.id.split(':')[1]]||{}:{};
}
function curve(points,x){
 if(x<=points[0][0])return points[0][1];
 for(let n=1;n<points.length;n++){
  const [b,v]=points[n], [a,u]=points[n-1];
  if(x<=b)return u+(v-u)*(x-a)/(b-a);
 }
 return points.at(-1)[1];
}
function validateCurve(points){
 if(!Array.isArray(points)||points.length<1||points.length>64||
   points.some((p,i)=>!Array.isArray(p)||p.length!==2||!p.every(Number.isFinite)||p[0]<0||
     (i&&p[0]<=points[i-1][0])))throw Error('Use increasing [position, value] pairs.');
}
module.exports={applyProfile,curve,validateCurve};
