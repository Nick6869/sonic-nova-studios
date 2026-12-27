'use strict';
// Local renderer. A single instanced draw per shape keeps the coast inexpensive.
function createVista(){
 const T=THREE,PI=Math.PI,TAU=PI*2,half=PI/2,{sin,cos,abs,max,min,sqrt}=Math;
 const layer=document.createElement('canvas');
 let renderer=new T.WebGLRenderer({canvas:layer,antialias:true,powerPreference:'high-performance'});
 layer.style.cssText='position:absolute;inset:0;z-index:0;image-rendering:auto;pointer-events:none';
 canvas.before(layer);canvas.style.cssText='position:relative;z-index:1;image-rendering:auto';
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(56,1,.08,285);
 const bounce46=new T.PointLight(0xffffff,0,7,1.7);
 scene.add(bounce46);
 let sun=new T.DirectionalLight(0xffe2b7,3.2),ambient=new T.HemisphereLight(0xfff4ff,0x9670d4,1.24),rim=new T.DirectionalLight(0x9cdeff,1.33);
 sun.position.set(-9,14,-7);rim.position.set(6,4,8);scene.add(sun,ambient,rim);
 const sky=document.createElement('canvas'),ctx=sky.getContext('2d'),tex=new T.CanvasTexture(sky);
 tex.colorSpace=T.SRGBColorSpace;tex.generateMipmaps=false;tex.minFilter=T.LinearFilter;scene.background=tex;
 scene.fog=new T.FogExp2('#ffb9ad',.010);
 let size='',skyKey='',factor=1;
 function scale(){
 let k=innerWidth+'x'+innerHeight+'q'+ledger.quality;if(k===size)return;size=k;
 let ratio=min(devicePixelRatio||1,[.65,1,1.35,2][ledger.quality],1500/innerWidth,1100/innerHeight);
 renderer.setSize(Math.round(innerWidth*ratio),Math.round(innerHeight*ratio),false);
 cam.aspect=innerWidth/innerHeight;
 factor=max(1,min(4,innerWidth/W*(devicePixelRatio||1)));
 canvas.width=Math.round(W*factor);canvas.height=Math.round(H*factor);g.imageSmoothingEnabled=true;g.imageSmoothingQuality="high";g.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
 tex.dispose();sky.width=Math.round(innerWidth*ratio);sky.height=Math.round(innerHeight*ratio)
 }
 const batches={},o=new T.Object3D(),color=new T.Color(),matrix=new T.Matrix4(),parent=new T.Matrix4();
 const hide=makeHide(T,scene,parent);
 function batch(id,geo,limit,lit=true,opacity=1){
 let params={transparent:opacity<1,opacity,depthWrite:opacity===1};
 let mat=lit?new T.MeshPhongMaterial({...params,flatShading:true,shininess:15,specular:0x161821}):new T.MeshBasicMaterial(params);
 let mesh=new T.InstancedMesh(geo,mat,limit);mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);mesh.count=0;batches[id]=mesh;scene.add(mesh)
 }
 let cube=new T.BoxGeometry(),round=new T.SphereGeometry(1,16,11),rock=new T.DodecahedronGeometry(1),tube=new T.CylinderGeometry(1,1,1,12);
 batch('b',cube,3900);batch('l',cube,1700,false);batch('r',rock,1500);batch('s',round,780);batch('c',tube,660);batch('p',new T.ConeGeometry(1,1,7),1300);batch('d',new T.CylinderGeometry(.65,1,1,12),640);batch('e',round,620,false);batch('ring',new T.TorusGeometry(1,.07,6,32),220,false);
 batch('shade',tube,190,false,.36);batch('glow',round,65,false,.19);batch('glass',cube,430,false,.33);batch('beam',new T.CylinderGeometry(.28,1,1,24,1,true),64,false,.21);
 batch('arch',new T.TorusGeometry(1,.021,6,50),60,false);
 studioMaterials(T,batches,batch,cube);wingMeshes(T,batch);
 for(let id of ['s','c','d']){
 let mat=batches[id].material;
 mat.flatShading=false;mat.shininess=42;mat.specular.set('#383952');
 mat.onBeforeCompile=shader=>{
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
 float edge=1.-max(0.,dot(normal,normalize(vViewPosition)));
 outgoingLight+=vec3(.16,.29,.47)*pow(clamp(edge,0.,1.),3.5)*(.55+.42*normal.y);
 #include <opaque_fragment>
 `)
 }
 }
 boostMaterials(T,batches,batch);
 const kit=sceneryKit(T,batches,batch,draw,link);
 const effects=createEffects(draw,place);
 const tailor=tailor52(T,batch,batches,draw,link);
 const rimSet=districtSet52(T,batch,batches,draw,link);
 const board57=boardMesh57(T,batch,batches);
 const finishRoad=finish51(T,batches,tex);
 const frustum=new T.Frustum(),projection=new T.Matrix4(),bounds=new T.Sphere();
 let clip=false;
 const streams=Object.values(batches);
 for(let mesh of streams){
  mesh.geometry.computeBoundingSphere();
  const sphere=mesh.geometry.boundingSphere;
  mesh.userData.reach=sphere.radius+sphere.center.length()
 }
 function upload(){
 batches.road.geometry.attributes.span46.needsUpdate=true;
  for(let mesh of streams){
   if(!mesh.count)continue;
   let m=mesh.instanceMatrix,c=mesh.instanceColor;
   m.clearUpdateRanges();c.clearUpdateRanges();
   m.addUpdateRange(0,mesh.count*16);c.addUpdateRange(0,mesh.count*3);
   m.needsUpdate=c.needsUpdate=true
  }
 }
 function draw(id,col,x,y,z,w,h=w,d=w,rx=0,ry=0,rz=0){
 let b=batches[id];if(b.count>=b.instanceMatrix.count)return;
 if(clip){
  bounds.center.set(x,y,z).applyMatrix4(parent);
  bounds.radius=b.userData.reach*max(abs(w),abs(h),abs(d))*parent.getMaxScaleOnAxis();
  if(!frustum.intersectsSphere(bounds))return
 }
 o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.set(rx,ry,rz,'YXZ');o.updateMatrix();matrix.multiplyMatrices(parent,o.matrix);b.setMatrixAt(b.count,matrix);b.setColorAt(b.count++,color.set(col))
 }
 function place(x=0,y=0,z=0,ang=0,tilt=0,roll=0,sz=1){
 o.position.set(x,y,z);o.rotation.set(tilt,ang,roll,'YXZ');o.scale.setScalar(sz);o.updateMatrix();parent.copy(o.matrix)
 }
 const hatLift=new T.Matrix4();
 const delta=new T.Vector3(),axis=new T.Vector3(0,1,0);
 function link(col,a,b,r,end=r){
 let v=delta.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]),len=v.length();
 o.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);o.scale.set(r,len,r);
 o.quaternion.setFromUnitVectors(axis,v.normalize());o.updateMatrix();
 let mesh=batches[end===r?'c':'d'];if(mesh.count>=mesh.instanceMatrix.count)return;matrix.multiplyMatrices(parent,o.matrix);mesh.setMatrixAt(mesh.count,matrix);mesh.setColorAt(mesh.count++,color.set(col))
 }
 const themes=[
 ['#5d2856','#f25b48','#ffb44f','#ffe5ab','#884362','#B56048','#bd6751','#743849'],
 ['#051a45','#196fab','#52e6dc','#fffbdc','#4387bc','#2172a4','#a4e4ed','#246799'],
 ['#370c39','#a1354b','#ff873e','#ffd88c','#993640','#b43f38','#cc6337','#7d292e'],
 ['#070a23','#302879','#a875ea','#ffcffa','#594d9d','#5756ae','#9080b2','#504077'],
 ['#031530','#145566','#4fdcaf','#efffa4','#2f5265','#116880','#216465','#10354e'],
 ['#122956','#1595af','#73efcc','#fff6ae','#3896a6','#19a0c3','#3eac83','#105570'],
 ['#38153f','#a43347','#ff9249','#fff4a0','#b75a43','#f4ab59','#c06b42','#70344c'],
 ['#060622','#350c65','#d63394','#ff997d','#752057','#ab2d8e','#541942','#260c37']
 ,['#230a37','#8f2447','#ff823a','#ffefaa','#572558','#bd485e','#9f5252','#532445'],
 ['#090337','#322e81','#15cdad','#dcffcc','#134368','#159796','#0c7c65','#182546']
 ];
 function paintSky(zone,home){
 let skyPhase=zone<3||home||mode==='routes'?0:mod(zone+tripSeed+level,3);let key=zone+size+home+skyPhase+enhanced51();if(key===skyKey)return;skyKey=key;tex.needsUpdate=true;
 let palette=(themes[zone]||extraSkies[zone-10]).slice();
 if(skyPhase===1){palette[0]='#0a1037';palette[1]='#374186'}
 if(skyPhase===2){palette[0]='#270c3e';palette[1]='#993773'}
 if(!home&&zone===0)palette.splice(0,3,'#201047','#663c88','#f79569');
 atmosphere(ctx,sky.width,sky.height,zone,home,palette);
 if(enhanced51())heavens52(ctx,sky.width,sky.height,home?-1:zone);
 if(!home&&enhanced51()&&zone!==27){
 const mural=panelCanvas51(640,360);
 landscape51(mural.getContext('2d'),640,360,zone,palette,false);
 const mw=max(sky.width,sky.height*.95);
 ctx.save();ctx.globalAlpha=.43;
 ctx.drawImage(mural,(sky.width-mw)/2,0,mw,sky.height*.78);ctx.restore()
 }
 if(zone===1&&!home){
 const w=sky.width,h=sky.height;ctx.save();
 for(let j=0;j<15;j++){ctx.beginPath();ctx.lineWidth=h*.006;ctx.strokeStyle='rgba(95,255,225,.11)';
 ctx.moveTo(0,h*(.18+j*.004));ctx.bezierCurveTo(w*.31,h*(.35+j*.002),w*.64,h*(.055+j*.006),w,h*(.21+j*.002));ctx.stroke()}
 ctx.restore()
 }
 }
 // The pelvis, knees, ankles and shoulders move in opposite pairs.
 function hero(x,y,z,phase,jump,slide,yaw,scale=1){
 let suitColor=ledger.cast?cast[ledger.cast][3]:paint.r,navy='#162038',jeans='#2c4670',boot='#3b2632',skin='#f0a065',silver='#daedf9';
 if(ledger.cast===6)jeans='#954223';else if(ledger.cast===3)jeans=white;else if(uniform)jeans=paint.d;
 let idle=mode==='den'||mode==='gear'||mode==='home',riding=mode==='run'&&ride>=0&&onRide(ride);
 if(idle)phase=ledger.motionReduced?0:clock*(1.4+ledger.cast*.25);
 else if(chase>0&&!ledger.motionReduced)phase+=.2*sin(phase*3);
 if(!idle){
 phase*=[1,1.07,.92,.85,1.09,1.17,.83,.95,1.22,.89][ledger.cast]||1;
 slide=max(slide,.3*max(0,1-(runTime-land43)/.19));
 }
 if(!ledger.motionReduced&&!idle)phase+=.09*sin(phase*2);
 // Compress into the landing, then extend into the next stride.
 const settle=ledger.motionReduced||idle||riding?0:max(0,1-(runTime-land43)/.19);
 let stride=(idle?.18:riding?.12:1)*sin(phase)*(1-jump*.9)*(1-slide),bob=idle?.048*sin(phase):(1-slide)*(ledger.cast===6?.122:.071)*abs(stride),hip=1.06+bob-.62*slide-.091*settle+.046*sin(PI*settle);
 // Fold the legs in the air, holding the leading knee up through the apex.
 const crash=mode==='over'&&!cleared&&!ledger.motionReduced?Math.min(1,(clock-lostAt)/.66):0;
 const pitch=crash?(fallType===0?crash*4.9:fallType===1?crash*1.47:0):0;
 place(x,y,z,yaw,pitch,(crash&&fallType===3?.26*sin(crash*22)*(1-crash):0)-lean*.13-Math.max(-1,Math.min(1,sway))*.26+(wallTime?wallSide*.55*Math.sin(Math.PI*wallTime/1.1):0),scale);
 
 draw('s',navy,0,hip,0,.38,.21,.24);
 for(let t of [-1,1]){
 let a=phase+(t===1?0:PI),s=t*stride,c=idle||riding?0:cos(a)*(1-jump);
 let thigh=[t*.21,hip,0],knee=[t*.235,hip-.46+.24*max(0,s)+jump*(t===1?.53:.18)+slide*.3,-.16-.32*s-jump*(t===1?.41:-.29)-slide*(t===1?.32:-.09)];
 let foot=[t*(idle?.286:.236),.18+max(0,c)*.62*(1-slide)+jump*(t===1?.36:.34),-.666*s*(1-slide)+slide*(t===1?-.78:.42)+jump*(t===1?-.28:.55)];
 if(enhanced51()&&ledger.cast!==6){
 draw('shell',navy,knee[0],knee[1],knee[2]+.09,.26,.21,.16,-.2*s);
 draw('b',paint.i,knee[0],knee[1],knee[2]+.175,.14,.033,.018);
 draw('c',navy,foot[0],foot[1]+.1,foot[2],.156,.08,.149,-.32*c);
 draw('l',rush?gold:paint.i,foot[0],foot[1]-.064,foot[2]+.214,.23,.024,.017,-.41*c)
 }
 if(ledger.quality){
 draw('s',jeans,...thigh,.184,.2,.186);
 draw('s',navy,knee[0],knee[1],knee[2]+.055,.139,.142,.11);
 draw('b',paint.i,knee[0],knee[1],knee[2]+.161,.145,.022,.019)
 }
 link(jeans,thigh,knee,.162,.14);draw('s',jeans,...knee,.13,.145,.14);link(ledger.cast===6||ledger.cast===3?jeans:'#23375b',knee,foot,.125);
 if(ledger.cast===6||ledger.cast===8){
 let c=ledger.cast===6?'#76321e':gold;
 draw('s',c,foot[0],foot[1],foot[2]-.075,.23,.17,.33);
 if(ledger.cast===6)for(let j=-1;j<=1;j++)draw('s','#f0a255',foot[0]+j*.118,foot[1],foot[2]-.33,.065,.068,.085);
 continue
 }
 tailor.shoe(foot,t,idle||riding?0:-.93*max(0,c)+.15*min(0,s),slide)
 }
 let root=parent.clone();
 place(0,hip,0,stride*(enhanced51()&&!ledger.motionReduced?.155:.09),(idle?-.03:ledger.cast===6?-.32:-.18)-slide*.92-.17*jump-.12*settle-(mode==='run'?grace*.48:0),-.067*stride);parent.premultiply(root);
 // Role-specific silhouettes in the same animated hip coordinate system.
 let role=ledger.cast;
 halo3D57(draw,role);
 if(enhanced51()&&role!==6&&role!==8){
 for(let side of [-1,1]){
 draw('shell',navy,side*.35,.108,.12,.19,.21,.29,0,.17*side);
 draw('b',silver,side*.35,.13,.275,.12,.037,.021);
 draw('b',paint.i,side*.35,.065,.275,.09,.02,.021)
 }
 }
 // Live shoulder radio and a loop of cable on the classic jacket.
 if(!role){
 for(const s of [-1,1]){
 draw('shell',navy,s*.454,.75,.05,.287,.165,.384,0,0,-s*.23);
 draw('b',gold,s*.46,.772,.245,.145,.039,.027,0,0,-s*.23);
 }
 draw('ring',navy,-.38,.58,.43,.14,.19,.51);
 draw('shell',navy,-.41,.39,.51,.19,.34,.14);
 for(let i=0;i<3;i++)draw('l',i===Math.floor(clock*5)%3?ice:'#5785ac',-.41,.32+i*.066,.59,.115,.028,.013);
 }
 // Tailored equipment follows the torso, including in crouch and wall run poses.
 if(uniform===1){
  for(let j=0;j<14;j++){
   let a=j*TAU/14;draw('s',j%2?white:'#b4e2f9',.395*sin(a),.835,.338*cos(a),.136,.108,.126)
  }
  for(let t of [-1,1])draw('shell','#195282',t*.25,.32,-.277,.194,.214,.119,0,0,t*.14)
 }else if(uniform===2){
  for(let t of [-1,1]){
   draw('b','#623c30',t*.199,.452,-.315,.092,.799,.081,0,0,-t*.36);
   draw('shell','#ca7136',t*.31,.128,-.228,.238,.209,.188);
   draw('b',gold,t*.31,.153,-.327,.086,.082,.032)
  }
  draw('shell',navy,0,.48,-.36,.34,.29,.07);
  for(let j=-1;j<=1;j++)draw('l',j===0?gold:ice,j*.079,.49,-.401,.042,.138,.018)
 }else if(uniform===3){
  for(let t of [-1,1]){
   draw('b','#321959',t*.143,.63,-.314,.166,.486,.075,0,0,-t*.53);
   draw('s','#422260',t*.358,.067,.201,.16,.314,.126,0,0,t*.16)
  }
  draw('s',pink,0,.564,-.38,.067)
 }else if(uniform===4){
  draw('shell',navy,0,.493,-.31,.558,.424,.113);
  for(let j=-2;j<=2;j++)draw('l',paint.i,j*.086,.49,-.38,.047,.165+.086*sin(clock*5+j),.027)
 }
 if(role){
 let coat=[null,'#9b2744','#23335b',white,'#389843','#713ab4','#994323','#6731ab',navy,'#226cc8'][role],fur=role===6;
 const orb=(c,x,y,z,a,b=a,l=a)=>draw('s',c,x,y,z,a,b,l);
 const panel=(c,x,y,z,a,b,l)=>draw('b',c,x,y,z,a,b,l);
 if(role===8){
 for(let t of [-1,1])orb(navy,t*.184,-.335,0,.178,.43,.19);
 for(let j=0;j<3;j++){
 let y=.16+j*.55,x=.08*stride*j;
 draw('c',[pink,ice,gold][j],x,y-.19,0,.35,.083,.29);
 // Coloured neckerchief and tail on the back of each penguin.
 draw('s','#486092',x,y-.14,.294,.14,.087,.08);
 draw('b',[pink,ice,gold][j],x+.183,y-.18,.309,.084,.26,.042,0,0,.55);
 orb(navy,x,y,0,.38,.37,.32);
 for(let t of [-1,1]){
 orb(navy,x+t*.35,y-.07,.02,.094,.21,.12);
 orb(gold,x+t*.154,y-.3,0,.12,.065,.2)
 }
 for(let side of [-1]){
 orb(white,x,y,.24*side,.27,.28,.11);
 for(let t of [-1,1])orb(navy,x+t*.095,y+.06,.35*side,.037,.052,.02);
 orb('#ff9619',x,y-.018,.36*side,.089,.05,.07)
 }
 }
 }else{
 orb(coat,0,.41,0,fur?.59:.435,.56,fur?.4:.32);
 for(let t of [-1,1]){
 let sh=[t*(fur?.54:.4),.66,0],el=[t*(fur?.73:.56),.35,.29*t*stride],hand=[el[0],(fur?-.06:.1)-.15*t*stride+jump*.43,.46*t*stride-.11];
 arms57(role,t,el,hand);
 let w=fur?.247:.166;
 orb(coat,...sh,w);link(coat,sh,el,w);orb(coat,...el,w);link(coat,el,hand,w*.91);
 orb(suitColor,hand[0],hand[1]+.08,hand[2],w,.043,w);orb([4,5].includes(role)?suitColor:role===3?navy:skin,...hand,w*.89);
 if(uniform)orb(paint.r,...sh,w+.014,.095,w+.014);
 if(fur)for(let j=0;j<4;j++)draw('p',j%2?'#c26126':'#743225',t*(.36+j*.105),.75-j*.12,.17,.2,.49,.2,0,0,t*2.49)
 }
 orb(fur?coat:role===3?white:role===9?'#249fff':[4,5].includes(role)?suitColor:skin,0,1.18,0,role===9?.59:.5,.48,.46);
 // Face the running direction. Chase view sees the equipment.
 if(role===1||role===2||role===7){
 let hair=role===7?white:'#562938';
 for(let j=-2;j<=2;j++)orb(hair,j*.16,1.51-.025*j*j,-.207,.171,.171+.022*j,.181);
 for(let t of [-1,1]){
 orb(skin,t*.47,1.15,0,.094,.134,.079);
 draw('shell',role===7?gold:navy,t*.207,1.23,-.435,.39,.261,.09,0,0,-t*.12);
 panel(role===7?paint.i:ice,t*.213,1.27,-.493,.13,.029,.016);
 draw('b',white,t*.144,.76,-.303,.193,.321,.07,0,0,-t*.58)
 }
 orb(skin,0,1.11,-.451,.079,.079,.085);orb('#71352b',0,.98,-.426,.117,.024,.02);
 panel(gold,0,.09,-.33,.155,.095,.04)

 orb(role===7?white:'#512435',0,1.27,.09,.506,.435,.438);
 for(let j=-2;j<=2;j++)orb(role===7?'#bcddff':'#703628',j*.164,1.05,.41-.041*j*j,.121,.185,.117)
 }
 if(role===1){
 draw('shell',navy,0,.48,.345,.64,.72,.24);
 for(let j=-3;j<=3;j++)panel(j%2?gold:pink,j*.071,.51,.48,.041,.17+.1*sin(clock*8+j),.024);
 orb(pink,.21,.74,.48,.039);for(let j of [-1,1])draw('ring',gold,j*.495,1.22,.139,.105,.135,.55,0,j*.69)
 }
 if(role===2){
 draw('shell','#8d4725',0,.39,.359,.75,.47,.18);
 for(let j=-1;j<=1;j++)draw('b',white,j*.145,.681,.362,.32,.25,.04,0,0,-j*.25);
 panel(gold,0,.39,.46,.12,.1,.032);for(let j of [-1,1])panel('#542434',j*.25,.39,.46,.07,.47,.04)
 }
 if(role===3)for(let j of [-1,1]){
 draw('c','#a8bfd6',j*.215,.46,.36,.16,.68,.16);
 for(let v of [.19,.74])orb(white,j*.215,v,.36,.16,.17,.16);
 panel('#ff7234',j*.215,.48,.522,.28,.12,.035)
 }
 if(role===4){
 let last=[0,.12,.17];
 for(let j=1;j<=9;j++){let r=.18-.014*j,next=[.065*j*sin(phase-j*.37),.14-.071*j+.008*j*j,.19+.131*j];link('#439539',last,next,r);orb('#62bc41',...next,r);last=next}
 panel(white,0,.57,.292,.55,.39,.11);panel(navy,0,.56,.36,.32,.076,.02)
 }
 if(role===5){
 draw('shell','#eb7046',0,.48,.35,.69,.55,.24);
 for(let j of [-1,1])panel(gold,j*.2,.48,.482,.065,.55,.04);
 orb(ice,0,.46,.48,.126,.126,.023)
 }
 if(role===6)for(let j=0;j<15;j++)draw('p',j%3?'#b55524':'#db7431',(j%5-2)*.17,1.27-Math.floor(j/5)*.32,.374-.035*(j%5-2)**2,.166,.46,.157,PI+.21,0,.14*sin(j));
 if(role===7){
 orb(navy,0,.46,.36,.315,.318,.086);draw('ring',gold,0,.46,.45,.31,.31,.7);
 for(let j of [clock*.38,clock*2])draw('b',ice,.12*sin(j),.46+.12*cos(j),.46,.035,.25,.032,0,0,-j)
 }
 if(role===9){orb('#157ddc',0,.54,0,.69,.68,.59);for(let j of [-1,1])draw('ring','#6ad1ff',0,.54+j*.32,0,.617,.533,.29,half);for(let j of [-1,1])orb('#72ca52',j*.21,.54+j*.144,.51,.193,.17,.073);draw('ring',gold,0,.54,0,.722,.65,.41,half)}
 for(let side of [-1]){
 let z=side*.44;
 if(fur){
 orb('#522438',0,1.21,z,.398,.207,.091);
 orb('#ffad59',0,1.02,z,.26,.154,.123);
 orb(navy,0,1.07,z*1.29,.105,.058,.05);
 for(let t of [-1,1]){
 orb(gold,t*.175,1.24,z*1.2,.069,.05,.034);
 draw('b',navy,t*.175,1.315,z*1.23,.37,.072,.057,0,0,t*.32);
 draw('p','#bf602b',t*.14,1.62,0,.16,.32,.16,0,0,-t*.34)
 }
 }else if(role===3){
 orb(navy,0,1.21,z,.428,.317,.13);orb('#1687c7',0,1.22,z*1.15,.36,.22,.085);
 panel(ice,-.13,1.32,z*1.34,.19,.045,.025);
 panel(white,0,.45,side*.33,.61,.63,.19);panel('#ff6429',0,.53,z,.62,.114,.04)
 }else if(role===9){
 for(let t of [-1,1])orb('#39bb56',t*.22,1.18+t*.114,z*.91,.21,.14,.07);
 draw('ring',gold,0,1.18,0,.625,.625,.5,half)
 }else{
 for(let t of [-1,1]){
 let x=t*.196;
 if(role===4)orb(gold,x,1.23,z,.164,.156,.078);
 orb(role===7?ice:navy,x,1.23,z*1.14,role===4?.039:.125,role===5?.175:.104,.049);
 orb(white,x-.027,1.27,z*1.25,.025);
 }
 if(role===1){panel(navy,0,1.57,0,.87,.086,.22);for(let t of [-1,1])orb(gold,t*.49,1.22,0,.128,.22,.23);orb(navy,.31,1,z,.087)}
 if(role===2){panel(gold,0,1,z*1.13,.255,.09,.12);panel(white,0,.43,z*.78,.48,.38,.064);panel(pink,0,.43,z*.87,.36,.077,.025)}
 if(role===4){orb('#83d542',0,1,z,.35,.14,.14);panel(white,0,.48,z*.78,.32,.27,.06);panel('#305dc7',0,.5,z*.86,.21,.078,.02)}
 if(role===5){panel(gold,0,.45,z*.83,.52,.36,.14);orb(navy,0,.45,z,.16);orb(ice,0,.45,z*1.33,.074)}
 if(role===7){orb(navy,0,.42,z*.74,.26,.26,.075);draw('ring',gold,0,.42,z*.93,.26,.26,.65);panel(ice,0,.5,z,.035,.17,.04);panel(white,.07,.42,z,.15,.032,.04)}
 }
 }
 if(role===1){
 link(navy,[.49,1.1,0],[.26,.986,-.48],.026);
 orb(navy,.235,.984,-.504,.093);orb(pink,.275,1,-.593,.02)
 }
 if(role===2){panel(pink,0,.57,-.354,.083,.36,.031);panel(gold,.289,.61,-.289,.14,.1,.053)}
 if(role===4||role===5){
 for(let t of [-1,1]){draw('b',role===5?gold:white,t*.168,.74,-.307,.153,.33,.05,0,0,-t*.49);
 orb(navy,t*.14,1.019,-.566,.025)}
 panel(role===4?pink:ice,0,.575,-.339,.078,.19,.045)
 }
 if(role===9){
 orb(skin,0,1.18,-.409,.373,.342,.16);
 for(let t of [-1,1]){
 orb(navy,t*.14,1.214,-.564,.046,.077,.03);orb('#50bb58',t*.306,.512,-.465,.219,.176,.091)
 }
 orb('#833145',0,1.06,-.566,.094,.034,.018)
 }
 if(role===4)for(let j=-1;j<=1;j++)draw('p','#ff8120',j*.22,1.65,0,.134,.41,.14);
 if(role===7)draw('d','#692595',0,.38,.08,.52,.91,.25);
 }
 if(uniform){
 for(let t of [-1,1]){
 let sx=t*(fur?.51:.36);
 if(uniform===1)orb(white,sx,.72,.275,.19,.14,.18);
 if(uniform===2)draw('c','#f67935',sx,.48,.37,.106,.56,.11);
 if(uniform===3)draw('p',paint.t,sx,.684,.31,.14,.46,.16,0,0,-t*.79);
 if(uniform===4)for(let j=0;j<3;j++)panel(paint.i,sx,.37+j*.13,.46,.115,.055,.06)
 }
 }
 if(role===7)for(let j=0;j<12;j++)orb(j%3?white:gold,.244*sin(j*PI/6),.46+.244*cos(j*PI/6),.467,j%3?.013:.025);
 if(role===3){
 for(const s of [-1,1]){
 draw('shell',navy,s*.209,.63,.526,.31,.086,.061);
 draw('l',ice,s*.209,.63,.568,.19,.038,.031);
 link('#acbcd4',[s*.34,.33,.4],[s*.46,.56,.28],.049)
 }
 draw('b','#e64c2c',0,1.37,.413,.48,.088,.089);
 draw('shell',navy,0,1.15,.442,.44,.178,.058);
 for(let j=-1;j<=1;j++)draw('l',j?ice:gold,j*.126,1.15,.477,.053,.079,.027)
 }
 if(role===5){
 for(const s of [-1,1]){
 const tip=[s*(.39+.06*sin(phase)),1.89,.057];
 link('#379a78',[s*.22,1.51,.04],tip,.026);
 orb(gold,...tip,.067)
 }
 }
 if(role===3||role===5)for(let j of [-1,1]){
 draw('ring',navy,j*.47,1.2,0,.17,.17,.58,0,half);
 orb(ice,j*.52,1.2,0,.043,.11,.11)
 }
 if(role===6)for(let j of [-1,1])orb('#ffb16c',j*.51,1.21,0,.117,.154,.091);
 if(role===4)for(let j=1;j<8;j++)draw('p',gold,.065*j*sin(phase-j*.37),.31-.071*j+.008*j*j,.19+.131*j,.071,.19,.075);
 castDetail52(draw,link,role,phase,stride);face3D57(draw,role);
 if(ledger.hat||role<3||mode==='den'&&roomTab===1){
 parent.multiply(hatLift.makeTranslation(0,(role===4?.29:role===8?.074:.042)+(ledger.motionReduced?0:.031*abs(sin(phase*2))),0));character3(draw)
 }
 parent.identity();return
 }
 tailor.jacket(suitColor,stride,jump,slide,idle);
 for(const t of [-1,1]){
 const sx=t*.55;
 if(uniform===1)draw('p',white,sx,.87,0,.135,.38,.15,0,0,-t*.4);
 if(uniform===2){draw('c',navy,sx,.52,.31,.127,.64,.127);draw('c',gold,sx,.55,.31,.133,.38,.133);draw('e',ice,sx,.18,.31,.078)}
 if(uniform===3)for(let j=0;j<3;j++)draw('p',j===1?pink:paint.d,t*(.44+j*.09),.73-j*.08,.16,.105,.49,.11,0,0,-t*.87);
 if(uniform===4)for(let j=0;j<3;j++)draw('l',paint.i,sx,.42+j*.14,.44,.18,.048,.05);
 draw('b',boot,.276*t,.48,.306,.09,.77,.12,0,0,-t*.12)
 }
 // Rounded field pack with a brass clasp and an all-seeing eye.
 draw('s','#4d2630',0,.465,.294,.37,.455,.22);
 draw('shell',paint.g,0,.45+.044*sin(phase*2),.359,.64,.69,.29);draw('shell',paint.t,0,.72,.391,.67,.18,.3);
 for(let j of [-1,1]){draw('shell','#733222',j*.35,.31,.44,.145,.246,.21);
 draw('s',gold,j*.35,.34,.55,.029)}
 
 draw('b',boot,0,.23,.52,.52,.155,.07);draw('b',gold,0,.24,.566,.102,.105,.03);
 draw('ring','#ffc154',0,.5,.557,.215,.153,.72);
 draw('s',navy,0,.495,.521,.222,.155,.035);let gaze=.065*sin(phase*.27),lid=.14+.86*Math.min(1,abs(sin(clock*.95))*13);
 draw('s',white,0,.495,.555,.165,.085*lid,.018);draw('e',paint.i,gaze,.495,.577,.072,.077*lid,.023);draw('s',navy,gaze,.495,.598,.04,.043*lid,.015);
 draw('e',white,gaze+.016,.516,.616,.013);
 if(ledger.quality){
 for(let j of [-1,1]){
 const tag=[j*.421+.039*sin(phase+1.4*j),.24+.045*sin(phase*2),.55];
 link(boot,[j*.35,.42,.47],tag,.021);
 draw('shell',j===1?gold:silver,...tag,.115,.184,.048,0,0,.36*sin(phase+j));
 draw('s',navy,tag[0],tag[1]+.034,.58,.024);
 for(let k=0;k<4;k++)draw('b','#ffe3a2',j*.239,.4+k*.082,.562,.02,.038,.018)
 }
 }
 // Charge indicator built into the pack.
 for(let i=0;i<5;i++){
 const lit=rush>0||charge>=(i+1)*4;
 draw(lit?'l':'b',lit?(rush?gold:ice):'#382334',(i-2)*.082,.245,.592,.062,.04,.018)
 }
 for(let j of [-1,1]){
 draw('b','#f8bf78',j*.277,.49,.562,.014,.23,.014);
 draw('b','#442337',j*.277,.31,.59,.055,.034,.013)
 }
 for(let t of [-1,1])draw('c',t===1?'#6389a4':'#495068',t*.36,.4,.37,.079,.34,.079);
 // Brass clasps, stitched leather straps, rolled map, and a live aerial.
 for(let j of [-1,1]){
 draw('b','#673431',j*.277,.47,.536,.065,.66,.04);
 draw('b','#ffbf48',j*.277,.31,.573,.095,.076,.027);
 draw('s','#ffd379',j*.51,.2,-.034,.038,.038,.047)
 }
 draw('c','#deb580',0,.828,.456,.092,.798,.092,0,0,half);
 for(let j of [-1,1])draw('c','#793b26',j*.245,.828,.456,.104,.075,.104,0,0,half);
 link('#121c42',[.39,.54,.36],[.59+.045*sin(phase),1.27,.48],.021);
 draw('e',sin(clock*9)>0?pink:gold,.59+.045*sin(phase),1.27,.48,.057);
 if(uniform===1)for(let j of [-1,1]){
  draw('c','#bcf1ff',j*.389,.435,.461,.092,.51,.091);
  draw('c',white,j*.389,.58,.461,.096,.062,.096)
 }
 if(uniform===3)draw('ring',pink,0,.493,.61,.24,.234,.28);
 if(uniform===4)for(let j=-2;j<=2;j++)draw('l',paint.i,j*.077,.163,.566,.046,.076+.037*sin(clock*4+j),.036);
 face3D57(draw,0);
 tailor.seeker(ledger.motionReduced?0:phase,jump,slide,idle,lean+sway);
 if(priorCases>=10||best>=50000)for(let j=0;j<7;j++)draw('p',gold,.51*sin(j*.897),1.79,.51*cos(j*.897),.102,.32,.102);
 let shine=max(0,sin(clock*2.34))**11;
 if(!ledger.hat&&shine>.035&&!ledger.motionReduced)effects.glint(.19,2.24,.037,(.11+shine*.17)*shine,'#9dfbff');
 if(uniform)draw('c',paint.r,0,1.56,0,.5,.077,.48);
 if(uniform===1)for(let t of [-1,1])draw('s',ice,t*.43,1.19,0,.105,.17,.167);
 if(uniform===2){draw('c','#ffae21',0,1.51,0,.57,.095,.53);draw('e',white,0,1.64,-.45,.117)}
 if(uniform===3)for(let t of [-1,1]){draw('c',navyBlue,t*.38,1.72,0,.036,.7,.036);draw('e',pink,t*.38,2.08,0,.069)}
 if(uniform===4)draw('ring',paint.r,0,1.79,0,.46,.46,.64,half);
 parent.identity()
 }
 function ufo(x,y,z,s){
 place(x,y,z,clock*.4,0,.08*sin(clock),s);
 draw('s','#2f3155',0,0,0,3,.61,3);draw('s','#aaade3',0,.21,0,2.83,.55,2.83);
 draw('ring',ice,0,.06,0,2.91,2.91,.35,half);draw('s','#2c9fb6',0,.54,0,1.65,1.27,1.65);draw('s','#bafff9',-.46,1.37,.82,.45,.21,.29);
 for(let i=0;i<14;i++)draw('e',i%2?ice:gold,2.93*sin(i*TAU/14),0,2.93*cos(i*TAU/14),.139);
 for(let j=0;j<7;j++){
 let a=j*TAU/7;draw('flare','#50fff4',2.99*sin(a),0,2.99*cos(a),.55,.55,1,0,a)
 }
 draw('flare',ice,0,-.69,0,3.2,.87,1,0,-clock*.4);
 draw('e',ice,0,-.51,0,1.36,.23,1.36);draw('beam',ice,0,-4.46,0,3.28,8,3.28);
 let b=-4.13+sin(clock*1.7)*.54;
 draw('b',white,0,b,0,1.34,.71,.64);draw('b',navyBlue,.12,b,.015,.46,.735,.66);draw('b',white,.72,b+.29,0,.53,.58,.55);draw('b','#ff92a5',1,b+.21,0,.2,.26,.51);
 for(let dx of [-.5,.5])for(let dz of [-.21,.21])draw('b',navyBlue,dx,b-.48,dz,.16,.44,.15);
 parent.identity()
 }
 const navyBlue='#11162e';
  // The landward and spaceward landmarks share the route clock.
 function province(zone,n,t,h){
 if(zone>=10)return extraLand(zone,n,t,draw);
 if(zone>=8)return newLandscape(zone,n,t,draw);
 if(zone===5){
 draw('r','#f4ca84',0,-.26,0,3.5,.81,2.85);
 if(n%4===0){
 draw('c','#a95032',0,1,0,.24,2,.24);
 for(let j=0;j<3;j++)draw('b','#89462b',0,1+j*.68,0,3.78-j*.43,.17,.97);
 draw('b','#f1efde',0,2.83,0,1.4,1.5,1.4);draw('p','#c3473c',0,4,0,1.65,1.4,1.64)
 }else{
 let a=t*4.1+2.75;
 link('#865132',[0,.24,0],[.65,a,0],.2);
 for(let j=0;j<7;j++){
 let r=j*TAU/7;
 draw('r',j%2?'#28b57c':'#10725d',.65+sin(r)*1.07,a+.04,cos(r)*1.07,.42,.19,1.52,.23,r)
 }
 for(let j=-1;j<=1;j++)draw('s','#5b3224',.65+j*.26,a-.28,.18,.19)
 }
 }else if(zone===6){
 if(n%3===0){
 for(let i=0;i<8;i++){
 let w=6.7-i*.78;
 draw('b',i%2?'#bb6139':'#dc8849',0,.39+i*.76,0,w,.81,w,0,.44)
 }
 draw('p',gold,0,6.34,0,.93,.85,.93);
 draw('e',gold,0,6.9,0,.17)
 }else{
 draw('b','#d78949',0,1.81,0,1.21,3.85,1.2);
 draw('b','#5b3247',0,3.51,0,1.39,.55,1.39);
 draw('p','#ffdd73',0,4.48,0,1.06,1.52,1.06);
 for(let i=0;i<4;i++)draw('l','#ffbe45',.617,.63+i*.57,0,.03,.095,.64)
 }
 }else{
 let ht=3+t*9;
 draw('r','#260e3a',0,ht*.32,0,2.15,ht*.61,1.98);
 draw('p','#5a2063',0,ht*.86,0,1.45,ht*.61,1.55);
 draw('r','#ff4797',0,ht*.45,1.25,.14,ht*.31,.27);
 if(n%3===0)draw('ring',pink,0,ht*.85,0,2.43,2.43,.95,half,.43,.23)
 }
 }
 function landmarks(zone){
 let t=mode==='routes'?clock:runTime;
 let x=min(15,cam.aspect*17)+sin(t*.4)*1.8,z=-22+cos(t*.3)*4;
 let modelScale=Math.min(1,.45+cam.aspect*.44);
 if(zone===5){
 // A ghost ship caught in a triangular rift.
 place(x,4+sin(t*1.2)*.45,z,-.55,0,.07*cos(t),modelScale);
 draw('d','#703c35',0,0,0,4,1.84,1.51,PI);
 draw('b','#f2af69',0,.91,0,7.19,.17,2);
 for(let i of [-1,1]){
 draw('c','#452938',i*1.49,3.84,0,.093,6.19,.093);
 for(let j=0;j<2;j++)draw('d',i===1?'#fff7c7':'#beeade',i*1.49,2.55+j*2.01,.19,1.29,1.89,.29);
 draw('b',pink,i*1.49+.43,6.63,0,.91,.59,.071)
 }
 for(let i=-2;i<=2;i++)draw('e',gold,i*1.11,.1,1.3,.148);
 parent.identity();
 for(let i=0;i<3;i++){
 let a=i*TAU/3,b=a+TAU/3;
 effects.glint(x+sin(a)*8*modelScale,6.46+cos(a)*8*modelScale,z-3,.76,ice);
 link(ice,[x+sin(a)*8*modelScale,6.46+cos(a)*8*modelScale,z-3],[x+sin(b)*8*modelScale,6.46+cos(b)*8*modelScale,z-3],.108)
 }
 }else if(zone===6){
 place(x,6+sin(t)*.52,z,t*.35,0,0,modelScale);
 draw('p','#a45232',0,0,0,5.4,7.2,5.4);
 draw('p',gold,0,2.72,0,1.42,1.91,1.42);
 draw('ring','#ffd641',0,-1,0,5.18,5.18,1.37,half);
 draw('flare','#ff9228',0,-2.7,0,6.3,1.9,1,0,-t*.35);
 effects.glint(0,3.58,0,1.32,gold);
 draw('beam',gold,0,-8,0,2,10,2);
 for(let j=0;j<6;j++)draw('e',white,4.02*cos(j*TAU/6),-1.89,4.02*sin(j*TAU/6),.37);
 }else if(zone===7){
 place(x,6,z,0,0,0,modelScale);
 draw('flare','#fa2671',0,0,-1,9.1);
 draw('s',navyBlue,0,0,0,3.31);
 draw('e',white,cos(t)*.79-.21,.32,4.21,.19);
 draw('flare','#ff2068',cos(t)*.79,0,4.28,1.31);
 for(let j=0;j<4;j++)draw('ring',j%2?pink:'#b86dff',0,0,0,4+j*.69,4+j*.69,.7,t*.21+j*.7,t*.36+j);
 draw('s',white,0,0,2.92,2.33,1.14,.81);draw('s','#f72774',cos(t)*.79,0,3.6,.85,.85,.41);draw('s',navyBlue,cos(t)*.79,0,3.99,.41,.59,.18)
 }else if(zone===1){
 place(x,6,z,.44,.07*sin(t));
 draw('s','#d3f7ff',0,0,0,5.15,1.93,1.92);
 for(let j=-1;j<=1;j++)draw('ring','#456bb8',j*2.18,0,0,1.91-abs(j)*.18,1.91-abs(j)*.18,.6,0,half);
 draw('b','#273863',0,-2.2,0,2.7,.86,1.46);draw('l',ice,0,-2.21,.75,2,.36,.05);
 for(let j=-3;j<=3;j++)draw('b','#243455',j*.32,-2.22,.8,.05,.38,.07);
 for(let j of [-1,1])effects.glint(j*4.96,0,0,.49,ice);
 draw('b','#438be5',-4.47,.43,0,1.45,3.46,.19)
 }else if(zone===3){
 place(x,6,z,-.31,.08*sin(t*.7));
 draw('c','#c6c4ea',0,0,0,1.01,6.28,1.01);
 draw('p',pink,0,4.4,0,1.04,2.61,1.04);draw('e',ice,0,1.56,.92,.51,.51,.19);
 for(let s of [-1,1])draw('r','#f44781',s*1.13,-2.42,0,.71,1.91,.31,0,0,s*.31);
 draw('c',navyBlue,0,-3.17,0,1.04,.41,1.04);
 draw('ring',white,0,1.54,1,.55,.55,.45);
 draw('flare','#ff4d20',0,-4.69,0,2.4,5.37,1,0,.31);
 draw('e',white,0,-3.98,0,.37,1.58,.37);
 draw('p',gold,0,-5,0,.71,3.9+.6*sin(t*15),.71,PI)
 }else if(zone===4){
 place(x,7,z,t*.21);
 for(let j=0;j<5;j++)draw('ring',j%2?gold:ice,0,j*1.46-3,0,4-j*.3,4-j*.3,.82,half,.2);
 draw('flare','#24ffda',0,0,0,4.69,8.66,1,0,-t*.21);
 for(let j=0;j<5;j++){
 let a=t*1.6+j*2.36,r=4-j*.3;effects.glint(sin(a)*r,j*1.46-3,cos(a)*r,.44,gold)
 }
 draw('r',ice,0,0,0,1.31,5.51,1.31)
 }
 parent.identity()
 }
 function insideOffice(){
 return !splitView&&bend< -12&&abs(sideAngle)<.21&&aerial<.25&&airborne()<.19
 }
 function coast3(zone){
 if(zone===27&&insideOffice()){
 if(boss>=0)stageBoss(draw,place,link);
 parent.identity();return
 }
 let k=(themes[zone]||extraSkies[zone-10]),water=zone>4?k[5]:zone===1?'#53cddb':zone===2?'#da593f':zone===3?'#5744b1':'#177fba';
 place(-22.8,0,0);
 draw('sea',water,0,-1.22,-55,25,.38,152);
 draw('b',k[6],-39,-1.63,-55,93,1.22,155);
 draw('b','#743b50',4,-6,-55,16,9.7,152);
 draw('b','#3a2340',4,-13,-55,15,6,152);
 for(let i=0;i<120;i++){
 let x=rand(i+31)*5+7.1,z=mod(dist+rand(i+81)*87,87)-76;
 draw('l',zone===2?'#ffb65d':i%5?'#8de0ed':'#f7fcff',x,-1.018+.01*sin(clock*2+i),z,.13+rand(i*26)*.94,.012,.045)
 }
 for(let j=-4;j<(ledger.quality?48:32);j++){
 let z=-j*2+mod(dist,2),n=j+Math.floor(dist/2),t=rand(n+68),b=sin(n*.53);
 draw('r',t>.5?'#874451':'#b86155',11.9,-3.9-t,z,1.05,2.12,1.55);
 draw('r','#402340',11.52,-10,z,1.9,4+t*4.2,2.15);
 if(b>=.55||zone===1){
 for(let r=0;r<3;r++)draw('r',zone===1?['#a3f3ff','#57aece','#34658e'][r]:['#c87751','#a04e3e','#6c3642'][r],12.37-r*.31,-2.4-r*2.13,z,1.54+t,1.67,1.88,0,t,.07*sin(n))
 }
 if(b<.55&&zone!==1){
 draw('glow','#8eefff',13.4,-2.8,z,.56,1.77,1.05);
 for(let j=-1;j<=1;j++)draw('e',zone===2?'#ffd47b':'#c4feff',12.72+t*.41,-1.09+abs(sin(runTime*4+t*200+j))*.113,z+j*.56,.21,.083,.32);
 draw('falls',zone===2?'#ff6133':'#28c6ff',12.51,-10.93,z,2.24,19.85,1.51,0,half);
 draw('l',zone===2?'#ffd85d':'#9affff',12.69,-1.14,z,.98,.23,2.17);
 for(let m=0;m<3;m++)draw('l',zone===2?'#ffe077':m===1?'#befbff':'#5fe1fa',14.03,-2-mod(runTime*7+t*14+m*5,15),z+m*.45,.052,1.56+t*2,.23)
 }
 if(n%9===0&&ledger.quality!==0){
 // Amber navigation lamps and piers on the water side.
 draw('b','#563347',10.02,-.69,z,4.82,.31,2.12);
 for(let s of [-1,1]){
 draw('b','#bd7652',10,-.5,z+s*.87,4.91,.11,.16);
 for(let i=0;i<3;i++){
 let x=8.11+i*2.06;
 draw('c','#422c42',x,-.61,z+s*.87,.13,1.46,.13);
 draw('c','#ffc761',x,.14,z+s*.87,.155,.11,.155);
 if(i===2){draw('e',gold,x,.37,z+s*.87,.164,.22,.164);draw('flare',gold,x,.38,z+s*.87,.45,.57,1)}
 }
 }
 for(let i=0;i<8;i++)draw('b','#935139',8.01+.56*i,-.515,z,.51,.08,1.6)
 }
 if(j%2===0){
 let a=t*1.7;draw('r',k[6],7-a,-1.31,z,2.88,1.22,3.57);
 draw('r',k[7],5-a,-1.27,z,2.05,1.88,2.39)
 }
 }
 parent.identity();
 for(let j=-1;j<29;j++)for(let h=0;h<3;h++){
 let n=Math.floor(dist/4)+j+61*h,z=-j*4+mod(dist,4),t=rand(n+17+tripSeed),x=-17-h*8-t*4;
 if(z>4||z< -94||ledger.quality===0&&h===2)continue;
 if(hand<0||splitView){
 let [cx,cz]=at(arc-bend,0,hand>0?-1:1);
 if(abs(z-cz)<15&&x<cx+10)continue
 }
 place(x,-1,z,0,0,0,.71+t*.71);
 if(ledger.quality===0&&h>0&&n%2===0)continue;
 if(h===0&&bend< -16)continue;
 if(district(zone,n,t,h,draw,k)||shoreProp(zone,n,t,h,draw,k))continue;
 if(zone>4){province(zone,n,t,h);continue}
 if(zone===0){
 if(n%6===0){
 draw('c','#5e5878',0,2.56,0,.18,5.2,.18);
 draw('s','#cec7dc',0,5.34,0,2.17,.36,2.17,-.41,0,.67);
 link('#554365',[0,5,0],[-1.34,7,-.4],.09);draw('e',pink,-1.34,7,-.4,.18);
 for(let v of [-1,1])link('#965054',[v*.94,0,0],[0,4,0],.1)
 }else{
 draw('c','#522e41',0,1,0,.19,2,.19);draw('shade','#0a1527',.39,.2,.5,2.3,1,2.5);
 for(let i=0;i<3;i++)draw('p',['#12273f','#155b57','#279774'][i],0,1.9+i*1.11,0,1.72-i*.32,2.68,1.72-i*.32,0,n)
 }
 }else if(zone===1){
 for(let i=-1;i<=1;i++)draw('p',i===0?'#81dcff':'#437fcf',i,1.63,0,1.41,6.8-abs(i)*2.8,1.5,0,i,-i*.26);
 draw('r','#d8ffff',0,.22,0,2.46,.69,1.9)
 }else if(zone===2){
 for(let i=0;i<3;i++)draw('d',['#8b3742','#ba4e33','#f29054'][i],0,.85+1.69*i,0,2.31-i*.31,1.72,1.78-i*.2);
 draw('r','#8e3c36',2,.16,1,.98,.84,1);draw('d','#75293a',0,3.47,0,1.61,.22,1.45);draw('d','#ffbd66',0,5.13,0,1.16,.08,1.01)
 }else if(zone===3){
 if(n%3===0){
 draw('s','#a89edb',0,.38,0,2.49,2.53,2.49);draw('c','#484073',0,.87,0,2.55,.54,2.55);
 draw('ring','#ad7ef4',0,1.19,0,2.33,2.33,.68,half);for(let i=0;i<8;i++)draw('e',ice,2.51*sin(i*.78),.86,2.51*cos(i*.78),.156);
 draw('c',white,0,3.44,0,.06,1.81,.06);draw('b',pink,.49,4.12,0,.97,.54,.08)
 }else draw('r',k[7],0,.02,0,2.43,t*2,1.54)
 }else{
 let ht=3+t*8;
 draw('b','#133052',0,ht*.5,0,3.4,ht,3.21);for(let j=-1;j<=1;j++)draw('b','#15213c',1.747,ht*.51,j,.12,ht,.31);
 for(let i=1;i<ht;i++)draw('l',i%3?ice:gold,0,i,0,3.46,.13,3.26);
 draw('p','#316987',0,ht+.79,0,2.15,1.64,2.06)
 }
 }
 parent.identity();
 // A rotating relay hangs just outside the atmosphere.
 if(boss>=0)stageBoss(draw,place,link);
 else if([3,4,6,7].includes(zone)){landmarks(zone)}
 else distantFauna(zone,draw,place,link,hide.tube,cam.aspect);
 parent.identity();rimLights(draw,zone);
 // Space beyond the rim. Drifting debris provides a foreground depth cue.
 for(let j=0;j<21;j++){
 let z=mod(dist*.48+rand(j+9)*84,84)-79,t=rand(j+44),x=10+19*t;
 let drift=1.57*sin(j*23.751+clock*.19);
 if(zone>2&&j%4===1&&ledger.quality!==0){
 place(10+5*t,-6.4+drift*.59,z,clock*.055+j,0,.07*sin(clock+j),.83+t*.31);
 outpost(zone,j,draw,k);parent.identity();continue
 }
 draw('r',k[4],x,-5.2-8*t+drift,z,.62+t,.49+.48*t,.87+t,.18*clock+j,j+.15*clock);
 draw('r',k[7],x-1.64,-5-8*t+drift,z+.5,.23,.29,.24,j,j+.25*clock)
 }
 if(ledger.quality>0&&!detailPenalty&&zone!==27){
 const dust=[0,2,6,14,15].includes(zone),frost=[1,18,25].includes(zone);
 for(let j=0;j<26;j++){
 const s=j%2?1:-1,t=runTime;
 const a=s*(5.5+rand(j)*8+sin(t*.8+j)),b=mod(rand(j+33)*8+t*(frost?-1.3:.47),8);
 draw('e',dust?'#ffac59':frost?white:pal[10],a,b,mod(dist+rand(j+8)*50,50)-44,.038,.043,.04)
 }
 }
 if(zone===1||zone===3||zone===4){
 for(let i=0;i<(112>>detailPenalty);i++)draw('l',zone===4?ice:white,rand(i)*56-28,mod(rand(i+20)*19-runTime*(1+i%4),19),mod(rand(i+70)*46+dist,46)-40,.033,zone===4?.27:.048,.034)
 }
 }
 // The game path measures distance along an arc. Transform it into the camera frame.
 function at(z,l=0,mirror=1){
 let [x,f,a]=path(bend+z),dx=x*mirror-origin[0],df=f-origin[1],c=cos(a),s=sin(a)*mirror;
 return [dx*ca-df*sa+l*(c*ca+s*sa),-dx*sa-df*ca+l*(s*ca-c*sa),Math.atan2(sa,ca)-a*mirror]
 }
 // Keep spectators in road coordinates so their feet follow the banking.
 function audience(n,zone,z){
 const s=mod(n+tripSeed,4)<2?1:-1,x=5.02*s,t=runTime*4+n;
 const type=mod(Math.floor(n/11)+tripSeed+zone,4),alien=type===0,bird=type===1,agent=type===2;
 const coat=['#883cf2','#162441','#1f2942','#f45229'][type],face=alien?'#9bf064':bird?white:agent?'#bb7850':'#ffd19e';
 const y=1.91+.062*sin(t)+.09*max(0,sin(t*.56))**3,blink=cos(t*.73)>.98?.12:1;
 draw('shell','#293554',x,-.18,0,2.02,.48,1.78);
 draw('l',pal[10],x,-.12,.9,1.7,.08,.04);
 draw('shade',ink,x,.08,0,.83,1,.58);
 draw('s',coat,x,y-.74,0,.51,.66,.43);
 draw('s',bird?coat:face,x,y,0,.57,alien?.62:.54,.49);
 if(bird){
 draw('b',pink,x,y-.44,.47,.38,.12,.065);
 draw('e',gold,x,y-.44,.53,.075)
 }
 if(bird)draw('s',white,x,y-.7,.22,.4,.54,.26);
 for(const j of [-1,1]){
 const u=x+j*.22;
 draw('s',bird?gold:ink,u,.23,.09,.22,.15,.32);
 link(coat,[u,.25,0],[u,y-.92,0],.145);
 if(bird)draw('s',white,u,y,.35,.26,.34,.16);
 draw('s',ink,u-.056*s,y+.035,.458,agent?.265:.14,agent?.12:(alien?.245:.155)*blink,.084,0,0,alien?-j*.4:0);
 draw('s',agent?ice:white,u-.096*s,y+.09,.536,.04,.032,.02);
 const cheer=ledger.motionReduced?0:smooth(1-abs(z-4)/8);
 const elbow=[x+j*.68,y-.63+cheer*.23,.11],wave=j===s?.24*sin(t*1.38)+.05*sin(t*2.76):.12*sin(t)*cheer;
 const hand=[x+j*(.81+wave),y+(j===s?.01+cheer*.38:-.98+cheer*.91)-wave*wave,.23];
 link(coat,[x+j*.36,y-.5,0],elbow,.144);link(coat,elbow,hand,.125);
 draw('s',bird?coat:face,...hand,.16);
 if(z<28&&ledger.quality){
 draw('s',coat,...elbow,.16);
 draw('s',agent?white:pal[10],hand[0],hand[1]-.088,hand[2],.17,.064,.17);
 if(!bird&&!agent)draw('s','#ff9876',x+.32*j,y-.113,.4,.097,.051,.044);
 if(agent&&j===s){draw('shell',ink,hand[0],hand[1]+.16,.36,.29,.41,.08);draw('l',ice,hand[0],hand[1]+.18,.416,.21,.25,.02)}
 }
 if(z<33&&ledger.quality){
 draw('b',bird?gold:'#edf3ff',u,.17,.23,.34,.061,.44);
 draw('s',agent?ink:face,x+j*.51,y-.09,.02,.095,.134,.105);
 if(agent){
 draw('b','#445076',x+j*.156,y-.72,.423,.105,.46,.058,0,0,-j*.43);
 draw('l',ice,u,y+.071,.55,.161,.025,.017,0,0,.26)
 }else if(alien){
 draw('s','#489c56',u,y-.24,.407,.064,.045,.026);
 draw('ring',ice,u,y+.79,0,.14,.14,.3)
 }else if(!bird){
 draw('s','#733222',u,y+.31,.312,.206,.158,.119);
 draw('b',gold,u,y-.77,.395,.068,.55,.08)
 }
 if(j===s&&!agent){
 const [hx,hy,hz]=hand;
 link(white,hand,[hx,hy+.78,hz],.026);
 draw('b',alien?pink:bird?gold:ice,hx+j*.23,hy+.61,hz,.48,.33,.042);
 draw('b',ink,hx+j*.23,hy+.61,hz+.03,.135,.135,.026,0,0,.785)
 }
 }
 if(alien){draw('c',ink,u,y+.58,0,.028,.41,.028);draw('e',pink,u,y+.8,0,.095)}
 }
 if(bird){
 draw('s',gold,x,y-.105,.55,.2,.079,.18);
 draw('shell','#53617c',x,y+.54,0,.49,.23,.31);
 draw('e',pink,x,y+.55,.17,.065);
 draw('c',ink,x+.17,y+.8,0,.032,.47,.032)
 }else if(agent){
 draw('c',ink,x,y+.34,0,.72,.07,.66);draw('c',ink,x,y+.49,0,.46,.29,.44);
 draw('b',pink,x,y-.72,.44,.12,.44,.05);
 draw('b',white,x+.26,y-.71,.39,.22,.16,.045)
 }else{
 draw('s',ink,x,y-.15,.474,.117,.061+.026*sin(t),.023);
 draw('s',white,x,y-.132,.496,.083,.022,.018);
 draw('ring',gold,x,y-.75,.43,.19,.19,.42);
 if(!alien)draw('foil','#cee6ff',x,y+.53,0,.64,.83,.6,0,0,.14)
 }
 }
 // One landmark at the entrance, aligned with the shoulder in every camera.
 function arrival(zone){
 const z=26+(turns%3)*6-stagePos();
 if(z< -7||z>44||!arrivalZones.has(zone))return;
 const [x,f,a]=at(z,7.1);
 place(x+shift(z),liftRoad(z),f,a-.27+(turns%3===2?.55:0),0,0,1.15);
 arrivalModel(zone,draw,link);
 parent.identity()
 }
 function highway(zone){
 board57(zone);
 let dual=splitView;
 for(let mirror of dual?[1,-1]:[1]){
 for(let i=-5;i<(ledger.quality?55:43);i++){
 let z=i*2-mod(dist,2),n=i+Math.floor(dist/2);
 if(mirror<0&&bend+z<0)continue;
 if(gaps.some(d=>abs(n*2+1-d)<2))continue;
 let [x,f,a]=at(z+1,0,mirror),curve=bend+z>=0&&bend+z<arc;
 let sign=hand*mirror,split=dual&&curve,edge=gaps.some(d=>abs(n*2+1-d)<=3);
 place(x+shift(z+1),liftRoad(z+1)-(dual&&sign<0&&bend+z>=0?.035:0),f,a-Math.atan(heading(dist+z+1)),Math.atan(slope(dist+z+1)));
 let light=pal[10],dark=(zone===27?'#c19a56':zone===13?'#925c37':zone===5?'#986545':zone===6?'#d89d55':zone===9?'#7746a9':['#525365','#519ec1','#a14b36'][zone])||surfaces[zone];
 if(zone<3&&!curve&&!dual&&bend+z< -12){
 draw('b',zone===1?'#c8eff5':zone===0?'#ce8052':'#b24629',-10.3,-2.32,0,10.8,2.92,2.23);
 draw('r',zone===1?'#8ac4ec':zone===0?'#a9583a':'#8e4034',-6.1,-3.43,0,1.24,2.42+rand(n),1.77);
 if(enhanced51()&&z<42){
 const a=value51(zone,n*.26,2);
 draw('r',zone===1?'#edffff':zone===2?'#da6133':'#da8951',-7.7,-1.31+a*.6,0,2.1,1.07+a*.58,2,0,a,.14);
 if(zone===2&&n%4===0){
 draw('c','#772b32',-6.6,-.73,0,1.05,.15,.84);
 draw('ring','#ffb266',-6.6,-.64,0,1.05,.84,.8,half)
 }
 }
 if(n%2===0){
 draw('r',zone===1?'#e7ffff':'#d78c54',-5.84,-.93,0,.83,.3+rand(n)*.74,.96);
 draw('r',zone===1?'#7ddafe':'#a35032',-5.18,-.91,.72,.54,.4,.68)
 }
 }
 if(zone===27&&!curve&&bend+z< -12&&insideOffice()){
 for(let s of [-1,1]){
 draw('b','#91703e',s*4.91,-.16,0,1.58,.29,2.28);
 draw('b','#776747',s*4.68,7.94,0,.54,.49,2.31);
 draw('b',n%4?'#c5a65e':'#a38948',s*5.7,4,0,.41,9,2.32);
 draw('b','#674537',s*5.46,.24,0,.12,.43,2.28);
 if(enhanced51()&&z<32&&mod(n,8)!==2){
 for(let j=0;j<3;j++){
 const d=value51(27,n,j+s);
 draw('b',d>.1?'#af8b4b':'#b59b5d',s*5.48,1.4+j*2,.36*d,.04,.48+Math.abs(d),.32+j*.13,0,0,.015);
 }
 if(n%4===1)draw('b','#876639',s*5.43,5.89,0,.055,.18,2)
 }
 if(mod(n,8)===2){
  draw('b','#654736',s*5.42,2.33,0,.18,4.66,2.24);
  draw('b','#342b2b',s*5.29,2.18,0,.13,4.28,1.84);
  draw('s',gold,s*5.17,2.14,.59,.11);
 if(mod(n,16)===2&&s===1){
 draw('b','#160f24',5.2,2.1,-.66,.084,4.14,.69);
 for(let j of [-1,1])draw('e','#fff9ad',5.14,2.84+.04*sin(clock*3),-.65+j*.135,.053,.069,.057)
 }
 }else if(n%2===0)draw('b','#9c793f',s*5.46,3.94,0,.11,7.86,.062)
 }
 draw('b','#d6cc96',0,8.52,0,11.6,.43,2.28);
 if(n%3===0){
 const live=!ledger.motionReduced&&sin(n+runTime*2.6)>.92?'#b8ad7b':'#fffedb';
 for(let s of [-1,1])draw('l',live,0,8.28,s*.32,3,.08,.28);
 draw('pool',live,0,.048,0,3.9,1,2.3)
 }
 }
 if(!(zone===27&&insideOffice())&&!curve&&!dual&&bend+z< -16&&z>2&&z<(ledger.quality?77:48)&&n%6===0){
 let variation=rand(n+zone*73);
 place(x+shift(z+1)-9.85-variation*.6,liftRoad(z+1)-.62,f,.14+.28*variation,0,0,.86+.16*variation);
 if(zone<3)kit.installation(zone,n/6+1,z<36);
 else kit.districtModel(zone,n/6,z<36);
 place(x+shift(z+1),liftRoad(z+1),f,a-Math.atan(heading(dist+z+1)),Math.atan(slope(dist+z+1)))
 }
 let local=Math.floor((n*2-turn+legLength)/2);
 const rich=enhanced51();
 if(mirror===1&&!curve&&z>1&&z<58&&localScene57(zone,local)){
   const side=zone%2?1:-1;
   roadside3D57(draw,zone,z,side*6.53)
 }
 if(rich&&!dual&&!curve&&bend+z< -14&&mirror>0&&z>(abs(sideAngle)>.18?-2:-8)&&(!turns||local>4)){
 rimSet(zone,n,z,local,boss>=0);
 if(!ledger.contrast&&z<44){
 if(mod(local,5)===0)draw('shade','#262036',n%2?3.6:-3.6,.019,0,2.52,1,.92,0,n%2?.41:-.41);
 
 }
 }
 if((Math.abs(local-site57())>8||!localScene57(zone,site57()))&&ledger.quality>0&&!detailPenalty&&zone!==27&&mirror>0&&!curve&&local<85&&local%22===9&&!(local===9&&arrivalZones.has(zone))&&z<(ledger.quality?50:26)&&z>-3)audience(n,zone,z);
 if((Math.abs(local-site57())>7||!localScene57(zone,site57()))&&zone!==27&&mirror>0&&local>=24&&local<=78&&local%(specialStretch()?6:12)===0&&z<87&&!curve)shoulder(zone,n,draw);
 if(boss<0&&rich&&!ledger.contrast&&!curve&&!dual&&bend+z< -12&&z>-5&&z<63){
 if(mod(local,32)===15)landmark46(zone,n,z,draw,link);
 if(mod(local,32)===23&&zone!==27)bridge46(zone,n,z,draw);
 }
 draw('b','#1a1935',0,-.57,0,8.62,1,curve?2.54:2.018);
 batches.road.geometry.attributes.span46.setX(batches.road.count,mod(n,8));
 draw('road',dark,0,-.093,0,8.25,.184,curve?2.53:2.32);
 if(!curve&&!ledger.contrast&&z<37&&mod(n,4+zone%5)===0){
  for(const side of [-1,1]){
   const hue=atlas52[zone][2];
   for(let j=0;j<1+Math.floor(zone/10);j++)draw('b',hue,(3.1+.15*j)*side,.025,0,.074,.028,.6+.15*(zone%4),0,side*(zone%2?.35:-.35))
  }
 }
 if(route>0&&!curve&&local>=83&&local<=107&&local%4===0){
 for(let s of [-1,1]){
 draw('b','#32243f',s*4.12,.63,0,.57,1.34,.28);
 for(let j=0;j<3;j++)draw('l',j===1?'#ff6832':gold,s*4.12,.38+j*.33,.15,.55,.125,.035,0,0,-s*.42);
 draw('flare','#ff7734',s*4.12,1.36,0,.53)
 }
 }
 // Guide lights sweep toward the bend. Keep the centre of each lane clear.
 if(!curve&&ledger.quality&&zone!==27&&z<45&&n%(rich?6:3)===0){
 const iceZone=[1,18,25].includes(zone),desert=[0,2,6,14,15].includes(zone);
 for(let side of [-1,1]){
 const color=iceZone?'#6dfffa':desert?'#ffba69':pal[10];
 draw('b','#24263c',3.73*side,.086,0,.19,.145,1.78);
 draw('l',color,3.73*side,.169,0,.075,.02,1.54);
 if(n%9===0){
 draw('pool',color,side*3.56,.041,.4,.48,1,1.8);
 draw('l',white,side*3.73,.18,.52,.086,.02,.28);
 if(iceZone)for(let j=0;j<3;j++){
 const h=.48+rand(n+j)*1.13;
 draw('p',j===1?'#8fcaff':'#aae8ff',side*(4.52+.14*j),h*.37,j*.42,.29,h,.34,0,0,-side*.3)
 }
 if(desert){
 draw('b',navyBlue,side*4.34,.64,0,.17,1.35,.17);
 draw('b',navyBlue,side*4.34,1.36,0,.48,.28,.35);
 draw('l',gold,side*4.34,1.36,.18,.37,.105,.05)
 }
 }
 }
 }
 if(!rich&&!curve&&ledger.quality&&z<40&&n%6===0){
 for(let s of [-1,1]){
 const x=s*4.3,h=.48+.14*(zone%4)+.21*rand(n+zone),c=pal[10];
 if(zone%3===0){
 draw('b',navyBlue,x,h,0,.2,2*h,.3);
 draw('l',c,x,h*2,0,.22,.08,2.4)
 }else if(zone%3===1){
 draw('p',c,x,.45,0,.24,h*2,.24,0,0,-s*.28)
 }else{
 draw('c',navyBlue,x,.24,0,.17,.48,.17);
 draw('ring',c,x,.56,0,.21,.21,.45)
 }
 }
 }
 if(!curve&&ledger.quality&&z<35&&n%4===0){
 for(const s of [-1,1]){
 draw('b','#181d32',s*3.39,.021,.66,.46,.016,.32);
 for(let j=-1;j<=1;j++)draw('b','#686982',s*3.39,.034,.66+j*.093,.39,.012,.026)
 }
 }
 if(!curve){
 if(n%4===0)draw('b',pal[8],0,.003,-.94,8.1,.006,.059);
 for(let t of [-1,1]){
 draw('b',pal[8],t*3.42,.002,0,.64,.011,2);
 if(n%4===0&&z<52&&zone!==27)for(let j of [-1,1])draw('l',light,t*(3.45+j*.13),.022,0,.066,.014,.47,0,-j*.59,0);
 draw('b','#6e6483',t*3.59,.012,0,.054,.009,2);
 if(n%4===0)draw('l',light,t*3.4,.02,0,.072,.013,.41)
 }
 }
 if(edge){
 draw('l','#ff7131',0,.026,0,8.21,.036,.64);
 for(let j=-6;j<=6;j++)draw('b','#43213a',j*.59,.053,0,.24,.014,.65,0,-.39)
 }
 if(!curve&&z<30&&zone!==27&&ledger.quality>0){
 for(let t of [-1,1]){
 // Inset steel panels catch the nearest guide light.
 draw('b','#29283e',t*3.08,.016,0,.055,.01,1.98);
 if(n%2===0)draw('b','#bfc7d8',t*3.17,.018,.78,.11,.01,.06);
 if(n%(rich?7:zone<3?5:4)===0){
 draw('pool',color.set(light).multiplyScalar(.24),t*3.24,.037,.39,.86,1,2.15);
 draw('pool',color.set(light).multiplyScalar(.34),t*3.43,.043,.15,.21,1,1.36);
 draw('b','#24243d',t*4,.958,0,.39,.08,.47);
 draw('l',white,t*4,.82,.182,.205,.064,.014)
 }
 }
 }
 if(n%5===0){draw('d','#2e2943',0,-2.06,0,1.56,2.32,1.56);draw('b','#565273',0,-1,0,7.11,.49,1);draw('l',light,0,-2.94,0,2.35,.092,2.13)}
 for(let t of [-1,1]){
 if(split&&t===-sign&&bend+z<14)continue;
 let len=curve?2.02-t*sign*.45:2.24;
 draw('b','#656084',t*4.02,.072,0,.44,.22,len);
 if(zone!==27&&n%3===0)draw('pool',light,t*3.72,.033,0,.64,1,len*.63);
 draw('l',zone===27?'#975f32':zone===0?'#ffbd52':zone===2?'#ff9966':light,t*3.84,.181,0,.096,.062,len);
 if(n%3===0)draw('b',ledger.contrast?white:'#dedff3',t*1.25,.024,0,ledger.contrast?.14:.09,.025,1.55);
 if(t===1&&!curve&&!dual&&zone!==27&&bend+z<0){
 draw('b',pal[8],4,-.54,0,.48,.83,2.11);
 draw('b',pal[6],3.86,-1.24,0,.59,.57,2.11);
 if(n%9===0&&ledger.quality>detailPenalty)draw('r',pal[6],5.9,-1.9+sin(n)*.65,0,.46,.7,.36,0,n)
 }
 if(zone!==27&&n%(rich?7:zone<3?5:4)===0){
 draw('shade','#141129',t*3.74+.28,.055,.41,.32,.016,.65,0,.49);
 draw('b','#22243e',t*4,.17,0,.4,.33,.43);draw('b','#99abce',t*4,.665,0,.33,.055,.4);draw('b',navyBlue,t*4,.465,0,.25,.82,.33);
 draw('l',light,t*4,.793,0,.265,.22,.35);
 if(z<46)draw('flare',light,t*4,.817,.2,.51,.57,1,-.19)
 }
 }
 if(curve&&n%2===0&&(!split||bend+z>17)){
 let k=-sign*3.86;
 draw('b',navyBlue,k,1.28,0,.09,2.4,.14);
 draw('b',navyBlue,k,2.12,0,1.59,1.48,.17);
 for(let t of [-1,1])draw('l',dual&&sign<0?ice:gold,k,2.12+t*.24,.11,.77,.192,.08,0,0,-sign*t*.69)
 }
 }}
 parent.identity()
 }
 function pickup(item,mirror=1){
 if(item.k==='broadcast')return;
 let z=item.z-dist,[x,f,a]=at(z,foeX(item,z)*2.5,mirror);
 if(z>107||z< -2.6)return;
 let size=entryScale(item,z);if(size<.01)return;
 place(x+shift(z),liftRoad(z),f,a,0,0,size);let k=item.k;
 if(item.sky&&k==='file')place(x+shift(z),liftRoad(z)+2.9,f,a,0,0,size);
 if(item.sky&&k==='coin'&&ledger.quality){
 draw('pool',ice,0,2.72,0,1.3,1,3);
 for(let s of [-1,1])draw('l',ice,s*.89,2.69,0,.045,.044,4.98)
 }
 if(k==='seal'){
 const h=1.42+.08*sin(clock*3);
 draw('badgeseal',white,0,h,0,.96,.96,1,0,.3*sin(clock*3));
 draw('pool',pink,0,.055,0,1.04,1,1.52);
 for(let j=0;j<3;j++){let a=j*2.094+clock*1.7;effects.glint(.99*cos(a),h+.99*sin(a),.09,.18,gold)}
 return
 }
 if(['target','pulse','portal','rail'].includes(k)){marker3(item,draw);return}
 if(k==='gadget'){draw('badgekit'+item.tech,white,0,1.6,0,1.6,1.6,1,-.22);draw('flare',techColors[item.tech],0,1.6,-.14,2.2);return}
 if(k==='gap'){
 for(let t of [-1,1]){
 draw('b',navyBlue,t*3.5,1.02,1.85,1,1.93,.18);
 for(let j of [-1,1])draw('l',gold,t*3.5+j*.167,1.35,1.97,.59,.148,.05,0,0,-j*.81)
 }
 return
 }
 if(!gaps.some(d=>abs(d-item.z)<2.5))draw('shade','#100b24',.06,.063,.11,k==='coin'?.33:1.06,1,k==='coin'?.23:.57);
 if(!gaps.some(d=>abs(d-item.z)<2.5))draw('shade','#090821',sun.position.x>0?-.31:.31,.052,.26,k==='coin'?.58:1.42,1,k==='coin'?.4:.89);
 if(!powerColors[k])draw('pool',(k==='coin'?gold:k==='jump'? '#f47325':k==='signal'?'#94ff56':k==='file'?gold:pink),0,.081,.36,k==='coin'?.41:1.04,1,k==='coin'?.71:1.27);
 if(['duck','jump','block'].includes(k)&&z>0&&z<runSpeed()*1.28){
 let light=k==='duck'?(clearsGate(z)?ice:'#ff68df'):k==='block'?pink:gold;
 for(let t of [-1,1]){
 const sweep=ledger.motionReduced?.4:(clock*2.2)%1;
 if(z<runSpeed()*1.12||enhanced51()||ledger.contrast){
 const tilt=k==='duck'?-1:k==='jump'?1:0;
 draw('b',navyBlue,t*.32,.093,1.97,.8,.018,.39,0,-t*tilt*.56);
 draw('l',white,t*.32,.108,1.97,.73,.018,.14,0,-t*tilt*.56)
 }
 draw('l',white,t*.92,.078,.54+2.04*sweep,.31,.024,.068,0,t*.33);
 draw('l',light,t*1.06,.045,1.34,.054,.025,2.68);
 for(let j=0;j<3;j++)draw('l',light,t*.91,.066,.64+j*.85,.29,.025,.07,0,t*.33)
 }}
 if(item.kind53){encounter3(draw,item,z);return}
 if(item.bossRow&&boss>=0&&boss<10){
 let c=[ice,pink,'#97ff5d',gold,ice,'#d3914b',ice,white,'#ffdb95','#96ff66'][boss];
 draw('ring',c,0,.11,0,.94,.94,.48,1.57);
 if(boss===7)for(let j=0;j<3;j++)draw('b',white,.57*Math.sin(clock*4+j),2.33+j*.28,.2,.62,.73,.05,0,.1,clock+j)
 }
 if(item.terrain){
 const beam=item.terrain==='beam',frozen=item.terrain==='frost',c=beam?pink:frozen?ice:'#ff8a32';
 if(beam){
 for(let j of [-1,1]){
 draw('shell',navyBlue,j*1.09,1.51,0,.21,3.02,.34);
 draw('s',c,j*1.09,2.14,0,.21);
 draw('l',white,j*.19,2.74,0,.65,.112,.09,0,0,j*.74)
 }
 for(let j=0;j<3;j++)draw('l',j===1?white:c,0,1.94+j*.16,0,2.23,.081,.09);
 draw('flare',pink,0,2.08,.09,2.1,.56,1)
 }else{
 draw('shell',navyBlue,0,.13,0,2.28,.26,.75);
 for(let j=-3;j<=3;j++){
 const h=.63+.23*cos(j)+.12*sin(j+clock*9);
 draw('p',frozen?'#77c9ff':'#e64522',j*.31,h*.5+.19,0,.23,h,.29,0,0,-j*.05);
 draw('l',c,j*.31,.29,.32,.22,.099,.055);
 if(!frozen)draw('e',gold,j*.31,.5+mod(clock*1.6+j*.31,.58),.21,.045)
 }
 for(let j of [-1,1])draw('l',gold,j*.18,1.29,0,.61,.119,.09,0,0,-j*.75)
 }
 return
 }
 if(impostor52(item)){misfit52(draw,item,z);return}
 if(item.skin){enemy3(item,z,draw,link);return}
 if(k==='signal'){
 let h=1.33+airborne()*4.6+.12*sin(4*clock+item.z);
 draw('flare','#8cff34',0,h,-.16,1.72);
 draw('ring','#dffff2',0,h,0,1.02,1.02,.34,0,.37*sin(clock*3));
 draw('pool','#9cff33',0,.092,0,1.17,1,1.58);
 effects.glint(.86*cos(runTime*3),h+.86*sin(runTime*3),.28,.27,white);draw('ring','#acff50',0,h,0,.84,.84,.82,0,.37*sin(clock*3));
 for(let i=-1;i<=1;i++)draw('e',white,i*.25,h,0,.065,.87-abs(i)*.42,.06);
 return
 }
 if(k==='coin'||powerColors[k]){
 effects.prize(item,z,sideAngle*.74-a);
 }else if(k==='jump'){
 for(let t of [-1,1]){draw('b',navyBlue,t*.91,.11,0,.48,.21,.81);draw('e',gold,t*.92,1.26,0,.107);draw('flare',gold,t*.92,1.27,.13,.37);}
 for(let j of [-1,1])draw('b',navyBlue,j*.91,.59,0,.18,1.13,.43);
 draw('shell',navyBlue,0,.78,0,2.34,.85,.26);draw('shell','#db3437',0,.78,0,2.26,.68,.31);
 for(let j=-2;j<=2;j++)draw('l',white,j*.421,.78,.16,.193,.617,.029,0,0,-.55);
 for(let s of [-1,1]){
 draw('b','#663129',0,.78+s*.36,0,2.24,.045,.35);
 draw('l','#ffcc62',s*.89,.79,.195,.07,.07,.04)
 }
 draw('b',navyBlue,0,1.24,0,.89,.8,.13);
 for(let j of [-1,1])draw('l',gold,j*.136,1.29,.104,.47,.102,.032,0,0,-j*.82)
 }else if(k==='duck'){
 for(let j of [-1,1]){
 draw('b',navyBlue,j*1.1,1.68,0,.156,3.36,.28);draw('l',pink,j*1.09,1.68,.15,.061,3.36,.043)
 }
 for(let s of [-1,1]){
 draw('b',navyBlue,s*.74,3.4,0,.68,.13,.4);
 draw('l',ice,s*.74,3.41,.21,.47,.044,.02);
 draw('l',pink,s*.71,2.35+.52*(1-clock%1),.2,.21,.056,.03)
 }
 draw('flare',pink,0,1.96,.15,1.86,.53,1);
 for(let j of [-1,1])draw('flare',pink,j*1.11,1.96,.18,.49,.49,1);
 for(let t of [-1,1]){draw('b',navyBlue,t*1.08,.19,0,.4,.39,.63);draw('b','#ee689f',t*1.06,2,0,.4,.37,.37)}draw('shell','#661746',0,2.78,0,2.34,1.27,.32);draw('l','#ff296e',0,1.96,0,2.22,.2,.16);draw('l','#fff4ff',0,1.96,.084,2.22,.065,.045);
 for(let j of [-1,1])draw('b','#ab569a',j*.96,2.76,.18,.092,.95,.055);
 for(let j of [-1,1])draw('l',white,j*.22,2.74,.19,.75,.19,.059,0,0,j*.78)
 }else if(k==='block'){
 for(let s of [-1,1]){draw('b','#92a4ba',s*.99,1.44,.52,.12,2.68,.16);draw('l',pink,s*.99,1.4,.61,.038,1.7,.05)}draw('b','#1f1e37',0,1.42,0,2.12,2.81,1);
 for(let i=0;i<6;i++)draw('b','#505b7b',0,.33+i*.42,.52,1.9,.29,.12);
 for(let j of [-1,1]){
 for(let h of [.18,2.67])draw('l','#ffbb65',j*.89,h,.65,.22,.08,.04);
 draw('flare','#fc1454',j*.9,2.87,.46,.41,.4,1);
 draw('flare','#ff184b',0,1.51,.72,1.34,.32,1,0,0,j*.785);
 draw('l',pink,0,1.51,.61,1.87,.248,.11,0,0,j*.785);draw('l',pink,.9*j,2.87,0,.26,.16,.76)}
 }else if(k==='file'){
 draw('flare',gold,0,1,-.15,1.58,1.45,1);
 effects.glint(-.51,1.65,.3,.23+.12*sin(runTime*5),gold);
 draw('shell',gold,0,1,0,1.08,1.44,.11,0,0,-.12);
 draw('shell',white,0,1,.09,1,1.36,.065);
 draw('b',pink,0,1.43,.14,.73,.15,.025);
 for(let i=0;i<4;i++)draw('b',i===2?ink:'#526086',-.04*i,1.18-.18*i,.14,.77-.08*i,i===2?.12:.045,.024);
 draw('b',gold,.36,.48,.15,.18,.18,.025,0,0,.785);
 draw('b','#1f3150',-.31,1.7,.16,.26,.18,.05);
 draw('l',ice,-.31,1.73,.19,.15,.038,.035);
 for(let j=0;j<6;j++)draw('b',navyBlue,-.36+j*.07,.46,.15,j%2?.023:.05,.13,.03);
 const scan=.48+.45*(1+sin(runTime*4+item.z));
 draw('l',ice,0,scan,.18,.99,.035,.022);
 draw('flare',ice,0,scan,.21,.84,.125,1)
 }
 }
 function disc(){
 let spin=.3*sin(clock*.28);
 place(0,-.84,0,spin);
 draw('c','#2d1a48',0,-.74,0,5.3,1.39,5.3);draw('c','#753956',0,-.38,0,5.48,.52,5.48);
 draw('lagoon','#65dbff',0,-.057,0,5.54,.17,5.54);draw('ring','#9bffff',0,-.05,0,5.54,5.54,.51,half);
 draw('ring','#368eff',0,-.31,0,5.54,5.54,.51,half);
 for(let j=0;j<12;j++){
 let a=j*TAU/12-clock*.12;
 if(j%3===1)effects.glint(sin(a)*5.57,.04,cos(a)*5.57,.14+.07*sin(clock*3+j),ice)
 }
 draw('pool','#27aaff',0,-1.9,0,7.81,1,7.81);
 for(let i=0;i<118;i++){
 let a=i*2.39,r=5.34*sqrt(rand(i+48));
 draw('l',i%2?'#78def5':'#52b6ef',sin(a)*r,.037,cos(a)*r,.06+.18*rand(i),.01,.024,0,sin(a)*.21)
 }
 for(let i=0;i<120;i++){
 let a=i*TAU/120,x=sin(a)*5.36,z=cos(a)*5.36,t=rand(i+4);
 draw('r','#4d2548',x*.922,-1.84,z*.922,.63,.72+t,.61);
 if(sin(a*8)>.14){
 draw('falls','#28acff',x*1.034,-.94,z*1.034,.34,1.88,.091,0,a);
 draw('l','#a3fdff',x*1.045,-.07,z*1.045,.32,.087,.063,0,a);
 draw('glass','#67eaff',x*1.043,-1.51,z*1.043,.23,2.87+t,.07,0,a);
 draw('l','#baffff',x*1.05,-.2-mod(clock*1.2+t*4,2.46),z*1.05,.018,.35,.019)
 }
 }
 for(let [x,z,w,h] of [[-3.15,-1.24,1.46,1.19],[-2.54,-.19,.82,.96],[-1.73,1.03,.86,.67],[-1.4,1.81,.62,1.29],[.65,.58,.93,1.36],[2.19,-1.36,1.96,1.24],[2.2,-.29,.62,.89],[3.49,1.32,.87,.59],[-.78,-2.82,.75,.68]]){
 draw('r','#ffe392',x,.03,z,w*1.08,.15,h*1.08);draw('r','#71cf65',x,.146,z,w,.18,h);
 for(let i=0;i<6;i++){
 let u=x+w*.62*sin(i*13+w),v=z+h*.58*cos(i*17+h),e=.33+rand(i+x)*.46;
 draw('p','#34885f',u,.21+e*.5,v,.27,e,.28);draw('p','#edffee',u,.22+e*.85,v,.104,e*.35,.104)
 }}
 for(let i=0;i<11;i++){
 let a=i*2.43+clock*.052;for(let j=-1;j<=1;j++)draw('s','#fff0fb',3.84*sin(a)+j*.3,.72+.24*rand(i),3.84*cos(a),.42,j===0?.18:.104,.23)
 }
 titleDiorama(draw);parent.identity();titleCrew52(draw,place);ufo(-3.88,2.05+.16*sin(clock),-.3,.405);
 let old=[lean,lane,pos,rush,powers,sway];lean=lane=pos=rush=sway=0;powers={};
 place(.46,.39,1.34);
 draw('c','#171a40',0,.03,0,1.54,.38,1.54);
 draw('c','#8bd6ee',0,.18,0,1.5,.12,1.5);
 draw('c','#374870',0,.26,0,1.43,.12,1.43);
 draw('ring',ice,0,.327,0,1.29,1.29,.33,half);
 draw('shade',ink,0,.341,0,1.2,1,.83);
 hero(.46,.73,1.32,clock*5.2,0,0,2.77+.22*sin(clock*.71),cam.aspect>=1.27?1.56:1.43);
 [lean,lane,pos,rush,powers,sway]=old
 }
 let screenHero=new T.Vector3(),slide=0,prev=0,aerial=0,sway=0,sideAngle=0;
 function render(home){
 scale();let dt=max(0,min(.08,clock-prev));prev=clock;
 hide.begin();for(let b of streams)b.count=0;
 let zone=home?0:areas.indexOf(pal);paintSky(zone,home);
 scene.fog.density=home?0:.014;scene.fog.color.set((themes[zone]||extraSkies[zone-10])[2]).lerp(color.set((themes[zone]||extraSkies[zone-10])[3]),.37);
 sun.intensity=3.16+(ledger.motionReduced?0:.18*sin(clock*.75));rim.intensity=1.45+(rush?.9:0);
 sun.color.set((themes[zone]||extraSkies[zone-10])[3]).lerp(color.set('#fff6db'),.55);
 ambient.color.set(home?'#ece5ff':(themes[zone]||extraSkies[zone-10])[2]).lerp(color.set('#fff6ff'),.55);
 kit.lighting(home?-1:zone,sun,rim,ambient,scene.fog);
 finishRoad(zone,!home&&enhanced51());
 if(home){
 sun.position.set(-5,8,6);sun.intensity=3.3;sun.color.set('#ffe9ce');
 rim.position.set(5,4,-5);rim.intensity=3.1;rim.color.set('#68e7ff');
 ambient.groundColor.set('#c995cd');ambient.intensity=1.45
 }else{
 sun.position.set(-9,14,-7);rim.position.set(6,4,8);ambient.intensity=1.36;
 ambient.groundColor.set(zone===0?'#574080':zone===1?'#344c88':pal[8]);
 rim.color.set(pal[10]).lerp(color.set(white),.55);
 if(zone===0){scene.fog.color.set('#c87375');sun.color.set('#ffcf9e')}
 if(zone===1){scene.fog.density=.015;sun.intensity=2.48}
 if(ledger.contrast)scene.fog.density=.011;
 else if(zone>2&&zone!==27)scene.fog.density*=.92;
 if(enhanced51()&&!ledger.motionReduced){
 const glow=wet51(zone)?.18:.09;
 rim.intensity+=glow*(1+sin(runTime*1.9));
 if(boss>=0&&retaliation>0)rim.intensity+=.8*sin(PI*retaliation/.48)
 }
 if(ledger.motionReduced)rim.intensity=1.36
 }cam.clearViewOffset();
 bounce46.intensity=0;bounce46.visible=!detailPenalty&&enhanced51()&&!ledger.motionReduced&&!ledger.contrast;
 if(mode==='gear'){
 cam.fov=34;let depth=3.44/(2*Math.tan(17*PI/180)*.395);
 cam.position.set(0,2.41,depth);cam.lookAt(0,1.01,0);
 let old=[lean,lane,pos,rush,powers,sway];lean=lane=pos=rush=sway=0;powers={};
 wear(viewSuit);place();draw('c','#323664',0,-.1,0,1.33,.159,1.33);draw('ring',ice,0,0,0,1.29,1.29,.28,half);draw('shade',ink,0,.015,0,1.22,1,.71);hero(0,0,0,clock*6,0,0,PI+(ledger.motionReduced?.18:clock*.68));wear(suit);
 [lean,lane,pos,rush,powers,sway]=old;
 }else if(home){
 cam.fov=44;let wide=cam.aspect>=1.27;
 let range=wide?max(19.4,29/cam.aspect):max(37.5,17/cam.aspect);
 cam.position.set(0,range*.29,range*.957);cam.lookAt(0,wide?.04:.48-1.07*min(1,max(0,(cam.aspect-.46)*3.2)),0);
 if(!wide)cam.setViewOffset(innerWidth,innerHeight,0,innerHeight*(.035-.074*smooth((cam.aspect-.45)/.215)),innerWidth,innerHeight);
 if(wide)cam.setViewOffset(innerWidth,innerHeight,-innerWidth*.207,-innerHeight*.025,innerWidth,innerHeight);
 disc()
 }else{
 camera();
 slide=duckPose;
 if(mode==='run'&&dist<.8)sway=0
 sway+=((lane-pos)-sway)*(1-Math.exp(-dt*11));
 let x=pos*2.5,y=height()*.027+airborne()*4.6;
 let narrow=max(0,1-cam.aspect),back=10.04+2.34*narrow,up=6.26+.73*narrow-.14*slide;
 cam.fov=56+narrow*6+(ledger.motionReduced?0:smooth((turn-dist-32)/30)*((zip?3:0)+Math.abs(lean)*2+min(2,rush*6,(5-rush)*6)));let room=Math.min(1,Math.max(0,(turn-dist-33)/25),turns?Math.max(0,(dist-turn+legLength-24)/20):1);
 let target=mode==='routes'?(ledger.motionReduced?-.06:-.09+.06*sin(clock*.5)):[0,1,-1,.72][viewIndex]*room*(.52-narrow*.53);
 if(ledger.motionReduced)target*=.4;sideAngle+=(target-sideAngle)*(1-Math.exp(-dt*7));
 aerial+=((viewIndex===3&&mode!=='routes'?1:0)-aerial)*(1-Math.exp(-dt*5));
 up+=aerial*8;back+=aerial*3;let h=sideAngle;
 cam.position.set(x*.18+sin(h)*back,up+y*.12+airborne()*2.17,back*cos(h));
 cam.rotation.order='YXZ';cam.rotation.set(-.25-.28*aerial-.052*airborne()+slope(dist)*.42,h*.81-.015*pos-lean*.036-heading(dist)*.34,-lean*.055,'YXZ')
 cam.updateProjectionMatrix();cam.updateMatrixWorld();
 frustum.setFromProjectionMatrix(projection.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
 clip=true;
  lightRunner46(zone,x,y,bounce46,rim,sun);
  coast3(zone);highway(zone);arrival(zone);
 if(!ledger.motionReduced&&ledger.quality>detailPenalty&&zone<2){
 const time=runTime*.63;
 if(zone===0){
 place(-13,0,-45);
 const scan=sin(time)*.33;
 for(let j=0;j<9;j++)draw('flare','#fff0ba',scan*j*2,6+j*1.27,0,.65+j*.18,2.1,1);
 draw('e','#ffe3a4',0,5.8,0,.24);
 place(-8+sin(time)*1.7,0,-13+cos(time)*5);draw('pool','#9afcff',0,.08,0,3.1,1,4.8)
 }else{
 for(let i=0;i<8;i++){
 place(5.5+sin(i+time),-.45-mod(i+time,2),-3-i*4);
 draw('flare','#c2edff',0,0,0,3.5,2,1)
 }
 }
 parent.identity()
 }
 if(ledger.quality&&!detailPenalty&&zone!==27&&boss<0){
 const s=zone%2?1:-1,t=ledger.motionReduced?0:runTime;
 place(s*(11+sin(t*.7)*2),4+.75*cos(t*1.4),mod(t*6+zone*9,66)-58,.23*s,0,s*.1);
 flyby52(zone,draw);
 parent.identity()
 }if(mode==="run")incidentStage(draw,place);fieldShow(draw,place,at,zone);
 for(let item of items){pickup(item);if(splitView&&item.corner===turn)pickup(item,-1)}
 if(splitView&&bend>=0)for(let item of oldExit)pickup(item,-1);
 parent.identity();
 if(enhanced51()&&!ledger.motionReduced&&!ledger.contrast&&mode==='run'&&y<.14&&!slide&&!zip&&!grind&&ride<0){
 const cold=[1,18,25].includes(zone),wet=[5,10,20].includes(zone);
 for(let j=0;j<8;j++){
 const u=mod(dist*.22+j/8,1),side=j%2?1:-1;
 draw('e',cold||wet?'#c3faff':pal[9],x+side*(.26+u*(.32+.27*sin(j))),.09+.23*sin(PI*u),.16+u*2.28,.043*(1-u),.046*(1-u),.093*(1-u))
 }
 }
 if(slide>0){
 for(let i=0;i<10;i++){
 let p=mod(runTime*3+i*.17,1);
 draw('e',i%3?gold:white,x+(i%2?-1:1)*(.28+.47*p),.14+Math.sin(p*PI)*.22,p*1.77,.024,.024,.12)
 }} 
 if(!gaps.some(d=>abs(d-dist)<2)){if(enhanced51()){
 const step=sin(dist*.69)*(1-slide);
 for(let s of [-1,1]){
 draw('shade','#06091d',x+s*.245,.082,-step*s*.57,.38,1,.49);
 if(wet51(zone)&&!ledger.contrast)draw('pool',paint.i,x+s*.24,.077,.36-step*s*.53,.15,1,.67)
 }
 draw('shade','#101328',x+.48+y*.25,.069,.67,.43,1,1.24-.48*slide,0,.56+step*.1)
 }
 draw('shade','#040419',x,.073,.11,1.16-.07*y,1,.82);const stretch=(1-.51*slide)*(1+.09*y),side=sun.position.x>0?-1:1;
 draw('shade','#091432',x+side*.54*stretch,.064,.68*stretch,.79,1,1.69*stretch,0,side*.61);
 if(!enhanced51()&&y<.5)for(let s of [-1,1]){
 const gait=dist*.69+(s<0?PI:0);
 draw('shade','#040722',x+s*.24,.067,-.61*sin(gait)*(1-slide),.34,1,.55-.24*max(0,cos(gait)))
 }}
 if(mode==='over'&&!cleared){
 const u=ledger.motionReduced?0:min(1,max(0,(clock-lostAt)/.66));
 let dy=fallType===0?-8*u*u:fallType===2?11*u*u:fallType===1?.48*sin(u*PI):.8*sin(u*PI);
 const shake=fallType===3?.39*sin(u*58)*(1-u)**2:0;
 hero(x+shake,y+.06+dy,0,dist*.69+u*5,1-u,fallType===1?u:0,smooth(u*1.7)*PI,1+.12*sin(PI*u))
 }else{
 hero(x,y+.06,0,dist*.69,min(1,y),slide,-lean*.27-sway*.32);
 effects.active(x,y,slide);motion3(draw,place,x,y);
 if(enhanced51()&&!ledger.motionReduced){
 place(x,y,0);
 for(const event of pulses){
 const p=(runTime-event.t)/.48;
 if(event.k!=='smash'||p<0||p>1)continue;
 for(let j=0;j<12;j++){
 const a=j*2.4,r=(.52+rand(j)*2.1)*p;
 draw(j%3?'r':'l',j%2?event.c:gold,cos(a)*r,.7+sin(a)*r+4*p*(1-p),p*3,.11*(1-p),.17*(1-p),.08*(1-p),a+p*7,p*9)
 }
 }
 parent.identity()
 }
 vehicle3(draw,place,x,y);
 if(hasTech(2))for(let l of [-1,0,1])if(Math.abs(l-pos)>.5)hero(l*2.5,y+.06,0,dist*.69,min(1,y),slide,0,.75);
 }
 parent.identity();

 }
 cam.updateProjectionMatrix();
 clip=false;upload()
 hide.finish();renderer.render(scene,cam)
 if(!home){
 screenHero.set(pos*2.5,1.1+height()*.027+airborne()*4.6,0).project(cam);
 }
 }
 // The Basement uses a square viewport of the same context and camera rig.
 function portrait(x,y,pet=false){
 const side=min(layer.width,layer.height,pet?190:420);
 hide.begin();for(let b of streams)b.count=0;
 let bg=scene.background,aspect=cam.aspect;
 scene.background=portraitBlue;scene.fog.density=0;
 sun.color.set('#ffe6ca');sun.intensity=3.1;ambient.color.set('#d6eaff');ambient.groundColor.set('#947dc2');rim.color.set('#7dd9ff');rim.intensity=1.8;
 cam.clearViewOffset();cam.aspect=1;cam.fov=31;cam.position.set(0,2.25,7.48);cam.lookAt(0,1.75,0);cam.updateProjectionMatrix();
 place();draw('c','#334671',0,-.06,0,1.46,.12,1.4);draw('ring',ice,0,.02,0,1.39,1.35,.44,half);
 draw('shade',ink,0,.035,0,1.04,1,.76);
 if(pet){
 let u=sin(clock*3);place(0,1.59+u*.17,0,.47*sin(clock*1.57),0,.09*u,2.8);companionModel(draw,u,0,false)
 }else hero(0,.061,0,clock*2,0,0,PI+clock*.68);
 upload()
 hide.finish();renderer.setViewport(0,0,side,side);renderer.render(scene,cam);
 renderer.setViewport(0,0,layer.width,layer.height);scene.background=bg;cam.aspect=aspect;
 g.save();if(pet){g.translate(x,y);g.scale(.54,.54);x=y=0}g.beginPath();g.roundRect(x-49,y-50,98,100,15);g.clip();g.drawImage(layer,0,layer.height-side,side,side,x-50,y-50,100,100);g.restore()
 }
 const portraitBlue=new T.Color('#152650');
 return {resetCamera(){slide=sway=sideAngle=lean=0;aerial=viewIndex===3?1:0},render,portrait,screenHero,resize:()=>size='',layer}
}