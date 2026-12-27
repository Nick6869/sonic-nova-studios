'use strict';
// The rig is attached to the boss's moving root. Each previous hit deploys another
// stage of the contraption without changing hit points, targets or timing.
function showdown52(d,link,i,lost,recoil){
 const {sin,cos,PI}=Math;
 const t=ledger.motionReduced?0:runTime,stage=lost*.5;
 const navy='#17213f',rust='#9e3e24',pearl='#fff8d1',lilac='#9863f4',mint='#32feca';
 const col=[ice,'#ff625d','#a9fc47',mint,gold,'#ff8039',ice,'#ffb456','#e8b6ff',mint][i];
 const reach=2.3+.54*stage+.09*sin(t*2)+recoil*.14;
 if(!enhanced51())return;
 for(const s of [-1,1]){
  let x=s*reach,b=.14*sin(t*2.3+s),z=-.8;
  switch(i){
   case 0: // fish-seeking torpedoes
    d('c',navy,x,-.12,z,.54,2.74,.54);
    d('c',col,x,.69,z,.56,.15,.56);
    d('p','#e43942',x,1.75,z,.55,1.04,.55);
    d('p',gold,x,-1.92,z,.38,.8+stage+.2*sin(t*11),.39,PI);
    d('s',white,x,.15,-.25,.31,.16,.051);d('p',white,x+s*.29,.15,-.24,.161,.23,.058,0,0,-s*PI/2);break;
   case 1: // studio lamps
    link(navy,[s*1.05,1.1,-.87],[x,2+b,-.67],.17);
    d('shell',navy,x,2+b,-.43,1.32,1.31,1.23);
    d('c',gold,x,2+b,.25,.577,.25,.58,PI/2);
    d('e',pearl,x,2+b,.44,.47,.47,.1);
    d('flare','#ffc44e',x,2+b,.52,1.6+stage*.9);break;
   case 2: // a manager who refuses to be grounded
    for(let q=0;q<4;q++){
     const y=1.17-q*.52+.24*sin(3*t+q*.42);
     d('leaf',q%2?'#2bb96a':'#13615f',x,y,z,.58,1.83+stage-q*.27,.46,.1,0,-s*(.73+.19*q));
     d('s',gold,x,y,z+.36,.14)
    }break;
   case 3:
    for(let q=0;q<3;q++){
     d('p',q%2?mint:'#3e6e9f',s*(.62+q*.59),2.33+.1*b,z,.42,2.61+stage-.32*q,.49,0,0,-s*(.31+q*.17));
     d('e',col,s*(.96+q*.67),3.57+stage*.41-q*.39,z,.16)
    }break;
   case 4:
    for(let j=0;j<3;j++){
     let a=s*(j*2.09+.34*t),r=2.82+stage;
     d('s',pearl,r*cos(a),r*sin(a),.96*s,.397,.398,.303);
     d('s',rust,r*cos(a),r*sin(a),.96*s+.28,.176,.246,.107)
    }break;
   case 5:
    for(let j=0;j<3;j++){
     let a=t*.61+j*2.09+(s<0?PI:0),u=cos(a)*reach*1.22,v=sin(a)*reach;
     d('b',white,u,v,z,.97,1.25,.07,0,0,.28*sin(a));
     d('b','#278368',u,v+.09,z+.08,.79,.86,.05,0,0,.28*sin(a));
     d('p',navy,u,v+.11,z+.14,.27,.72,.14)
    }break;
   case 6:
    d('ring',col,0,0,0,3.34+stage,3.34+stage,.65,s*.77,s*.62+t*.18,.62);
    d('s',pearl,x,1.34+b,1,.33);d('c',gold,x,1.34+b,1,.49,.08,.49);break;
   case 7:
    d('shell',rust,x,-.95+b,.32,1.19,.95,1.06,0,0,s*.13);
    d('shell',navy,x,-.48+b,.32,.75,.37,.69);
    d('l',pink,x,-1.43+b,.31,1.21,.12,1.1);
    for(let j=0;j<3;j++)d('b',pearl,x,mod(t*2.2+j*.71,2.13)+.2,-.94,.93,1.34,.03,0,.14,j*.57+t*.26);break;
   case 8:
    d('c',navy,x,-.3,z,.35,3.33,.35);
    for(let j=0;j<4;j++)d('b',j%2?lilac:gold,x,-1.83+j*.86,z,.85,.17,.82);
    d('p',lilac,x,2.23,z,.61,1.95,.61);
    d('flare',col,x,3.23,z,1.33);break;
   case 9:
    for(let j=0;j<6;j++){
     const a=.34*sin(t*3+j*.72),u=s*(2.98+stage+.29*cos(t*2+j)),v=2.36-j*.88;
     d('b',navy,u,v,z,.77,.8,.91,0,a,.12*s);
     d('l',j%2?col:pink,u,v,z+.5,.53,.214,.089,0,0,.12*s)
    }
  }
 }
 if(lost>0&&!win){
  // State changes remain legible when the player has motion reduced.
  const hot=life===1?'#ff5432':col;
  for(let j=0;j<lost*6;j++){
   let p=mod(t*1.4+j*.37,1),a=j*2.4+.37*t;
   d('e',hot,(2.71+p)*cos(a),(2.65+p)*sin(a),.81,.075,.14,.092,0,0,a)
  }
  if(life===1)for(let j=-2;j<=2;j++)d('p',j%2?gold:hot,j*.48,2.91-.13*j*j,.17,.266,1.37-.19*Math.abs(j),.27,0,0,-j*.27)
 }
}
function bossTrim52(){
 const t=ledger.motionReduced?0:runTime;
 for(let s of [-1,1]){
  const x=s*(25+3*(3-life)),y=Math.round(Math.sin(t*2+s)*2);
  if(boss===0||boss===8){
   box(x-4,-12,9,24,ink);poly(boss?ice:pink,x-5,-12,x,-21,x+5,-12);poly(gold,x-4,12,x,21+y,x+4,12)
  }else if(boss===1||boss===5||boss===7){
   box(x-7,y-15,14,21,ink);box(x-6,y-14,12,15,white);
   if(boss===1){oval(x,y-7,5,5,ink);oval(x,y-7,3,3,ice)}
   else for(let j=0;j<3;j++)box(x-4,y-11+j*4,8,2,j?ink:pink)
  }else if(boss===2||boss===3){
   for(let j=0;j<4;j++)poly(j%2?ice:gold,s*14,-8+j*4,x+s*(11-j*2),-22+j*6+y,s*20,j*5)
  }else if(boss===4||boss===6){
   oval(x,y,8,8,gold);oval(x,y,6,6,white);oval(x-s*2,y,4,4,ink)
  }else for(let j=-2;j<=2;j++){box(x-4,8*j-4,8,7,ink);box(x-3,8*j-3,6,4,j%2?ice:pink)}
 }
 if(life===1)for(let j=-2;j<=2;j++)poly(j%2?gold:pink,j*6-4,-24,j*6,-37+Math.abs(j)*3,j*6+4,-24)
}
