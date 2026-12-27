'use strict';
const canvas=document.querySelector('canvas'),g=canvas.getContext('2d',{alpha:true});
let W,H,X,Y,F;
function resize(){
 H=Math.max(360,Math.round(216*innerHeight/innerWidth));W=Math.round(innerWidth*H/innerHeight);X=W>>1;Y=Math.round(H*.39);F=Math.round(H*.81);
 canvas.width=W;canvas.height=H;g.imageSmoothingEnabled=false
}
resize();onresize=resize;
const ink='#100c29',gold='#ffcf40',ice='#50ffec',white='#fff8ed',pink='#ff467c';
function box(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function poly(c,...p){g.fillStyle=c;g.beginPath();for(let i=0;i<p.length;i+=2)g.lineTo(Math.round(p[i]),Math.round(p[i+1]));g.closePath();g.fill()}
function oval(x,y,w,h,c){for(let i=-Math.floor(h);i<=h;i++){let r=Math.round(w*Math.sqrt(1-i*i/h/h));box(x-r,y+i,2*r+1,1,c)}}
const glyph={};
'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!?-.:+/<>'.split('').forEach((k,i)=>glyph[k]=
'ehhvh uhuhu fgggf uhhhu vgugv vgugg fgnhf hhvhh e444e 722ic hksih ggggv hrllh hpljh ehhhe uhugg ehhlf uhuih fge1u v4444 hhhhe hhha4 hhllh ha4ah ha444 v248v ehlhe 4c44e e1egv u1e1u 26av2 vgu1u eguhe v1248 ehehe ehf1e 44404 e1202 00v00 00004 04040 04v40 1248g 24842 84248'.split(' ')[i]);
function label(s,x,y,n=1,c=white,align=0,slant=0){
 s=String(s).toUpperCase();let w=(6*s.length-1)*n;x-=align===0?w/2:align===1?w:0;
 for(let k of s){let a=glyph[k];if(a)for(let j=0;j<5;j++)for(let b=0;b<5;b++)if(parseInt(a[j],32)&16>>b)box(x+b*n+(4-j)*slant,y+j*n,n,n,Array.isArray(c)?c[j]:c);x+=6*n}
}
function logo(s,y,n,cols){
 for(let j=n;j>=0;j--)for(let [a,b] of [[-2,0],[2,0],[0,2],[0,-2],[0,0]])label(s,X+a-2,y+j+b,n,ink,0,1);
 label(s,X-2,y+2,n,'#ad365c',0,1);label(s,X-2,y,n,cols,0,1)
}
const areas=[
 ['AREA 51','#211249','#8e3795','#ff7363','#ffcc64','#b74d75','#612968','#32194e','#271c4e','#534477',ice],
 ['ICE WALL','#061747','#145c92','#28dcca','#dffff9','#6595d7','#37539d','#142d67','#162e56','#3975a1','#a6ffff'],
 ['MARS SET','#340e36','#b82d53','#ff7935','#ffeb91','#d14736','#8a223a','#471535','#422038','#884348','#ffba48'],
 ['MOON BASE','#0c0a36','#37226f','#b460ec','#ff95ce','#7642b1','#452e8f','#1e1445','#231649','#533c83','#ff72d8'],
 ['DOME ZERO','#041933','#0c675f','#4adc8e','#fff698','#319484','#15616a','#073348','#142b42','#346159','#bcff56']
];
let pal=areas[0],clock=0,dist=0,pan=0;
function rand(i){let v=Math.sin(i*153.21+7)*93312;return v-Math.floor(v)}
function mod(a,b){return (a%b+b)%b}
function scenery(){
 let [,a,b,c,d,e,f,h,r]=pal,grad=g.createLinearGradient(0,0,0,Y);
 [a,b,c,d].forEach((v,i)=>grad.addColorStop([0,.55,.88,1][i],v));box(0,0,W,Y+1,grad);
 for(let i=0;i<W/4;i++){let x=mod(rand(i)*W+pan,W),y=rand(i+400)*Y*.68;box(x,y,1,1,i%3?white:'#f995fb');if(i%13===0&&Math.sin(clock*2+i)>0){box(x-1,y,3,1,white);box(x,y-1,1,3,white)}}
 let sx=X-W*.26+Math.sin(pan*.006)*W*.083;
 let halo=g.createRadialGradient(sx,Y-34,4,sx,Y-34,68);
 halo.addColorStop(0,d+'99');halo.addColorStop(1,d+'00');box(0,0,W,Y,halo);
 skyline(sx);pixelSky51();
 for(let i=0;i<24;i++){let x=mod(rand(i+30)*W+clock*2+pan,W),y=Y-10-rand(i)*57;box(x,y,rand(i)*43+5,2,'#ffc39a66');box(x+7,y-2,13,2,'#ffe5ab55')}
 let night=g.createLinearGradient(0,Y,0,H);night.addColorStop(0,pal[7]);night.addColorStop(.47,'#191540');night.addColorStop(1,'#090b21');box(0,Y,W,H,night);
 for(let i=0;i<13;i++){
 let x=mod(rand(i+744)*W+pan*3,W),y=Y+mod(rand(i+10)*(H-Y)+dist*.59,H-Y);
 box(x-2,y,5,1,'#b4cfff');box(x,y-2,1,5,white)
 }
 for(let i=0;i<155;i++)box(mod(rand(i)*W+pan*3,W),Y+mod(rand(i+5)*(H-Y)+dist*.6,H-Y),1,1,i%2?b:'#baa6f8');
 for(let k=0;k<3;k++){
 let step=[56,79,48][k],off=pan*(k+1);
 for(let i=Math.floor(-off/step)-1;i<(W-off)/step+1;i++){
 let x=i*step+off,y=Y+7*k,t=8+rand(i+13*k)*[32,44,21][k],v=[e,f,h][k];
 poly(v,x-step,y+2,x-step*.37,y-t*.72,x-6,y-t*.82,x+2,y-t,x+step,y+2);
 poly(k===1?e:k===2?f:c,x-step*.37,y-t*.72,x-6,y-t*.82,x+2,y-t,x-2,y-t*.52,x-8,y-t*.66,x-15,y-t*.38);
 if(k===2){box(x,y-3,step,8,h);if(i%3===0){box(x,y-t-10,3,t+10,h);box(x-6,y-t-5,15,2,h);box(x+1,y-t-11,2,2,pink)}}
 }}
 coast();
 // Distinct silhouettes along the rim
 if(pal===areas[1]){
 for(let i=0;i<W+80;i+=29){
 let x=mod(i+pan*2,W+80)-40,t=15+rand(i)*52;
 poly('#98edff',x-18,Y+16,x+7,Y-t,x+16,Y+16);
 poly('#4989c7',x-4,Y+16,x+7,Y-t,x+16,Y+16);
 box(x-4,Y+14,19,3,white)
 }
 }else if(pal===areas[2]){
 for(let i=0;i<W+120;i+=106){
 let x=mod(i+pan*2,W+120)-60;
 box(x-2,Y-32,4,48,h);box(x-12,Y-36,24,13,ink);
 for(let j=-1;j<=1;j++)box(x+j*7-2,Y-33,5,6,gold);
 poly('#ffde7b44',x-10,Y-23,x+10,Y-23,x+36,Y+16,x-36,Y+16)
 }
 }else if(pal===areas[3]){
 for(let i=0;i<W+130;i+=124){
 let x=mod(i+pan*2,W+130)-65;
 oval(x,Y+6,32,28,ink);oval(x,Y+4,29,23,'#9072be');box(x-33,Y+2,66,14,h);
 for(let j=-2;j<=2;j++)box(x+10*j-2,Y+5,5,4,ice);
 box(x-1,Y-39,2,21,ink);box(x,Y-40,14,8,pink)
 }
 }else if(pal===areas[4]){
 for(let i=0;i<W+70;i+=38){
 let x=mod(i+pan*2,W+70)-35,t=20+rand(i)*48;
 box(x-12,Y-t,24,t+16,h);box(x,Y-t-11,2,11,ink);
 for(let j=0;j<t;j+=7)box(x-9,Y-t+4+j,12,2,rand(j+i)>.5?ice:f)
 }
 }
 if(zoneIndex()===5){
 for(let i=0;i<7;i++){
 let x=mod(i*78+pan,W);box(x,Y-30,4,46,'#734627');
 for(let j of [-1,1])poly('#16a379',x,Y-30,x+j*19,Y-35,x+j*22,Y-22)
 }
 }else if(zoneIndex()===6){
 for(let i=0;i<7;i++){let x=mod(i*103+pan,W);poly('#d58344',x-45,Y+16,x,Y-38,x+45,Y+16);poly('#784245',x,Y-38,x+45,Y+16,x+12,Y+16)}
 }else if(zoneIndex()===7){
 oval(X*.5,Y-55,23,23,gold);oval(X*.5,Y-55,21,21,ink)
 }
 // Flying saucer and tractor beam
 let x=X+W*.324+Math.cos(pan*.009)*18+Math.sin(clock*.7)*8,y=Y-(W<360?44:64)+Math.sin(clock*2)*3;
 if(pal===areas[0]||pal===areas[2])saucer(x,y);
 weather()
}
function saucer(x,y){
 let h=pal[7],bottom=y+65;
 poly('#64fff634',x-7,y+4,x+7,y+4,x+29,bottom,x-29,bottom);
 poly('#93fff82b',x-5,y+4,x+5,y+4,x+14,bottom,x-14,bottom);
 oval(x,y-3,12,10,ink);oval(x,y-3,10,8,'#268fb0');oval(x-2,y-5,7,5,ice);box(x-5,y-9,4,3,white);
 oval(x,y+2,24,7,ink);oval(x,y,21,4,'#9b83cf');box(x-17,y-2,34,2,'#ded5f9');box(x-21,y+1,43,4,h);
 for(let j=-2;j<=2;j++)box(x+j*8-1,y+2,3,2,j%2?gold:ice);
 box(x-7,y+7,15,2,ice);
 let cy=y+32+Math.sin(clock*3)*4;box(x-5,cy,10,5,white);box(x-2,cy,4,3,ink);box(x+4,cy-2,5,5,ink);box(x+6,cy+1,4,2,pink);for(let j of [-4,2])box(x+j,cy+5,2,3,ink)
}
const jacket=[
'..........kk......',
'.........kwk......',
'........kwwsk.....',
'.......kwslssk....',
'......kwwssllsk...',
'.....kwsswwlslk...',
'...kkwwsswssllkk..',
'..kwwwwsssssslllk.',
'..klllssssssllllk.',
'...kbbbbbbbbbbrk..',
'..kbrbrbrbbbrbbk..',
'..kbbbrbbbbrbbbk..',
'...kbbbbbbrbbbk...',
'....kbbbbbbbbk....',
'...krrrrrrrrrrk...',
'..krrddddddddrrk..',
'..kdkttttttttkdk..',
'..krktggggggtkrk..',
'..krktggwwggtkrk..',
'..kdktgwiiwgtkdk..',
'..krktwwkkwwtkrk..',
'..krktgwiiwgtkrk..',
'..kdktggwwggtkdk..',
'..krkttttttttkrk..',
'..kdkggggggggkdk..',
'...kkkkkkkkkkkk...'];
const paint={k:ink,w:white,s:'#bddeff',l:'#7184b2',b:'#492034',r:'#f24936',d:'#971c37',t:'#f7a732',g:'#995128',i:ice};
function runner(x,y,scale,duck,jump,phase){
 g.save();g.translate(Math.round(x),Math.round(y));g.scale(scale,scale);
 if(['den','home','gear'].includes(mode))phase=ledger.motionReduced?0:clock*(1.4+ledger.cast*.25);
 let stride=jump?.85:Math.sin(phase),bob=jump?0:Math.round(Math.abs(stride)*2);

 if(mode==='run'&&enhanced51()&&!ledger.motionReduced){
 const spring=Math.max(0,1-(runTime-land43)/.19);g.scale(1+.09*spring,1-.14*spring);
 g.rotate(Math.sin(phase)*.036*(1-duck))
 }
 g.rotate((wallTime?wallSide*.55*Math.sin(Math.PI*wallTime/1.1):0)+lean*.14+(lane-pos)*.13);
 if(!['den','gear','home','help'].includes(mode)){
 rearRunner(ledger.cast,phase,jump,duck);g.restore();return
 }
 g.translate(0,-35+bob);haloPixel57(-15);
 castSprite(ledger.cast,stride);
 if(uniform)for(let t of [-1,1]){
 let x=t*(ledger.cast===6?12:8);
 oval(x,17,3,2,paint.d);box(x-2,15,5,2,paint.r);box(x-1,16,2,1,paint.i)
 }
 if(ledger.hat){g.translate(0,-5);pixelHat()}
 if(rush)box(-6,24,13,1,ice);
 g.restore()
}
// Rear view. The soles stay planted while the hips drop and the knees fold.
function rearRunner(i,phase,jump,pose){
 const d=pose*pose*(3-2*pose),step=Math.sin(phase)*(1-d)*(jump?.25:1);
 const coat=[paint.r,'#ae345a','#233759',white,'#429947','#8949c5','#aa4e24','#59369c','#153064','#226ec5'][i];
 const trim=uniform?paint.i:cast[i][3],fur=i===6,bird=i===8;
 const skin=fur?'#ffab5c':bird?'#5c79a6':i===4?'#8bd941':i===5?'#81ffbb':i===3?'#8595ad':'#ee995f';
 const ball=(x,y,w,h,c)=>{oval(x,y,w+1,h+1,ink);oval(x,y,w,h,c)};
 const patch=(x,y,w,h,c)=>{box(x-1,y-1,w+2,h+2,ink);box(x,y,w,h,c)};
 const hip=-11+6*d+Math.abs(step)*1.5,shoulder=hip-10+5*d,head=shoulder-8+4*d;
 const limb=(x,y,u,v,r,c)=>{
 for(let k=1;k>=0;k--)for(let j=0;j<=6;j++)oval(x+(u-x)*j/6,y+(v-y)*j/6,r+k,r+k,k?ink:c)
 };
 if(d>.35)for(let j=0;j<6;j++){
 const q=mod(runTime*4+j*.37,1);
 box((j%2?1:-1)*(8+q*8),q*8-2,2,1+j%3,j%3?gold:white)
 }
 for(let t of [-1,1]){
 const s=step*t,kx=t*(5+7*d),ky=hip+3-5*d-3*Math.max(0,s);
 const fx=t*(4+6*d)-d*3,fy=-2-5*Math.max(0,s)-(jump?3:0)-d*(t===1?6:0);
 limb(t*3,hip,kx,ky,3,fur?coat:'#365989');limb(kx,ky,fx,fy,2,fur?coat:'#233354');
 ball(fx,fy,fur?5:3,2,bird?gold:fur?'#673429':'#382944');
 box(fx-3,fy+1,7,1,trim);box(fx-2,fy-1,4,1,white)
 }
 if(i===4)poly('#7ac939',-3,hip-2,-15,hip+3,-19,hip+Math.sin(phase)*3,-11,hip+6,2,hip);
 ball(0,(hip+shoulder)/2,fur?10:7,Math.round(7-d*3),coat);
 for(let t of [-1,1]){
 const lift=gesture57(i,t),elbow=t*((fur?13:9)+d*3+(jump?2:0)+3*lift),ey=shoulder+4+t*step*4-8*lift;
 const hx=elbow+t*4*d,hy=ey+4-2*d-t*2*d-9*lift;
 limb(t*5,shoulder,elbow,ey,fur?3:2,coat);limb(elbow,ey,hx,hy,2,uniform?paint.d:coat);
 if(enhanced51()){box(elbow-2,ey-2,4,2,trim);box(elbow-2,ey,2,3,'#ffffff80')}
 ball(hx,hy,2,2,skin);box(hx-2,hy-3,5,1,trim)
 }
 if(bird){
 for(let j=0;j<3;j++){
 let x=Math.round(step*j+d*(j-1)*8),y=hip-9*j+5*d*j;
 ball(x,y,7,6,'#1b3460');oval(x-2,y-3,3,1,'#44669a');
 box(x-6,y+2,13,2,[pink,ice,gold][j]);box(x-2,y+4,5,1,white)
 }
 }else{
 const hair=fur?'#8b371f':i===7?'#ede8fc':i===3?'#dae7fd':i===9?'#248df7':i===4||i===5?skin:'#50263a';
 ball(0,head,fur||i===3||i===9?10:8,7,hair);
 if([0,1,2,7].includes(i)){
 for(let j=-2;j<=2;j++)oval(j*3,head+3-Math.abs(j),2,3,i===7?'#a6b9ed':'#76382e');
 for(let t of [-1,1])ball(t*8,head+1,i===1?2:1,i===1?4:2,i===1?gold:skin)
 }else if(fur){
 for(let j=-2;j<=2;j++)poly('#d77631',j*3-3,head,j*3,head+6,j*3+3,head-2)
 }else if(i===3){
 box(-8,head+2,17,2,'#7d96c5');box(-6,head-4,5,2,white);
 for(let t of [-1,1])patch(t*9-1,head-1,3,4,trim)
 }else if(i===4){
 for(let j=-1;j<=1;j++)poly('#ff9230',j*4-2,head-4,j*4,head-11,j*4+2,head-4)
 }else if(i===5){
 for(let t of [-1,1]){box(t*5,head-10,1,6,ink);oval(t*5,head-10,2,2,gold)}
 oval(-3,head-3,3,1,white)
 }else if(i===9){
 poly('#73d655',-7,head,-4,head-5,1,head-3,-2,head+4);
 box(3,head+1,4,3,'#73d655');box(-10,head,21,1,gold)
 }
 const y=hip-6+2*d;
 if(i===3){for(let t of [-1,1]){patch(t*3-2,y-5,5,10,white);box(t*3-2,y,5,2,'#ff7633')}}
 else if(i===7){ball(0,y,5,5,gold);oval(0,y,4,4,ink);box(0,y-3,1,4,white);box(0,y,3,1,ice)}
 else if(fur){for(let j=-2;j<=2;j++)poly('#d87230',j*3-3,y-3,j*3,y+4,j*3+2,y-4)}
 else{
 patch(-5,y-4,11,9,i===1?ink:i===5?'#e96743':'#89442a');
 if(i===1)for(let j=-2;j<=2;j++)box(j*2,y+2,1,-3-2*Math.sin(phase+j),j%2?pink:gold);
 else if(i===2||i===4){box(-4,y-3,9,5,white);box(-3,y-2,7,1,pink);box(-3,y,5,1,ink)}
 else{box(-4,y-3,9,2,'#e1a450');oval(0,y+1,3,2,ink);box(-1,y,3,2,ice)}
 }
 if(enhanced51()&&!fur){
 for(const s of [-1,1]){
 box(s*6-1,y-2,3,6,ink);box(s*6-1,y-1,3,3,trim);box(s*6-1,y-1,2,1,white)
 }
 }
 if(i===0){
 box(-7,shoulder-2,15,3,'#ed3433');
 for(let t of [-1,1]){
 box(4*t,y-3,1,7,'#492032');box(4*t,y+1,1,2,gold)
 }
 box(-2,y,5,2,white);box(Math.round(Math.sin(phase*.27)),y,1,2,ink);
 for(let n=0;n<5;n++)box(-4+2*n,y+4,1,1,rush?gold:charge>=4*(n+1)?ice:ink);
 for(let j=0;j<12;j++)box(-7-j,shoulder-2+j*.32+Math.sin(phase-j*.5)*2,2,3,j===9?gold:'#f53732');
 if(!ledger.hat){poly('#b5d9fa',-10,head-3,1,head-13,9,head-3);poly(white,-7,head-3,1,head-13,-2,head-3);poly('#6683bd',1,head-13,4,head-4,9,head-4);
 box(-10,head-4,20,2,'#577fb2');box(-9,head-4,15,1,white);
 if(Math.sin(clock*4)>.78){box(-5,head-10,1,5,white);box(-7,head-8,5,1,white)}}
 }
 }
 facePixel57(hip-5+3*d);haloPixel57(head-17);
 if(ledger.hat){g.save();if(!ledger.motionReduced)g.rotate(.045*Math.sin(phase*1.5));g.translate(0,Math.round(2*d));g.translate(bird?Math.round(step*2+8*d):0,Math.round((bird?hip-18+10*d:head)-11));pixelHat(true);g.restore()}
}
function castSprite(i,s){
 const k='#100f25',w='#fff6df',fur='#994323',tan='#ffb56a',mint='#52f8b2',blue='#245596',orange='#ff8226',dark='#482132';
 let c=cast[i][3],coat=[ paint.r,'#922849','#203356',w,'#309857','#6042ac',fur,'#6530ab',k,blue][i];
 const pair=f=>{for(let t of [-1,1])f(t,Math.round(t*s*3))};
 function ball(x,y,a,b,color){oval(x,y,a+1,b+1,k);oval(x,y,a,b,color)}
 function patch(x,y,a,b,color){box(x-1,y-1,a+2,b+2,k);box(x,y,a,b,color)}
 pair((t,v)=>{
 let x=t*(i===6?6:4),y=31+Math.min(0,v);
 patch(x-2,y-6,5,8,i===6?fur:i===8?orange:coat);
 if(i===6){ball(x+t,y+1,5,3,dark);for(let j=-1;j<=2;j++)oval(x+j*t*2,y,1,1,tan)}
 else{patch(x-3,y,7,4,i===8?orange:i===3?w:k);box(x-3,y+3,7,1,i===8?gold:uniform?paint.r:c)}
 });
 if(i===8){
 for(let j=0;j<3;j++){let x=Math.round(s*(1-j)),y=25-j*11;
 ball(x,y,7,6,'#18305a');oval(x,y+1,5,5,w);
 pair(t=>{oval(x+2*t,y-1,1,2,k);oval(x+7*t,y+2,2,3,'#243966')});
 poly(orange,x-3,y,x+3,y,x,y+3);
 if(j)for(let t of [-1,1])box(x+t*4-2,y+5,4,2,gold)
 }return
 }
 if(i===4)poly('#48bb55',-4,21,-18,29,-11,30,2,26);
 if(i===7)poly('#7623bc',-6,14,-16,31,0,26,10,30,6,14);
 ball(0,20,i===6?11:7,8,coat);
 pair((t,v)=>{
 let x=t*(i===6?12:9);v+=gesture57(i,t)*12;
 ball(x,20-v,i===6?4:2,i===6?7:5,coat);
 ball(x,25-v,i===6?3:2,2,i===6?tan:i===4?c:i===5?mint:i===3?w:tan);
 if(i===6)for(let j=0;j<3;j++)poly(j%2?fur:'#d87332',t*8,12+j*4,t*17,18+j*4,t*10,17+j*4);
 else box(x-2,21-v,5,2,uniform?paint.r:c)
 });
 if(i===6){
 oval(0,20,6,6,'#ce7138');
 for(let t of [-1,1])poly('#ffad50',0,21,t*6,17,t*4,21,0,24);
 ball(0,8,9,9,fur);
 for(let j=-1;j<=1;j++)poly('#d97738',j*4-3,3,j*4+1,-4+Math.abs(j)*2,j*4+3,3);
 pair(t=>{oval(t*4,7,3,3,dark);box(t*4-1,7,3,2,gold);box(t*3,7,1,2,k);poly(k,0,6,t*8,2,t*6,6,0,8)});
 ball(0,12,5,3,tan);oval(0,10,3,1,k);box(-3,13,7,1,dark);return
 }
 box(-6,25,13,2,k);box(-1,25,3,2,gold);
 if(i===9){
 ball(0,10,11,11,'#1662bd');oval(-1,9,9,9,'#33baff');
 for(let j of [-5,0,5])box(-8,j+10,17,1,'#86edff');
 poly('#27a854',-10,6,-6,2,-1,4,-5,9,-3,11,-6,15,-8,9);
 poly('#198951',1,6,6,3,10,9,5,10,2,17,0,12);
 box(-12,11,25,1,gold);box(-4,3,4,1,w);return
 }
 if(i===3){
 ball(0,7,10,10,w);ball(0,7,8,6,'#193064');oval(0,9,7,3,'#397abe');
 box(-5,3,6,2,w);box(-6,5,2,2,ice);patch(-4,19,9,5,blue);box(-3,20,3,2,orange);box(1,20,2,2,ice);
 pair(t=>patch(t*10-1,6,3,5,orange));return
 }
 if(i===5){
 ball(0,6,10,8,mint);oval(0,11,6,5,mint);
 pair(t=>{oval(t*5,7,3,4,k);box(t*5-1,5,2,2,w)});
 box(-1,13,3,1,k);patch(-5,18,11,5,gold);oval(0,21,3,3,k);oval(0,21,1,1,ice);return
 }
 if(i===4){
 for(let j=0;j<4;j++)poly(orange,-9+j*4,5,-7+j*4,-4,-4+j*4,5);
 ball(0,8,9,7,'#54bf39');pair(t=>{ball(t*5,5,3,3,gold);box(t*5,3,1,5,k)});
 ball(0,12,7,3,'#a6e848');pair(t=>box(t*3,11,2,1,k));box(-5,14,11,1,k);patch(-3,19,7,5,w);box(-2,20,3,2,blue);box(2,20,1,3,pink);return
 }
 ball(0,8,7,7,tan);oval(0,3,7,3,i===7?w:dark);
 pair(t=>{box(t*3-1,7,2,3,k);box(t*3-1,7,1,1,w)});
 if(i===0||i===2){box(-8,6,17,2,k);pair(t=>{oval(t*4,8,3,2,k);box(t*4-1,7,2,1,ice)})}
 if(!i){
 for(let t of [-1,1]){
 oval(t*4,8,4,3,gold);oval(t*4,8,3,3,k);box(t*4-1,7,2,1,ice);box(t*4,6,1,1,white);
 box(t*4-1,18,2,7,k);box(t*4-1,21,2,2,gold)
 }
 box(-1,19,1,6,gold);oval(0,12,4,1,dark);box(-7,15,15,3,'#ef2836');poly('#ef2836',-6,15,-17,18,-18,22,-5,17);
 if(!ledger.hat){poly('#b4dafe',-9,5,1,-5,9,5);poly(w,-6,4,1,-5,-1,4);box(-9,4,19,2,ice)}}
 if(i===1){oval(0,13,6,3,dark);box(-2,12,5,1,w);pair(t=>patch(t*8-1,4,3,8,gold));box(-8,0,17,2,k);patch(3,14,5,8,'#566883');for(let j=0;j<3;j++)box(4,15+j*2,3,1,w);box(5,22,1,4,k)}
 if(i===2){patch(-2,12,5,2,gold);box(3,12,5,1,ice);poly(w,-5,16,5,16,0,24);box(-1,17,3,5,pink);patch(3,19,7,6,w);box(4,21,5,1,pink)}
 if(i===7){pair(t=>ball(t*4,7,3,3,ice));ball(0,20,5,5,gold);oval(0,20,4,4,k);box(0,17,1,4,w);box(0,20,3,1,w)}
}
function thing(o,z,mirror=1){
 if(o.k==='broadcast')return;
 if(o.k==='gap'){breakSign(z);return}
 let [x,y,p]=section(z,mirror)(70*foeX(o,z),o.sky?58:o.k==='signal'?90*airborne():o.k==='coin'?Math.max(o.lift||0,90*airborne()):o.lift||0),k=o.k;
 if(z<-4||z>124)return;
 p*=entryScale(o,z);if(p<.001)return;
 g.save();g.translate(Math.round(x),Math.round(y));g.scale(p,p);
 if(z>0&&z<runSpeed()*1.35&&!o.passing)tells51(k);
 if(o.sky)box(-26,-3,52,3,ice);
 if(k==='seal'){g.drawImage(tokens44.seal,-25,-53,50,50);g.restore();return}
 if(['rail','portal','pulse','target'].includes(k)){marker2(o);g.restore();return}
 if(!o.lift&&!o.passing)oval(0,0,28,4,'#10091e99');
 if(k==='coin'||k in powerColors||k==='signal'){
 let c=powerColors[k]|| (k==='coin'?gold:'#afff70');
 oval(0,-19,k==='coin'?15:24,k==='coin'?16:25,c+'24');box(-13,-26,2,6,white);box(-15,-24,6,2,white)
 }
 if(o.k==='signal'){oval(0,-27,20,20,'#aaff68');oval(0,-27,16,16,ink);for(let i=-1;i<=1;i++)box(i*6-1,-37+5*Math.abs(i),3,20-10*Math.abs(i),white);g.restore();return}
 if(k==='gadget'){g.drawImage(emblems['kit'+o.tech],-23,-51,46,46);g.restore();return}
 if(o.kind53){encounterPixel53(o,z);g.restore();return}
 if(o.terrain){
 if(k==='duck'){
 for(let j of [-1,1]){box(j*29-2,-82,5,82,ink);box(j*29-1,-70,3,17,pink)}
 box(-30,-63,60,9,pink);box(-30,-59,60,2,white);
 poly(white,-9,-80,0,-74,9,-80,0,-68)
 }else{
 box(-30,-8,60,8,ink);
 for(let i=-3;i<=3;i++)poly(o.terrain==='frost'?ice:'#ff6c2a',i*8-5,-6,i*8,-24-4*Math.sin(clock*8+i),i*8+5,-6);
 poly(gold,-9,-33,0,-44,9,-33,0,-38)
 }
 g.restore();return
 }
 if(k==='duck')g.translate(0,-24);
 if(impostor52(o)){misfitPixel52(o);g.restore();return}
 if(o.skin){enemy2(o);g.restore();return}
 if(k==='file'){
 let j=Math.sin(clock*5)*3;
 box(-12,-38+j,24,30,ink);box(-10,-36+j,20,26,white);box(-7,-33+j,14,4,pink);for(let i=0;i<3;i++)box(-7,-26+j+i*5,14-i*2,2,ink)
 }else if(k==='coin'){
 let w=3+Math.abs(Math.cos(clock*5+o.z))*7;
 oval(0,-17,w+2,12,ink);oval(0,-17,w,10,'#ff850d');oval(0,-19,w,9,route>0?'#ff7bd6':gold);oval(0,-19,w-3,7,'#dc6511');box(-2,-24,4,10,gold);box(-6,-26,7,2,white)
 }else if(k==='jump'){
 box(-30,-27,60,27,ink);box(-28,-25,56,21,'#d42c43');box(-28,-24,56,3,'#ff9c49');
 for(let i=-27;i<20;i+=13)poly(white,i,-7,i+6,-7,i+12,-19,i+6,-19);
 box(-10,-39,20,19,ink);poly(gold,-8,-28,0,-36,8,-28,4,-28,4,-23,-4,-23,-4,-28)
 }else if(k==='duck'){
 for(let t of [-31,27]){box(t,-74,5,98,ink);box(t+1,-72,2,93,pink)}
 box(-34,-75,68,33,ink);box(-32,-73,64,28,'#982173');box(-32,-49,64,4,pink);box(-30,-44,60,2,white);box(-30,-42,60,6,'#ff267455');
 for(let i of [-20,0,20])poly(white,i-8,-66,i,-59,i+8,-66,i+8,-59,i,-52,i-8,-59)
 }else if(k==='block'){
 box(-27,-68,54,68,ink);box(-24,-65,48,61,'#485277');box(-22,-61,44,53,'#222141');
 for(let i=0;i<5;i++)box(-20,-58+10*i,40,3,'#414068');
 oval(0,-34,16,16,ink);for(let i=-4;i<=4;i++){box(2*i-2,2*i-36,5,5,pink);box(2*i-2,-2*i-36,5,5,pink)}
 box(-13,-70,26,4,pink);box(-6,-72,12,2,white);box(-21,-6,42,3,'#8891ae')
 }else{
 let c=powerColors[k],y=-31+Math.round(Math.sin(runTime*4+o.z)*3);
 oval(0,-3,19,4,c);oval(0,-3,13,3,ink);oval(0,-3,9,2,c);
 g.drawImage(emblems[k],-21,y-21,42,42);
 let dx=Math.round(Math.cos(runTime*4)*18),dy=Math.round(Math.sin(runTime*4)*18);
 box(dx-4,y+dy-1,9,2,white);box(dx-1,y+dy-4,2,9,white)
 }
 g.restore()
}