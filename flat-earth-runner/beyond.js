'use strict';
// Hand-built roadside silhouettes. The same stable region IDs select the pixel skyline below.
const arrivalZones=new Set([2,16,19,20,21,22,23,24,25,26,28,29]);
function arrivalModel(id,d,link){
 const dark='#152442',steel='#9ab5ce',sun='#ffb54b',blue='#3161e2',aqua='#74dbe7';
 const block=(c,x,y,w,h,depth=.6,z=0,angle=0)=>d('b',c,x,y,z,w,h,depth,0,0,angle);
 const globe=(c,x,y,r,z=0)=>d('s',c,x,y,z,r);
 const disc=(c,x,y,r,h)=>d('c',c,x,y,0,r,h,r);
 const beam=(c,x,y,u,v,r=.14)=>link(c,[x,y,.05],[u,v,.05],r);
 const pair=fn=>{fn(-1);fn(1)};
 block(dark,0,-.5,4.5,1,4);block(steel,0,-.08,4.5,.12,4);
 if(id===2||id===21){
 // A clapperboard on Mars, twin studio lamps on the Moon.
 pair(s=>{block(dark,s*1.25,2,.2,4);block(steel,s*1.25,.2,.8,.4,1.4)});
 if(id===2){
 block(dark,0,3.45,4,2.9);block(white,0,4.6,4,.45,.12,.33);
 block(white,-.07,5.39,4,.48,.4,.03,.2);
 for(let j=-2;j<=2;j++){block(dark,.78*j,4.6,.37,.6,.1,.45,-.55);block(dark,.77*j-.07,5.39+j*.155,.38,.59,.1,.31,.66)}
 for(let j=0;j<3;j++)block(j?white:sun,-.36,2.5+j*.57,2.57,.11,.09,.37)
 }else pair(s=>{
 const x=s*1.23,y=s===1?4:5.3;
 block(steel,x,y/2,.14,y);block(dark,x,y,2.12,2.25,1.65);
 d('c',sun,x,y,.96,.94,.48,.94,Math.PI/2);
 d('c','#fff9cf',x,y,1.23,.77,.12,.77,Math.PI/2);
 for(let side of [-1,1])block(dark,x,y+side*1.14,2.17,.12,1.25,1.13)
 })
 }else if(id===29){
 pair(s=>{block('#a94233',s*1.62,2.5,.41,5);for(let j=0;j<5;j++)block(sun,s*1.62,.52+j,.47,.26,.79,0,.35)});
 block(sun,0,5.24,4.39,.46,.89);
 beam(steel,-.76,1.3,.42,4.04,.35);
 d('ring',steel,-.76,1.3,.55,.55,1.75);
 globe(steel,.45,4.18,.75);pair(s=>beam(steel,.44+.53*s,4.31,.58+.69*s,5,.21))
 }else if(id===25){
 disc('#c83149',0,.74,1.95,1.55);disc(white,0,1.51,2,.18);
 d('glass','#bcefff',0,3.07,0,2.1,2.1,2.1);
 disc(white,0,1.91,1.61,.36);
 for(let i=0;i<3;i++)d('p',i===2?white:'#197a73',0,2.68+i*.61,0,1.19-i*.25,1.49,1.17-i*.25);
 globe(sun,0,4.72,.23);for(let j=0;j<17;j++)globe(white,1.35*Math.sin(j*5),2.36+rand(j)*1.79,.069,Math.cos(j)*.9)
 }else if(id===22){
 // Rearing blue horse, with a stepped mane and a long muzzle.
 disc(dark,0,.41,1.82,.8);
 const c='#3559ea';
 d('s',c,.37,2.61,0,1.16,.78,.78,0,0,-.48);
 for(let s of [-1,1]){
 link(c,[.84,2.6,s*.39],[1.18,1.6,s*.56],.28);
 link(blue,[1.18,1.6,s*.56],[.88,.86,s*.56],.2);
 link(c,[-.33,2.98,s*.37],[-1.13,2.78+s*.21,s*.52],.24);
 link(blue,[-1.13,2.78+s*.21,s*.52],[-1.53,2.14+s*.21,s*.52],.17)
 }
 beam(c,-.12,3,-.44,4.61,.6);
 for(let i=0;i<5;i++)block('#132758',.15+i*.08,4.69-i*.32,.47,.43,.56,0,.64);
 d('shell',blue,-.92,4.7,0,1.82,.94,.93,0,0,.24);
 d('p',c,-.53,5.35,0,.31,.87,.34);globe('#ff5e32',-.91,4.87,.13,.49);
 beam(dark,1.16,2.49,1.97,1.55,.21)
 }else if(id===23){
 for(let i=-1;i<=1;i++){
 const h=i===0?5.6:3.37;
 d('c',i===0?'#bd5c44':'#4169a0',i*1.29,h*.5,0,.5,h,.5);
 for(let j=0;j<3;j++)d('c',steel,i*1.29,h-j*.85,0,.57,.2,.57);
 for(let j=0;j<4;j++)globe(j%2?'#e0e9fe':white,i*1.27+Math.sin(j*5)*.49,h+.61+j*.34,.73+j*.077)
 }
 }else if(id===24){
 pair(s=>block(steel,s*1.91,3.3,.18,6.6));
 for(let j=0;j<3;j++){
 block(sun,0,.28+j*2.2,4.22,.22,1.88);
 globe(['#f27d62','#9657eb',aqua][j],0,1.4+2.2*j,.92);
 d('ring','#fff2ca',0,1.4+2.2*j,0,1.66,1.66,.62,1.33,0,.27*j)
 }
 }else if(id===26){
 pair(s=>{block(dark,s*1.23,2.2,1.14,4.6,1.52);
 for(let j=0;j<6;j++)block(j%3?blue:aqua,s*1.23,.63+j*.6,.82,.17,.09,.79)});
 for(let j=0;j<3;j++)for(let i=0;i<10;i++){
 const p=t=>[1.25*Math.cos(t*.314),4.4+(1.19+j*.42)*Math.sin(t*.314),j*.38-.38];
 link(['#f78353',aqua,'#a27ee9'][j],p(i),p(i+1),.106)
 }
 }else if(id===28){
 // Human-scale road furniture towering over the runner.
 disc(steel,0,3.4,.24,6.8);disc(dark,0,.61,.72,1.23);block(sun,0,6.61,2.35,4.85,1.66);
 for(let j=0;j<3;j++){
 const y=5.19+j*1.4;
 d('c',dark,0,y,1,.68,.52,.68,Math.PI/2);
 d('c',['#7dea81','#ce7031','#8f303b'][j],0,y,1.31,.57,.08,.57,Math.PI/2)
 }
 }else if(id===19){
 block(dark,0,8.25,4.42,.58,3.35);
 for(let i=-1;i<=1;i++){
 const h=i===0?6.6:4.25;
 block('#544984',i*1.43,8-h/2,1.31,h,1.4);
 for(let j=0;j<Math.floor(h);j++)block(j%2?sun:'#f899bb',i*1.43,7.63-j,.84,.29,.11,.73);
 d('p',steel,i*1.43,7.43-h,0,.85,1.13,.85,Math.PI)
 }
 }else if(id===16){
 for(let i=0;i<6;i++)for(let j=0;j<7;j++){
 if(rand(i+j*13)<.29)continue;
 let x=(i-2.5)*.7,y=j*.84+.42;
 block('#092934',x,y,.67,.81,.64);block('#68ffbb',x,y-.37,.67,.05,.04,.35);block('#56deee',x-.31,y,.04,.77,.04,.35)
 }
 }else farLand(id,0,1,d,false)
}
function pixelArrival(){
 const id=zoneIndex(),x=X+Math.min(77,W*.32),y=Y;
 if(id===0){
 const cx=X-W*.32;
 box(cx-27,y-34,54,34,'#402e54');box(cx-18,y-26,36,26,ink);
 box(cx-26,y-32,52,2,gold);label('NOT A BASE',cx,y-23,1,white)
 }
 if(id===1)for(let j=0;j<W;j+=2)box(j,Y-85+Math.sin(j*.025)*11,2,5,'#54e9d376');
 if(id===27){
 box(0,0,W,Y,'#ab864d');
 for(const s of [-1,1]){
 poly('#cda756',X,Y,X+s*W,0,X+s*W,Y);
 for(let i=0;i<7;i++){const u=i/7;box(X+s*X*u,Y*(1-u),2,Y*u,'#926832')}
 }
 for(let j=1;j<=6;j++){const u=j*j/36;box(X-u*45,Y-125*u,90*u,9*u,'#fffbd9')}
 if(enhanced51())for(let j=0;j<45;j++){
 const x=rand(j)*W,y=Y*(1-rand(j+88)*Math.abs(X-x)/X);
 box(x,y,2+j%4,3+j%9,'#51342140')
 }
 box(X-15,Y-21,30,21,'#57402d');box(X-10,Y-17,20,17,'#86673d');return
 }
 if(id===16){
 box(0,Y-94,W,94,'#08414a');
 for(let i=0;i<W;i+=12)for(let j=0;j<8;j++){
 const v=rand(i+12*j);box(i,Y-12*j-10,11,11,v<.3?'#090d2d':'#167679');if(v>.67)box(i+2,Y-12*j-6,6,2,'#8bfdb2')
 }return
 }
 if(id===19){
 for(let i=0;i<W;i+=19){const h=23+rand(i)*40;box(i,0,16,h,'#242254');for(let j=4;j<h;j+=7)box(i+4,j,8,2,'#fc9b94')}
 return
 }
 if(![2,20,21,22,23,24,25,26,28,29].includes(id))return;
 g.save();g.translate(x,y);box(-23,-4,46,4,ink);
 if(id===2||id===21){
 box(-18,-43,36,39,ink);box(-16,-39,32,32,'#454364');
 for(let j=0;j<5;j++)box(-17+j*7,-49-j,5,6,white);
 if(id===21)oval(0,-24,12,12,'#fff09b');else for(let j=0;j<3;j++)box(-12,-32+j*8,23,3,white)
 }else if(id===22){
 poly('#354fff',-15,-23,-21,-31,-7,-44,-5,-51,1,-44,3,-29,16,-17,8,-3,-4,-3,-1,-18,-6,-29);
 box(-11,-37,3,3,'#ff7448');box(1,-9,15,6,'#182372')
 }else if(id===25){
 oval(0,-30,20,20,'#cbfaff');oval(0,-30,17,17,'#6fbde8');
 poly('#156f64',0,-45,-12,-19,12,-19);box(-17,-14,34,11,'#bc2848');box(-13,-14,26,3,white)
 }else if(id===29){
 for(let s of [-1,1])box(s*17-2,-52,5,52,'#db533a');box(-22,-54,44,6,gold);
 oval(0,-14,9,9,white);oval(0,-14,4,4,ink);box(-3,-38,6,19,white);box(-9,-42,18,8,white);box(-9,-47,5,6,white);box(4,-47,5,6,white)
 }else if(id===28){
 box(-3,-39,6,39,ink);box(-12,-79,24,54,gold);box(-10,-77,20,50,ink);
 for(let i=0;i<3;i++)oval(0,-68+i*16,6,6,['#ff5437','#ffca45','#5ada8e'][i])
 }else if(id===24){
 for(let j=0;j<3;j++){box(-20,-6-j*20,40,4,gold);oval(0,-14-j*20,9,9,[pink,ice,'#ae69ff'][j]);box(-14,-14-j*20,28,2,white)}
 }else if(id===23){
 for(let i=-1;i<=1;i++){let h=32+12*(1-Math.abs(i));box(i*13-5,-h,10,h,'#984551');oval(i*13,-h,12,8,white);oval(i*13+5,-h-6,8,7,'#daf8ff')}
 }else if(id===26){
 for(let i=0;i<3;i++){oval(0,-30,18-i*4,22-i*4,[ice,gold,pink][i]);oval(0,-30,16-i*4,20-i*4,ink)}
 for(let s of [-1,1]){box(s*12-6,-35,12,35,ink);for(let j=0;j<5;j++)box(s*12-4,-32+j*6,8,2,ice)}
 }else{box(-3,-36,6,36,ink);oval(0,-36,19,7,'#5997d6');oval(0,-42,10,8,'#bfffff')}
 g.restore()
}
function farLand(z,n,t,d,small){
 let c=pal[10],a=clock+n,h=small?2.2:3+t*2;
 const tower=(x,y,w,col)=>d('b',col,x,y/2,0,w,y,w);
 d('c',pal[6],0,-.1,0,1.72,.3,1.67);
 switch(z){
 case 20:
 d('beam',ice,0,h*.5,0,1.19,h,1.19);d('s','#4c609c',0,h,0,1.65,.33,1.65);
 d('s','#9ef6ff',0,h+.27,0,.85,.63,.85);
 for(let s of [-1,1]){
 d('shell',gold,s*1.63,h,0,.27,1.16,.81,0,0,s*.36*Math.sin(a*3));
 for(let j=0;j<4;j++)d('ring',ice,s*(1.1+.2*Math.sin(a+j)),h+mod(a+j*.74,3),0,.13,.13,.33)
 }
 for(let k=0;k<7;k++)d('e',k%2?gold:ice,1.48*Math.sin(a+k*.9),h,1.48*Math.cos(a+k*.9),.15);
 break;
 case 21:
 for(let k of [-1,1])tower(k,h,.13,ink);
 d('b','#193149',0,h*.67,0,2.65,1.96,.17);d('s','#fff3c5',0,h*.68,.16,.8,.8,.12);
 for(let j=-2;j<3;j++)d('l',white,j*.55,h*.67+1,.16,.36,.17,.16,0,0,-.3);
 d('b',ink,0,h*.67+1.32,0,2.86,.26,.18,0,0,.2);break;
 case 22:
 tower(0,h,.81,'#272752');d('s','#3667c7',0,h,0,.6,1.12,.72,0,0,.35);
 d('s','#425ed1',.4,h+.64,0,.86,.49,.58);d('e',pink,.44,h+.79,.49,.15);
 for(let k of [-1,1])d('p',ink,k*.25,h+1.14,0,.24,.85,.2);break;
 case 23:
 tower(0,h,.65,'#607eb8');
 for(let j=-1;j<=1;j++)d('s',white,j*.77,h+.27*Math.cos(a+j),0,1,.75,1);
 for(let k=-2;k<=2;k++)d('l',ice,k*.46,mod(a*3+k,h),.74,.036,.45,.04);break;
 case 24:
 for(let k of [-1,1])tower(k*1.35,h+.9,.18,ink);
 for(let j=0;j<3;j++){
 let y=.26+j*h/2;d('b',gold,0,y,0,2.8,.16,1.56);
 d('s',[ice,pink,'#eaa445'][j],0,y+.64,0,.57);d('ring',white,0,y+.64,0,.89,.89,.52,1.34,.25,a)
 }break;
 case 25:
 tower(0,1.46,1.93,'#d23652');d('p',white,0,2,0,1.81,1.34,1.8);
 d('b',ink,0,.96,1,1.46,.75,.12);
 for(let j=-1;j<=1;j++)d('e',gold,j*.43,1,1.1,.14);
 d('s',ink,0,2.78,0,.46,.69,.46);d('s',white,0,2.61,.32,.32);d('b',gold,0,2.96,.46,.29,.13,.3);break;
 case 26:
 for(let j=0;j<3;j++){
 let x=Math.sin(a+j)*.52,y=1+j*1.12+.18*Math.cos(a);
 d('b','#263a9f',x,y,0,2,1,.22);d('l',ice,x,y+.36,.13,1.93,.18,.03);
 d('l',pink,x+.85,y+.35,.16,.16,.16,.05);d('l',white,x-.2,y-.11,.13,1.12,.12,.05)
 }break;
 case 27:
 tower(0,h,1.6,'#c8aa53');d('b','#60413a',0,1.19,.83,1.24,2.38,.06);
 d('l',white,0,h,.46,2.6,.19,1.13);d('e',gold,.39,1,.93,.11);break;
 case 28:
 for(let j=-1;j<=1;j++)d('c','#debf89',j,h/2,0,.39,h,.4);
 d('b','#fff0bd',0,h,0,3.46,.51,1.43);d('p','#a86947',0,h+.66,0,2.21,1.1,1.3);
 d('s',c,0,h+.55,.91,.22);break;
 case 29:
 tower(0,h,.51,'#673343');d('ring',gold,0,h,0,1,1,2.6);
 for(let j=0;j<8;j++)d('b',gold,1.04*Math.sin(a+j*.785),h+1.04*Math.cos(a+j*.785),0,.35,.63,.49,0,0,-a-j*.785);
 d('c','#4c6289',0,h,0,.44,.8,.44,1.57)
 }
}
function skyGag(d,p){
 if(ledger.quality===0)return;
 let t=runTime,x=Math.min(14,innerWidth/innerHeight*15);
 p(-x,7+Math.sin(t*.94),-29,-.1,0,.08*Math.sin(t),.92);
 if(zoneIndex()%3===0){
 d('s','#bd3644',0,1,0,2,1,1);d('s','#7cedff',.91,1,.51,1,.82,.66);
 d('c',ink,0,2,0,.1,1,.1);d('b',ink,0,2.56,0,6,.1,.32,0,t*16);
 d('b',ink,0,-1,0,.09,3,.09);d('e',gold,0,-3,0,1.46);d('flare','#ffc430',0,-3,0,5)
 }else if(zoneIndex()%3===1){
 d('s','#3f845d',0,-1,0,3,1.5,2);d('c','#4c9ad2',0,.4,0,3.18,.74,3.18);
 d('s','#a8d173',2.8,-1,0,1.13);d('s',ink,3,-.75,1,.16);
 for(let k=-1;k<=1;k++)d('r','#75c888',k*1.53,1,.11,1,.47,1)
 }else{
 d('s','#fff4df',0,0,0,2.2);d('b',ink,0,3,0,.076,3,.076);
 for(let j=-2;j<=2;j++)d('b','#c0ab9c',j*.8,Math.sin(j),1.89,.46,.35,.2)
 }
}
function marker3(o,d){
 let c=o.k==='pulse'?gold:o.k==='portal'?pink:o.k==='rail'?gold:ice,h=o.move==='jump'?2.38:o.move==='duck'?.59:1.22;
 if(o.k==='pulse'){
 d('badge'+o.type,white,0,h,0,1,1,1,0,.23*Math.sin(clock*3));
 d('pool',gold,0,.05,0,.91,1,1.54);return
 }
 if(o.k==='portal'){
 for(let j=0;j<3;j++)d('ring',j===1?ice:pink,0,h,-j*.49,1.1-j*.14,1.24-j*.13,1);
 for(let j=0;j<9;j++){let a=clock*2+j*.698;d('e',white,Math.sin(a),h+1.12*Math.cos(a),.06,.046)}
 d('flare','#ac36ff',0,h,-.64,2.6);
 return
 }
 if(o.k==='target'){
 d('ring','#061833',0,h,-.07,.86,.86,5);
 d('pool',ice,0,.066,.17,.98,1,1.53);
 for(let j of [-1,1])d('l',ice,j*.98,.06,1.24,.043,.027,2.48)
 }
 d('ring',c,0,h,0,.88,.88,2.2);d('ring',white,0,h,0,.57,.57,1.11);
 d('flare',c,0,h,0,1.6);d('e',c,0,h,0,.22);
 for(let j=0;j<4;j++){let a=j*1.57+clock*2;d('l',c,Math.sin(a),h+Math.cos(a),0,.18,.48,.14,0,0,-a)}
 
 if(o.k==='rail')d('b',gold,0,.42,-10,.14,.14,20)
}
function marker2(o){
 let c=o.k==='pulse'?gold:o.k==='rail'?gold:o.k==='portal'?pink:ice,h=o.move==='jump'?-64:o.move==='duck'?-13:-32;
 if(o.k==='pulse'){g.drawImage(tokens44[o.type],-25,h-25,50,50);return}
 if(o.k==='portal'){
 for(let j=0;j<5;j++)oval(0,h,26-j*4,31-j*4,[pink,ink,ice,'#411675','#11112e'][j]);
 for(let j=0;j<12;j++){let a=j*Math.PI/6+runTime*2;box(Math.cos(a)*23-1,h+Math.sin(a)*28-1,3,3,white)}
 for(let j=0;j<2;j++){let y=h+5-j*9;poly(j?ice:white,-8,y,0,y-7,8,y,8,y+5,0,y-2,-8,y+5)}
 return
 }
 for(let i=0;i<4;i++)oval(0,h,24-i*6,24-i*6,[c,ink,white,c][i]);
 if(o.k==='target')for(let j=0;j<4;j++){let a=j*Math.PI/2+runTime;box(Math.cos(a)*26-2,h+Math.sin(a)*26-2,5,5,ice)}
}
function motion3(d,p,x,y){
 p(x,y,0);
 if(wallTime){d('glass',ice,wallSide*.96,.46,0,.12,4,13);for(let j=0;j<4;j++)d('l',ice,wallSide*.91,j-.74,0,.06,.045,12)}
 if(grind)d('b',gold,0,-.1,0,.23,.19,8);
 if(zip){d('b',ink,0,3.99,0,.1,.11,34);d('b',gold,0,3.46,0,.16,1.18,.16);d('b',gold,0,3,0,2,.14,.16)}
 if(techLeft>0&&tech>=10){
 let c=techColors[tech];d('ring',c,0,.11,0,.89,.89,.45,1.57);
 for(let j=0;j<4;j++){let a=j*1.57+clock*5;d('e',c,Math.sin(a),1+.5*Math.sin(a*2),Math.cos(a),.073)}
 if(tech===18){d('b','#cd9a54',0,.64,0,1.55,1.25,1.31);d('b','#815931',0,.63,.67,.22,1.25,.03)}
 }
 if(ledger.pet){
 let lift=Math.max(airborne(),Math.min(1,height()/2.2)),charged=rush||powers.shield||powers.jet||powers.magnet;
 let u=Math.sin(clock*3);
 p(x+(pos>0?-1.28:1.28),y+1.75+u*.18-lift*.23,1.08,.18*Math.sin(clock*2),0,.14*u-.25*lift);
 companionModel(d,u,lift,charged)
 }
 if(ledger.motionReduced||ledger.quality-detailPenalty<2)return;
 p();for(let i=0;i<10;i++){let f=mod(i*.1+runTime*1.2,1);d('l',pal[10],x+(i%2?1:-1)*(.4+f),y+.26*f,2*f,.02,.02,.13*(1-f))}
}
function storyFX(){
 if(wallTime&&!vista)box(wallSide>0?W-9:0,F-96,9,130,ice);
 if(goldRain){
 let x=X*.29,y=H*.3+Math.sin(clock*3)*8;
 oval(x,y,11,6,gold);oval(x+7,y-5,5,5,gold);box(x+8,y-7,2,2,ink);oval(x-3,y+Math.sin(clock*10)*6,7,4,white)
 }
 if(boss>=0&&retaliation>0&&!ledger.motionReduced){
 let u=1-retaliation/.48;
 for(let j=0;j<8;j++){let a=u-j*.018;if(a<0)continue;oval(X+pos*X*.43*(1-a)+X*.64*a,H*(.7-.38*a),4-j*.42,4-j*.42,j?ice:white)}
 // Send a miniature of the attack back along the strike trail.
 if(u>.04&&u<.98){
  const sz=.32+.184*Math.sin(u*Math.PI);
  g.save();g.translate(X+pos*X*.43*(1-u)+X*.64*u,H*(.7-.38*u)-14*Math.sin(Math.PI*u));
  g.scale(sz,sz);pose53(flatShape53,arena53,runTime,boss,0,0,0,1,1,u*5);g.restore()
 }
 }
 if(!busyRoad()&&ledger.radioOn&&news>=0&&stagePos()>177&&stagePos()<188){
 box(X-97,H*.36,194,15,ink);label(radioNews[news%10],X,H*.36+5,1,gold)
 }
 if(!vista&&ledger.pet){oval(X+pos*70+(pos>0?-34:34),F-58+Math.sin(clock*4)*4,7,9,ice);box(X+pos*70+(pos>0?-39:29),F-60+Math.sin(clock*4)*4,10,3,ink)}
}

function companionModel(d,u,lift,charged){
 const kind=ledger.pet;
 if(kind===1){
  for(let k of [-1,1]){
   d('s','#24436a',k*.342,.055,0,.093,.163,.15);
   d('e',ice,k*.36,.05,.092,.041,.086,.061)
  }
  d('ring',white,0,.051,0,.349,.361,.44)
 }else if(kind===2){
  for(let k of [-1,1])d('s','#eb235d',k*.098,-.318,.172,.114,.068,.062,0,0,k*.24);
  d('s',gold,0,-.31,.213,.052)
 }else if(kind===3){
  d('c','#c87414',0,.354,0,.236,.089,.231);
  for(let j=-2;j<=2;j++)d('p',gold,j*.084,.428,.082,.062,.17+.045*Math.cos(3*j),.076);
  d('e',pink,0,.372,.19,.044)
 }else{
  for(let k of [-1,1]){
   d('s','#298459',k*.37,.127,0,.192,.066,.121,0,0,k*(.37+.23*u));
   d('s','#c1fb75',k*.38,.144,.048,.149,.036,.094,0,0,k*(.37+.23*u))
  }
 }
 if(charged)for(let j=0;j<3;j++){
  let a=clock*5+j*2.094;d('e',gold,.49*Math.sin(a),-.25+.08*Math.cos(a),.44*Math.cos(a),.031)
 }
 let tint=[ice,ice,pink,gold,'#90ed55'][ledger.pet],blink=mod(clock,3.7)<.12?.15:1;
 d('s',tint,0,.035,0,.355,.346+u*.023,.29);
 d('s',tint,0,-.19,0,.238,.224,.2);
 d('s',ink,0,-.19,.203,.062,.022+lift*.033,.02);
 for(let k of [-1,1]){
 d('s',ink,k*.14,.04,.244,.095,.146*blink,.06,0,0,-k*.4);
 d('e',white,k*.14-.027,.094,.295,.027,.029*blink,.015);
 d('s',tint,k*.27,-.24+.064*u,.015,.074,.13,.075,0,0,k*(.5+lift));
 d('s','#ff977c',k*.213,-.108,.217,.044,.025,.028);
 d('c',ink,k*.144,.338,0,.014,.218,.014,0,0,-k*.47);
 d('e',charged?gold:ice,k*.19,.44,0,.045)
 }
 d('ring',[ice,white,gold,ice,pink][ledger.pet],0,-.35,0,.174,.174,.29,1.57)
 }
