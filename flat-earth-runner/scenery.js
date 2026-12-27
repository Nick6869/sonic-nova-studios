'use strict';
// Geometry and texture library. All resources are owned by a single Vista.
function sceneryKit(T,batches,batch,d,link){
 const {sin,cos,PI}=Math,steel='#45506a',cream='#fff1ce',orange='#ee6432',navy='#19203e',cyan='#77f6ff';
 function map(w,h,paint){
  let cv=document.createElement('canvas');cv.width=w;cv.height=h;
  paint(cv.getContext('2d'),w,h);
  let tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=2;return tex
 }
 // Bevel the twelve edges, leaving broad planar faces.
 const bevel=new T.BoxGeometry(1,1,1,3,3,3),v=bevel.attributes.position,n=bevel.attributes.normal;
 for(let i=0;i<v.count;i++){
  let a=new T.Vector3().fromBufferAttribute(v,i),b=a.clone().clampScalar(-.41,.41);
  for(let k of ['x','y','z'])if(Math.abs(a[k])<.4)a[k]=b[k]=Math.sign(a[k])*.41;
  a.sub(b).normalize();n.setXYZ(i,a.x,a.y,a.z);b.addScaledVector(a,.09);v.setXYZ(i,b.x,b.y,b.z)
 }
 batch('shell',bevel,440);
 Object.assign(batches.shell.material,{flatShading:false,shininess:42});batches.shell.material.specular.set('#596075');
 const sheet=new T.PlaneGeometry(1,1,5,14),p=sheet.attributes.position;
 for(let i=0;i<p.count;i++){
  let u=.5-p.getY(i),x=p.getX(i);
  p.setXYZ(i,x*(.98+.15*u)+.032*sin(9*u+4*x),.5-u,.95*(1-Math.exp(-15*u))+.09*sin(22*x+7*u)+.18*u*u)
 }
 sheet.computeVertexNormals();batches.falls.geometry=sheet;
 const fall=batches.falls.material;fall.side=T.DoubleSide;fall.map.wrapT=T.RepeatWrapping;
 const asphalt=batches.road.material.map;
 const roads=[0,1,2].map(id=>map(512,128,(c,w,h)=>{
  c.fillStyle=['#d3d2cb','#d0efff','#e7ced2'][id];c.fillRect(0,0,w,h);
  for(let i=0;i<5200;i++){
   c.fillStyle=i%3?'#100c361c':'#ffffff55';c.fillRect(rand(i)*w,rand(i+871)*h,1,id===1?8:1.8)
  }
  for(let x of [42,197,352]){
   if(id===0){
    for(let a of [x+7,x+98]){c.fillStyle='#14152622';c.fillRect(a,0,24,h);c.fillStyle='#14152611';c.fillRect(a-6,0,36,h)}
   }else if(id===1){
    for(let j=0;j<9;j++){c.fillStyle=j%2?'#ffffff37':'#327dcc20';c.beginPath();c.moveTo(x+j*15,0);c.lineTo(x+70,90);c.lineTo(x+j*17,128);c.fill()}
   }else{
    c.strokeStyle='#36203988';c.lineWidth=3;c.strokeRect(x,3,148,122);
    for(let j=0;j<8;j++)for(let k=0;k<5;k++){c.fillStyle='#210a241f';c.fillRect(x+12+j*16,14+k*22,8,3)}
    for(let j of [8,139])for(let y of [11,117]){c.fillStyle='#392d4b';c.fillRect(x+j,y,5,5);c.fillStyle='#ffffff';c.fillRect(x+j,y,5,2)}
   }
  }
  for(let s of [0,1]){
   c.save();if(s){c.translate(w,0);c.scale(-1,1)}
   c.fillStyle='#252341bb';c.fillRect(0,0,35,h);c.fillStyle='#ffffff';c.fillRect(39,0,3,h);
   for(let j=-1;j<4;j++){c.fillStyle=id===1?'#b7ffff':'#ffcf58';c.beginPath();c.moveTo(18,j*40);c.lineTo(32,j*40+12);c.lineTo(32,j*40+31);c.lineTo(18,j*40+19);c.fill()}c.restore()
  }
 }));
 const labels=['AREA 51','ICE  02','MARS SET'];
 let signs=labels.map((title,i)=>map(512,224,c=>{
  c.fillStyle=['#223045','#134b75','#252036'][i];c.fillRect(0,0,512,224);
  c.strokeStyle=c.fillStyle=['#ffcd5d','#abffff','#ff8d58'][i];c.lineWidth=9;c.strokeRect(7,7,498,210);
  c.textAlign='center';c.font='900 94px sans-serif';c.fillText(title,256,114,468);
  c.fillStyle='white';c.font='bold 42px sans-serif';c.fillText(['NOT A BASE','NO PUBLIC EXIT','QUIET • LIVE'][i],256,180,460)
 }));
 batch('notice',new T.PlaneGeometry(),24,false);
 batches.notice.material.map=signs[0];
 const shell=(...a)=>d('shell',...a),box3=(...a)=>d('b',...a);
 // Six tileable deck finishes. Bound by region without creating extra draw calls.
 const finishes=['timber','masonry','circuit','grating','carpet','lunar'].map((type,index)=>map(512,128,(ctx,w,h)=>{
  const rect=(color,x,y,a,b)=>{ctx.fillStyle=color;ctx.fillRect(x,y,a,b)};
  const line=(color,x,y,a,b)=>{ctx.strokeStyle=color;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);ctx.stroke()};
  rect('#e9e5df',0,0,w,h);
  if(type==='timber'){
   for(let y=0;y<h;y+=32){
    rect('#664536',0,y,w,3);
    for(let x=-112+y*1.7;x<w;x+=232){
     rect('#694836',x,y,3,32);rect('#fffedc',x+3,y+3,229,2);
     for(let i=0;i<31;i++)rect(i%2?'#8b491d30':'#ffe9b780',x+6+rand(i+y)*148,y+6+rand(i+88)*24,rand(i+x)*76,1);
     for(let j of [9,220])rect('#544339',x+j,y+14,4,4)
    }
   }
  }else if(type==='masonry'){
   for(let y=0;y<h;y+=64)for(let x=-y;x<w;x+=128){
    rect('#897965',x,y,128,64);rect('#fff7dd',x+2,y+2,124,60);
    rect(rand(x+y)>.5?'#dfd8c8':'#ede2d0',x+4,y+5,122,57);
    if(rand(x+y+39)>.6){line('#ac9780',x+83,y+4,x+76,y+19);line('#ac9780',x+76,y+19,x+81,y+26)}
   }
  }else if(type==='circuit'){
   rect('#909fb9',0,0,w,h);
   for(let x=0;x<w;x+=32)for(let y=0;y<h;y+=32)rect('#c2cdeb',x+1,y+1,30,30);
   for(let s of [0,1])for(let j=0;j<4;j++){
    let x=s?w-44-j*8:44+j*8,a=s?x-22:x+22;
    ctx.lineWidth=2;line('#afffff',x,0,x,36);line('#afffff',x,36,a,58);
    line('#afffff',a,58,a,80);line('#afffff',a,80,x,102);line('#afffff',x,102,x,128);rect('#fff',a-2,65,5,5)
   }
  }else if(type==='grating'){
   for(let x of [32,184,336]){
    rect('#7b7a80',x,0,144,128);
    for(let j=0;j<16;j++){rect('#babac4',x+4,j*8,136,5);rect('#fafafd',x+4,j*8,136,1)}
    for(let k=0;k<4;k++)rect('#c9c7bc',x+8+k*41,0,5,128)
   }
  }else if(type==='carpet'){
   for(let x=0;x<w;x+=32)for(let y=0;y<h;y+=32){
    ctx.strokeStyle='#ab8856';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x+16,y+2);ctx.lineTo(x+30,y+16);ctx.lineTo(x+16,y+30);ctx.lineTo(x+2,y+16);ctx.closePath();ctx.stroke();rect('#b89e64',x+14,y+14,4,4)
   }
  }else{
   for(let j=0;j<42;j++){
    let x=rand(j+41)*w,y=rand(j+88)*h,r=2+8*rand(j);
    for(let k of [0,1]){ctx.fillStyle=k?'#a6a5b5':'#fff';ctx.beginPath();ctx.ellipse(x,y-k*2,r,r*.7,0,0,PI*2);ctx.fill()}
   }
  }
  for(let j=0;j<3500;j++)rect(j%2?'#06071719':'#ffffff29',rand(j+index)*w,rand(j+80)*h,1,1);
  for(let x of [22,486])rect('#fffbd8',x,0,4,h)
 }));
 const finishByZone=[-1,-1,-1,5,2,0,1,1,3,1,1,1,3,0,3,1,2,2,0,3,2,5,-1,3,3,-1,2,4,-1,3];
 function lighting(id,sun,rim,ambient,fog){
  const road=batches.road.material,idx=finishByZone[id];
  const {wet,shineColor}=batches.road.userData.finish;
  wet.value=enhanced51()&&!ledger.contrast?[1,5,10,16,18,20,22,25,26,28].includes(id)?1:[3,4,7,8,11,12,17,19,21,23,24,29].includes(id)?.46:0:0;
  shineColor.value.set(id<0?ice:areas[id][10]);
  road.map=roads[id]||finishes[idx]||(id===25?roads[1]:asphalt);
  road.shininess=[4,65,19][id]||[8,6,47,25,2,4][idx]||27;
  road.specular.set(['#12121a','#608eb2','#452a34'][id]||['#38251b','#232126','#547996','#474e60','#070507','#22232d'][idx]||'#363749');
  fall.map.offset.y=mod(runTime*.52,1);
 batches.sea.material.map.offset.x=.023*Math.sin(runTime*.67);
 batches.lagoon.material.map.offset.y=.017*Math.sin(runTime*.94);
 if(id>=0)rim.intensity+=.23*Math.sin(runTime*.63+id);
  batches.notice.material.map=signs[id]||signs[0];
  ambient.groundColor.set(['#ab6351','#547cba','#913e5e'][id]||'#9670d4');
  rim.color.set(['#88c4ff','#75fff4','#ffd5a5'][id]||'#9cdeff');
  if(id===27){
   sun.color.set('#fff0bb');sun.intensity=2.45;rim.color.set('#f4eac2');rim.intensity=.83;
   fog.color.set('#ceae70');fog.density=.027;return
  }
  if(id>2&&id!==27){
 const sea=[5,10,28].includes(id),iceZone=[18,25].includes(id),night=[3,7,17,19,24].includes(id);
 rim.color.set(iceZone?'#b1fffc':sea?'#52ffd8':night?'#f098ff':id%2?'#ffcc95':'#98cbff');
 ambient.groundColor.set(sea?'#247295':night?'#694c94':iceZone?'#789fcb':'#96678a');
 fog.density=sea?.019:iceZone?.017:night?.011:.014
 }
 if(id<0||id>2)return;
  sun.color.set(['#ffce97','#e0f7ff','#ffcca4'][id]);sun.intensity=[3.35,2.72,3.13][id];
  fog.color.set(['#fcaa82','#98e0f6','#ef9071'][id]);fog.density=[.017,.019,.016][id]
 }
 function sign(id,x,y,z){
  box3(navy,x,y,z,4.32,2,.25);d('notice',white,x,y,z+.133,4.12,1.81,1)
 }
 function truss(x,h){
  for(let t of [-1,1])box3(steel,x+t*.62,h/2,0,.16,h,.21);
  for(let j=0;j<h-1;j+=2)for(let t of [-1,1])box3(steel,x,j+(t>0?.5:1.5),0,.14,1.64,.12,0,0,t*.89)
 }
 function installation(id,n,near){
  let m=mod(n,3);
  box3(id===1?'#8ccbe7':id===2?'#973e30':'#a8684b',0,-.53,0,7,.72,9);
  d('shade',navy,0,-.13,.75,3.5,1,3);
  if(id===0){
   if(m===0){
    shell('#c99d82',0,1.68,0,6.8,3.7,7);
    d('c','#657085',0,3.4,0,3.41,7.15,1.91,PI/2);
    for(let z of [-3.6,0,3.6])d('c','#c5d1ca',0,3.4,z,3.47,.12,1.98,PI/2);
    box3(navy,0,1.6,3.53,5.4,3.5,.2);
    for(let t of [-1,1])for(let j=0;j<4;j++)box3(steel,t*(2.59-.24*j),1.59,3.69,.22,3.31,.17);
    d('s','#9fb5ce',0,1.15,3.88,1.66,.32,1.21);d('s',cyan,0,1.45,3.88,.82,.49,.71);
    if(near){
 for(let a of [-1,1]){
 box3(steel,a*2.33,3.68,3.83,.62,.26,.31);
 d('l',gold,a*2.33,3.61,4,.45,.115,.055);
 d('flare',gold,a*2.33,3.61,4.1,.81);
 for(let j=0;j<3;j++)box3(gold,a*2.11,.65+j*.6,3.83,.26,.17,.07,0,0,a*.52)
 }
 }
 sign(id,0,4.32,3.74);
    box3('#403962',-3.32,1.52,0,.26,3.34,6.9);
    for(let t of [-1,1])d('l','#ffb356',t*2.85,2.85,3.59,.12,1.54,.08)
   }else if(m===1){
    truss(0,5);shell(steel,0,5,0,4.2,.54,3.6);shell('#254563',0,5.98,0,3.6,1.5,3);
    for(let j=-1;j<=1;j++)d('l',j===1?gold:cyan,j*1.12,6,1.51,.99,.72,.04);
    shell(cream,0,6.8,0,4.1,.37,3.5);
    d('c',steel,0,7.45,0,.13,1.3,.13);
    let a=clock+n;d('s','#cbd9ea',0,8,0,1.74,.32,1.74,.81*sin(a),0,.81*cos(a));
    d('e',pink,1.1,7.37,0,.116);
    for(let j=-3;j<=3;j++)box3(steel,j,1,3,.09,2.2,.09);
    for(let y of [.3,1,1.8])box3(steel,0,y,3,6,.06,.06)
   }else{
    for(let j of [-2,2]){shell('#827354',0,.83,j,3,1.14,2);shell('#35445a',.25,1.6,j,1.94,.73,1.88);
    for(let t of [-1,1]){d('c',navy,t, .44,j+1,.47,.29,.47,PI/2);d('l',gold,t,1,j+1.05,.36,.22,.1)}}
    d('c',steel,0,3,0,.12,6,.12);
    d('s','#dadbe3',0,6,0,2.08,.36,2,.55,0,.68);
    link(navy,[0,6,0],[-1.3,7.52,1],.09);d('e',pink,-1.3,7.52,1,.2)
   }
  }else if(id===1){
   if(m!==1){
    for(let j=-2;j<=2;j++){
     let h=5+rand(j+n*5)*8;
     d('r',j%2?'#4196cd':'#68cce3',j*1.3,h*.34,-1,1.54,h*.74,3,0,j,.08*j);
     d('r','#13356a',j*1.3+.31,h*.48,.52,.14,h*.7,.16,0,0,j*.067);
     d('r','#e2fcff',j*1.3,h*.93,-1,1.26,h*.2,2.76,0,j,.09*j)
    }
    d('s','#124378',0,.08,1.72,2.24,3.27,1);
    for(let j=-4;j<=4;j++)d('p','#cffbff',j*.49,3.15-.091*j*j,2.49,.28,.62+rand(j+n)*1.6,.45,PI);
    d('r',white,1,.05,3,2.6,.61,1.1)
   }else{
    shell(orange,0,1.7,0,5,3,4);shell(white,0,3.32,0,5.6,.62,4.6);
    for(let j=-1;j<=1;j++)shell(navy,j*1.52,1.8,2,.98,1,.23);
    truss(-1,7);sign(id,0,4.56,1.9);d('s',white,-1,7.3,0,1.45,1.45,1.45)
   }
  }else{
   truss(-2.8,7);truss(2.8,7);box3(steel,0,7,0,7.2,.32,.46);
   if(m===0){
    d('p','#c45129',0,3.3,-.4,4.9,6.7,.18);
    for(let s of [-1,1]){
     box3('#794526',s*1.25,2.3,.23,.2,5.4,.2,0,0,s*.42);
     box3('#ffc27e',s*1.4,1.68,1,.2,4,.2,.5,0,0)
    }
    box3('#c5824d',0,1.8,.24,4.5,.23,.2);
    let a=ledger.motionReduced?0:sin(clock*1.25+n)*.84;
    box3(navy,1.6+a,5.37,1.9,4.7,.14,.16,0,0,-.18);
    d('s',navy,3.82+a,4.86,1.9,.53,.24,.28);
    if(turns%7===4)sign(id,0,6.8,.18)
   }
   if(m===1){
    d('c',cream,0,2.4,0,1.12,4.8,1.12);d('p',orange,0,5.8,0,1.14,2.2,1.14);
    d('s',navy,0,3.65,1,.49,.49,.17);for(let t of [-1,1])d('p',orange,t*1.14,1,0,.73,2.6,.58,0,0,t*.27)
   }
   if(m===2){shell(cream,0,1.4,0,5,2.72,3);box3(navy,0,1.65,1.52,4,.87,.1);box3(orange,0,.52,1.52,4.81,.26,.09)}
   for(let t of [-1,1]){
    shell(navy,t*2.57,6,.36,1.16,1.23,.86);d('e',cream,t*2.57,6,.84,.49,.49,.084);
    if(near)d('flare',gold,t*2.57,6,1,1.28,1.28,1)
   }
   if(m!==1){
    for(let t of [-1,1])box3(navy,t*.57,1.18,3,.13,2.6,.13,0,0,t*.46);
    shell(navy,0,2.65,3,1.72,1.07,1.15);
    for(let t of [-1,1])d('c',steel,t*.51,3.58,3,.51,.81,.51,PI/2);
    d('c',navy,1.18,2.65,3,.48,.86,.48,0,0,PI/2)
   }
  }
 }
 // Compact near-field landmarks. Coordinates are relative to the left verge.
 const ground=['#858ba4','#41536b','#3199ba','#dfa557','#4a325a','#42617a','#48365c','#48a69a','#aaa6a3','#46617b','#35604f','#9d5038','#533360','#214559','#393559','#348164','#564857','#265261','#546181','#596883','#77a6bd','#635890','#d7faff','#243557','#ae9149','#676380','#594956'];
 function districtModel(id,n,near){
  const m=mod(n,3),t=clock+n,c=ground[id-3],brass='#edb653',snow='#eef9ff',jade='#37ae73',charcoal='#202132';
  const orb=(...q)=>d('s',...q),drum=(x,y,z,r,h,col)=>d('c',col,x,y,z,r,h,r);
  const pair=fn=>{fn(-1);fn(1)};
  function windowRow(y,z,len=5){
 if(near)box3(steel,0,y-.46,z,len*1.12,.09,.34);
 for(let j=0;j<len;j++){
 let x=(j-(len-1)*.5)*1.12;
 box3((j+n)%3?cyan:gold,x,y,z,.88,.81,.11);
 if(near){
 box3(navy,x,y,z+.07,.053,.82,.046);
 box3(cream,x-.19,y+.24,z+.074,.29,.056,.04)
 }
 }
 }
  function dome(y,col){orb(col,0,y,0,2.53,2.5,2.53);drum(0,y,0,2.64,.38,steel)}
  function portico(col){for(let j=-2;j<=2;j++){
    drum(j*1.34,2,1,.39,4,col);drum(j*1.34,3.96,1,.54,.4,cream)
   }shell(col,0,4.4,0,7, .57,4)}
  function wheel(x,y,z,r,col){d('ring',col,x,y,z,r,r,1);for(let j=0;j<3;j++)box3(steel,x,y,z,.17,1.94*r,.28,0,0,t+j*PI/3)}
  function tree(x,z,h){drum(x,h*.31,z,.32,h*.62,'#673d2c');for(let j=0;j<3;j++)d('p',['#104431','#157553','#51a052'][j],x,h*(.46+.19*j),z,2.4-.55*j,h*.52,2.4-.55*j)}
  function pipe(x,h,col){drum(x,h*.5,0,.87,h,col);for(let y of [1,h-1,h])drum(x,y,0,.97,.26,steel)}
  function planet(x,y,z,r,col){orb(col,x,y,z,r);d('ring',gold,x,y,z,r*1.42,r*1.42,.5,1.31,.25,.2*sin(t))}
  function crane(){truss(-2,7);box3(brass,0,7,0,7,.5,1);box3(navy,2,5.5,0,.09,3,.1);d('ring',brass,2,4,0,.37,.38,.63)}
  function lens(x,y,z,r){orb(snow,x,y,z,r,r*.7,r*.49);orb(cyan,x,y,z+r*.4,r*.54,r*.53,r*.2);orb(navy,x,y,z+r*.59,r*.25,r*.37,r*.08)}
  function spire(x,h,col){d('p',col,x,h*.5,0,1.39,h,1.22,0,x,x*.12)}
  function cabin(){shell('#8b4836',0,1.63,0,5.56,3.4,4);pair(s=>box3(id===25?snow:'#482d2b',s*1.52,4,0,3.76,.47,4.76,0,0,-s*.49));windowRow(2,2.04,4)}
  box3(c,0,-.73,0,7.4,1.44,8.4);
  if([5,6,9,10,13,18,25].includes(id)){
   for(let j=-1;j<=1;j++)d('r',j===0?c:pal[7],j*.51,-2.66,j*2.61,3.6,2.34+rand(n+j)*.81,2.67,0,n)
  }else if(id!==27){
   for(let v of [-1,1]){
    box3(steel,1.86,-3,v*2.64,.72,4.68,.82);
    box3(charcoal,1.88,-1.66,v*2.64,1.36,.53,1.39);
    box3(brass,1.87,-2,v*2.64,.91,.22,1.01)
   }
   box3(steel,1.91,-3,0,.39,.51,6.36,.58)
  }
  // Replace repeated filler rows with location-specific machines and work crews.
  if(m===0){
   if(id===3){
    shell(cream,0,1.4,0,5,1.23,2.63);shell(steel,.83,2.48,0,2.44,1.39,2.5);
    box3(cyan,1,2.63,1.27,1.71,.64,.09);
    for(let x of [-1.87,0,1.87])pair(s=>{
     d('c',navy,x,.81,s*1.41,.8,.59,.8,PI/2);
     d('c',snow,x,.81,s*1.74,.43,.09,.43,PI/2)
    });
    drum(-1.51,3.14,0,.12,3.46,steel);orb(snow,-1.51,4.8,0,1.43,.26,1.36,.66,0,.64);
    link(navy,[-1.51,4.8,0],[-2.12,5.86,1],.064);orb(pink,-2.12,5.86,1,.14);return
   }
   if(id===5){
    for(let i=0;i<6;i++){
     let r=3.35-i*.49,a=t*1.8+i;
     d('ring',i%2?cyan:snow,0,.19+i*.06,0,r,r,.74,PI/2);
     orb(cream,r*cos(a),.39+i*.06,r*sin(a),.39,.15,.33)
    }
    shell(orange,1.4*cos(t),.88,1.4*sin(t),1.24,.94,.87,.3,t,.36);return
   }
   if(id===6||id===18){
    pair(s=>{box3('#694732',s*2.7,1.87,0,.21,3.76,.24);box3(cream,s*1.55,4,0,3.52,.22,4.4,0,0,-s*.34)});
    for(let x of [-2,0,2]){shell('#925337',x,.78,1,1.63,1.57,1.42);box3(brass,x,.87,1.74,.23,1.49,.12,0,0,.78)}
    d('r',id===6?gold:jade,0,2.05,1,.71,.61,.59);return
   }
   if(id===9||id===10){
    pair(s=>{for(let j=0;j<4;j++)d('r',id===9?'#53386c':'#64b5a2',s*(2.69-.16*j),.72+j*1.43,0,1.24,1.49,2.77)});
    d('r',c,0,6.39,0,3.55,1.54,2.55);
    for(let j=-3;j<=3;j++)d('p',id===9?'#ba95ff':cyan,j*.75,5.16,1,.44,1.45+rand(j+n)*2,.5,PI);return
   }
   if(id===11||id===23){
    shell(steel,0,1.22,1.09,5.8,2.34,1.48);windowRow(1.51,1.86,4);
    for(let x of [-1.53,1.53]){
     orb(navy,x,2.97,0,1.12,1.53,.91);orb(id===11?jade:cream,x,4.5,0,1.19,1,.91);
     if(id===23){orb(brass,x,5.17,0,1.26,.59,1.06);box3(orange,x,5,.85,2.42,.17,.89)}
     else orb('#8bd040',x,4.23,.75,1.06,.38,.55);
     pair(s=>{
 orb(charcoal,x+s*.42,4.67,.84,.16,.23,.14);
 orb(white,x+s*.39,4.75,.967,.048);
 box3(navy,x+s*.46,4.99,.91,.51,.09,.11,0,0,-s*.22);
 let hand=[x+s*1.2,3.36+.43*sin(t*4+x+s),.94];
 link(navy,[x+s*.78,3.36,0],hand,.22);orb(id===11?jade:orange,...hand,.25)
 });box3(pink,x,3,.94,.29,1.14,.12)
    }return
   }
   if(id===17||id===22){
    shell(navy,0,1,0,6.9,1.12,2.81);
    for(let j=0;j<4;j++){
     let x=mod(t*1.42+j*1.64,6.56)-3.28;
     if(id===22){shell([orange,brass,steel,jade][j],x,2.24,0,1.33,1.44,1.18);box3(cream,x,2.23,.61,.16,1.46,.07);d('ring',navy,x,3.01,0,.29,.21,.63)}
     else{orb(j%2?gold:pink,x,1.99,0,.78,.37,.68);orb(cyan,x,2.39,0,.48,.43,.47)}
    }truss(-2.72,6);box3(steel,0,6,0,6,.42,.42);for(let j=-1;j<=1;j++)orb(j===1?jade:pink,j,5.58,.21,.25);return
   }
   if(id===24){
    shell(brass,-.74,1.5,0,3.65,1.76,2.48);shell(steel,-1.39,3,0,2.18,2.33,2.01);
    box3(cyan,-1.36,3.37,1.07,1.71,1.24,.12);
    for(let x of [-1.86,.57])d('c',navy,x,.73,1.26,.74,.58,.74,PI/2);
    box3(navy,1.1,3,0,.27,6,2);
    let y=2.5+sin(t);pair(s=>box3(steel,2.27,y,s*.66,2.5,.22,.29));planet(2.29,y+1.17,0,1.21,'#358afa');return
   }
   if(id===25){
    shell('#ca3857',0,1,0,6,2,2);pair(s=>drum(s*2.85,2.7,0,.107,5.4,cream));
    for(let j=-3;j<=3;j++)box3(j%2?snow:'#f74657',j*.94,5.36,0,.94,.44,3);
    for(let x of [-2,0,2]){orb(navy,x,2.93,0,.68,.99,.68);orb(white,x,2.76,.47,.49,.66,.37);orb(gold,x,3.18,.68,.31,.16,.18);orb(pink,x,3.85,0,.69,.36,.65)}
    return
   }
   if(id===29){
    shell(brass,-2,1,0,2,2,2);let joint=[-1.14,4.66+.56*sin(t),0],end=[1.57,2.44+.61*cos(t),0];
    link(orange,[-2,2,0],joint,.41);orb(steel,...joint,.72);link(brass,joint,end,.36);orb(white,...end,.24);
    orb('#4a91d6',2,.91,0,1.47);
    for(let j=0;j<8;j++){let f=mod(t*2+j*.125,1);d('e',gold,end[0]+sin(j)*f,end[1]+f*1.8-f*f,cos(j)*f,.065)}return
   }
  }
  if(m===0&&![13,18,27,28].includes(id)){
   if(id>=20)farLand(id,n,.65,d,false);
   else if([5,6,7,9,10,15].includes(id)){for(let j=-2;j<=2;j++)d('r',j%2?c:pal[6],j,.4,0,1.21,1+rand(n+j)*3,1.72,0,n)}
   else {pipe(-1,3,steel);pipe(1,2,brass);wheel(0,2,1.1,1.42,cyan)}
   return
  }
  switch(id){
   case 3:
    dome(1.42,snow);drum(0,.67,0,2.61,1.27,cream);windowRow(.82,2.44,3);
    if(m)truss(-2.7,7);else planet(1,5.6,0,.94,'#89b7fe');break;
   case 4:
    pair(s=>truss(2.77*s,9));d('glass',cyan,0,4,0,5.44,8,.28);wheel(0,4,1,2.45,cyan);box3(steel,0,8,0,7,.59,2);break;
   case 5:
    shell('#874635',0,.74,0,6,1.68,3,0,0,.28);drum(0,3.6,0,.126,6.6,cream);
    for(let j=0;j<2;j++)d('s',j?cream:'#e77e47',0,3+j*2,0,1.94-j*.37,.89,.32);
    if(m)box3(navy,1,6.5,0,1.91,.94,.11);break;
   case 6:
    d('obelisk','#ffc777',0,3.6,0,4.46,7.2,4.46,0,.785);d('obelisk',gold,0,6.79,0,.65,1.04,.65,0,.785);
    lens(0,3.2,1.87,.74);pair(s=>{box3('#cb8749',s*2.56,2.5,2,.81,5,.81);d('obelisk',gold,s*2.56,5.47,2,.62,1,.62)});break;
   case 7:
    dome(2,'#44436b');drum(0,1,0,2.5,2,steel);d('c',charcoal,1,4.84,1,.73,5,.73,.36,0,-.6);
    orb('#100f24',0,8,0,2.18);d('ring',gold,0,8,.18,2.26,2.26,1.8);break;
   case 8:
    shell(steel,0,2,0,6,1.27,2);
    for(let j=0;j<3;j++){
     let x=mod(j*2+t,6)-3;orb('#8ca4bc',x,3.26,0,.73,.71,.69);orb(navy,x,3.99,.13,.51);orb(pink,x,4,.57,.16);
     d('p',gold,x,3.8,.73,.19,.62,.19,PI/2);box3(cream,x+.6,3.56,0,.23,1.46,.52,0,0,-.6)
    }crane();break;
   case 9:
    for(let j=-2;j<=2;j++)spire(j,5+rand(j+n)*7,j%2?'#885fdb':'#42cae6');
    pair(s=>{drum(s*2,1.27,2,.27,2.5,cream);orb(pink,s*2,2.6,2,1.53,.78,1.35);d('e',cyan,s*2,2.33,2,1.43,.14,1.29)});break;
   case 10:
    portico('#88c9b3');d('ring',cyan,0,6.7,0,2.24,2.24,1);pair(s=>{for(let j=-1;j<=1;j++)d('c','#ff7477',s*2,1.04,2,.14,2.8,.15,0,0,j*.54)});break;
   case 11:
    portico(cream);dome(4.83,snow);orb(jade,0,6.55,1.84,1.42,.81,1);pair(s=>orb(gold,s*.62,7.03,2.47,.35));box3(pink,0,3.24,2,.45,2.2,.32);break;
   case 12:case 23:
    for(let j=-1;j<=1;j++){
     let h=4+(m+j+3)%3*1.36;pipe(j*2.24,h,id===12?orange:cyan);
     for(let k=0;k<3;k++){let f=mod(t*.44+k/3,1);orb(id===12?'#b8ea93':snow,j*2.24+f*f,h+f*3,0,.42+f,.58+f,.45+f)}
    }if(id===23)wheel(0,2,1.8,1.87,white);else box3(steel,0,1,1,6,.45,.52);break;
   case 13:case 18:
    tree(-2,-1,10+m);tree(1,-2,7);
    if(id===13){if(m)cabin();else{orb('#804622',1,2.35,2,1.74,2.52,1);orb('#bf7235',1,4.44,2,1.16);orb('#d49050',1,4.09,3,.68,.42,.29);orb(charcoal,1,4.24,3.27,.25,.14,.095);
    pair(v=>{orb(charcoal,1+v*.43,4.7,3,.245,.23,.1);orb(gold,1+v*.42,4.71,3.08,.086);
     orb('#8b4325',1+v*1.6,2.48,2,.57,1.92,.65);orb('#cd8245',1+v*1.6,.8,2,.52,.59,.61);
     orb('#5d312a',1+v*.72,.28,2.3,.71,.39,1.13);
     for(let j=0;j<3;j++)d('p','#b46134',1+v*(1.08+.31*j),4-j*.27,2.34,.45,1.46,.41,0,0,v*2.29)
    })}}
    else{orb(jade,0,2,1,2.53,1.55,1.3);link(jade,[1,2,1],[2,6,1],.72);orb('#84bc42',2,6,1,1.36,.83,.75);orb(navy,2,6.28,1.71,.21);pair(s=>drum(s,1,1,.42,2,jade))}break;
   case 14:
    pair(s=>truss(s*2.9,6));orb('#ff7932',0,5,0,2.53);d('e','#ffdf72',0,5,.68,2.29);wheel(0,5,-.45,3,orange);
    for(let j=0;j<10;j++)box3(brass,3.41*sin(j*.628+t*.2),5+3.41*cos(j*.628+t*.2),0,.45,1,.57,0,0,-j*.628-t*.2);break;
   case 15:
    for(let j=0;j<3;j++)box3(j===2?brass:'#452757',j===2?0:j?1.71:-1.71,j===2?.58:3.77,0,.62,7.74,.8,0,0,j===2?1.57:j?.46:-.46);
    lens(0,3.2,.6,1.63);break;
   case 16:
    for(let j=0;j<12;j++){let x=j%3*2-2,y=1+2*Math.floor(j/3)+.31*sin(t+j);d('glass',cyan,x,y,0,1.88,1.88,1.88);box3(j%4?cyan:pink,x,y+.92,.94,1.88,.065,.08);box3(white,x+.91,y,1,.081,1.9,.08)}
    break;
   case 17:
    shell(steel,0,2,0,3.85,4,3.21);windowRow(2.64,1.62,3);shell(brass,0,4.3,0,5,.63,4.5);
    for(let j=0;j<7;j++)box3(j%2?white:orange,2.44,1+j*.89,2,.35,.9,.36);planet(-1,6,0,1.1,'#c386ed');break;
   case 19:
    pair(s=>truss(s*2.65,9));for(let j=0;j<3;j++)box3(steel,0,7+j*.62,0,7,.38,3);
    wheel(0,4,0,2.5,orange);pair(s=>d('p','#815146',s*1.65,6,1,1.29,4.6,1.19,PI));break;
   case 20:
    drum(0,.59,0,2.41,1,steel);drum(0,6.44,0,2.41,1,steel);
    d('beam',cyan,0,3.56,0,2.37,5.63,2.39);orb(jade,0,3.8+.2*sin(t),0,1.55,1.86,1.27);
    pair(s=>{
 orb(navy,s*.62,4,1.16,.42,.72,.23);
 d('ring',orange,s*.62,4,1.38,.48,.73,.58);
 orb(cyan,s*.62-.13,4.25,1.4,.104);
 for(let j=0;j<4;j++)d('ring',cyan,s*(1.63+.27*sin(j+t)),1.18+mod(j*1.3+t,4.85),.82,.15,.15,.26);
 for(let j=0;j<3;j++)d('p',j%2?cyan:jade,s*(2.3+.42*j),1,1,.28,1.8+.8*sin(j+t),.29,0,0,.21*sin(t+j))
 });
 {
 box3(orange,1.37,4.61,1.14,.23,2.42,.21);box3(orange,1.09,3.48,1.17,.74,.23,.23);
 orb(navy,0,3.09,1.32,.43,.27,.22);d('ring',orange,0,3.06,1.47,.44,.29,.76)
 }break;
   case 21:
    pair(s=>truss(s*2.8,8));box3(navy,0,4,0,5.58,7,.25);orb(cream,0,4.33,.16,2.13,2.13,.12);
    for(let j=-3;j<=3;j++)box3(j%2?navy:white,j*.77,7.63,0,.75,.69,.33,0,0,.21);box3(white,0,8.46,0,5.66,.38,.4,0,0,.21*sin(t));break;
   case 22:
    shell(steel,0,.72,0,6,1.4,3);orb(blueHorse,0,4,0,2.24,1.13,1);
    pair(s=>link(blueHorse,[s*1.42,4,0],[s*1.72,1.4,0],.36));link(blueHorse,[1,4,0],[1.74,6.63,0],.79);
    orb(blueHorse,2.22,6.66,0,1.18,.76,.63);orb(pink,2,6.96,.58,.18);d('p',blueHorse,1.7,7.52,0,.31,1,.34);break;
   case 24:
    pair(s=>truss(s*2.91,9));for(let j=0;j<3;j++){box3(brass,0,.21+j*3,0,6,.37,3);planet(0,1.66+j*3,0,1.21,[pink,cyan,orange][j])}break;
   case 25:
    cabin();d('glow',ice,0,6.44,0,2.36);orb(navy,0,6.32,0,1,1.57,.93);orb(white,0,6, .63,.79,1,.52);orb(gold,0,6.84,1,.4,.18,.34);
    for(let j=-3;j<=3;j++)d('e',j%2?gold:pink,j*.76,3.3,2.21,.14);break;
   case 26:
    shell(steel,0,4,0,6,8,2);
    for(let j=0;j<9;j++){box3(navy,0,j*.82+.66,1,5.61,.67,.17);d('l',j%2?cyan:gold,2,j*.82+.66,1.12,.36,.16,.06)}
    shell('#3861b7',0,4,1.4,5,3.44,.33);box3(white,0,3.77,1.58,4.58,2.34,.07);box3(pink,2,5.26,1.59,.6,.58,.06);
    box3('#5687e8',0,3.77,1.64,Math.max(.04,3.6*mod(t*.3,1)),.29,.05);break;
   case 27:
    box3('#bba154',0,3.44,0,6.49,7,.6);box3('#48392c',0,2.5,.39,2.56,5,.11);d('l',cream,0,6.5,.43,3.44,.22,.12);break;
   case 28:
    if(m){pair(s=>{box3('#9a5931',s*2.5,3.4,0,.72,7,.81)});shell('#cd8647',0,7,0,6.75,.87,6);drum(0,9.5,0,1.82,4,cream);d('ring',cream,1.71,9.5,0,1.26,1.26,3)}
    else{shell(pink,0,2,0,6,3.3,4);shell(white,0,.64,0,6.3,1.35,4.33);for(let j=0;j<4;j++)box3(cream,-1+j*.84,3.66,0,.36,.12,3.81)}break;
   case 29:
    crane();planet(1.87,2.5,0,1.48,'#427cd3');wheel(-1,2,1,1.73,brass);for(let j=0;j<7;j++)d('e',gold,.44+sin(j),2+mod(t*3+j*.33,1.6),1,.066);break;
  }
 }
 const blueHorse='#2362de';
 batch('obelisk',new T.ConeGeometry(1,1,4),36);
 return {lighting,installation,districtModel}
}

// Peripheral incident vignettes use the same timeline as the radio ticker.
function incidentStage(d,p){
 if(news<0||ledger.quality===0||stagePos()<30||stagePos()>167)return;
 const t=runTime,{sin,cos,PI}=Math,phase=(stagePos()-30)/137,orange='#ff832d',navy='#101a33';
 const scale=Math.min(1,phase*13,(1-phase)*12);
 p(-Math.min(14,innerWidth/innerHeight*13),8.65+.45*sin(t),-23,.34,0,.08*sin(t),scale*.82);
 const orb=(...a)=>d('s',...a),plate=(...a)=>d('shell',...a);
 switch(news){
 case 14:{
 // The saucer is using a farm field as a drawing pad.
 plate('#507b28',0,-1.6,0,6,.24,4.9,.34);
 for(let j=0;j<3;j++){
 const x=(j-1)*1.65;
 d('ring',gold,x,-1.38,.2,.72,.72,.64,1.23);
 d('ring','#e6bc52',x,-1.38,.23,.43,.43,.54,1.23)
 }
 const x=1.69*sin(t*2);
 d('beam',ice,x,.08,0,.68,2.9,.61);
 orb('#8c90bd',x,1.63,0,1.2,.28,1);orb(ice,x,1.91,0,.59,.48,.54);
 for(let j=-2;j<=2;j++)orb(j%2?pink:gold,x+j*.43,1.63,.91-j*j*.07,.109);
 break
 }
 case 15:{
 orb('#c7d7f2',.88,.31,0,1.94);
 for(let j=0;j<5;j++)orb('#7c83a3',.88+sin(j*1.26)*1.24,.31+cos(j*1.26)*1.24,1.44,.18+.06*j,.23,.12);
 plate(navy,-.7,-.68,2,3.7,1.9,.24);
 for(let j=-2;j<=2;j++){
 plate(j%2?white:navy,-.7+j*.72,.46,2,.72,.44,.32);
 plate(j%2?navy:white,-.7+j*.72,.75+(j+2)*.18*(1+sin(t*5)),2,.74,.42,.31,0,0,.24*(1+sin(t*5)))
 }
 for(let j=0;j<2;j++)plate(white,-.7,-.55-j*.52,2.15,2.7-j*.54,.15,.066);
 break
 }
 case 16:{
 orb('#3382b7',0,0,0,2.6,.48,1.92);
 orb('#7edf74',0,1,0,1.24,1.38,.99);
 for(let s of [-1,1]){
 orb(navy,.47*s,1.24,.89,.33,.48,.19);
 d('ring',gold,s*.47,1.24,1.09,.4,.52,.46);
 plate(orange,2.42*s,-.26,0,.49,1.46,.72,0,0,s*sin(t*4));
 for(let j=0;j<4;j++)d('ring',ice,s*(1.82+.27*sin(j+t)),mod(j+1.4*t,4)-1,1.39,.15,.15,.26)
 }
 plate(gold,1.12,1.7,.88,.21,2.13,.21);orb(navy,0,.63,1,.32,.18,.18);
 break
 }
 case 0:case 8:case 10:
  orb(news===10?'#c8bdb0':sin(13*t)>.36?gold:'#de6c36',0,0,0,1.9);
  if(news===0)for(let j=0;j<8;j++){let a=j*.785+t;plate('#ff8034',2.36*sin(a),2.36*cos(a),0,.32,.73,.41,0,0,-a)}
  if(news===8){plate(navy,0,0,1.92,2.6,1.27,.3);plate(pink,-.95,0,2.12,.19,.79,.25);plate(white,1.42,0,1.92,.28,.62,.27)}
  if(news===10)for(let j=-1;j<=1;j++)plate(gold,j*.34,.62,1.83,.27,1.1,.21,0,0,.5);
  break;
 case 1:
  orb('#89ace0',0,1,0,2.4,.54,1.82);orb(ice,0,1.51,0,1.25,.71,.95);d('beam',ice,0,-1.8,0,1.65,5,1.65);
  {let h=-2.5+sin(t*2);plate(white,0,h,0,2,1,1);plate(navy,-.31,h,0,.63,1.05,1.02);plate(white,.9,h+.46,0,.85,.81,.78);plate(pink,1.1,h+.34,.37,.8,.38,.24);
  for(let s of [-1,1])plate(navy,s*.65,h-.65,.2,.22,.88,.27,0,0,s*.36)}
  break;
 case 2:case 5:
  plate(news===2?navy:gold,0,0,0,4.8,3,.33);plate(white,0,0,.2,4.4,2.45,.12);
  if(news===2){plate(navy,0,0,.31,3.9,.62,.12);let f=mod(t*.3,1);plate(ice,1.89*(f-1),0,.42,.08+3.7*f,.39,.08)}
  else for(let j=-1;j<=1;j++)plate(j?navy:pink,0,j*.58,.33,3.45,.34,.16);break;
 case 3:case 7:
  for(let j=-2;j<=2;j++){let h=sin(t*2+j);d(news===3?'r':'shell',j%2?ice:'#47b379',j*1.1,h,0,1,news===3?1:.2,1,0,t*.2,h*.76)}break;
 case 4:
  plate(navy,0,1,0,4.56,.82,1);for(let j=0;j<7;j++)d('l',ice,j*.63-2,.36-mod(t*5+j,3),0,.173,1.54,.21);break;
 case 6:
  orb('#54b648',0,0,0,1.92,1.22,1);orb('#82ee68',1.4,1.22,0,1.15,.87,.84);orb(navy,1.6,1.42,.81,.16);
  for(let s of [-1,1])plate('#48ae54',s*.78,-1.2,0,.68,1.5,.68,0,0,s*sin(t*6)*.62);break;
 case 9:case 11:
  for(let s of [-1,1]){let h=.38*sin(t*5+s);orb(news===9?s>0?pink:ice:'#657189',s*1.28,h,0,1,1.22,.84);
  for(let j of [-1,1])orb(navy,s*1.28+j*.38,h,.77,.23,.39,.13);
  if(news===11){orb(gold,s*1.28,h-.42,.84,.42,.2,.27);plate(white,s*2.3,h,0,.42,2,.31,0,0,s*sin(t*13))}}
  break;
 case 12:case 13:
  if(news===12){d('ring',gold,0,0,0,1.82,1.82,2.6);for(let j=0;j<9;j++){let a=j*.698+t;plate(gold,1.93*sin(a),1.93*cos(a),0,.45,.74,.47,0,0,-a)}}
  else{plate('#ffb274',0,0,0,2.8,2.5,.84);for(let j=0;j<4;j++)plate('#ffd58b',j*.67-1,-1.6,0,.56,j===1?3.15:1.2,.74)}
 }
}

// One local light follows the strongest nearby source. No shadow-map passes.
function lightRunner46(zone,x,y,light,rim,sun){
 const hue=pal[10],night=[3,7,16,17,19,20,26].includes(zone);
 sun.position.x=zone%3===2?9:-9;
 if(boss>=0&&!win&&!ledger.motionReduced){
 const hot=1-life/3;
 rim.color.set(hot>.5?'#ff4d86':ice);rim.intensity+=.72+1.6*hot+2*retaliation;
 sun.intensity*=.86
 }
 if(!light.visible)return;
 let energy=0,c=hue,px=0,pz=0;
 const relay=(v,t,a,b)=>{if(v>energy){energy=v;c=t;px=a;pz=b}};
 if(rush||powers.shield)relay(rush?11:6,rush?gold:ice,x+1.35,1.22);
 for(const o of items){
 const z=o.z-dist;
 if(o.done||z< -2||z>6)continue;
 const col=powerColors[o.k]||({coin:gold,seal:pink,portal:pink,target:ice,signal:'#94ff69',pulse:gold})[o.k];
 if(col)relay((o.k==='coin'?2:10)*Math.max(0,1-Math.abs(z-1)/5),col,o.l*2.5+.65,-z)
 }
 relay((night?10:5)*(1-Math.abs(mod(dist,6)-3)/3),hue,x<0?-3.4:3.4,1);
 light.position.set(px,1.7+Math.min(y,1),pz);light.color.set(c);light.intensity=energy
}
function bridge46(id,n,z,d){
 const c=pal[10],steel='#233453',timber=[5,13,18].includes(id),iceberg=[1,25].includes(id);
 if(iceberg||id===27)return;
 for(const s of [-1,1]){
 const x=s*4.65;
 d('b',timber?'#633323':steel,x,2.8,0,.43,6,.53);
 d('l',c,x,3.6,.29,.11,3.8,.06);
 d('b',timber?'#d38f45':'#7d91aa',x,5.76,0,.61,.46,.69);
 for(let j=0;j<2;j++){
 const a=j?1:-1;
 d('b',timber?'#985839':'#506285',x,3,a*3,.15,8.02,.15,a*.83);
 d('l',c,x,4.85,a*.47,.16,.14,.3)
 }
 d('flare',c,x,5.9,.2,.62);
 if(z<34)d('shade','#080c28',s*3.38,.05,.82,.68,1,2.6,0,-s*.35)
 }
 if([4,8,11,16,19,22,26,29].includes(id)){
 d('b',steel,0,6.11,0,9.79,.64,.59);
 for(let j=-4;j<=4;j++)d('l',j%2?c:white,j,6.13,.315,.83,.14,.05);
 d('shade',ink,0,.046,0,5.3,1,1.6)
 }
}
// Each landmark is anchored to one straight section, outside the three lanes.
function landmark46(id,n,z,d,link){
 const {sin,cos,PI}=Math,t=ledger.motionReduced?0:runTime,a=t+n,s=mod(n+id,64)<32?-1:1,x=s*7.4,c=pal[10],navy='#192642',metal='#637a99';
 if(id===0||id===12||id===23){
 const y=5.35+sin(a)*.57,b=x+sin(.6*a)*1.1;
 d('s',id===0?'#314653':white,b,y,0,1.64,.86,.95);
 d('s','#39759a',b-s*.91,y+.12,.3,.86,.64,.71);
 d('b',navy,b+s*2,y+.18,0,2.64,.28,.32,0,0,s*.19);
 d('b',navy,b,y+.93,0,.11,.76,.11);
 for(let j=0;j<2;j++)d('b',navy,b,y+1.31,0,6.61,.065,.13,0,t*14+PI*j/2);
 d('l',pink,b+s*3.27,y+.47,0,.21,.22,.22);
 d('beam',id===0?'#fff5ac':ice,b-s*1.08,y-2.97,0,1.65,5.3,1.65,0,0,-s*.26+.2*sin(a));
 d('flare',white,b-s*.57,y-.66,.41,.71);
 }else if([1,18,25].includes(id)){
 for(let j=-2;j<=2;j++){
 const h=(4.2+3*rand(j+n))*(id===25?.65:1);
 d('p',j%2?'#75bcec':'#b9f8ff',x+j*.57,h*.37,j*.61,1.08,h,1.2,0,0,.16*j);
 d('p',white,x+j*.57-.051*h*j,h*.73,j*.61,.4,h*.32,.45,0,0,.16*j)
 }
 for(let j=0;j<22;j++)d('e',white,x+2.6*sin(a*.53+j),mod(j*1.76-t*1.7,8),cos(j*3)*3,.056)
 }else if([2,6,14].includes(id)){
 for(let j=0;j<31;j++){
 const u=mod(j/31+t*.46,1),q=t*5+j*2.4,r=.17+u*1.53;
 d('r',j%2?'#eb9953':'#b75e39',x+r*cos(q)+u*sin(a),u*5,r*sin(q),.11+.19*u,.086,.16)
 }
 d('shade',ink,x,0,0,1.4,1,1)
 }else if(id===5||id===10||id===20){
 for(let j=0;j<7;j++){
 const b=x+.81*sin(a+j),h=1.14+j*.45+.59*sin(a+j*4),f=3*cos(a*.67+j);
 d('s',j%2?'#15bace':gold,b,h,f,.52,.21,.2);
 d('p',c,b+s*.52,h,f,.21,.33,.09,0,0,s*1.57);
 d('s',ink,b-s*.3,h+.04,f+.147,.064);
 d('ring','#9ffaff',b,mod(t*1.8+j,7),f,.1,.11,.17)
 }
 }else if([3,7,17,21,24].includes(id)){
 const y=4+.63*sin(a),spin=t*.72;
 d('s',metal,x,y,0,.91,.91,.91);
 d('ring',c,x,y,0,1.12,1.12,.84,.24,spin);
 for(let k of [-1,1]){
 for(let j=0;j<4;j++)d('b',j%2?'#3842b1':'#5d79dd',x+k*(1.26+j*.56),y,0,.51,1.23,.1,spin);
 d('l',gold,x+k*2.06,y,0,2.54,.075,.14)
 }
 d('flare',c,x,y,.96,.81)
 }else if(id===13||id===9||id===8){
 for(let j=0;j<7;j++){
 const b=x+sin(a*.52+j)*2,h=3.86+sin(a*1.06+j)*1.4,f=cos(a*.5+j)*2.45;
 d('s',navy,b,h,f,.18,.18,.38);
 for(let k of [-1,1])d('s',id===9?pink:white,b+k*.42,h+.24*sin(a*6+j),f,.51,.07,.18,0,0,k*sin(a*6+j))
 }
 }else if([11,22,28,29].includes(id)){
 d('b',navy,x,2.76,0,2.63,.41,24);
 for(let j=0;j<3;j++){
 const f=mod(t*7+8*j,24)-12;
 d('shell',[pink,ice,gold][j],x,3.36,f,1.63,.68,3.36);
 d('shell',metal,x,3.84,f,1.42,.61,1.72);
 for(let k of [-1,1])d('l',white,x+k*.53,3.4,f+1.71,.28,.16,.07)
 }
 }else{
 const col=id===15?gold:c;
 for(let j=-2;j<=2;j++){
 const h=2.2+sin(a+j)*1.55;
 d('glass',col,x,h*.5,j*.87,.56,h,.56);
 d('l',col,x,h,j*.87,.57,.13,.56)
 }
 d('ring',col,x,5,0,1.48,1.48,.8,0,.56*sin(a));
 d('s',white,x,5,0,.84,.55,.52);d('s',navy,x-.22*s,5,.46,.29,.36,.18)
 }
}
