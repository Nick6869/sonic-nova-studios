'use strict';
// One reproducible matte per sky, rendered off the animation path.
function paintHorizon(c,w,h,id,k,rnd,glow,oval,grad,noise){
 const {sin,cos,PI,min,max,abs,pow}=Math,tau=2*PI;
 const urban=[4,8,11,12,16,19,21,22,23,24,26,27,29].includes(id),
 icefield=[1,18,25].includes(id),space=[3,7,17,19,24].includes(id),
 ocean=[5,10].includes(id),sand=[0,2,6,14,15].includes(id);
 const hue=k[3],u=min(h,w*1.3),x=w*(id%3===2?.72:.218),y=.203*h,r=u*(space?.125:.078);
 const path=(color,...points)=>{c.beginPath();for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);c.closePath();c.fillStyle=color;c.fill()};
 const stroke=(color,width,...p)=>{c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.strokeStyle=color;c.lineWidth=width;c.stroke()};
 const rect=(x,y,a,b,color)=>{c.fillStyle=color;c.fillRect(x,y,a,b)};
 glow(x,y,4*r,hue,.42);
 if(icefield||id===9||id===16){
 for(let j=0;j<2;j++)for(let i=0;i<w;i+=2){
 let z=i/w,v=h*(.144+j*.042+.021*sin(13*z+j)+.026*cos(8*z-2*j)),a=.11*h*(.9+.26*sin(33*z)+.1*rnd());
 rect(i,v-a,2,a,grad(v-a,v,['#77eeff00','#735eff22',j?'#53ffbf90':'#3dd6ff88','#e2ffff00']))
 }}
 if(id!==10){
 c.save();c.translate(x,y);c.rotate(-.27);
 if(space||id===2){
 c.strokeStyle=hue+'91';c.lineWidth=.106*r;c.beginPath();c.ellipse(0,0,1.82*r,.28*r,0,0,tau);c.stroke();
 }
 c.save();c.beginPath();c.arc(0,0,r,0,tau);c.clip();
 let orb=c.createRadialGradient(-.42*r,-.52*r,.05*r,0,0,r);
 [0,.46,.89,1].forEach((v,i)=>orb.addColorStop(v,(space?['#fff3cb',hue,k[1],k[0]]:['#ffffff','#fffacc',hue,'#ffcf86'])[i]));
 rect(-r,-r,2*r,2*r,orb);
 if(space||icefield){
 for(let i=0;i<65;i++){
 let a=rnd()*tau,b=rnd()*r,s=r*(.02+.14*rnd()**3);
 oval(cos(a)*b,sin(a)*b,s,s*.7,'#332c6326');oval(cos(a)*b,sin(a)*b+s*.56,s*.64,s*.13,'#ffffff38')
 }
 if(space)oval(.54*r,.6*r,r*1.16,r*.99,k[0]+'82')
 }
 if(id===7)oval(0,0,r*.945,r*.945,'#180936');
 c.restore();
 if(space||id===2){
 for(let i=0;i<5;i++){c.strokeStyle=i===2?'#fff3cdbb':hue+'88';c.lineWidth=r*(i===2?.065:.014);c.beginPath();c.ellipse(0,0,(1.64+i*.095)*r,(.25+i*.017)*r,0,0,PI);c.stroke()}
 }
 c.restore();
 glow(x-r*.56,y-r*.59,.8*r,'#fffde4',.44)
 }
 if(!space&&!urban){
 for(let j=-4;j<=4;j++)path('#fffbc216',x,y,x+h*j*.14,.38*h,x+h*(j+.48)*.14,.38*h)
 }
 // Cache a backlit cloud field. Sample cloud thickness towards the sun for silver linings.
 const W=480,H=125,bank=document.createElement('canvas');
 bank.width=W;bank.height=H;
 const brush=bank.getContext('2d'),img=brush.createImageData(W,H),rgba=img.data;
 const density=new Float32Array(W*H),clamp=v=>min(1,max(0,v));
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){
 let a=i/W*w/h*6,b=j/H*3,thick=0;
 for(let f=1;f<=32;f*=2)thick+=noise(a*f+id,b*f+41)/f;
 density[i+j*W]=thick-.94-.48*abs(j/H-.63)
 }
 for(let n=0;n<density.length;n++){
 let i=n%W,j=n/W|0,depth=density[n],side=i/W<x/w?1:-1;
 const edge=density[n-3*W+side*2]||0;
 const volume=density[n-8*W+side*5]||0;
 let delta=depth-edge,hot=clamp(.54+delta*3.1-depth*.84+.8*(depth-volume));
 let sun=clamp(1-Math.hypot(i/W*w-x,j/H*h*.32-y)/(.3*h));
 rgba[4*n]=97+165*hot+sun*62;rgba[4*n+1]=106+139*hot+sun*35;
 rgba[4*n+2]=167+78*hot-sun*57;rgba[4*n+3]=clamp(depth*7)*clamp(j/H*6)*clamp((1-j/H)*8)*(space?76:id<3?99:199)
 }
 brush.putImageData(img,0,0);
 if(!space){c.save();c.globalAlpha=.24;c.drawImage(bank,-w*.16,h*.038,w*1.4,h*.21);c.restore()}
 c.drawImage(bank,0,0,w,h*.32);
 glow(x,y,r*1.65,'#ffdb8b',space?.1:.29);
 if(id===10||id===23){
 for(let j=0;j<28;j++){
 let a=rnd()*w;path('#90faff12',a,0,a+u*.03,0,a-u*.13,h*.36,a-u*.21,h*.36)
 }
 for(let j=0;j<55;j++)oval(w*rnd(),h*rnd()*.32,u*.0018,u*.0026,'#cdffff76')
 }
 // Far skyline details are baked with the sky, outside the frame loop.
 if(sand&&id!==2){
 for(let i=0;i<4;i++){
 const a=w*[.04,.37,.69,.94][i],b=h*(.236+.017*sin(i*11+id)),s=u*(.019+.008*cos(i*7));
 const face=grad(b,h*.31,[k[4]+'ac',k[2]+'20']);
 path(face,a-2*s,h*.31,a-.8*s,b+s,a-.64*s,b,a+.46*s,b,a+s,b+s*1.6,a+2*s,h*.31);
 path('#ffce854f',a-.64*s,b,a-.39*s,b,a-.61*s,b+s*1.7,a-1.56*s,h*.31,a-.8*s,b+s);
 for(let j=0;j<4;j++)rect(a-.64*s-j*s*.05,b+j*s*.21,s*(1.1+.1*j),s*.047,j?'#46163444':'#ffdc99b0');
 if(id===0){
 const top=b-s*1.5;
 stroke(k[7]+'af',max(1,s*.05),a-s*.26,b,a,top,a+s*.26,b);
 for(let j=1;j<5;j++)stroke(k[7]+'ad',1,a-s*.05*j,top+j*s*.29,a+s*.05*j,top+j*s*.29);
 glow(a,top,s*.42,'#ff6759',.8);oval(a,top,s*.07,s*.07,'#ffffcf')
 }
 }
 }
 if(space||icefield){
 for(let i=0;i<3;i++){
 let a=w*(.46+i*.23),b=h*(.146+.035*sin(id+i*9)),s=u*(.025+.009*i);
 let trail=c.createLinearGradient(a,b,a+2*s,b-s);
 trail.addColorStop(0,'#ffffffde');trail.addColorStop(1,'#85cfff00');
 stroke(trail,max(1,u*.002),a,b,a+2*s,b-s);
 glow(a,b,s*.34,'#a5efff',.68)
 }
 }
 if(urban){
 for(let i=0;i<5;i++){
 const a=w*(.09+.205*i),b=h*(.29+.02*cos(i)),v=a+sin(i*4+id)*u*.23;
 path(grad(h*.12,b,['#fffcca00','#fff9ca48']),a,b,v-u*.067,h*.12,v+u*.067,h*.12)
 }
 }
 // Each ridge has a lit and a shaded side. Distant layers dissolve into sky.
 for(let layer=0;layer<3;layer++){
 let base=h*(.295+layer*.037),dark=[k[1],k[4],k[7]][layer],light=[k[2],k[1],k[4]][layer];
 c.save();c.globalAlpha=[.34,.67,.93][layer];rect(0,base,w,h*.41-base,dark);
 // Fractal ridgelines with strata that follow the slope.
 const amp=h*(urban?.074:icefield?.144:sand?.061:.114),seed=id*7+layer*13;
 let ridge=a=>{
 let p=a/u*6,v=.09;
 for(let f=1;f<=64;f*=2)v+=abs(noise(p*f,seed+f)-.5)*1.48/f;
 return base-amp*v
 };
 const shade=grad(base-amp,base,[light,dark,light]);
 c.beginPath();c.moveTo(0,base);
 for(let a=0;a<=w;a++)c.lineTo(a,ridge(a));
 c.lineTo(w,base);c.fillStyle=shade;c.fill();
 for(let a=0;a<w;){
 let step=4+rnd()*u*.019,b=ridge(a),side=a<x?1:-1,lit=(ridge(a+side*5)-b)/5,depth=base-b;
 let end=a+side*amp*.26;
 path(lit>.22?light+'52':dark+'3d',a,b,a+step,ridge(a+step),end+step,base,end,base);
 if((icefield||id===13)&&depth>amp*.59){
 let len=(depth-amp*.59)*(.26+noise(a*.077,seed));
 path(lit>0?'#fffaffda':'#abdaff80',a,b,a+step,ridge(a+step),a+side*len*.42,b+len)
 }
 a+=step
 }
 if(urban||id===0||id===10||id===28){
 for(let a=0;a<w;){
 let wid=u*(.009+rnd()*.035),ht=u*(.018+rnd()**2*(urban?.115:.067)),top=base-ht;
 rect(a,top,wid,ht+u*.03,dark);rect(a,top,wid*.23,ht,light+'84');
 if(ocean||id===28||id===22){oval(a+wid*.5,top,wid*.5,wid*.5,dark);rect(a-wid*.1,top,wid*1.2,u*.003,hue+'88')}
 if(rnd()<.32){rect(a+wid*.45,top-ht*.34,u*.0017,ht*.34,dark);oval(a+wid*.45,top-ht*.34,u*.002,u*.002,'#ff7e71')}
 for(let row=0;row<ht*.62;row+=u*.01)if(rnd()>.34)rect(a+wid*.32,top+row+u*.005,wid*.54,u*.0025,hue+'91');
 a+=wid*(.88+rnd()*.74)
 }}
 if(sand){
 for(let j=0;j<6;j++){
 let a=w*(j+rnd())/6,b=base-h*(.042+rnd()*.057),s=(base-b)*.51;
 if(id===6||id===15){path(dark,a-2*s,base,a,b,a+2*s,base);path(light,a-2*s,base,a,b,a-s*.5,base);path(hue,a-.19*s,b+.19*s,a,b,a+.19*s,b+.19*s)}
 else{path(dark,a-1.7*s,base,a-.58*s,b,a+s*.49,b,a+s*1.4,base);rect(a-.57*s,b,s,.06*s,hue)}
 }}
 c.restore();
 rect(0,base-h*.032,w,h*.064,grad(base-h*.032,base+h*.032,[k[2]+'00',k[2]+'48',dark+'00']))
 }
 // Backlit landmarks are painted once, keeping the racing line clear.
 c.save();
 for(let side of [-1,1]){
 const a=w*(.5+side*.347),base=h*.319,s=u*.029;
 if(urban){
 for(let j=-5;j<=5;j++){
 let x=a+j*s*.69,top=base-s*(1.6+rand(j+side*45+id)*3.25);
 rect(x,top,s*.69,base-top,grad(top,base,[k[7]+'db',k[4]+'33']));
 rect(x,top,s*.062,base-top,hue+'73');
 for(let m=1;top+m*s*.26<base;m++)
 for(let n=0;n<3;n++)if(rand(m*17+n+j*79)>.53)rect(x+s*(.13+n*.17),top+m*s*.26,s*.105,s*.08,m%3?'#88f5ffac':'#ffd89abb');
 if(j%4===0){stroke(k[7],1,x+.33*s,top,x+.33*s,top-s*.72);glow(x+.33*s,top-s*.72,s*.37,'#ff6164',.85)}
 }
 }else if(icefield){
 for(let j=-4;j<=4;j++){
 let x=a+j*s*.86,b=base-s*(1.35+rand(id+j*13)*3.25),q=x+s*.49;
 path('#388ccb99',x-s,base,x,b,q,b+s*.43,x+s,base);
 path('#d5ffffbe',x,b,q,b+s*.43,q,base,x-s*.37,base);
 stroke('#edffffce',max(1,s*.065),x-s,base,x,b,q,b+s*.43);
 }
 }else if(sand||ocean){
 const b=h*.28;
 for(let j=0;j<10;j++){
 const v=b+j*s*.22;
 c.beginPath();c.moveTo(a-6*s,v);
 c.bezierCurveTo(a-2*s,v-2*s,a+2*s,v+s,a+6*s,v-s);
 c.lineTo(a+6*s,base+s);c.lineTo(a-6*s,base+s);
 c.fillStyle=grad(v-s,base+s,[ocean?'#76edff66':'#ffa96173',k[7]+'15']);c.fill()
 }
 }
 }
 c.restore();
 // Dome seams and a tethered aerial cable above the skyline.
 if([0,4,8,12,16,20,21,26,27].includes(id)){
 c.save();c.strokeStyle=hue+'3a';c.lineWidth=max(.8,u*.001);
 for(let i=-4;i<=4;i++){c.beginPath();c.moveTo(w/2+i*w*.15,h*.3);c.quadraticCurveTo(w/2+i*w*.116,h*.1,w/2+i*w*.048,-h*.02);c.stroke()}
 for(let i=1;i<4;i++){c.beginPath();c.ellipse(w*.5,.317*h,w*i*.28,h*i*.071,0,PI,tau);c.stroke()}
 c.restore();
 }
 if(id===13){
 for(let j=0;j<110;j++){
 let a=rnd()*w,b=h*(.308+.033*sin(a/w*15)),s=u*(.01+.044*rnd());
 for(let i=0;i<3;i++)path(k[7]+'bf',a-s*.23,b-s*.22*i,a,b-s*(.7+.22*i),a+s*.23,b-s*.22*i)
 }}
 for(let j=0;j<7;j++){
 let a=w*.32+u*(j*.015),b=h*.172+u*(.008*Math.sin(j)+j*.003),s=u*(.0035+.004*rnd());
 if(!space&&!urban)stroke(k[7]+'ce',max(.7,u*.0019),a-s,b-s*.51,a,b,a+s,b-s*.68)
 }
 rect(0,h*.344,w,h*.153,grad(h*.344,h*.497,[k[7]+'00',k[7],'#151138','#15113800']));
 glow(x,h*.28,r*2.1,hue,.24)
}
