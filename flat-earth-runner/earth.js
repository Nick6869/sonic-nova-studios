'use strict';
// Ocean, continents and the exposed strata under the rim.
function cosmos(){
 let sky=g.createLinearGradient(0,0,0,H);
 sky.addColorStop(0,'#090933');sky.addColorStop(.44,'#57257e');sky.addColorStop(.72,'#161238');sky.addColorStop(1,'#07091e');box(0,0,W,H,sky);
 for(let i=0;i<W*.72;i++){
 let x=rand(i+34)*W,y=rand(i+99)*H;
 box(x,y,1,1,i%3?'#d4aeff':white);
 if(i%14===0){box(x-2,y,5,1,'#a9b0ee');box(x,y-2,1,5,white)}
 }
}
function planet(){
 cosmos();
 let r=Math.min(W*.443,H*.636),v=Math.min(H*.16,r*.39),y=H*.551+Math.sin(clock)*2;
 let s=W<375?.69:1;
 g.save();g.translate(X,y);g.scale(r/200,v/60);
 for(let j=4;j>=0;j--)oval(0,0,201+j*4,62+j*3,'#25ebff19');
 for(let x=-200;x<=200;x+=2){
 let b=60*Math.sqrt(1-x*x/40000),d=(.6+rand(Math.floor(x/9))*.4)*(24+b*.55);
 box(x,b-3,3,d+5,'#0b102b');box(x,b-3,3,d*.68,'#30204c');box(x,b-4,3,d*.36,'#703066');box(x,b,3,6,'#bc5760');
 if(rand(Math.floor(x/12))<.45){
 let len=d+22+rand(x)*36;
 box(x,b-3,3,len,'#2046a3');box(x,b-2,2,len*.68,'#237cd4');box(x,b,1,len*.4,ice);box(x,b+mod(clock*32+x*31,len),1,6,'#91e9ff')
 }
 }
 oval(0,0,201,61,white);oval(0,0,199,59,'#6beeff');oval(0,0,194,56,'#198ed7');oval(0,-3,183,51,'#1856b2');
 for(let i=0;i<190;i++){let x=rand(i)*360-180,z=rand(i+77)*98-49;if(x*x/33000+z*z/2600<1)box(x,z,rand(i+43)*9+2,1,'#38beec')}
 // Coastlines, with a low sun on the western slopes
 const shores=[[-158,-18,-133,-32,-88,-39,-70,-30,-49,-32,-55,-22,-85,-9,-81,0,-97,-3,-88,8,-114,-2,-128,-17],[-91,8,-68,4,-37,13,-46,24,-68,38,-72,45,-80,31,-79,19],[-40,-38,-19,-44,-5,-39,-23,-28],[1,-22,28,-37,67,-35,94,-39,141,-29,152,-20,126,-19,109,-6,97,1,94,10,82,0,71,-6,61,5,50,-7,36,-12,24,-9,19,-17,10,-11,-5,-14],[-6,-7,19,-10,34,1,49,5,32,16,29,27,17,33,8,12,-11,7],[99,22,121,15,132,24,125,29,108,28,95,31]];
 for(let a of shores){
 for(let [offset,col] of [[4,'#0f3968'],[2,'#fee386'],[0,'#5ce172']])poly(col,...a.map((c,i)=>i%2?c+offset:c))
 }
 for(let [x,z] of [[-125,-20],[-116,-18],[-99,-22],[-71,16],[12,2],[25,5],[54,-22],[73,-24],[86,-22],[115,22]]){
 poly('#277554',x-11,z+4,x,z-12,x+12,z+4);poly('#95c251',x-11,z+4,x,z-12,x-1,z+4);poly(white,x-5,z-5,x,z-12,x+5,z-5)
 }
 for(let i=0;i<13;i++){let x=mod(rand(i+7)*300+clock*5,300)-150,z=rand(i)*65-33;box(x,z,24,2,'#dcffffcc');box(x+6,z-2,11,3,white)}
 g.restore();
 g.save();g.translate(X-r*.77,y-v*.85);g.scale(s,s);saucer(0,0);g.restore()
}
function coast(){
 // The ocean surface recedes to the horizon and pours over a cliff.
 const routeInk=atlas52[zoneIndex()],water=routeInk[0]==='reef'||zoneIndex()<10;
 let m=X+Math.min(X*.11,40)-lean*Math.min(X*.26,95),bottom=H-Y;
 for(let u=0;u<bottom;u+=2){
 let q=u/(F-Y),x=m+q*177;
 box(0,Y+u,x,2,water?(u<14?'#4acbe9':q<.4?'#197cba':'#16468c'):(u<14?routeInk[2]:q<.4?routeInk[1]:pal[7]));
 box(0,Y+u,X-lean*60-141*q-32-9*Math.sin(q*14+dist*.05),2,pal[7]);
 box(x-4,Y+u,6,2,'#aaffff')
 }
 for(let i=0;i<150;i++){
 let q=mod(rand(i+621)+dist*.002,1),x=X-(133*q*q+30)+rand(i+33)*(40+q*q*300);
 box(x,Y+q*q*bottom,2+13*q,1,i%4?'#60cdff66':'#bfffff99')
 }
 // Islands, inland forests and signal towers recede into the distance
 for(let i=46;i>=-2;i--){
 let z=i*4-mod(dist,4),p=13/(13+z),n=i+Math.floor(dist/4);
 if(z<-5)continue;
 let y=Y+(F-Y)*p;
 for(let j=0;j<4;j++){
 let x=X-lean*60-(201+rand(n+j*79)*87+j*115)*p-31;
 if(x<-80)continue;
 let t=(25+rand(n+13*j)*70)*p;
 oval(x,y,43*p,6*p,'#100c29aa');
 if(pal!==areas[0]||mod(n+j,5)===0){feature(x,y,p,t,n+j);continue}
 if((n+j*2)%8===0){
 box(x-2*p,y-t*1.6,4*p,t*1.6,ink);
 for(let b=0;b<3;b++)box(x-10*p,y-t*1.4+b*t*.25,20*p,3*p,pal[9]);
 box(x-3*p,y-t*1.6,6*p,5*p,Math.sin(clock*4)>0?pink:gold)
 }else{
 for(let b=0;b<3;b++){
 let h=y-b*t*.24,w=(26-b*5)*p;
 poly(ink,x-w,h,x,h-t*.67,x+w,h);
 poly(pal[6],x,h-t*.67,x+w,h,x+4*p,h-5*p)
 }}
 }
 }
 for(let x=Math.round(m);x<W;x+=2){
 let u=Math.max(0,(x-m)/177)*(F-Y),v=Y+u,d=38+u*.7+rand(Math.floor(x/12))*25;
 box(x,v,2,d,ink);box(x,v,2,d*.71,'#44265c');box(x,v,2,d*.39,'#884268');box(x,v,2,8,'#ef896b');
 if(Math.sin(x*.09+dist*.055)>-.45){
 box(x,v,2,d+rand(x)*31,water?'#214a9f':pal[7]);box(x,v,2,d*.8,water?'#2b8ddd':routeInk[1]);box(x,v,2,d*.39,water?'#54dfff':routeInk[2]+'99');box(x,v+mod(dist*3+x*31,d),1,9,routeInk[2]);box(x,v+mod(dist*4+x*13,d*.6),1,6,white)
 }
 box(x,v-2,2,4+rand(x)*2,white)
 }
}

// Road coordinates use metres forward and 15 sprite pixels per metre across.
// Bend the track through a quarter circle, then project from a trailing camera.
const radius=18,arc=radius*Math.PI/2;
let bend=0,hand=1,origin,ca,sa,lean=0;
function path(t){
 let a=Math.min(Math.max(t,0)/radius,Math.PI/2);
 return [hand*(radius*(1-Math.cos(a))+Math.max(0,t-arc)),radius*Math.sin(a)+Math.min(t,0),a*hand]
}
// Retain both exits while the camera rounds a fork. Mirror the world path
// before camera rotation, so switching the chosen branch never flips the view.
let splitView=false;
function smooth(t){t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)}
function camera(){
 let progress=dist-turn+legLength,prev=turns>0&&progress<arc+12;
 bend=prev?progress:dist-turn;hand=prev?lastDir:dir;
 splitView=prev?!fork()&&bend<arc:fork()&&bend>-134;
 origin=path(bend);
 // Ease the camera into each bend while keeping the first approach straight at forks.
 let anticipation=splitView?.34*smooth(bend/13):.34*smooth((bend+12)/12);
 let angle=origin[2]+anticipation*(path(bend+11)[2]-origin[2]);
 ca=Math.cos(angle);sa=Math.sin(angle);
 let bankIn=splitView?smooth(bend/12):smooth((bend+10)/18);
 lean=ledger.motionReduced?0:hand*bankIn*smooth((arc+5-bend)/12)+heading(dist)*1.3
}
function section(z,mirror=1){
 let [x,f,a]=path(bend+z),dx=x*mirror-origin[0],df=f-origin[1],c=Math.cos(a),s=Math.sin(a)*mirror;
 return function(l,h=0){
 let side=l/15,rx=dx+side*c,rz=df-side*s,p=13/Math.max(2,13+rx*sa+rz*ca);
 return [X+(rx*ca-rz*sa+shift(z))*195*p/13,Y+(F-Y-h-liftRoad(z)*16)*p,p]
 }
}
function road(split=false){
 let dual=splitView,mirror=split?-1:1;
 if(dual&&!split)road(true);
 let m=pal[10],a=pal[8],b=pal[9],offset=mod(dist,2);
 for(let i=65;i>=-5;i--){
 let z=i*2-offset;if(z+2<=-9||split&&(bend+z<0||bend>0&&bend+z>Math.max(20,115-bend*6)))continue;
 let near=section(Math.max(z,-9),mirror),far=section(z+2,mirror),n=i+Math.floor(dist/2);
 
 if(gaps.some(d=>Math.abs(n*2+1-d)<2))continue;
 let point=(f,l,h=0)=>f(l,h).slice(0,2);
 function slab(l,r,c,h=0,k=h){poly(c,...point(near,l,h),...point(near,r,k),...point(far,r,k),...point(far,l,h))}
 slab(-121,121,ink);
 slab(-106,106,n%4===0?b:a);slab(-101,101,a);
 if(z<35){
 for(let t of [-1,1]){
 slab(51*t,55*t,'#080e241e');slab(15*t,18*t,'#080e241c');
 const id=zoneIndex();
 if(!ledger.contrast&&mod(n,4+id%5)===0)for(let j=0;j<1+Math.floor(id/10);j++)slab(t*(78+4*j),t*(80+4*j),atlas52[id][2]+'99');
 if(n%5===0)slab(t*68,t*72,m+'38')
 }
 }
 if(z<29&&enhanced51()){
 const wet=wet51(zoneIndex());
 for(let j=0;j<4;j++){
 const x=Math.floor(rand(n*9+j)*180)-90;
 slab(x,x+(wet?5:2),wet?'#bdfbff22':'#ffffe810')
 }
 }
 if(n%2===0){let u=section(Math.max(-9,z+.13),mirror);poly(b,...point(near,-103),...point(near,103),...point(u,103),...point(u,-103))}
 for(let t of [-1,1]){
 if(dual&&bend+z>=0&&bend+z<14&&t===-hand*mirror)continue;
 slab(120*t,120*t,ink,0,-18);slab(117*t,122*t,b);slab(105*t,117*t,n%2?ink:b,3,3);
 slab(t*101,t*105,m,3,3);slab(t*95,t*101,'#00000066');
 slab(t*33,t*36,n%3===0?'#c7c2e4':b);
 if(n%2===0)slab(t*76,t*77,b);
 if(z<32){
 slab(t*86,t*95,'#090a2655');
 slab(t*86,t*87,'#fff8dc36');
 if(n%5===0){
 slab(t*89,t*95,m);slab(t*90,t*92,white);
 for(let j=0;j<3;j++)slab(t*(78+4*j),t*95,'#bcf9ff15')
 }
 }
 }
 if(gaps.some(d=>Math.abs(n*2+1-d)<=3)){
 slab(-106,106,'#ff9a35');
 for(let j=-100;j<100;j+=20)poly(ink,...point(near,j),...point(near,j+9),...point(far,j+17),...point(far,j+8))
 }
 if(!split&&z>1&&z<58&&localScene57(zoneIndex(),Math.floor((n*2-turn+legLength)/2))){
 const [sx,sy,sp]=near((zoneIndex()%2?1:-1)*176);
 roadsidePixel57(zoneIndex(),z,sp,sx,sy)
 }
 if(!dual&&z>-1&&z<70&&enhanced51()&&bend+z< -12&&n%4===0){
 for(const side of [-1,1]){
 const [x,y,p]=near(157*side);
 if(x>-58&&x<W+58)pixelBorder52(zoneIndex(),n,x,y,p,side)
 }
 }
 if(mod(n,110)>=24&&mod(n,110)<=78&&n%7===0&&bend+z<0){
 for(let t of [-1,1]){
 let [x,y,p]=near(t*133);
 g.save();g.translate(x,y);g.scale(p,p);
 let zone=zoneIndex(),h=zone===5?45:83;
 box(-5,-h,10,h,ink);box(-2,-h,4,h,m);
 if(zone===1||zone===6)poly(m,-12,-h,0,-h-36,12,-h);
 else if(zone===9){oval(0,-h,19,10,pink);box(-18,-h,36,3,ice)}
 else if(zone===3){box(-1,-h,32*t,17,pink);box(11*t,-h+5,6,6,white)}
 else {oval(0,-h,14,14,m);oval(0,-h,11,11,ink);oval(0,-h,6,zone===7?3:6,white)}
 g.restore()
 }}
 if(n%5===0){
 for(let t of [-1,1]){
 let [x,y,p]=near(114*t);
 g.save();g.translate(Math.round(x),Math.round(y));g.scale(p,p);
 box(-5,-22,10,22,ink);box(-3,-19,6,15,b);box(-4,-20,8,5,m);box(-3,-20,6,2,white);g.restore()
 }}
 if(bend+z>(dual?18:0)&&bend+z<arc&&n%2===0){
 let sign=hand*mirror,[x,y,p]=near(-105*sign);
 g.save();g.translate(x,y);g.scale(p*sign,p);box(-3,-50,6,50,ink);box(-17,-55,34,29,ink);
 poly(dual?(sign<0?ice:gold):chosen===dir&&bend<0?ice:gold,-11,-51,0,-51,12,-41,0,-30,-11,-30,1,-41);g.restore()
 }
 }

}

function rimMap(){
 let y=W>=320?21:64,x=X;
 oval(x,y+4,30,12,ink);oval(x,y+3,28,11,'#713f77');oval(x,y,29,11,ice);oval(x,y,27,10,'#157ac2');
 poly('#85ed6a',x-22,y-2,x-15,y-6,x-7,y-5,x-12,y,x-7,y+3,x-10,y+8,x-14,y+1);
 poly('#85ed6a',x-3,y-4,x+9,y-7,x+20,y-3,x+12,y,x+5,y-1,x+4,y+6,x-1,y+3);
 for(let j=0;j<4;j++){
 let a=j*Math.PI/2;box(x+28*Math.cos(a)-1,y+10*Math.sin(a)-1,3,3,j<turns%4?ice:white)
 }
 let a=dist*Math.PI/440,u=x+28*Math.cos(a),v=y+10*Math.sin(a);
 box(u-3,v-3,7,7,ink);box(u-2,v-2,5,5,gold);
}