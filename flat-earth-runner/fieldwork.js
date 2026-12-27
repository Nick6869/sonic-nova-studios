'use strict';
let reactionAt57=-10,reaction57='';
function react57(kind){reaction57=kind;reactionAt57=runTime}
function gesture57(id,t){
 if(ledger.motionReduced)return 0;
 const age=runTime-reactionAt57;
 if(mode==='run'){
  if(age>=0&&age<.65)return Math.sin(Math.PI*age/.65)*(reaction57==='escape'?1:.48);
  return chase>0?.27+.12*Math.sin(runTime*15+t):0
 }
 if(mode==='over'&&!cleared)return [.73,.21,1,.44][fallType]||0;
 if(!['home','den','gear'].includes(mode))return 0;
 const a=clock*[2,2.8,1.6,1.35,3.2,2.3,1.4,1.85,4,2.2][id];
 const b=.5+.5*Math.sin(a);
 return [t>0?b**4*.8:.03,t<0?.52+.06*b:.25*b,t>0?.63:.07,.24+.16*b,
  t<0?b**2:.14,.55+.21*Math.sin(a+t),.42*b,t>0?.4+.3*b:.18,.33+.25*b,.27+.19*t*Math.sin(a)][id]
}
function arms57(id,t,el,hand){
 const a=gesture57(id,t);
 if(!a)return;
 el[0]+=t*.23*a;el[1]+=.52*a;el[2]*=1-a;
 hand[0]+=t*.33*a;hand[1]+=(1.38-hand[1])*a;hand[2]*=1-a
}
function halo3D57(d,id){
 if(!halo57())return;
 const y=2.45+(id===4?.24:0)+(ledger.motionReduced?0:.054*Math.sin(clock*3));
 d('ring',gold,0,y,0,.65,.65,.65,Math.PI/2);
 d('ring',ice,0,y+.133,0,.385,.385,.44,Math.PI/2);
 const a=ledger.motionReduced?0:clock*3;
 d('e',white,.62*Math.sin(a),y,.62*Math.cos(a),.078)
}
function haloPixel57(y){
 if(!halo57())return;
 g.save();g.lineWidth=1.3;
 for(const [w,dy,c] of [[10,0,gold],[6,-3,ice]]){
  g.strokeStyle=c;g.beginPath();g.ellipse(0,y+dy,w,w*.21,0,0,Math.PI*2);g.stroke()
 }
 box(ledger.motionReduced?0:Math.sin(clock*3)*10,y,2,2,white);g.restore()
}
// Tiny reactive face on the field pack, readable from the chase camera.
function expression57(){
 if(mode!=='run')return '';
 if(runTime-reactionAt57<.58)return reaction57;
 return chase>0?'panic':''
}
function face3D57(d,id){
 const v=expression57();if(!v)return;
 const z=id===0?.68:id===6?.58:.61,c=v==='panic'?pink:v==='escape'?gold:ice;
 d('shell',ink,0,.51,z,.61,.41,.088);
 for(const t of [-1,1]){
  if(v==='near')d('l',c,t*.124,.556,z+.065,.18,.039,.02,0,0,-t*.43);
  else d('e',c,t*.128,.564,z+.063,.051,v==='escape'?.044:.087,.028)
 }
 if(v==='panic')d('e',white,0,.419,z+.057,.073,.063,.025);
 else for(const t of [-1,1])d('l',c,t*.048,.42,z+.064,.117,.034,.025,0,0,v==='escape'?t*.45:0)
}
function facePixel57(y){
 const v=expression57();if(!v)return;
 const c=v==='panic'?pink:v==='escape'?gold:ice;
 box(-6,y-4,12,8,ink);
 for(const t of [-1,1]){
  box(t*3-1,y-2,2,v==='near'?1:2,c);
  if(v==='escape')box(t*2,y+1,1,1,c)
 }
 box(-1,y+1,3,v==='panic'?2:1,c)
}

// Stable art IDs (not campaign positions). Each sign and curb pattern belongs
// to its local set. The renderer consumes no gameplay random numbers.
const lots57=[
 ['SKY DEPT','Still wet',0],['ICE RENTAL','Return frozen',1],['MARS UNIT','Red dust on loan',2],
 ['LUNAR TAXI','Meter still running',3],['DOME SERVICE','No tall hats',4],['LOST PROPERTY','One missing fleet',5],
 ['PYRAMID SCHEME','Recruit two friends',6],['NIGHT SHIFT','Stars sold by the bag',7],['USB PIGEONS','99% charged',8],
 ['INNER EARTH','Moles only',9],['ATLANTIS','Dry cleaning closed',10],['REPTILE OFFICE','Shed ID here',11],
 ['SKY WRITING','Mistakes evaporate',12],['BIGFOOT PHOTO','Focus costs extra',13],['SUN BATTERIES','Two AAs required',14],
 ['ROUND EARTH','MEMBERSHIPS','CANCEL ANYTIME'],['REALITY UPDATE','Stuck at 99%',16],
 ['ORBITAL TOLLS','No small change',17],['DINO DAYCARE','No biting',18],['EDGE PROTEST','Mind the step',19],
 ['DEEP SEA WIFI','One bar',20],['MOON CREW','Hide the lights!',21],['BAGGAGE CLAIM','Your horse is here',22],
 ['CLOUD FACTORY','Hand fluffed',23],['PLANET DEPOT','Saturn on layaway',24],['ICE SOUVENIRS','Some melting',25],
 ['COOKIE POLICY','Eat all',26],['EXIT OFFICE','Take a number',27],['GIANT REPAIRS','One sock missing',28],
 ['EDGE REPAIRS','Potholes filled',29]
];
function streetSign57(c,id){
 const ctx=c.getContext('2d'),[a,b]=lots57[id],light=atlas52[id][2];
 ctx.fillStyle='#10172f';ctx.fillRect(0,0,384,154);
 ctx.lineWidth=7;ctx.strokeStyle=light;ctx.strokeRect(6,6,372,142);
 ctx.textBaseline='middle';ctx.textAlign='center';
 ctx.font='900 44px Arial';ctx.fillStyle=white;ctx.fillText(a,192,id===15?39:52,345);
 ctx.fillStyle=light;ctx.font='bold 34px Arial';ctx.fillText(b,192,id===15?78:106,344);
 if(id===15){ctx.fillStyle=gold;ctx.font='bold 27px Arial';ctx.fillText(lots57[id][2],192,115,336)}
}
function boardMesh57(T,batch,batches){
 const canvas=document.createElement('canvas');canvas.width=384;canvas.height=154;
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.minFilter=T.LinearFilter;map.generateMipmaps=false;
 batch('placard57',new T.PlaneGeometry(),6,false);batches.placard57.material.map=map;
 let last=-1;
 return id=>{if(last!==id){streetSign57(canvas,id);last=id;map.needsUpdate=true}}
}
const site57=()=>[16,44,62][turns%3];
function localScene57(id,along){
 if(boss>=0||lesson||mode==='home')return false;
 return along===site57()&&(!turns||mod(turns+id,4)!==3)
}
// The same stage directions drive the two renderers. Distances in metres.
function shiftCrew57(id,z,rect,orb,sign){
 const night='#132241',steel='#60728b',red='#fa5351',skin='#ffb377';
 const [,hue,lit]=atlas52[id],t=ledger.motionReduced?1:runTime,a=Math.sin(t*3),b=Math.sin(t*5);
 const pass=ledger.motionReduced?.48:smooth((39-z)/31),dy=id===19?-4.1*pass**3:0;
 const big=id===13,vest=big?'#a55125':id===11?'#60c84a':id===21?white:'#f49b2e';
 const pole=(x,y,h,c=steel)=>rect(x,y,.13,h,c);
 rect(0,.12,4.32,.24,night);rect(0,.27,4.27,.07,lit);
 for(const k of [-1,1])pole(k*1.79,2.46,4.65,night);
 sign(0,5.22,5.33,2.14);
 // Night-shift employee, safety stripes, headset and working arm.
 const x=-.93+(id===19?-1.5*pass:.04*a),y=dy+.06*a+(big?.4:0);
 for(const k of [-1,1]){
  rect(x+k*.24,y+.78,.33,.86,big?vest:night);
  rect(x+k*.25,y+.39,.42,.23,night)
 }
 orb(x,y+1.59,big?.89:.59,big?.98:.72,vest);
 rect(x,y+1.45,1.13,.134,big?'#673321':white);
 orb(x,y+2.54,big?.82:.59,big?.74:.59,big?vest:id===11?'#78d549':skin);
 if(!big){orb(x,y+2.94,.63,.36,lit);rect(x+.08,y+2.84,1.46,.15,night)}
 for(const k of [-1,1])orb(x+.11+k*.19,y+2.56,.084,.114,ink);
 orb(x+.16,y+2.29,.16,.08,night);
 rect(x-.58,y+1.6,.25,1,vest,.3);rect(x+.61,y+1.84+.16*b,.87,.3,vest,.43+b*.19);
 orb(x+.94,y+2+.21*b,.2,.21,skin);
 const ball=(x,y,r,c)=>orb(x,y,r,r,c);
 const battery=(x,y)=>{rect(x,y,.49,1.07,night);rect(x,y+.33,.5,.31,gold);rect(x,y+.59,.21,.15,white)};
 const globe=(v,c)=>{ball(1,v,.75,c);orb(.8,v+.25,.28,.135,white)};
 const crate=()=>{rect(1,.84,1.52,1.05,hue);rect(1,1.32,1.65,.21,lit)};
 switch(id){
 case 0:case 12:
  rect(1,2.18,1.68,2.72,'#56adfc');rect(1,2.8+.28*b,1.63,1.32+.57*b,'#8fe6ff');
  for(let j=0;j<3;j++)orb(.6+j*.4,3,.45,.23,white);
  rect(.5,2+.25*b,.12,1.25,night,-.6);rect(.85,2.59+.25*b,1.1,.32,id===12?gold:white);break;
 case 1:case 25:
  for(let j=0;j<3;j++)rect(.56+j*.38,1.4,.37,1.9+.5*j,ice,.18*j);
  if(id===25){rect(1,1.47,1.55,.4,pink);orb(1,2.97,.73,.29,pink)}break;
 case 2:case 21:{
  const h=2.92-pass*1.91;
  for(const k of [-1,1])rect(1+k*.27,h-.56,.11,1.47,steel,k*.38);
  rect(1,h,1.28,.89,night);ball(1,h,.35,id===21?gold:red);
  if(id===21){crate();ball(-1.68,2.42,.47,white);rect(-1.68,1.68,.6,.84,steel)}
  else ball(.7,h+.63,.32,steel);break}
 case 3:case 22:
  rect(.95,.86,1.82,.65,id===3?gold:'#6145ad');rect(1,1.39,1.19,.58,ice);
  for(const k of [-1,1])ball(1+.56*k,.54,.28,night);
  if(id===22){orb(1.2,2.24,.43,.85,hue);orb(.88,2.78,.72,.34,hue);ball(.69,2.89,.098,red)}
  else rect(1,1.82,.54,.24,gold);break;
 case 4:case 23:
  for(let j=0;j<4;j++)orb(.65+(j%2)*.62,2.17+Math.floor(j/2)*.57+.17*a,.67,.54,id===4?'#8bd65a':white);
  pole(1,1,1.5);if(id===4)rect(1,3.6,1.31,.13,lit);break;
 case 5:case 10:case 20:
  orb(1,.57,1.06,.31,ice);
  if(id===5){rect(1,1.19+.12*a,1.5,.46,red);pole(.91,2,1.43);rect(1.26,2.31,.7,.75,white)}
  if(id===10){for(let k of [-1,0,1])pole(1+k*.42,2.09,2.44,gold);rect(1,2,1.22,.17,gold)}
  if(id===20){for(let j=0;j<3;j++)orb(.9,2.25+.45*j,.95-.25*j,.1,j?steel:lit);ball(.9,1.6,.24,lit)}
  break;
 case 6:case 15:
  for(let j=0;j<6;j++)rect(1,.54+j*.38,1.88-j*.29,.34,j%2?hue:gold);
  ball(1,1.6,.39,white);ball(1+.13*a,1.6,.21,ink);break;
 case 7:case 17:case 24:
  globe(2.25+.14*a,id===7?'#342054':lit);rect(1,2.27+.14*a,2,.16,gold,.36);
  if(id===17)rect(.83,1.1,2.25,.23,red,pass*.8);else crate();break;
 case 8:
  // USB lead from the kiosk to the pigeon.
  crate();rect(.44,1.5,.18,.8,night);rect(.7,1.84,.68,.14,white);
  orb(1.07,2.03,.64,.47,steel);ball(1.37,2.59,.42,'#396386');ball(1.49,2.65,.09,white);
  rect(1.8,2.49,.43,.17,gold);orb(.92,2+.16*b,.41,.29,'#9cbde5');
  rect(.93,3.45,1.28,.48,night);rect(.92,3.45,.79+.26*a,.25,ice);break;
 case 9:case 18:
  orb(.95,.52,1,.31,hue);orb(1,1.56,.75,.87,lit);ball(1.33,2.21+.2*a,.58,id===9?steel:'#68b452');
  ball(1.52,2.32+.2*a,.09,night);if(id===18)for(let j=0;j<4;j++)ball(.45,.89+j*.44,.22,gold);break;
 case 11:case 27:
  for(let j=0;j<6;j++)rect(1+.1*Math.sin(j),.53+.4*j,1.45,.36,j%2?white:lit);
  if(id===27)rect(1,3.23,1.62,.19,red,.14*a);else rect(1,3.2,.7,.72,steel,.21*b);break;
 case 13:
  rect(.65,1.88,2.25,1.99,white);rect(.65,2,2,1.53,'#5f809a');
  for(let j=0;j<3;j++){const u=.51+.17*j+.09*b;orb(u,1.96,.27,.42,['#9f8070','#dd8753','#f14521'][j]);ball(u,2.42,.21,skin)}
  rect(.65,1.21,1.4,.1,ink);break;
 case 14:
  for(let k=0;k<8;k++)ball(1+.9*Math.cos(k*.785),2.62+.9*Math.sin(k*.785),.16,gold);
  globe(2.62,'#ff9228');rect(1,2.62,.81,1.32,night);battery(1,1.73+pass*.86);battery(.53,1);break;
 case 16:case 26:
  rect(1,2,1.83,1.68,night);rect(1,1.64,1.4,.21,ice);
  if(id===26){ball(1,2.3,.64,gold);for(let j=0;j<5;j++)ball(1+.36*Math.cos(j*1.25),2.3+.36*Math.sin(j*1.25),.085,ink)}
  else for(let j=0;j<3;j++)rect(.63+.37*j,2.2,.18,.4+.23*Math.sin(t*4+j),lit);break;
 case 19:
  pole(x+.68,2.62+dy,2.35);rect(x+.68,3.65+dy,1.98,.82,white);rect(x+.68,3.65+dy,1.54,.17,red);break;
 case 28:
  rect(1.37,2.58,.92,1.84,red);orb(.98,1.28,1.1,.59,red);rect(1.38,3.32,1.04,.31,white);break;
 case 29:
  orb(1,.43,.92,.32,night);orb(1,.51,.85*pass,.22,steel);
  rect(.67,1.62+.28*b,.13,2.12,gold,.33);rect(1,.86+.28*b,.68,.46,steel,.33);break
 }
}
// Pixel midground beyond the first ten routes. Silhouettes use the local
// palette and negative space instead of a repeated line of generic trees.
function horizonProp57(id,n){
 const [,base,lit]=atlas52[id],u=ledger.motionReduced?0:clock*1.9;
 const phase=u+n*1.73,v=Math.sin(phase),h=29+rand(n*23+id)*47;
 if(mod(n+id,4)===0)return;
 if(mod(n+id,5)===0){poly(base,-21,0,-13,-h*.41,6,-h*.5,26,0);return}
 const tower=(w,hue=base)=>{
  box(-w,-h,2*w,h,ink);box(1-w,-h+2,w*1.35,h-2,hue);
  box(-w-3,-h,2*w+6,5,lit)
 };
 switch(id){
 case 10:case 11:case 15:
  tower(11);box(-20,-h+5,40,6,ink);
  if(id===10){for(let j=0;j<3;j++)oval57(7*Math.sin(j+phase),-h-mod(j*12+u*6,36),3,3,'#bfffea99')}
  else if(id===11){oval(0,-h,20,17,lit);box(-22,-h,44,19,base);box(-1,-h-28,2,14,white)}
  else{poly(lit,-25,-h,0,-h-31,25,-h);oval(0,-h-10,9,5,white);oval(v*4,-h-10,3,4,ink)}break;
 case 12:case 14:case 23:case 29:
  tower(id===29?8:14);
  if(id===14){box(-2,-h-12,4,14,white);oval(0,-h-18,13,13,gold);oval(0,-h-18,8,8,'#ff6531')}
  else if(id===29){for(let j=-1;j<=1;j++)box(j*9,-h-11+4*Math.sin(phase+j),4,6,gold)}
  else for(let j=0;j<4;j++)oval57(9*Math.sin(phase+j),-h-10-j*9,10+j*3,9+j,id===23?'#efffff99':'#aecfee77');
  break;
 case 13:case 25:
  box(-4,-h,8,h,'#602c23');
  for(let j=0;j<3;j++){
   const y=-h*.4-j*19,w=30-j*5;poly(base,-w,y,0,y-38,w,y);
   poly(id===25?white:'#65bf49',-w*.7,y-11,0,y-38,w*.5,y-11)
  }break;
 case 16:case 26:
  for(let j=-1;j<=1;j++)for(let k=0;k<6;k++)if(rand(k+n+j)>.27)box(9*j,-mod(k*13+u*6,80),6,9,(k%3?base:lit)+'99');
  if(id===26){box(-18,-h,36,21,ink);box(-14,-h+3,27,12,lit);poly(ink,2,-h+20,9,-h+27,9,-h+20)}break;
 case 17:case 24:
  if(id===17){tower(5);rectGate()}
  else{oval(0,-h+v*5,16,16,base);poly(lit,-29,-h+9,27,-h-12,31,-h-9,-25,-h+12)}break;
 case 18:case 19:
  for(let j=-1;j<=1;j++){
   const k=h*(j===0?1:.62),x=j*16;
   poly(base,x-15,0,x+v*2,-k,x+11,0);poly(lit,x+v*2,-k,x+11,0,x+3,-7)
  }
  if(id===19)box(-15,-h-7,30,3,'#ff8424');break;
 case 20:
  for(let j=-2;j<=2;j++){const x=j*10+v*4;box(x,-h*.6,4,h*.6,base);oval(x,-h*.6+v*4,5,7,lit)}
  oval57(0,-h+v*5,24,10,'#c3f7ff66');for(let j=-1;j<=1;j++)box(j*11,-h+v*5,2,18,ice);break;
 case 21:
  box(-2,-h,4,h,base);box(-21,-h-12,42,22,ink);
  for(let j=-1;j<=1;j++)oval(j*12,-h,5,7,lit);break;
 case 22:case 28:
  tower(id===28?30:15);for(let j=0;j<h-10;j+=12)box(-9,-j-7,id===28?28:18,4,j%8===0?lit:ink);
  if(id===22)poly(base,-14,-h,0,-h-26,14,-h);break;
 case 27:
  box(-18,-h,36,h,'#6a432c');box(-13,-h+5,26,h-5,ink);box(7,-h*.42,3,4,gold);break
 }
 function rectGate(){box(-25,-h-6,50,15,ink);box(-19,-h,38,3,lit)}
}
let boardId57=-1,poster57;
function roadsidePixel57(id,z,p,x,y){
 if(boardId57!==id){
  poster57??=document.createElement('canvas');poster57.width=384;poster57.height=154;
  streetSign57(poster57,id);boardId57=id
 }
 const s=p*23;
 g.save();g.translate(x,y);
 shiftCrew57(id,z,(u,v,w,h,c,r=0)=>{
  g.save();g.translate(u*s,-v*s);g.rotate(-r);box(-w*s/2,-h*s/2,Math.max(1,w*s),Math.max(1,h*s),c);g.restore()
 },(u,v,w,h,c)=>oval57(u*s,-v*s,w*s,h*s,c),
 (u,v,w,h)=>{g.imageSmoothingEnabled=false;g.drawImage(poster57,(u-w/2)*s,(-v-h/2)*s,w*s,h*s)});
 g.restore()
}
function roadside3D57(d,id,z,x){
 let depth=0;
 const s=Math.sign(x);
 shiftCrew57(id,z,(u,v,w,h,c,r=0)=>d('b',c,x+u*s,v+.55,depth+=.035,w,h,.18,0,0,r*s),
 (u,v,w,h,c)=>d('s',c,x+u*s,v+.55,depth+=.052,w,h,.17),
 (u,v,w,h)=>{v+=.55;d('b',ink,x+u,v,0,w+.08,h+.08,.23);d('placard57',white,x+u,v,.135,w,h,1)})
}
