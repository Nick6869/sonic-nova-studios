'use strict';
// Painted atmosphere cached once per region or viewport change.
function atmosphere(ctx,w,h,zone,home,palette){
 const {sin,cos,PI,min,max,abs,floor}=Math,TAU=PI*2;
 let seed=681+zone*151;
 const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 function halo(x,y,r,c,alpha=1){
 let grad=ctx.createRadialGradient(x,y,0,x,y,r);
 grad.addColorStop(0,c);grad.addColorStop(.34,c+'80');grad.addColorStop(1,c+'00');
 ctx.globalAlpha=alpha;ctx.fillStyle=grad;ctx.fillRect(x-r,y-r,r*2,r*2);ctx.globalAlpha=1
 }
 function oval(x,y,a,b,c,angle=0){
 ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,a,b,angle,0,TAU);ctx.fill()
 }
 function grad(y,y2,colors){
 let f=ctx.createLinearGradient(0,y,0,y2);
 colors.forEach((c,i)=>f.addColorStop(i/(colors.length-1),c));return f
 }
 const k=palette,night=home||[3,4,7].includes(zone);
 ctx.fillStyle=grad(0,h,home?['#060e29','#19174b','#462071','#141b49','#060821']:['#0b1133','#1b1546','#090c27','#040722']);ctx.fillRect(0,0,w,h);
 // Turbulent, soft-edged clouds. Use a small texture for the large scales.
 let tile=document.createElement('canvas');tile.width=360;tile.height=216;
 let c=tile.getContext('2d'),pixels=c.createImageData(360,216),lattice=Array.from({length:65536},rnd);
 function noise(x,y){
 let i=floor(x),j=floor(y),u=x-i,v=y-j;
 u=u*u*(3-2*u);v=v*v*(3-2*v);
 let q=(i+j*257)&65535;
 return (lattice[q]*(1-u)+lattice[(q+1)&65535]*u)*(1-v)+(lattice[(q+257)&65535]*(1-u)+lattice[(q+258)&65535]*u)*v
 }
 for(let i=0;i<360*216;i++){
 let u=(i%360)/360,v=floor(i/360)/216,f=0;
 for(let a=1;a<=32;a*=2)f+=noise(u*a*5,v*a*4)/a;
 let band=Math.max(0,1-abs(v-(home?.97:1.19)+u*.76+.11*sin(u*8+f*3))*2.55);
 let value=max(0,(f-.6)*band),p=i*4;
 pixels.data[p]=85+145*u;pixels.data[p+1]=88+62*f;pixels.data[p+2]=255;pixels.data[p+3]=min(224,value*value*310)
 }
 c.putImageData(pixels,0,0);
 ctx.globalCompositeOperation='screen';ctx.drawImage(tile,0,0,w,h);ctx.globalCompositeOperation='source-over';
 if(home){halo(.78*w,.48*h,h*.66,'#a340ba',.74);halo(.52*w,.53*h,h*.4,'#2478ee',.63)}
 if(!home){
 let stops=['#090f38',k[0],k[1],k[2],k[3]];
 ctx.fillStyle=grad(-h*.022,h*.314,stops);ctx.fillRect(0,0,w,h*.325)
 }
 let px=min(w,h)/540;
 for(let i=0;i<1250;i++){
 let x=rnd()*w,y=rnd()*h;
 if(!home&&y>.158*h&&y<.4*h)continue;
 let r=(.27+rnd()**5*1.24)*px;
 ctx.globalAlpha=.33+.65*rnd();
 oval(x,y,r,r,i%5?'#fcfaff':'#9ae7ff');
 if(i%47===0){ctx.globalAlpha=1;halo(x,y,10*px,'#5a92ff',.56);oval(x,y,px*.5,px*5,'#f9ffff');oval(x,y,px*3.7,px*.52,'#b9e6ff')}
 }
 ctx.globalAlpha=1;
 if(home){
 for(let i=0;i<6;i++){
 let x=rnd()*w,y=rnd()*h*.86,r=(60+rnd()*95)*px;
 let ray=ctx.createLinearGradient(x,y,x+r,y-r*.45);ray.addColorStop(0,'#a8ecffdd');ray.addColorStop(1,'#a8ecff00');
 ctx.strokeStyle=ray;ctx.lineWidth=px*1.4;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+r,y-r*.45);ctx.stroke();halo(x,y,px*5,'#8eddfa')
 }
 return
 }
 paintHorizon(ctx,w,h,zone,k,rnd,halo,oval,grad,noise)
}

// Procedural surface maps are created once. The world still draws in batches.
function studioMaterials(T,batches,batch,cube){
 function texture(w,h,paint){
 let c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h);
 let t=new T.CanvasTexture(c);t.anisotropy=4;t.colorSpace=T.SRGBColorSpace;return t
 }
 function circular(c,w,h){
 let q=c.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);
 for(let [t,a] of [[0,1],[.24,.89],[.56,.45],[.86,.07],[1,0]])q.addColorStop(t,'rgba(255,255,255,'+a+')');
 c.fillStyle=q;c.fillRect(0,0,w,h)
 }
 let disc=texture(128,128,circular);
 let plane=new T.PlaneGeometry(2,2);plane.rotateX(-Math.PI/2);
 batch('pool',plane,240,false,.88);
 batches.pool.material.map=disc;
 batches.pool.material.blending=T.AdditiveBlending;
 batches.shade.geometry=plane;batches.shade.material.map=disc;batches.shade.material.opacity=.87;
 batches.shade.material.polygonOffset=true;batches.shade.material.polygonOffsetFactor=-1;
 // Recessed curtain wall panels, lit offices and reflective mullions.
 batch('office',cube,130);
 batches.office.material.map=texture(192,384,(c,w,h)=>{
 c.fillStyle='#1a213c';c.fillRect(0,0,w,h);
 for(let j=0;j<12;j++)for(let i=0;i<6;i++){
 let x=i*32,y=j*32,q=rand(i+j*16+55),on=q>.64;
 c.fillStyle=on?(q>.82?'#ffe3ac':'#a4ecfd'):'#40557c';c.fillRect(x+3,y+4,27,22);
 c.fillStyle='#181b3788';c.fillRect(x+3,y+4,27,3+q*6);
 c.fillStyle='#bccfff99';c.fillRect(x,y+29,32,1);c.fillRect(x,y,1,32);
 }
 });
 batches.office.material.shininess=52;
 // A second UV set runs continuously over eight road sections.
 batch('road',cube.clone(),180);
 const span=new T.InstancedBufferAttribute(new Float32Array(180),1);
 batches.road.geometry.setAttribute('span46',span);
 const wear=texture(512,1024,(c,w,h)=>{
 c.fillStyle='#ffffff';c.fillRect(0,0,w,h);
 // Rutted wheel tracks, patched seams and chips, baked once.
 for(let lane of [101,256,411])for(let side of [-1,1]){
 const x=lane+side*39;
 const strip=c.createLinearGradient(x-16,0,x+16,0);
 strip.addColorStop(0,'#19223400');strip.addColorStop(.5,'#19223420');strip.addColorStop(1,'#19223400');
 c.fillStyle=strip;c.fillRect(x-16,0,32,h);
 for(let j=0;j<185;j++){
 c.fillStyle='#161a3211';c.fillRect(x-9+rand(j+lane)*18,rand(j+21)*h,1,5+rand(j*5)*65)
 }
 }
 for(let j=0;j<5500;j++){
 c.fillStyle=j%3?'#30334715':'#0a15332e';
 c.fillRect(rand(j)*w,rand(j+414)*h,1+rand(j*19)*2,1+rand(j*12)*3)
 }
 for(let i=0;i<14;i++){
 let x=rand(i+90)*w,y=rand(i+43)*h;
 c.beginPath();c.moveTo(x,y);
 for(let j=0;j<16;j++){
 x+=rand(i*47+j)*13-5;y+=rand(i+j*117)*10-3;c.lineTo(x,y);
 if(j%5===2){c.lineTo(x-14,y+11);c.lineTo(x,y)}
 }
 c.lineWidth=1.2;c.strokeStyle='#1921345c';c.stroke()
 }
 for(let y=64;y<h;y+=256){
 c.fillStyle='#35405980';c.fillRect(0,y,w,3);
 for(let x of [32,54,152,172,340,360,458,480]){
 c.fillStyle='#283148a8';c.fillRect(x-3,y-7,6,6);c.fillStyle='#ffffffb0';c.fillRect(x-2,y-6,4,2)
 }
 }
 });
 wear.colorSpace=T.NoColorSpace;wear.wrapT=T.RepeatWrapping;wear.anisotropy=4;
 const wet={value:0},shineColor={value:new T.Color()};
 batches.road.userData.finish={wet,shineColor};
 
 batches.road.material.map=texture(512,128,(c,w,h)=>{
 let q=c.createLinearGradient(0,0,w,0);
 for(let [t,col] of [[0,'#313958'],[.08,'#909bac'],[.13,'#eeedff'],[.25,'#cfcfe0'],[.44,'#fcfbff'],[.58,'#fffffd'],[.78,'#c7bfd8'],[.88,'#ebf2ff'],[1,'#494568']])q.addColorStop(t,col);
 c.fillStyle=q;c.fillRect(0,0,w,h);
 for(let i=0;i<4200;i++){
 c.fillStyle=i%4?'#12102b18':'#ffffff23';c.fillRect(rand(i)*w,rand(i+44)*h,1,1+rand(i+2)*6)
 }
 c.fillStyle='#241e412e';for(let i of [78,117,235,277,395,434])c.fillRect(i,0,5,128);
 for(let i of [36,469])for(let j=0;j<7;j++){c.fillStyle='#121b3d9a';c.fillRect(i,j*18,8,4)}
 });
 // Printed maintenance plates are part of the deck texture, no extra geometry.
 const deck=batches.road.material.map,dc=deck.image.getContext('2d');
 for(let side of [-1,1]){
 dc.save();dc.translate(256,0);dc.scale(side,1);
 dc.fillStyle='#14204459';dc.fillRect(176,0,2,128);dc.fillRect(194,0,1,128);
 for(let j=0;j<4;j++){
 dc.fillStyle='#d6efff99';dc.fillRect(182,j*32+3,7,16);
 dc.fillStyle='#35415caa';dc.fillRect(182,j*32+20,7,4)
 }
 for(let x of [68,168])for(let y of [8,120]){
 dc.fillStyle='#0c183d72';dc.beginPath();dc.arc(x,y,2.7,0,Math.PI*2);dc.fill();
 dc.fillStyle='#ffffffba';dc.fillRect(x-1,y-1,3,1)
 }
 dc.strokeStyle='#12153327';dc.lineWidth=1.1;dc.beginPath();dc.moveTo(60,0);dc.lineTo(60,22);dc.lineTo(74,36);dc.lineTo(74,93);dc.lineTo(60,107);dc.lineTo(60,128);dc.stroke();
 dc.restore()
 }
 deck.needsUpdate=true;batches.road.material.shininess=27;batches.road.material.specular.set('#363749');
 batch('foil',new T.ConeGeometry(1,1,17,5),12);
 let hat=batches.foil.geometry,pos=hat.attributes.position;
 for(let i=0;i<pos.count;i++){let x=pos.getX(i),z=pos.getZ(i),y=pos.getY(i);let r=1+.12*Math.sin(Math.atan2(z,x)*5+y*11);
 pos.setXYZ(i,x*r+.13*y,y,z*r+.078*y)}
 batches.foil.geometry=hat.toNonIndexed();batches.foil.geometry.computeVertexNormals();batches.foil.material.shininess=45;batches.foil.material.specular.set('#e7ffff');
 batch('sea',cube,4);
 batches.sea.material.map=texture(256,512,(c,w,h)=>{
 let q=c.createLinearGradient(0,0,w,0);q.addColorStop(0,'#222956');q.addColorStop(.5,'#8ab3e8');q.addColorStop(1,'#fbffef');
 c.fillStyle=q;c.fillRect(0,0,w,h);for(let j=0;j<950;j++){
 c.fillStyle=j%5?'#fdfffc29':'#08164526';c.fillRect(rand(j)*w,rand(j+14)*h,2+rand(j+6)*24,.7)
 }});
 batch('lagoon',new T.CylinderGeometry(1,1,1,72),2);
 batches.lagoon.material.map=texture(384,384,(c,w,h)=>{
 let q=c.createRadialGradient(192,192,0,192,192,192);q.addColorStop(0,'#1d5fb9');q.addColorStop(.67,'#468be5');q.addColorStop(.91,'#65d8ff');q.addColorStop(1,'#e8fdff');c.fillStyle=q;c.fillRect(0,0,w,h);
 for(let i=0;i<1450;i++){c.fillStyle='#b5faff3c';c.fillRect(rand(i+5)*w,rand(i+73)*h,1+rand(i)*6,1)}
 });
 batch('falls',cube,290);
 batches.falls.material.map=texture(96,256,(c,w,h)=>{
 let q=c.createLinearGradient(0,0,0,h);q.addColorStop(0,'#ffffff');q.addColorStop(.31,'#a8dafa');q.addColorStop(.8,'#43398e');q.addColorStop(1,'#1f166b');
 c.fillStyle=q;c.fillRect(0,0,w,h);for(let i=0;i<60;i++){c.fillStyle=i%2?'#32107426':'#ffffff33';c.fillRect(rand(i)*w,0,.4+rand(i+20)*2,h*rand(i+2))}
 });
 for(let [id,b] of Object.entries(batches)){
 if(!b.material.isMeshPhongMaterial)continue;
 if(id==='s'||id==='c'||id==='d')b.material.flatShading=false;
 b.material.customProgramCacheKey=()=>id==='road'?'wetDeck':'studio';
 b.material.onBeforeCompile=shader=>{
 if(id==='road'){
 shader.uniforms.wear46={value:wear};shader.uniforms.wet46=wet;shader.uniforms.tint46=shineColor;
 shader.vertexShader='attribute float span46; varying vec2 deck46;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 deck46=vec2(uv.x,(span46+.5-position.z*length(instanceMatrix[2].xyz))*.125);`);
 shader.fragmentShader='uniform sampler2D wear46; uniform float wet46; uniform vec3 tint46; varying vec2 deck46;\n'+shader.fragmentShader;
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
 float patina=texture2D(wear46,deck46).r;
 outgoingLight*=mix(.27,1.03,patina);
 float glancing=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.);
 float reflection=sin(deck46.y*76.+deck46.x*12.)*.017+(patina-1.)*.21;
 float streak=1.-smoothstep(.01,.16,abs(abs(deck46.x-.5)-.34+reflection));
 outgoingLight+=wet46*glancing*(.16*vec3(.62,.79,1.)+tint46*streak*.41)*patina;
 float grit=texture2D(map,vMapUv).r;
 float lane=abs(vMapUv.x-.5)*2.;
 float shine=smoothstep(.52,1.,lane+grit*.09);
 float pool=.54+.46*cos(6.283185*vMapUv.y);
 vec3 cold=vec3(.21,.8,1.);
 vec3 warm=vec3(1.,.53,.21);
 vec3 rails=mix(cold,warm,smoothstep(.0,.26,diffuseColor.r-diffuseColor.b+.07));
 outgoingLight+=rails*(.014+shine*shine*(.087+.18*pool))*(.19+.81*grit);
 #include <opaque_fragment>`);
 }
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
 float rimWeight=pow(1.-max(dot(normalize(vViewPosition),normal),0.),3.);
 vec3 edgeTint=mix(vec3(1.,.51,.28),vec3(.23,.73,1.),smoothstep(-.7,.7,normal.x));
 outgoingLight+=edgeTint*rimWeight*(.07+.23*max(0.,normal.y+.28));
 outgoingLight *= .91+.10*normal.y;
 #include <opaque_fragment>`);
 };
 }
}

// Distant trails stay below the horizon. Waterfall spray follows the moving coast.
function rimLights(draw,zone){
 let t=mode==='routes'?clock:runTime;
 const {sin,cos,PI}=Math;
 let c=pal[10];
 for(let i=0;i<4;i++){
 let p=mod(t*.117+i*.267,1),x=11+p*37,y=-2-5*i-16*p,z=-33+5*i;
 let r=sin(p*PI)*(.63+rand(i+17)*.71);
 draw('flare',c,x-3*r,y+1.3*r,z,5.6*r,.163*r,1,0,0,-.41);
 draw('flare',c,x,y,z,r*1.34,r*1.34,1);
 draw('e',white,x,y,z,r*.19,r*.14,r*.14)
 }
 for(let j=0;j<46;j++){
 let p=mod(t*.84+rand(j+48),1),z=mod(dist+rand(j+15)*53,53)-45;
 let sz=.073*sin(p*PI),x=-9.61+p*(.61+rand(j+411));
 if(sin(Math.floor((dist-z)/2)*.53)>.63)continue;
 draw('e',zone===2?'#ffcc6d':'#bdfdff',x,-1.17+.94*p-3.81*p*p,z,sz,.043+p*sz*2,sz)
 }
 for(let i=0;i<16;i++){
 let x=-9.32+rand(i)*.12,z=mod(dist+rand(i+628)*64,64)-56;
 if(sin(Math.floor((dist-z)/2)*.53)>.52)continue;
 draw('flare',zone===2?'#ff6713':'#32baff',x,-1.24,z,.69,1.13+.53*cos(4*t+i),1,0,1.48)
 }
}
