'use strict';
// Windup on the boss follows actual distance to the next volley, including
// pauses, time warp, EMP and the fourth volley being cancelled early.
function charge53(d,i,recoil){
 const attack=items.find(v=>v.bossRow&&!v.done&&v.z>dist);
 if(!attack||win||!enhanced51())return;
 const t=ledger.motionReduced?0:runTime,delta=(attack.z-dist)/runSpeed();
 if(delta>2.2)return;
 const c=atlas52[attack.art53][2],a=smooth((2.2-delta)/.82)*(1-smooth((1.38-delta)/.62));
 const side=i%2?1:-1,sz=.44+a*.569;
 const x=side*(2.51+.33*Math.sin(t*2)),y=1.56+a*.38;
 if(delta>.8){
  d('ring',c,x,y,1.08,sz,sz,.75,.3,t*1.3);
  d('glow',c,x,y,1.22,sz);
  pose53(d,attack.art53,t,i,x,y,1.27,sz*.72,sz*.72,.14*Math.cos(t*4))
 }
 if(recoil>.03)for(let j=0;j<8;j++){
  const v=t+j*.7854;d('e',j%2?gold:c,Math.cos(v)*(2+recoil),Math.sin(v)*(2+recoil),1.91,.112)
 }
}
// Local vignette twice per straight, beyond the playable road.
function setPiece53(d,id,n,z,back){
 const {cos,sin,PI}=Math,t=ledger.motionReduced?0:runTime,side=(id%2?-1:1)*(back?-1:1);
 const [,c,a]=atlas52[id],steel='#45536c',black='#141e32',red='#d43429';
 const f=ledger.motionReduced?.47:smooth((46-z)/34),wave=sin(t*3+id),u=back?1-f:f;
 const x=side*6.94;
 function b(col,h,w,l,depth=.5,dx=0,off=0,angle=0){d('b',col,x+dx,h,off,w,l,depth,0,0,angle)}
 function ball(col,y,r,q=r,dx=0,off=0){d('s',col,x+dx,y,off,r,q,r)}
 function load(y,s,angle=0,shot=-1,drift=0){pose53(d,id,t,shot,x+drift,y,0,s,s,angle)}
 function pit(){
  d('c',black,x,.3,0,2.2,.84,2.21);
  d('c',a,x,.74,0,2.06,.11,2.05);
  d('c',steel,x,.83,0,1.97,.14,1.97)
 }
 function arm(){
  b(steel,3.9,.41,8,.51,side*1.65);
  b(c,7.76,4.59,.38);
  b(gold,7.56,4.44,.077)
 }
 function light(y,s){
  d('e',a,x,y,0,s);d('flare',a,x,y,.11,s*5)
 }
 switch(id){
  case 0:
   // An abduction in progress. The return trip takes the fuel cart.
   pit();ball(steel,6.55,2.93,.67);ball('#51bece',7.03,1.26,.89);
   for(let i=-3;i<=3;i++)d('e',i%2?pink:ice,x+i*.741,6.46,2.74-i*i*.114,.147);
   d('beam',ice,x,3.35,0,1.81,5.81,1.81);
   load(1.78+u*2.99,1.13,.431*wave,back?-1:3);break;
  case 1:
   for(let s of [-1,1])d('prism',a,x+s*1.34,1.92,0,1,5.12,.91,0,s,-s*.17);
   load(2.7+2.53*sin(PI*f),1.42,1.061-2.1*f,0);
   for(let j=0;j<6;j++)ball(white,1.32+1.4*sin(j+f*2),.15,.18,1.56*sin(j*3.2));break;
  case 2:case 21:
   arm();b(black,4.94,4.57,3.56,1.61,0,-.91);b(id===2?'#e16741':'#443669',4.94,4.19,3.24,.08,0,.01);
   b(black,1.81,.46,4.44,1,0,-.82);load(4.83+.591*u,1.94,-.21*u);
   for(let s of [-1,1]){b(steel,6.89,.32,1.67,.43,s*1.75);d('flare',gold,x+s*1.75,6.32,.5,1.98)}break;
  case 3:case 24:
   pit();load(4.2+wave*.57,2.03,.24*sin(t));
   for(let s of [-1,1]){
    let v=t+s*PI/2;d('ring',a,x,4.19,0,2.67,2.64,.53,1.04,s*.46);
    d('r',s<0?white:gold,x+2.65*cos(v),4.2+1.29*sin(v),2.29*sin(v),.355)
   }break;
  case 4:case 9:case 13:case 18:
   for(let j=-1;j<=1;j++){
    const h=2.91+.85*cos(j*2.14)+.639*sin(j+2*t);
    d('c',id===18?steel:'#256237',x+j*1.42,h*.5,0,.206,h,.194);
    pose53(d,id,t,-1,x+j*1.42,h,0,j?1.07:1.69,j?1.07:1.69,wave*.24)
   }
   for(let j=0;j<6;j++)d('e',a,x+1.58*sin(t+j),2+mod(t+j,3),1.5*cos(j),.071);break;
  case 5:case 10:case 20:
   pit();b(steel,2.26,.241,4,.21,0,-.96);load(3.47+.573*wave,1.934,.18*wave);
   for(let j=0;j<8;j++){let h=mod(t*1.7+j*.76,6);d('ring',a,x+1.62*sin(j*3+t),1+h,.4,.074+h*.043,.074+h*.043,.52)}break;
  case 6:case 15:
   for(let j=0;j<5;j++)b(j%2?c:'#c79856',.46+j*.71,4.32-j*.575,.709,3.91-j*.51);
   load(5.61+.41*wave,1.78);d('beam',gold,x,7.84,0,1.26,4.8,1.32);break;
  case 7:case 14:
   pit();b(steel,3,.41,6);ball(id===7?'#ff962a':'#ffdd5e',5.21,2.12);
   if(id===7)ball(black,5.22,2.061,2.061,1.77*u,1.46);
   d('ring',gold,x,5.21,0,2.21,2.21,1);
   load(id===7?3.421+wave:5.2,1.56,0,-1,side*.51);break;
  case 8:case 22:case 29:
   b(steel,.914,3.81,1.48,8);b(black,1.65,3.7,.145,8);
   for(let j=-3;j<=3;j++)d('c',a,x,1.735,j,.099,3.36,.099,0,0,PI/2);
   for(let j=0;j<3;j++)pose53(d,id,t,-1,x,2.671,mod(j*2.71+t*2,8)-4,1.413,1.42);
   arm();b(steel,6.18-u,.545,3.21+u*2);b(red,4.693-2*u,2.96,.24,2.1);break;
  case 11:case 17:case 26:case 27:
   pit();arm();load(2.29+u*1.34,1.76,.074*wave);
   for(let j=0;j<5;j++){
    const q=mod(j*.23+t*.45,1);b(white,7.41-4*q,.614,.832,.037,1.67*sin(j+t*3),1.86,.76*sin(t*2+j))
   }break;
  case 12:case 23:
   d('c',steel,x,1.82,0,1.38,4,1.371);
   for(let j=0;j<4;j++)d('c',j%2?red:white,x,1+j*.8,0,1.44,.41,1.44);
   load(5.33+.46*wave,2);
   for(let j=0;j<6;j++)b(a,4.21-mod(j*.64+t*3,3),.054,.572,.074,2.28*sin(j*2.72),1.491);break;
  case 16:case 19:
   pit();load(3.862+wave*.611,2.11,t*.63);
   for(let j=0;j<13;j++){let v=t+j*.5;b(j%3?a:c,2+j*.392,.371,.36,.352,2.26*cos(v),2.26*sin(v),v)}break;
  case 25:
   pit();load(3.51,2.47,.264*wave);for(let j=0;j<18;j++)ball(white,6-mod(j*.35+t,4),.071,.091,1.36*sin(j*51+t),1.85);break;
  case 28:
   b('#27375d',7.12+3.6*u,3.1,11.99,2.42,-.734);
   load(2.27+3.6*u,2.71,.14*u);break
 }
 if(back)light(1.13,.161);

}
