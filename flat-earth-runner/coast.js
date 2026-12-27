'use strict';
// Scenery is indexed by the world cell, so changing view doesn't reshuffle it.
function shoreProp(zone,n,t,row,d,k){
 let roll=rand(n*17+zone*129+tripSeed),c=pal[10],a=clock*.43+n;
 if(roll<.31)return false;
 let arctic=[1,18,25].includes(zone),woods=[0,5,9,10,13].includes(zone);
 let desert=[2,6,14,15,28].includes(zone);
 let moon=[3,7,17,20,21,24].includes(zone);
 if(roll<.51){
 d('r',arctic?'#81cfff':k[7],0,.1,0,2.35,.67+t*1.17,2.4);
 if(arctic)d('r',white,0,.78+t*.89,0,2.19,.47,2.15);
 else if(woods)for(let j=0;j<3;j++)d('r',j%2?'#1e8774':'#489259',j-1,.86+.48*t,0,1.11,.67,.85);
 return true
 }
 if(roll<.76){
 if(woods||arctic){
 if(zone===10||zone===5){
 for(let j=0;j<5;j++)d('r',j%2?'#ef5373':'#ffc966',Math.sin(j)*.92,1.1,.3*Math.cos(j),.33,1+rand(j+n),.29,.3,j,.33*Math.sin(j));
 return true
 }
 for(let j=0;j<3;j++){
 let x=Math.sin(n+j*2.1)*1.32,z=Math.cos(j*2.1)*1.14,h=2.2+rand(j+44*n)*3.6;
 d('c','#46283a',x,.74,z,.19,1.71,.19);
 for(let m=0;m<3;m++)d('p',arctic?['#2c5f93','#69b7d7',white][m]:['#143851','#17605e','#4ba97c'][m],x,h*(.41+m*.21),z,1.27-m*.24,h*.67,1.27-m*.24,0,j)
 }
 }else if(desert){
 d('r','#944339',0,.37,0,2.38,1.03,1.76);
 for(let j=0;j<4;j++)d('b',j===3?'#fca762':'#ba6445',0,1+j*.71,0,3.12-j*.39,.72,2.5-j*.27,0,n*.22)
 }else if(moon){
 let radius=1.1+t*1.11;
 d('c','#31365b',0,.55,0,radius+.2,1.31,radius+.2);
 d('s',zone===24?['#ffac3c','#9b6ae6','#44e2eb'][n%3]:k[2],0,1.2,0,radius,radius,radius);
 d('ring',c,0,1.4,0,radius+.12,radius+.12,.81,1.57);
 for(let j=0;j<4;j++)d('l',white,radius+.21,.68,j*.36-.54,.06,.22,.19,0,.12)
 }else{
 let h=2.4+6.2*t;
 d('b',k[7],0,h*.5,0,3.15,h,3.71);
 d('b',k[4],0,h,0,3.29,.39,3.81);
 for(let i=0;i<5;i++)d('l',i%3?c:k[1],.17,(.85-.156*i)*h,0,2.91,.11,3.76);
 d('c','#343552',.82,h+.89,0,.06,1.89,.06);d('e',pink,.82,h+1.87,0,.113)
 }
 return true
 }
 if(row>0||roll<.89){
 if(!desert&&!moon&&zone!==5&&zone!==10){
 d('b',k[7],0,1.05,0,3.4,2.3,2.37);d('b',arctic?white:k[4],0,2.24,0,3.82,.27,2.73);
 for(let j=-1;j<2;j++)d('l',t>.5?gold:c,1.72,1.31,j*.63,.08,.57,.39);
 d('c',k[7],0,2.8,0,.14,1.48,.14);
 d('s','#bcc7ec',0,3.53,0,1.47,.22,1.47,0,0,t-.88);
 d('e',pink,.46,4.22,0,.117);return true
 }
 return false
 }
 // Battered survey station on the lip of the disc.
 d('c',k[7],0,1.83,0,1.17,3.6,1.17);
 d('c',white,0,2.34,0,1.18,.42,1.18);
 d('c',k[4],0,3.75,0,1.74,.38,1.74);
 d('c',gold,0,4.62,0,.93,1.4,.93);d('p',k[7],0,5.65,0,1.78,1.5,1.78);
 for(let j=0;j<6;j++)d('c',k[7],Math.sin(j*1.047),4.62,Math.cos(j*1.047),.077,1.57,.077);
 d('flare',gold,1.04,4.59,0,.54+.42*Math.cos(a),.69,1,0,1.39);
 return true
}
function shoulder(zone,n,d){
 let c=pal[10],prefer=mod(Math.floor(n/6)+zone,4);
 if(zone<10||prefer===0){setPiece(zone,n,d);return}
 for(let s of [-1,1]){
 let x=s*5.1;
 if(s===-1&&prefer===2)continue;
 d('b','#152142',x,-.2,0,2.34,.46,1.78);
 d('b','#596781',x,.085,0,1.15,.21,1.12);
 if(prefer===3){
 d('b','#162340',x,1.31,0,.26,2.63,.25);
 d('b',c,x,2.24,0,.76,1.52,.13);
 d('b','#253759',x,2.24,.08,.62,1.34,.055);
 for(let j=0;j<3;j++)for(let a of [-1,1])d('l',c,x+a*.123,1.86+j*.35,.12,.32,.073,.047,0,0,-a*.59)
 }else{
 d('d','#222c50',x,1,0,.48,1.88,.45);
 d('c','#7886ab',x,1.98,0,.46,.14,.46);
 d('e',c,x,2.34,0,.24,.38,.24);
 d('c','#27385a',x,2.75,0,.38,.15,.38);
 d('flare',c,x,2.39,.34,.59,.73,1);
 for(let j=0;j<3;j++)d('l',c,x,.62+j*.27,.41,.27,.059,.041)
 }
 }
}
function saucerBase(d,t){
 const col=['#55eaff','#ff7340','#84ff6d','#ff495c',gold,'#ffae58',ice,'#ffc442',ice,'#70ffa6'][boss];
 let y=boss===0||boss===5?-3.18:boss===3?-2.76:-2.97;
 if(ledger.quality)for(let a of [-1,1]){
 let x=a*1.59,f=.71+.18*Math.sin(t*15+a);
 d('c','#111831',x,y-.41,0,.52,.52,.51);
 d('ring',col,x,y-.68,0,.46,.46,.68,1.57);
 d('p',col,x,y-.64-f*.5,0,.33,f,.33,Math.PI);
 d('flare',col,x,y-.74,.24,.91,1.14)
 }
 d('s','#202641',0,y,0,2.68,.51,1.95);
 d('s','#434b71',0,y+.22,0,2.51,.34,1.82);
 d('ring',col,0,y+.12,0,2.69,1.99,1.23,1.57);
 for(let i=0;i<12;i++){
 let a=i*.5236+t*.79,x=Math.sin(a)*2.47,z=Math.cos(a)*1.83;
 d('b','#171833',x,y+.22,z,.69,.31,.24,0,a);
 d('l',i%3?col:white,x*1.06,y+.21,z*1.09,.43,.107,.113,0,a);
 if(i%3===0)d('flare',col,x*1.07,y+.21,z*1.11,.47,.31,1)
 }
 for(let k=-2;k<=2;k++)d('e',col,k*.88,y-.073,1.95-.142*k*k,.116);
 for(let s of [-1,1]){
 let h=.56+.21*Math.sin(t*17+s);
 d('c','#14182f',s*1.47,y-.4,0,.39,.48,.39);
 d('p',col,s*1.47,y-.54-h*.5,0,.32,h,.32,Math.PI);
 d('flare',col,s*1.47,y-.65,0,.73,.94,1)
 }
}
function titleDiorama(d){
 const half=Math.PI*.5;
 for(let j=0;j<3;j++){
 let x=[-3.37,2.9,1.99][j],z=[-.65,.98,-1.35][j];
 if(!j){
 d('c','#ff493d',x,.67,z,.21,.84,.21);d('c',white,x,.72,z,.22,.17,.22);d('c',gold,x,1.18,z,.19,.26,.19);
 d('p','#ac3040',x,1.45,z,.29,.37,.29);d('flare',gold,x,1.21,z+.2,.39)
 }else if(j===1){
 for(let k=-1;k<=1;k++){d('p','#dc8726',x+k*.38,.49,z,.49,.62,.5);d('p',gold,x+k*.38,.747,z,.15,.19,.16)}
 }else{
 d('c','#4d4c83',x,.87,z,.053,1.38,.053);d('s',white,x,1.42,z,.69,.11,.69,.37,0,.4);d('e',pink,x-.32,1.93,z,.069)
 }
 }
 for(let j=0;j<6;j++){
 let a=clock*.12+j*1.047;
 d('r','#22315f',Math.sin(a)*3.52,-2.29,Math.cos(a)*3.52,1.49,1.35,1.45);
 d('p','#382757',Math.sin(a)*3.48,-3.2,Math.cos(a)*3.48,1.08,2.04,1.13,Math.PI)
 }
 d('ring','#3c91ee',0,-2.64,0,4.42,4.42,.35,half);
 d('ring','#45e4ff',0,-2.94,0,4.12,4.12,.21,half)
}

// The near waterfront has recognizable destinations. More distant rows use the simpler props.
function district(zone,n,t,row,d,k){
 if(row>1||ledger.quality===0&&row>0)return false;
 let urban=[4,8,11,12,16,19,21,22,23,24,26,27,29].includes(zone);
 if(mod(n+zone,urban?3:4)!==0)return false;
 if([5,10,28].includes(zone)&&(row||mod(n+zone,12)!==0))return false;
 const {cos,sin}=Math,c=pal[10],ink='#192442',roof='#374665',lit='#ffca69',brass='#ce844a';
 const box=(col,x,y,z,w,h,l)=>d('b',col,x,y,z,w,h,l);
 const drum=(col,y,w,h)=>d('c',col,0,y,0,w,h,w);
 const disc=(col,y,w)=>d('ring',col,0,y,0,w,w,.68,1.571);
 d('shade',ink,.5,.14,.4,3.8,1,3.5);
 if(urban){
 let H=5.8+t*6.7+row*2;
 d('office',white,0,H*.5,0,4,H,3.47);
 for(let s of [-1,1])for(let q of [-1,1]){
 box(ink,1.94*s,H*.5,1.72*q,.31,H+.43,.29);
 d('l',c,2.11*s,H*.5,1.72*q,.046,H*.95,.08)
 }
 for(let i=0;i<=3;i++)box(roof,0,H*i/3,0,4.36,.27,3.81);
 d('office','#e4e9ff',0,H+.78,0,3,1.42,2.54);
 box(ink,0,H+1.56,0,3.23,.22,2.75);
 d('l',c,0,H+1.42,0,3.12,.12,2.64);
 if(zone===8&&n%2===0){
 // Rooftop surveillance nest.
 d('s',ink,0,H+2.37,0,1.2,1.11,1.14);
 d('s',white,.58,H+2.41,.44,.82,.8,.82);
 d('s',ink,1.03,H+2.41,.81,.42,.59,.52);
 d('e',pink,1.32,H+2.41,1,.19,.23,.23);
 d('p',lit,1.08,H+1.97,.51,.38,1.11,.39,0,0,-1.48)
 }else{
 d('d',roof,0,H+2.37,0,.84,1.54,.84);
 d('c',ink,0,H+3.88,0,.087,2.42,.087);
 d('e',pink,0,H+5.1,0,.19);d('flare',pink,0,H+5.1,.1,.64,.64,1)
 }
 }else if([0,1,9,13,18,25].includes(zone)){
 let snow=[1,18,25].includes(zone);
 box('#7e3c36',0,1.43,0,4.41,3,3.34);
 for(let j=0;j<6;j++)box('#ab6041',0,.3+j*.49,0,4.52,.086,3.46);
 for(let s of [-1,1]){
 d('b',snow?white:'#194459',0,3.44,s*1.04,5.21,.34,2.87,-s*.61);
 box(ink,2.28,1.68,s*.98,.14,1.34,1.13);
 d('l',lit,2.36,1.68,s*.98,.06,1.06,.91);
 box(ink,2.41,1.68,s*.98,.08,1.08,.084);
 box(roof,s*1.28,1.72,1.76,1.24,1.45,.11);
 d('l',lit,s*1.28,1.72,1.84,.97,1.13,.07)
 }
 box(ink,0,1.26,1.79,1.06,2.46,.29);box('#834447',-1,4,.76,.77,2.3,.72);
 for(let j=0;j<4;j++){
 let a=mod(clock*.84+j,4);
 d('r','#bbc5de',-1-a*.41,5.21+a*.68,.76,.22+a*.08,.22+a*.07,.24)
 }
 }else if([5,10,28].includes(zone)){
 drum('#704238',.45,2.18,1);d('d','#fff3ce',0,2.91,0,1.54,4.26,1.54);
 for(let j=0;j<3;j++)drum('#c53a38',1.34+j*1.44,1.52-j*.18,.58);
 drum(ink,5.09,1.68,.32);disc(lit,5.56,1.54);
 d('e',lit,0,6,0,.91,.87,.91);
 for(let i=0;i<8;i++)d('c',ink,sin(i*.785),5.98,cos(i*.785),.071,1.68,.071);
 d('p','#b62e42',0,7.14,0,1.59,1.34,1.59);
 d('flare',lit,1,6,.81,1.26+.42*sin(clock*3),1.15,1)
 }else if([2,6,14,15].includes(zone)){
 for(let j=0;j<4;j++)box(j%2?brass:'#f1b667',0,.34+j*.58,0,5.63-j*.56,.61,4.28-j*.42);
 for(let s of [-1,1]){
 box('#b15a42',0,4,s*1.04,2.69,3.37,.81);
 box(ink,1.35,4,s*1.04,.15,2.83,.56);
 for(let j=0;j<4;j++)d('l',lit,1.45,3+j*.59,s*1.04,.06,.18,.39)
 }
 box(brass,0,5.76,0,3.59,.72,3.84);d('p',lit,0,6.92,0,2.13,1.79,2.13);
 d('ring',gold,1.95,5.8,0,.69,.69,1,0,1.57);
 d('e',c,1.99,5.8,0,.21)
 }else{
 drum(ink,1.06,2.49,2.26);disc(c,2.18,2.49);
 d('s','#becbee',0,2.28,0,2.32,2.28,2.32);
 for(let j=0;j<9;j++)d('l',c,2.49*sin(j*.698),1.2,2.49*cos(j*.698),.74,.49,.119,0,j*.698);
 d('c',roof,1.44,4.14,0,.64,3.51,.64,0,0,-.85);
 d('e',ice,2.81,5.32,0,.46)
 }
 return true
}
function outpost(zone,j,d,k){
 const c=pal[10],t=clock;
 d('r',k[7],0,-1,0,2.86,1.96,2.69);
 d('d','#362a51',0,-2.6,0,.94,2,.92,0,0,3.14);
 d('ring',c,0,-2.22,0,1.49,1.49,.75,1.57);
 d('r',k[4],0,.21,0,2.95,.88,2.73);
 d('c','#243058',0,1,0,1.91,.32,1.91);
 d('ring',c,0,1.13,0,1.91,1.91,.68,1.57);
 if(j%8===1){
 d('d','#b3caec',0,1.96,0,.55,1.61,.55);
 d('s','#a1c2f1',0,3.1,0,1.84,.37,1.81,.22,0,-.64);
 d('c','#152340',.58,3.84,.24,.082,2.21,.08,.22,0,-.64);
 d('e',pink,1.23,4.7,.43,.19);
 }else{
 for(let i=-1;i<=1;i++){
 let h=1.3+.57*Math.sin(t+i+j);
 d('r',i?c:ice,i*.86,2+h*.42,0,.46,h,.49,0,t*.4,i*-.33)
 }
 }
 for(let i=0;i<4;i++)d('l',c,Math.sin(i*1.57),-3.19+.36*Math.sin(i+t*4),Math.cos(i*1.57),.051,1.83,.051)
}
