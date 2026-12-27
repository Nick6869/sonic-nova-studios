'use strict';
// Atmospheric illustrations are composited once on entering a new region.
function heavens52(c,w,h,id,px=false){
 const {sin,cos,PI,min,max}=Math;
 const home=id<0;
 const [type,hue,lit]=home?['home','#432466','#7cffff']:atlas52[id];
 const u=min(w,h*1.43);
 function ellipse(x,y,a,b,col,rot=0){
  c.beginPath();c.ellipse(x,y,a,b,rot,0,2*PI);c.fillStyle=col;c.fill()
 }
 function mist(x,y,r,col){
  const fill=c.createRadialGradient(x,y,0,x,y,r);
  fill.addColorStop(0,col);fill.addColorStop(1,col.slice(0,7)+'00');
  c.fillStyle=fill;c.fillRect(x-r,y-r,2*r,2*r)
 }
 function arc(x,y,r,b,col,l,angle=0){
  c.strokeStyle=col;c.lineWidth=l;c.beginPath();c.ellipse(x,y,r,b,angle,0,PI*2);c.stroke()
 }
 c.save();
 if(home){
  // A luminous spiral nebula around the little world.
  c.globalCompositeOperation='screen';
  const x=w*(w/h>=1.27?.70:.5),y=h*.457;
  mist(x,y,u*.42,'#0f9cfd94');mist(x+u*.27,y-u*.16,u*.24,'#ff41994d');
  for(let j=0;j<1200;j++){
   const a=rand(j+55)*PI*2,r=u*(.264+.205*rand(j+735)),v=.51+.32*sin(2*a+r*14/u);
   const i=x+cos(a)*r,b=y+sin(a)*v*r;
   const m=u*.0027*rand(j+901);
   ellipse(i,b,m,m,j%3?'#a9eaff8c':'#ffb1ab99')
  }
  for(let j=0;j<4;j++)arc(x,y,u*(.46+j*.014),u*(.207+j*.008),'#7abbfd40',max(.48,u*.0017),-.37)
 }else if(type==='reef'||type==='harbor'){
  c.fillStyle='#08195233';c.fillRect(0,0,w,.36*h);
  for(let j=0;j<28;j++){
   const x=rand(j+14)*w;
   c.beginPath();c.moveTo(x,0);c.lineTo(x-u*.31,h*.36);c.lineTo(x-u*.42,h*.36);c.lineTo(x-u*.006,0);
   c.fillStyle='#aaffff0d';c.fill()
  }
  // Whale silhouettes at two depths.
  for(let j=0;j<3;j++){
   c.save();c.translate(w*(.24+j*.31),h*(.169+.045*sin(id+j*3.8)));
   const a=u*(j?.042:.086);
   c.rotate(-.15+.09*j);c.globalAlpha=.74-.13*j;
   ellipse(0,0,a,.27*a,'#052848');ellipse(a*.79,.013*a,a*.72,.14*a,'#052848');
   ellipse(a*1.48,-a*.18,.34*a,.092*a,'#052848',.8);
   ellipse(a*1.5,a*.14,.35*a,.093*a,'#052848',-.68);
   ellipse(-.16*a,.31*a,.37*a,.084*a,'#052848',.48);
   ellipse(-.76*a,0,.031*a,.03*a,lit);c.restore()
  }
 }else if(type==='orbit'||id===19||id===2){
  const r=u*(id===24?.083:.053),x=w*.63,y=h*.142;
  mist(x,y,r*2.4,lit+'65');
  c.save();c.translate(x,y);c.rotate(-.35);
  arc(0,0,1.76*r,.29*r,lit,r*.08);
  c.save();c.beginPath();c.arc(0,0,r,0,PI*2);c.clip();
  const orb=c.createRadialGradient(-.44*r,-.54*r,0,0,0,1.13*r);
  orb.addColorStop(0,'#fffbd8');orb.addColorStop(.37,lit);orb.addColorStop(.85,hue);orb.addColorStop(1,'#151231');
  c.fillStyle=orb;c.fillRect(-r,-r,r*2,r*2);
  for(let j=0;j<19;j++){c.fillStyle=j%3?'#ffe29529':'#16204238';c.fillRect(-r,(rand(j+id)*2-1)*r,2*r,r*.094*rand(j+5))}
  c.restore();c.beginPath();c.ellipse(0,0,r*1.76,r*.29,0,0,PI);c.stroke();c.restore()
 }else if(type==='forest'||type==='garden'||type==='floe'||type==='cave'){
  for(let j=0;j<56;j++){
   const x=w*rand(j+id),y=h*(.09+rand(j+813)*.18);
   const r=u*.009*rand(j+26);
   mist(x,y,r+.5,lit+'a0')
  }
  if(id!==13&&id!==4)for(let j=0;j<34;j++){
   const y=h*(.149+j*.0012);c.lineWidth=h*.003;c.beginPath();
   c.moveTo(0,y+.04*h*sin(id));c.bezierCurveTo(.33*w,y-h*.141,.57*w,y+h*.121,w,y-h*.044);
   c.strokeStyle=j<16?lit+'16':'#93fdff12';c.stroke()
  }
 }else if(type==='code'){
  c.font='bold '+max(6,u*.013)+'px monospace';
  for(let i=0;i<35;i++){
   const a=rand(i+id)*w,b=h*(.21*rand(i*14));
   for(let j=0;j<11;j++){
    c.fillStyle=j===10?'#ffffff9f':lit+'77';
    c.fillText((i+j+id)%2?'1':'0',a,b+j*u*.014)
   }
  }
 }else if(type==='mill'||type==='city'){
  for(let i=0;i<6;i++){
   const x=w*(i+.25)/6,y=h*(.142+.05*sin(i*2.7)),r=u*(.017+.028*rand(i));
   ellipse(x,y,r,r*.32,hue);
   c.fillStyle='#1b194299';c.fillRect(x-r*.52,y,r,r*.47);
   for(let j=0;j<5;j++)ellipse(x+r*(j-2)*.194,y+r*.28,r*.046,r*.046,lit);
   mist(x+r*.96,y,r*.41,lit+'84')
  }
 }else if(type==='range'||type==='relic'){
  mist(w*.24,h*.182,u*.33,'#ff962b53');
  for(let j=0;j<23;j++){
   let x=w*rand(j+32),y=h*(.13+.061*rand(j+55)),r=u*(.02+.069*rand(j+2));
   ellipse(x,y,r,r*.045,'#ffd78646',-.03)
  }
 }
 c.restore()
}
// Animated sky visitors cruise parallel to the route, outside the playable corridor.
function flyby52(id,d){
 const {sin,cos,PI}=Math,t=ledger.motionReduced?0:runTime;
 const [type,hue,lit]=atlas52[id],dark='#141832';
 if(type==='forest'||type==='garden'||type==='floe'||type==='cave'){
  for(let j=-1;j<=1;j++){
   const y=sin(t*2+j)*.34;
   d('s',dark,j*1.7,y,j*1.5,.29,.29,.83);d('p',gold,j*1.7,y,j*1.5+.84,.133,.47,.13,PI/2);
   for(let s of [-1,1])d('leaf',j?white:lit,j*1.7+s*.65,y+.28*sin(t*6+j),j*1.5,.41,.82,.62,PI*.5,0,s*1.37+.39*sin(t*6+j))
  }
 }else if(type==='reef'||type==='harbor'){
  d('s','#ffaf25',0,0,0,1.1,.96,2.64);d('s',dark,0,.14,2.14,.83,.67,.47);
  d('s',ice,0,.22,2.47,.47,.31,.18);
  d('c',dark,0,1,0,.18,1.81,.18);d('c',gold,0,1.87,.31,.19,.81,.19,PI/2);
  for(let j=-1;j<=1;j++)d('s',dark,.06,.28,j,1.13,.27,.32)
 }else if(type==='city'||type==='mill'||type==='range'){
  d('s',hue,0,0,0,2.15,1.04,1.09);
  d('shell',dark,0,-.89,0,2.1,.59,.817);
  for(let j=-1;j<=1;j++)d('l',lit,j*.52,-.91,.42,.28,.2,.077);
  for(const s of [-1,1]){d('c','#f5f2dc',s*.736,0,0,1.07,.19,1.04,0,0,PI/2);d('s',dark,s*1.92,0,0,.29,.26,.26)}
  d('s',white,0,0,1.03,.72,.55,.113);d('s',dark,.14*sin(t),0,1.14,.32,.41,.045)
 }else{
  d('s',dark,0,0,0,1.37,.43,.92);d('s',lit,0,.26,0,.76,.45,.59);
  for(const s of [-1,1]){
   d('shell',hue,s*1.61,0,0,1.78,1.15,.34);
   for(let j=-1;j<=1;j++)d('l',lit,s*1.61,j*.36,.18,1.53,.05,.06);
   d('flare',lit,s*.98,0,.46,.53)
  }
 }
}


// The title screen is a miniature stage with its own two hecklers.
function titleCrew52(d,place){
 const {PI,cos,sin}=Math,t=ledger.motionReduced?0:clock,navy='#112048';
 for(const s of [-1,1]){
  place(s*2.88,-.26,2.13,-s*.36,0,.074*sin(t*3+s),.92);
  d('c',navy,0,.16,0,.86,.39,.83);d('c',s<0?ice:gold,0,.38,0,.864,.064,.837);
  d('c','#205990',0,.464,0,.768,.142,.769);
  const h=1.19+.045*sin(t*3+s);
  if(s<0){
   d('s',navy,0,h,0,.546,.741,.494);
   d('s',white,0,h-.09,.26,.453,.596,.321);
   d('c',navy,0,h+.658,0,.578,.308,.546);d('c',gold,0,h+.577,0,.606,.076,.571);
   d('s',navy,0,h+.515,.285,.643,.062,.42);
   d('s',gold,0,h+.707,.525,.118,.118,.045);
   for(const j of [-1,1]){
    d('s',navy,j*.518,h-.062,0,.131,.43,.181,0,0,j*(.53+.4*sin(t*4)));
    d('s',gold,j*.253,.574,.218,.198,.09,.28);
    d('s',navy,j*.173,h+.19,.542,.082,.129,.058);
    d('s',white,j*.173,h+.243,.589,.026)
   }
   d('s','#ff921f',0,h+.026,.591,.212,.08,.21);
   d('s',gold,0,h-.006-.043*sin(t*6),.59,.19,.044,.172)
  }else{
   d('s','#a43ed8',0,h-.18,0,.441,.48,.353);
   d('s','#70da64',0,h+.444,.02,.689,.624,.539);
   for(const j of [-1,1]){
    d('s',navy,j*.261,h+.389,.49,.163,.226,.068,0,0,-j*.34);
    d('e',ice,j*.236,h+.478,.556,.062);
    d('s',gold,j*.31,h-.21,.033,.213,.28,.224);
    d('c',navy,j*.266,h+1,.009,.036,.635,.036,0,0,-j*.18);
    d('e',pink,j*.317,h+1.31,0,.098)
   }
   d('s',navy,0,h+.182,.506,.121,.071,.056);
   d('shell',gold,0,h-.192,.394,.675,.456,.18);
   d('s',navy,0,h-.192,.472,.211,.206,.117);d('e',ice,0,h-.192,.568,.117,.123,.035)
  }
 }
 place();
 for(let j=0;j<24;j++){
  const a=j*2.4,r=4.6+sin(j*.5)*.4;
  const y=-2.58+.51*cos(4*a);
  d('prism',j%3?'#486de0':'#8eeeff',sin(a)*r,y,cos(a)*r,.45,1.76+sin(j*39),.51,PI,a,.04);
  if(j%2)d('flare',ice,sin(a)*r,y-.56,cos(a)*r,.59)
 }
}
function pixelTitle52(){
 if(mode!=='home'||H<354)return;
 const y=Math.min(H-143,H*.548),r=Math.min(2.3,H/209,W/101);
 oval(X,y,21*r,5*r,ink);oval(X,y-2,19*r,4*r,ice);oval(X,y-4,17*r,3*r,'#284878');
 const old=[lean,pos,lane,rush];lean=pos=lane=rush=0;
 runner(X,y-4,r,0,false,ledger.motionReduced?0:clock*5);
 [lean,pos,lane,rush]=old
}
function pixelBorder52(zone,n,x,y,p,t){
 const [type,hue,lit]=atlas52[zone];
 g.save();g.translate(x,y);g.scale(p*t,p);
 if(type==='forest'||type==='garden'){
  box(-5,-91,10,91,'#663130');
  for(let j=0;j<4;j++){
   const h=45+21*j,w=34-j*5;
   poly(j%2?'#116341':'#30863d',-w,-h,0,-h-51,w,-h);
   poly(zone===25?white:'#73c64c',-w*.7,-h-15,0,-h-51,w*.7,-h-15)
  }
 }else if(type==='cave'||type==='floe'){
  for(let j=0;j<3;j++){
   const u=12*j,h=52+47*rand(n+j);
   poly(hue,u-12,0,u+12,0,u+4,-h);poly(lit,u-12,0,u-4,-1,u+4,-h)
  }
 }else if(type==='range'&&!zone){
  box(-5,-81,11,81,'#125458');box(-4,-79,4,76,'#80c479');
  for(const j of [-1,1]){box(j*12-4,-48,8,21,'#19975c');box(j*6-6,-34,13,7,'#157457');box(j*12-3,-51,6,5,pink)}
 }else if(type==='reef'){
  for(let j=0;j<5;j++){
   let h=44+Math.sin(n+j*2)*17;
   box(j*6-8,-h,4,h,'#ff699b');oval(j*6-6,-h,3,4,lit);oval(j*6-7,-h-12-j*3,2,2,'#e2ffff77')
  }
 }else if(type==='relic'){
  box(-11,-82,22,82,hue);box(-14,-85,28,8,gold);box(-9,-75,3,70,lit);
  poly(gold,-14,-85,0,-113,14,-85)
 }else if(type==='orbit'){
  oval(0,-61,28,28,hue);oval(-5,-66,22,20,lit);box(-38,-64,76,5,gold)
 }else{
  box(-8,-77,19,77,ink);box(-5,-72,13,71,hue);box(-4,-71,3,68,lit);
  for(let j=0;j<4;j++)box(-9,-57+j*13,22,3,ink);
  box(-5,-83,11,6,lit)
 }
 g.restore()
}