'use strict';
// Characters face the chase camera. Local Z points toward the viewer.
function stageBoss(d,p,link){
 const {sin,cos,PI,min,max}=Math,t=runTime,i=boss,r=innerWidth/innerHeight;
 let exit=win?bossExit43():max(0,(stagePos()-166)/29);if(exit>=1)return;
 const impact=[.85,1.24,.98,1.17,1.35,.94,.77,1.32,1.08,1.48][i];
 let recoil=retaliation>0&&!ledger.motionReduced?sin(PI*retaliation/.48)*impact:0;
 let swing=sin(t*(3+.24*(3-life))),blink=mod(t,3.62)<.105?.12:1-.5*recoil;
 let intro=smooth(stagePos()/22);
 const lost=3-life,entry=1-intro;
 const roll=[-1,1,.25,-.5,.75,-.22,1.3,.3,-1.2,.08][i];
 const rise=[6,-6,3,8,0,-4,4,-7,9,1][i];
 const drift=[-3,6,8,-5,0,4,-7,6,2,0][i];
 const scaleOut=i===4||i===9?1-exit*.96:1-.38*exit;
 const arc=ledger.motionReduced?0:sin(PI*entry),fall=ledger.motionReduced?0:sin(PI*exit),energy=1+.08*arc;
 const accent=bossColors56[i];
  let sz=(.74+.26*intro)*min(1.13,.33+r*.86),x=min(12.2,r*8.23);
 p(x+sin(t*.86)*.36+exit*drift+entry*roll*4+arc*cos(i*2)*1.13,
 4.1+rise*entry+.25*swing+.6*recoil+exit*exit*rise+fall*(i%3-1)*2.2,
 -13.6-1.35*recoil-entry*5-arc*2.1-exit*exit*(i%4)*3,
 -.24+sin(t*.85)*.09+entry*roll+fall*sin(i)*1.7,exit*roll*5-recoil*roll*.42,
 exit*roll*6+sin(t*2)*.046+recoil*.29*(i%2?1:-1)+lost*.051+arc*.27*sin(i),sz*scaleOut*energy*(i===9?1.14:1.048));
 if(enhanced51()&&!ledger.motionReduced&&(entry>.01||win||recoil>.1)){
 const u=win?exit:recoil>.1?1-retaliation/.48:intro;
 const rad=win?2.35+u*(i===9?5.4:3.2):recoil>.1?1.4+u*2.6:2.2+2.1*entry;
 for(let j=0;j<16;j++){
 const a=j*PI/8+(i%2?1:-1)*u*2;
 const v=sin(a)*rad,h=cos(a)*rad;
 if(win){
 const size=(1-u)*.29;
 d(i===7?'b':i===4?'p':'r',j%3?accent:white,v,h-2*u*u,1.5*sin(j),size,size*(1+i%3),size*.42,a,t,a)
 }else d('l',recoil>.1&&j%2?white:accent,v,h,recoil>.1?1:-1,.055,.38*Math.max(arc,recoil),.12,0,0,-a)
 }
 }
 if(lost&&!win&&!ledger.motionReduced){
 for(let j=0;j<lost;j++){
 const side=j?-1:1;
 for(let m=0;m<5;m++){
 const f=mod(t*1.85+.2*m,1);
 d('l',m%2?gold:'#ff6132',side*(1.7+f*.82),.58-2*f*f,1.27,.035,.26*(1-f),.034,0,0,side*.42)
 }
 }
 }
 showdown52(d,link,i,lost,recoil);charge53(d,i,recoil);
 for(let j=0;j<lost;j++){
 const a=j===0?-1:1;
 for(let q=0;q<4;q++){
 const f=mod(t*1.7+q*.25,1);
 d('s','#463b55',a*(1.65+.35*sin(t*4+q)),1.51+f*1.84,.74,.29*f);
 d('e',gold,a*(1.68+.32*cos(q+t*5)),1.46+f,.94,.066)
 }
 }
 if(i===9&&!win)for(let j=-2;j<=2;j++)d('l',pink,j*1.32,0,-1.9,.075,5.8+.7*cos(j+t*6),.08);
 const black='#10152d',steel='#3c5079',snow='#fffaeb',red='#ee2944',amber='#ffae23',teal='#26f6ee';
 const ball=(c,x,y,z,w,h=w,l=w)=>d('s',c,x,y,z,w,h,l);
 const plate=(c,x,y,z,w,h,l,a=0)=>d(w>.46&&h>.29?'shell':'b',c,x,y,z,w,h,l,0,0,a);
 const band=(c,y,w,h)=>d('c',c,0,y,0,w,h,w*.9);
 const ring=(c,x,y,z,s,q=s)=>d('ring',c,x,y,z,s,q,1);
 const pair=fn=>{fn(-1);fn(1)};
 const eye=(x,y,z,s,col=teal,sign=Math.sign(x))=>{
 ball(black,x,y,z,s*1.14,s*1.14*blink,s*.55);ball(snow,x,y,z+.09,s,s*.95*blink,s*.52);
 let a=x-s*.22+.07*sin(t*2);
 ball(col,a,y,z+s*.49+.06,s*.64,s*.72*blink,s*.22);
 ball(black,a,y,z+s*.65+.06,s*.42,s*.52*blink,s*.15);
 d('e',snow,a-s*.14,y+s*.19*blink,z+s*.81+.07,s*.148*blink);
 if(sign)plate(black,x,y+s*.83,z+s*.51,2.43*s,.36*s,.21,sign*(.28+.115*lost))
 };
 const mouth=(y,z,w)=>{
 ball(black,0,y,z,w,.44+.23*recoil,.23);ball('#ff6870',0,y-.2,z+.15,w*.52,.142,.087);
 for(let j=-2;j<=2;j++)plate(snow,j*w*.31,y+.16,z+.21,w*.265,.21,.08)
 };
 function jacket(c,shirt,tie){
 ball(c,0,-1.45,0,1.89,1.53,1.26);
 plate(shirt,0,-1.43,1.18,1,1.65,.18);
 plate(tie,0,-1.54,1.36,.29,1.38,.16);plate(tie,0,-.96,1.38,.48,.48,.18,.78);
 pair(a=>{
 plate(steel,.65*a,-1.45,1.2,.59,1.66,.26,-a*.41);
 ball(c,1.74*a,-1.14,0,.68,.78,.78);
 link(c,[a*1.91,-1.12,.3],[a*2.3,-1.94+swing*.29,1.17],.49);
 ball(shirt,a*2.35,-1.95+swing*.29,1.17,.52)
 });
 plate(snow,1.24,-1.48,1.05,.71,.48,.11);
 plate(amber,1.05,-1.48,1.12,.24,.32,.06);
 for(let j=0;j<2;j++)plate(black,1.39,-1.4-j*.12,1.13,.29,.05,.04)
 }
 if(i===0){
 ball('#101c38',0,-.56,0,2.08,2.53,1.64);
 ball(snow,0,-1.13,.99,1.53,1.8,.86);
 ball(black,0,1,0,1.92,1.74,1.66);
 pair(a=>{
 ball(snow,a*.65,.76,1.19,.93,1.22,.58);eye(a*.64,.84,1.55,.47,'#69d7ff');
 d('s',black,2.08*a,-.62,0,.58,1.68,.64,0,0,a*(.5+.22*swing));
 ball(amber,.94*a,-2.88,.42,.82,.33,.91);
 plate('#143d4d',a*.96,-1.12,1.68,1.15,1.7,.24,a*.28);
 for(let j=0;j<3;j++)plate(gold,a*1.67,-.12-j*.18,1.08,.64,.098,.2,a*.17)
 });
 ball('#ce5717',0,.04,1.77,.77,.24,.67);ball(amber,0,.22,1.86,.87,.27,.83);
 band('#123654',2.18,1.86,.64);band(gold,1.95,1.91,.126);band('#255c69',2.63,2.05,.36);
 ball(black,0,1.85,1.25,1.87,.16,1.11);ball(gold,0,2.42,1.79,.42,.43,.11);
 plate(red,0,2.42,1.94,.34,.34,.08,.78);
 for(let j=0;j<3;j++){plate(red,.54+j*.29,-1.04,1.91,.23,.52,.13);ball(gold,.54+j*.29,-1.34,1.96,.16)}
 }else if(i===1||i===7){
 let intern=i===7,skin=intern?'#f59e63':'#da804f';
 jacket(intern?'#565694':'#262547',snow,intern?'#ff6531':red);
 ball(skin,0,.81,0,1.81,1.73,1.48);
 pair(a=>{
 ball(skin,1.8*a,.64,0,.37,.51,.31);
 if(intern){eye(.71*a,.91,1.3,.58,'#8ad8ff');ring(black,a*.75,.9,1.72,.72)}
 else{plate(black,a*.77,.96,1.46,1.54,.85,.24,a*.085);plate('#6985b2',a*.74,1.12,1.61,.94,.102,.04,.24)}
 });
 ball(skin,0,.47,1.52,.28,.38,.38);mouth(-.1,1.28,.67);
 if(intern){
 for(let j=-3;j<=3;j++)d('s','#7a2d23',j*.45,2.09+.19*cos(j),.46,.64,.72,.94,0,0,.68);
 for(let j=0;j<4;j++){
 let a=t*1.41+j*1.57,b=2.55*cos(a),y=1.65*sin(a);
 plate(white,b,y,-.75,.94,1.33,.07,.2*sin(a));for(let l=0;l<4;l++)plate(l===0?red:steel,b,y+.36-.19*l,-.67,.58,.067,.05)
 }
 }else{
 band(red,2.18,1.79,.55);ball('#ac1f36',0,2.43,0,1.74,.59,1.54);ball(black,0,1.91,1.32,1.8,.13,1.08);
 pair(a=>ball('#422338',a*.36,.21,1.59,.46,.16,.15));
 plate(black,-1.98,-1.46,1.93,2.1,1.28,.33);
 for(let j=-2;j<=2;j++)plate(white,-1.97+j*.38,-.99,2.13,.23,.35,.05,-.5);
 plate(red,-1.98,-1.62,2.14,.88,.26,.06)
 }
 }else if(i===2){
 jacket('#332858',white,'#f73479');
 ball('#2ebe69',0,.77,0,1.97,1.59,1.55);
 for(let j=-2;j<=2;j++)d('p',amber,j*.59,2.38-.08*j*j,0,.39,1.28-.1*j*j,.46,0,0,-j*.23);
 pair(a=>{eye(a*.87,1.16,1.18,.64,gold);ball('#0c7d4a',a*1.6,.3,.39,.52,.74,.83)});
 ball('#195c42',0,-.25,1.54,1.53,.49,.85);
 ball('#621433',0,-.06,1.84,1.57,.33,.81);
 ball('#72e862',0,.29,1.66,1.7,.54,1.03);
 for(let j=-3;j<=3;j++)d('p',snow,j*.411,-.12,2.46-.04*j*j,.16,.42,.13,PI);
 pair(a=>ball('#214837',.56*a,.46,2.61,.13,.085,.07));
 link(pink,[0,-.25,2.45],[swing*.65,-.66,3.42],.11);
 pair(a=>link(pink,[swing*.65,-.66,3.42],[swing*.65+a*.28,-.86,3.88],.062))
 }else if(i===3){
 ball(steel,0,-.62,0,1.72,2.08,1.5);band('#2abbb3',.44,1.59,.45);
 ball('#576da4',0,1.06,0,1.57,1.52,1.37);ball(black,0,1.19,1.03,1.59,.93,.66);
 pair(a=>{
 d('e',red,a*.74,1.22,1.64,.27);d('flare',red,a*.74,1.22,1.78,.67);
 for(let j=0;j<4;j++)d('b',j%2?steel:'#8ba7ce',a*(2.69-j*.19),.12-j*.43+swing*.68,0,2.55-j*.19,.37,.68,0,0,a*(.42+swing*.23));
 ball(amber,.64*a,-2.42,.38,.55,.26,.63)
 });
 d('p',amber,0,.58,1.78,.63,1.78,.61,PI/2);
 plate(black,0,-.9,1.42,1.63,1.05,.34);
 for(let j=-2;j<=2;j++)d('l',j===2?red:teal,j*.26,-.9,1.61,.14,.4+.21*sin(j+t*9),.06);
 link(black,[0,2,0],[.32,3.04,0],.091);ball(red,.32,3.04,0,.22)
 }else if(i===4){
 for(let j=0;j<16;j++){
 let a=t*.42+j*PI/8;
 d('p',j%2?amber:gold,2.85*sin(a),2.85*cos(a),0,.33,j%2?.92:1.83,.47,0,0,-a)
 }
 ring(gold,0,0,.23,2.69);ring(amber,0,0,.27,2.42);
 ball('#6a2244',0,0,0,2.54,2.2,1.48);
 eye(.26*sin(t),0,1.12,2.01,'#f04e26',0);
 for(let j=0;j<22;j++){
 let a=t*.26+j*PI/11; 
 d('l',gold,1.1*sin(a),1.1*cos(a),2.35,.051,.34,.046,0,0,-a)
 }
 }else if(i===5){
 ball('#482635',0,-1.02,0,2.43,1.98,1.61);ball('#9d512a',0,.64,0,2.33,2.29,1.68);
 for(let j=0;j<22;j++){
 let a=j*.2856;
 d('r',j%2?'#753021':'#a34d26',2.11*sin(a),.6+2.16*cos(a),.26,.54,.79,.75,0,0,-a)
 }
 pair(a=>{
 eye(.76*a,1.19,1.41,.52,gold);
 ball('#64301d',a*2.18,-1.59,.71,.76,1.12,.81);
 for(let j=0;j<3;j++)ball('#df8548',a*(1.82+.32*j),-2.17,1.36,.23,.45,.27)
 });
 ball('#e0904e',0,.11,1.56,1.51,1.09,.76);ball('#4e2430',0,.49,2.24,.61,.39,.26);mouth(-.24,2.12,.82);
 plate(black,0,-1.88,1.62,1.75,1.01,.47);ring(white,0,-1.89,1.94,.44);ball('#4380bf',0,-1.88,1.92,.33)
 }else if(i===6||i===8){
 const planet=i===6;
 ball(planet?'#116be1':'#e6d7bd',0,0,0,2.61);
 for(let j=0;j<24;j++){
 let a=j*2.4,b=2.39+.13*sin(j),q=planet?.43+.29*sin(5*j):.11+.24*Math.abs(sin(j));
 let x=sin(a)*b,y=cos(a)*b;
 ball(planet?(j%2?'#41c872':'#9cd940'):'#ae967d',x,y,.84,q,q*.76,q*.83);
 if(!planet)ring('#fff6cc',x,y,1,q)
 }
 pair(a=>eye(a*.88,.34,2.28,.65,planet?gold:'#9f84db'));mouth(-.89,2.36,1.03);
 if(planet){ring(gold,0,0,.1,3.03);band('#963d33',-2.85,.74,.54);band(amber,-3.15,1.51,.2)}
 else for(let j=-1;j<=1;j++)plate('#b29766',j*.25,2,1.74,.19,.77,.05,.43)
 }else{
 plate('#414477',0,.11,0,5.29,4.36,2.49);plate(black,0,.19,1.21,4.84,3.85,.29);
 plate('#093633',0,.19,1.39,4.51,3.52,.12);
 for(let j=-6;j<=6;j++)plate('#155252',0,j*.24+.21,1.46,4.38,.048,.02);
 pair(a=>{plate(teal,a*.94,.63,1.53,1.37,.29,.09,a*.29);plate(teal,a*.91,.34,1.55,.29,.72,.1);plate(steel,a*2.76,0,0,.5,1.93,1.23);link(steel,[a*.69,2.1,0],[a*1.58,3.21,0],.094);ball(pink,a*1.58,3.21,0,.2)});
 for(let j=-4;j<=4;j++)plate(teal,j*.32,-.82+.027*j*j,1.52,.23,.33+.15*sin(j+t*9),.06);
 band(black,-2.47,1.17,.92);plate(steel,0,-2.96,.28,4.36,.36,2.08);
 for(let j=-5;j<=5;j++)plate(j===4?red:white,j*.35,-2.88,1.31,.28,.18,.33)
 }
 if(win){
 for(let j=0;j<16;j++){
 let a=j*2.4,r=2+exit*5;
 d('e',j%2?teal:gold,r*sin(a),r*cos(a)-exit*exit*5,1.6,.16*(1-exit))
 }
 }else if(stagePos()>97){
 for(let j=0;j<3;j++){
 let a=t*2+j*PI*2/3;
 d('flare',red,3.1*sin(a),3.1*cos(a),.2,.61)
 }
 }
 // Mechanical and costume details follow the boss pose, including hit recoil.
 if(ledger.quality){
 if(i===0){
 pair(a=>{plate(amber,a*.96,2.38,1.67,1.24,.14,.13,a*.18);
 for(let j=0;j<3;j++)plate(snow,a*(.72+.27*j),2.46+j*.05,1.71,.15,.32,.12,-a*.35)})
 }else if([1,2,7].includes(i)){
 // Lapel radio with a coiled earpiece and transmission lights.
 plate(black,-1.13,-1.61,1.51,.54,.79,.26);
 for(let j=0;j<4;j++)plate(steel,-1.13,-1.78+.09*j,1.66,.38,.042,.04);
 d('e',sin(t*7)>0?red:teal,-1.24,-1.35,1.68,.072);
 let last=[-1.11,-1.24,1.49];
 for(let j=1;j<=8;j++){
 let next=[-1.11-.12*j,-1.24+.16*j+.052*sin(j*3),1.49-.1*j];
 link(snow,last,next,.043);last=next
 }
 }else if(i===3){
 pair(a=>{ring(black,a*2.57,1.82,.04,.72);ball(amber,a*2.57,1.82,.24,.16);
 for(let j=0;j<3;j++)d('l',teal,a*(2.36+j*.35),.13+swing*.68,.25,.18,.07,.06)})
 }else if(i===4){
 for(let j=0;j<8;j++){
 let a=j*PI/4-t*.68,r=2.33+.13*sin(t*4+j);
 d('e',snow,r*sin(a),r*cos(a),.94,.104);
 d('flare',amber,r*sin(a),r*cos(a),.94,.56)
 }
 }else if(i===5){
 pair(a=>{link('#de984e',[a*.85,-1.65,1.76],[a*1.54,-.16,1.16],.11);
 for(let j=0;j<4;j++)d('r','#cf7037',a*(1.45+.19*sin(j)),.81-j*.28,1.54,.28,.51,.19,0,0,a*.33)});
 ring(steel,0,-1.89,2.06,.35);ball(teal,-.12,-1.79,2.19,.092)
 }else if(i===6||i===8){
 // A panelled satellite and its relay orbit the globe and moon.
 let a=t*.91,b=3.31*cos(a),h=1.38*sin(a)+1.23,z=3.2*sin(a);
 plate(snow,b,h,z,.44,.42,.46);d('e',red,b,h+.24,z,.085);
 pair(s=>{
 plate(steel,b+s*.64,h,z,.77,.44,.13);
 for(let j=-1;j<=1;j++)plate('#4888e9',b+s*.64+j*.225,h,z+.08,.186,.35,.04);
 });
 ball(amber,-b,1.91-h,-z,.18)
 }else{
 d('l',teal,0,.19+1.46*sin(t*2),1.51,4.32,.035,.03);
 pair(a=>{for(let j=0;j<6;j++)plate(j<life*2?red:steel,a*2.68,-.66+.26*j,.68,.27,.13,.08)})
 }
 }
 // Segmented shield behind each boss. One arc fades per clean hit.
 if(ledger.quality&& !win){
 const color=['#66edff','#ff8056','#80ff84','#ffe087','#8bcdff','#ffba75','#93eaff','#ffcf53','#90dfff','#65ffb2'][i];
 const radius=3.36+recoil*.33;
 for(let m=0;m<3;m++){
 for(let j=0;j<7;j++){
 const a=(m+(j+.5)/8)*2*PI/3+.09*sin(t);
 d('l',m<life?color:'#475279',radius*sin(a),radius*cos(a),-1.65,.74,.086,.1,0,0,-a)
 }
 const a=(m+.44)*2*PI/3+.09*sin(t);
 if(m<life)d('flare',color,radius*sin(a),radius*cos(a),-1.6,.66)
 }
 }
 // Individual props stay in boss coordinates through recoil and exit.
 switch(i){
 case 0:pair(s=>{plate(amber,s*1.66,-.44,1.29,.79,.24,.37);for(let j=0;j<4;j++)ball(gold,s*(1.39+j*.18),-.61,1.41,.071)});break;
 case 1:plate(black,2.42,-1.66,1.82,1.64,1.11,.66);pair(s=>ring(steel,2.42+s*.44,-.86,1.96,.44));ball(red,2.96,-1.38,2.27,.1);break;
 case 2:plate(white,-1.23,-1.43,1.67,.91,.62,.08);plate(red,-1.23,-1.28,1.73,.76,.13,.04);break;
 case 3:pair(s=>{ring(steel,s*2.57,1.82,0,.61);plate(teal,s*2.57,1.82,.1,1.13,.096,.13,s*t*7)});break;
 case 4:for(let j=0;j<8;j++){let a=t*.4+j*PI/4;plate(gold,3.15*sin(a),3.15*cos(a),0,.145,.78,.16,-a)}break;
 case 5:if(sin(t*2)>.93)d('flare',white,0,-1.88,2.28,2.13);break;
 case 6:d('ring',teal,0,0,0,2.77,2.77,.56,1.19,.21*t);break;
 case 7:plate(amber,2.31,-1.77,1.81,.83,1.21,.32);plate(white,2.31,-1.46,1.99,.67,.37,.03);break;
 case 8:link(black,[0,2.42,0],[0,4.48,0],.063);plate(gold,0,2.63,0,.58,.34,.44);break;
 case 9:plate(gold,1.91,1.66,1.61,.86,.78,.09,-.17);for(let j=0;j<3;j++)plate(ink,1.91,1.48+j*.143,1.68,.5,.038,.04);break
 }
 if([0,1,2,5,7].includes(i))saucerBase(d,t);
 if(recoil>.1)for(let j=0;j<10;j++)d('e',j%2?gold:white,3.14*sin(j*2.4),3*cos(j*2.4),1,.19*recoil);
}

// Sculpted roadside enemies. Keep the action symbols anchored above each pose.
function wild3(o,z,d,link){
 const {sin,cos,PI}=Math,t=runTime,s=sin(t*10+o.z),night='#15132f',cream='#fff1c5',mint='#31e5bd';
 const pair=fn=>{fn(-1);fn(1)};
 const ball=(c,x,y,z,w,h=w,l=w)=>d('s',c,x,y,z,w,h,l);
 const spike=(c,x,y,z,w,h,a=0)=>d('p',c,x,y,z,w,h,w,0,0,a);
 const gem=(x,y,z,w,c)=>{
 ball(night,x,y,z,w*1.25,w*1.35,w*.85);d('e',c,x,y,z+.042,w,w*1.08,w*.82);
 ball(night,x,y,z+w*.99,w*.29,w*.72,w*.18);d('e',white,x-w*.28,y+w*.34,z+w*1.11,w*.19)
 };
 if(o.skin==='moth'){
 let h=2.51+.09*s;
 for(let j=0;j<4;j++)ball(j%2?'#c93689':'#371842',0,h-.13*j,-.03*j,.25-.022*j,.21,.2);
 ball(night,0,h+.28,0,.37,.36,.31);
 pair(a=>{
 let az=.36+s*.42;
 d(a>0?'wingR':'wingL','#492061',a*.14,h,.02,1,1,1,0,0,a*az);
 d(a>0?'wingR':'wingL','#d33c95',a*.21,h+.03,.077,.82,.85,.77,0,0,a*az);
 let x=a*(.14+.84*cos(az)-.26*sin(az)),y=h+.84*sin(az)+.26*cos(az);
 for(let j=0;j<4;j++){
 let r=.48+.155*j,v=.42-.041*j;
 d('e',j%2?pink:gold,a*(.14+r*cos(az)-v*sin(az)),h+r*sin(az)+v*cos(az),.164,.041)
 }
 d('ring',gold,x,y,.223,.19,.21,.28);
 d('e',white,x-.032,y+.05,.27,.035);
 ball(night,x,y,.17,.17,.19,.055);ball('#ff9849',x,y,.216,.093,.126,.034);
 d('s','#9d42af',a*.64,h-.13+s*.15,0,.49,.18,.17,0,0,-a*.38);
 gem(.159*a,h+.32,.264,.124,'#ff184d');d('flare',pink,.16*a,h+.35,.38,.29);
 let bend=[a*(.21+.05*s),h+.78,.07];
 link(night,[.17*a,h+.49,0],bend,.036);link(night,bend,[.46*a,h+.81,0],.026);
 for(let j=0;j<2;j++)link('#381632',[a*.19,h-.11*j,.17],[a*(.43+.13*j),h-.23-.15*j,.23+.07*s],.049);
 d('e',pink,a*.46,h+.81,0,.064);
 d('l',white,.15*a,h+1.26,0,.55,.113,.075,0,0,a*.67)
 });
 d('l',pink,0,1.91,0,2.19,.067,.08);return
 }
 if(o.skin==='serpent'){
 for(let j=-5;j<=5;j++){
 let v=.29+.139*sin(j*1.1+t*6.3);
 ball(j%2?'#158782':'#00bd94',j*.19,v,0,.214,.241,.246);
 spike(gold,j*.19,v+.26,0,.079,.26)
 }
 pair(a=>{
 for(let j=0;j<3;j++)spike(j===1?'#ffc15b':'#079279',a*(.44+.063*j),.94-j*.13,.27,.125,.59,-a*(.97+j*.39))
 });
 ball('#116754',0,.69,.17,.39,.49,.41);ball(mint,0,.82,.39,.48,.32,.35);ball('#762141',0,.59,.51,.33,.126,.21);
 pair(a=>{gem(a*.248,.94,.615,.092,gold);spike(white,a*.214,.55,.71,.06,.24,PI);
 spike('#ff9b35',a*.39,1.06,.29,.099,.41,-a*.72);
 d('l',gold,a*.16,1.59,0,.53,.134,.05,0,0,-a*.78)});
 link(pink,[0,.55,.63],[.12*s,.48,.98],.04);return
 }
 if(o.skin==='eye'){
 let h=1.53+.15*s;
 ball('#40153f',0,h,0,.894,.9,.85);
 d('ring','#ff8041',0,h,.14,.972,.972,1);
 for(let j=0;j<10;j++){
 let a=j*.628+t*.7;
 spike(j%2?gold:'#e86344',sin(a)*1.07,h+cos(a)*1.07,.13,.128,.32,-a)
 }
 ball(white,0,h,.46,.83,.67,.51);let x=sin(t*3)*.18;
 for(let j=0;j<8;j++){
 let a=j*PI/4-t;
 d('l',mint,x+.49*sin(a),h+.49*cos(a),1.075,.042,.097,.03,0,0,-a)
 }
 gem(x,h,.879,.386,'#ee1e6f');d('ring',gold,x,h,1.07,.43,.45,.48);
 for(let j=-1;j<=1;j++){
 let last=[.38*j,h-.6,0];
 for(let q=1;q<=3;q++){let b=[.39*j+.137*sin(t*5+j+q),h-.6-.21*q,.18*q];link('#af3262',last,b,.091-.014*q);last=b}
 d('e',pink,...last,.068)
 }
 }else if(o.skin==='scarab'){
 ball('#0b2146',0,1.31,0,.73,.94,.6);
 for(let i=0;i<4;i++)d('c',gold,0,.78+i*.23,0,.661,.065,.54);
 pair(a=>{
 d('s','#16889b',a*.31,1.39,.41,.32,.81,.27,0,0,-a*.21);
 for(let j=0;j<5;j++)d('r',j%2?'#f6b52f':'#ff8227',a*(.85+.06*j),1.34+.216*j+.08*s,.08,.43,.144,.13,0,0,a*(.09*j+.2*s));
 for(let j=0;j<3;j++){
 let joint=[a*1.08,.69+j*.47,.18];link(gold,[a*.48,.71+j*.34,.1],joint,.063);link('#915020',joint,[a*.95,.22+j*.45,.37],.054)
 }
 for(let j=0;j<3;j++)d('l',mint,a*(.28+.045*j),1.72-.19*j,.688,.21,.046,.026,0,0,a*.44);
 gem(.17*a,2.23,.33,.09,pink)
 });
 ball(gold,0,2.15,0,.39,.39,.31);d('e',ice,0,1.54,.68,.11)
 }else{
 const green='#59d250';
 d('d','#24365c',0,1.51,0,.53,1.25,.39);
 d('b',cream,0,1.72,.367,.32,.65,.09);d('b','#ef214f',0,1.56,.47,.14,.67,.08,0,0,s*.17);
 ball('#28a851',0,2.41,0,.54,.515,.44);ball(green,0,2.26,.39,.53,.234,.361);
 ball('#481634',0,2.14,.44,.42,.098,.3);
 for(let j=-2;j<=2;j++)spike(cream,j*.14,2.127,.69-.022*j*j,.053,.124,PI);
 for(let j=-1;j<=1;j++)spike('#ff7430',j*.28,2.87,0,.116,.38-.09*Math.abs(j),-j*.31);
 pair(a=>{
 ball('#304672',a*.43,1.91,0,.217,.224,.25);
 d('c',cream,.69*a,1.43,.26-a*s*.24,.169,.106,.154);
 d('b',gold,a*.349,1.78,.34,.118,.16,.046);
 for(let j=0;j<3;j++)spike(cream,a*(.58+.109*j),1.29,.47-a*s*.28,.047,.151,PI);
 let foot=[.31*a,.16,a*s*.36],knee=[a*.34,.64,.25*a*s+.14];
 link('#151e39',[a*.22,1.12,0],knee,.187);link('#23304c',knee,foot,.15);ball(night,...foot,.21,.16,.29);
 let elbow=[a*.72,1.58,-a*s*.23],hand=[a*.69,1.39,.36-a*s*.28];
 link('#203557',[a*.39,1.97,0],elbow,.18);link('#34436a',elbow,hand,.146);ball(green,...hand,.18);
 d('b','#607bb0',a*.214,1.77,.386,.139,.62,.08,0,0,-a*.34);
 gem(a*.256,2.53,.39,.147,gold);ball(night,a*.194,2.34,.724,.035);
 d('b','#176d45',a*.28,2.683,.49,.39,.08,.09,0,0,a*.35)
 });
 link(pink,[0,2.13,.63],[s*.078,2.04,.94],.034)
 }
 pair(a=>d('l',pink,0,3.43,0,.97,.151,.068,0,0,a*.785));
 if(z<runSpeed()*1.5)d('glass',pink,0,.052,1.46,1.87,.022,2.85)
}
function wingMeshes(T,batch){
 for(let a of [-1,1]){
 let outline=new T.Shape();outline.moveTo(0,0);
 outline.bezierCurveTo(.3*a,.49,.81*a,.82,1.33*a,.77);
 outline.bezierCurveTo(1.26*a,.55,1.26*a,.17,1.03*a,-.13);
 outline.quadraticCurveTo(.82*a,.04,.74*a,-.24);
 outline.lineTo(.39*a,-.16);outline.closePath();
 batch(a===1?'wingR':'wingL',new T.ExtrudeGeometry(outline,{depth:.054,curveSegments:6,bevelThickness:.016,bevelSize:.019,bevelSegments:1}),48)
 }
}
