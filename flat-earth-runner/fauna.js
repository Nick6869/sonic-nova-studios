'use strict';
// A single reusable surface buffer for the moving fins, spines and limbs.
// Sections travel along a centreline with a parallel-transported local frame.
function makeHide(T,scene,parent){
 const meshGeo=new T.BufferGeometry(),cap=12000;
 let P=new T.BufferAttribute(new Float32Array(cap*3),3),N=new T.BufferAttribute(new Float32Array(cap*3),3),C=new T.BufferAttribute(new Float32Array(cap*3),3),I=new T.BufferAttribute(new Uint16Array(cap*6),1);
 for(let [k,b] of [['position',P],['normal',N],['color',C]])meshGeo.setAttribute(k,b.setUsage(T.DynamicDrawUsage));
 meshGeo.setIndex(I.setUsage(T.DynamicDrawUsage));
 let obj=new T.Mesh(meshGeo,new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,shininess:39,specular:0x46526b}));
 obj.frustumCulled=false;scene.add(obj);
 let count=0,idx=0,dir=new T.Vector3(),axis=new T.Vector3(),up=new T.Vector3(),v=new T.Vector3(),normal=new T.Vector3(),col=new T.Color();
 function tube(fn,tint,belly,steps=16,sides=10){
 if(ledger.quality===0){steps=Math.max(6,steps>>1);sides=7}
 if(count+(steps+1)*sides>cap)return;
 const base=count,top=new T.Color(tint),bottom=new T.Color(belly);
 let prev=fn(0),pt=prev;axis.set(0,0,1);
 for(let j=0;j<=steps;j++){
 let u=j/steps,next=fn(Math.min(1,(j+1)/steps));
 dir.set(next[0]-prev[0],next[1]-prev[1],next[2]-prev[2]);
 let taper=(prev[3]-next[3])/Math.max(.001,dir.length());
 dir.normalize();
 if(Math.abs(dir.dot(axis))>.995)axis.set(0,1,0);
 up.crossVectors(dir,axis).normalize();axis.crossVectors(up,dir).normalize();
 for(let k=0;k<sides;k++){
 let a=k*Math.PI*2/sides,ca=Math.cos(a),sa=Math.sin(a);
 normal.copy(axis).multiplyScalar(ca).addScaledVector(up,sa);
 v.set(pt[0],pt[1],pt[2]).addScaledVector(normal,pt[3]).applyMatrix4(parent);
 normal.addScaledVector(dir,taper).transformDirection(parent);
 col.copy(top).lerp(bottom,Math.max(0,ca*.95)**3).multiplyScalar(1+.11*Math.sin(u*49)+.07*Math.cos(6*a));
 P.setXYZ(count,v.x,v.y,v.z);N.setXYZ(count,normal.x,normal.y,normal.z);C.setXYZ(count,col.r,col.g,col.b);
 if(j){
 let a=count-sides,b=base+(j-1)*sides+(k+1)%sides;
 I.array.set([a,b,count,b,b+sides,count],idx);idx+=6
 }
 count++
 }
 prev=pt;pt=next
 }
 }
 return {tube,begin(){idx=count=0;obj.visible=false},finish(){
 if(!count)return;
 meshGeo.setDrawRange(0,idx);obj.visible=true;
 for(let b of [P,C,N,I]){b.clearUpdateRanges();b.addUpdateRange(0,b===I?idx:count*3);b.needsUpdate=true}
 }}
}
function distantFauna(zone,d,p,link,tube,aspect){
 const {sin,cos,PI,min,max,abs,pow}=Math,t=mode==='routes'?clock:runTime;
 const night='#10142b',bone='#fff0cb',aqua='#5affec',coral='#ff6052',brass='#ffbd49',violet='#b674ff';
 const kind=[0,1,1,2,0,3,4,2,4,5,3,1,4,5,1,4,0,2,1,0,0,2,4,2,2,5,0,3,5,0][zone];
 const small=aspect<.85,low=ledger.quality===0;
 const size=min(1.14,aspect*.96+.14)*(kind===4?.89:1);
 const z=-17+1.35*cos(t*.64),x=min(13.45,aspect*11.15)+size*.49*sin(t*.86);
 const opening=arrivalZones.has(zone)?1-smooth((stagePos()-7)/22):0;
 const y=4.2+sin(t*1.43+zone)*.53+opening*5.5;
 let hue=pal[10],pulse=.65+.23*sin(t*4);
 const pair=f=>{f(-1);f(1)};
 const ball=(c,x,y,z,w,h=w,l=w,roll=0)=>d('s',c,x,y,z,w,h,l,0,0,roll);
 const strip=(c,a,b,r)=>link(c,a,b,r);
 const pin=(c,x,y,z,r)=>{d('e',c,x,y,z,r);if(!low)d('flare',c,x,y,z,r*2.5,r*2.5)};
 const eye=(a,b,c,r,tint)=>{
 let blink=mod(t+.3,5.5)<.126?.21:1;
 ball(night,a,b,c,r*1.29,r*1.23*blink,r*.65);
 d('e',tint,a,b,c+r*.25,r,r*blink,r*.73);
 ball('#120e2b',a-r*.18,b,c+r*.93,r*.26,r*.79*blink,r*.17);
 d('e',white,a-r*.41,b+r*.33*blink,c+r*1.06,r*.15*blink)
 };
 p(x,y,z,-.43+.095*sin(t*.65),.055*cos(t),.07*sin(t*.89),size);
 if(kind===3){
 // Eight arms curl independently, with light organs along the inside edge.
 let mantle=zone===5?'#a51e61':zone===10?'#144d85':'#722774',light=zone===10?'#27ebcf':'#ff8655';
 ball(mantle,0,.65,-.36,2.28,2.83,1.98);
 ball(mantle,0,-.24,.37,2.02,1.53,1.74);
 for(let j=0;j<8;j++){
 let sign=j%2?1:-1,m=j>>1,q=t*1.7+j*1.63;
 let curl=u=>{
 let a=u*(3.6+.37*m)+q*.17;
 return [sign*(.54+.43*m+(1.85+.33*m)*u+u*.89*sin(u*5+q)), -1.02-u*(6.7-m*2.37)+1.46*u*cos(u*4+q),1.25-m*.65+sin(a+q)*u*1.97,.018+.63*pow(1-u,1.15)]
 };
 tube(curl,mantle,light,22);
 if(!low)for(let n=1;n<7;n++){
 let [a,b,c,r]=curl(.12+n*.11);ball(light,a-sign*r*.31,b,c+r*.89,.42*r,.39*r,.2*r)
 }
 }
 pair(s=>{
 eye(s*.97,.03,1.9,.56,brass);
 d('s',mantle,s*1.06,.55,2.21,.91,.22,.24,0,0,s*.31);
 for(let j=0;j<5;j++)pin(light,s*(1.84-j*.21),1.19+j*.38,.93+.25*sin(j),.116-j*.011);
 tube(u=>[s*(1.63+2.54*u),.07+2.7*u+sin(u*4+t*2)*u,.1-1.5*u,.43*(1-u)+.02],mantle,light);
 });
 d('p',brass,0,-.99,2.05,.55,1.34,.49,PI-.26);
 for(let j=-1;j<=1;j++)pin(light,j*.35,1.29-.24*abs(j),1.68,.127);
 }else if(kind===1){
 let cold=[1,18].includes(zone),color=cold?'#2d70ad':zone===11?'#156543':'#8a233a',glint=cold?aqua:brass;
 let spine=u=>[sin(u*8+t*1.27)*2.7*u,-.68-12*u,1.45-6*u+2*sin(u*7)*u,1.08+.47*sin(PI*u)-u*.64];
 if(cold&&ledger.quality>0)for(let j=0;j<8;j++){
 let f=mod(t*.85+j*.125,1),q=.1+f*.34;
 d('glow','#afffff',sin(j*3)*f,-.68-.42*f,3.85+f*3.1,q,q,q*1.4)
 }
 tube(spine,color,cold?'#b4eafa':'#ff925c',36,16);
 for(let j=1;j<=12;j++){
 let [a,b,c,r]=spine(j/13);
 d('d',j%4===0?glint:color,a,b,c,r*1.21,.59,r*1.18);
 pair(s=>d('p',glint,a+s*r,b+.5,c,.28,1.42,.32,0,0,-s*.55))
 }
 ball(color,0,.28,1.16,1.95,1.65,1.68);
 ball('#43142e',0,-.72,2.71,1.51,.59,1.03);
 ball(color,0,-1.06,2.68,1.63,.37,1.12);
 ball(cold?'#5cb9ce':'#d44637',0,-.23,2.66,1.72,.57,1.19);
 for(let j=-3;j<=3;j++)d('p',bone,j*.408,-.66,3.68-.05*j*j,.147,.53,.16,PI);
 pair(s=>{
 eye(.96*s,.68,2.46,.42,glint);
 ball(color,s*.97,1.13,2.51,.94,.27,.27,s*.32);
 ball(night,s*.55,-.09,3.77,.19,.12,.07);
 tube(u=>[s*(1.07+1.53*u),1.12+2.29*u,1.03-u*u*3.44,.56*(1-u)+.014],bone,brass);
 for(let j=0;j<3;j++)d('p',cold?'#73ddff':'#ff8925',s*(1.83+.17*j),1.03-j*.51,.53,.49,2.51,.49,0,0,-s*(.79+j*.31));
 tube(u=>[s*(1.41+2.02*u),-.34+u*(.64+sin(u*6+t*2)),3.17-u*2,.127*(1-u)+.018],glint,bone)
 });
 d('p',glint,0,1.84,1.46,.54,1.81,.49,-.57);
 }else if(kind===4||kind===2){
 let owl=kind===4,plume=owl?'#273051':'#213573',light=owl?brass:zone===7?'#ff4ba2':aqua;
 ball(plume,0,-.25,0,1.47,owl?2.13:.97,2.26);
 ball(owl?'#967b67':'#5f92c8',0,-.5,.66,1.19,owl?1.66:.78,1.91);
 pair(s=>{
 let flap=sin(t*(owl?2.73:1.77));
 let edge=u=>[s*(.81+5.86*u),.39+1.02*sin(PI*u)+u*flap*2.24,-.12-u*u*2.2,.068+.71*(1-u)];
 tube(edge,plume,light,18,10);
 for(let j=0;j<11;j++){
 let u=j*.084,[a,b,c,r]=edge(u),f=1-u*.49;
 let lag=sin(t*(owl?2.73:1.77)-u*.81);
 let tip=[a+s*(.87+u),b-f*(1.26+.53*lag),c-2.63*f];
 strip(j%2?plume:owl?'#5e6b90':'#404688',[a,b,c],tip,.46*f);
 d('s',j%2?light:bone,tip[0],tip[1],tip[2],.31*f,.45*f,.41*f,0,0,s*.61);
 if(!low)pin(light,a,b+.18,c+r,.082)
 }
 if(owl){
 if(s===1)ball(plume,0,1.04,1.31,1.71,1.41,1.28);
 ball('#f4d7a0',s*.72,1.12,2.11,.87,.89,.38);
 eye(s*.71,1.13,2.43,.54,light);
 ball(plume,s*.84,1.73,2.52,1.15,.29,.24,s*.31);
 d('p',plume,s*1.21,2.14,1.41,.55,1.76,.56,0,0,-s*.48);
 for(let j=0;j<3;j++)d('p',brass,s*(.52+.21*j),-2.18,.67,.15,.81,.17,PI-.55)
 }else{
 eye(s*.78,.06,1.97,.31,light);
 tube(u=>[s*(.78+.91*u),-.16+.44*sin(u*4+t)*u,1.82+2.03*u,.38*(1-u)+.064],plume,light)
 }
 });
 if(owl)d('p',brass,0,.54,2.72,.48,1.31,.5,2.34);
 else tube(u=>[sin(t*2-u*6)*3.46*u,-.22-u*3,-1.75-u*8,.43*(1-u)+.031],plume,light,25)
 }else if(kind===5){
 // The shell carries its own miniature ocean and mountain chain.
 ball('#164c54',0,-.73,0,3.84,1.54,3.11);ball('#e0b461',0,-1.35,0,3.35,.98,2.75);
 ball('#43ac81',0,-1.01,3.14,1.52,1.13,1.39);ball('#acd588',0,-1.53,3.41,1.33,.64,1.14);
 pair(s=>{
 eye(s*.79,-.83,4.11,.28,brass);
 ball(night,s*.37,-1.32,4.54,.087);
 for(let j of [-1,1])d('s','#178b82',s*3.44,-1.46,j*1.68,2.34,.44,.97,0,s*j*.61,s*.56*sin(t*1.8+j))
 });
 d('c','#2e6475',0,.44,0,4.29,.71,4.29);d('c','#36bfea',0,.87,0,4.31,.18,4.31);d('ring',aqua,0,.96,0,4.32,4.32,.86,PI/2);
 for(let j=0;j<11;j++){
 let a=sin(j*2.4)*2.79,b=cos(j*2.4)*2.7;
 d('r','#72bc55',a,.99,b,1.1,.42,1.12);
 d('p','#205947',a,1.77,b,.64,1.73,.67);d('p',bone,a,2.48,b,.22,.51,.23)
 }
 }else{
 // Giant surveillance carrier with gimballed searchlight and segmented armour.
 let lamp=zone===0?'#ff345d':hue;
 ball('#182944',0,.23,0,4.37,1.31,4.32);
 ball('#7da1c8',0,.68,0,3.75,1.11,3.75);
 ball('#162243',0,1.61,0,2.11,1.49,2.11);
 ball('#268ba9',0,1.77,0,1.89,1.36,1.89);
 for(let k=0;k<16;k++){
 let a=k*PI/8+t*.32;
 d('b',k%2?'#547299':'#9bb6cd',sin(a)*3.78,.58,cos(a)*3.78,1.37,.49,1.16,-.26,a);
 pin(k%4?lamp:white,sin(a)*4.31,.29,cos(a)*4.31,.121)
 }
 for(let j=0;j<3;j++)d('ring',j===1?lamp:aqua,0,-.63-j*.3,0,3.33-j*.48,3.33-j*.48,.94,PI/2);
 ball(night,0,-.72,2.14,1.46,1.37,1.42);
 d('ring','#95c7ea',0,-.81,3.38,1.04,1.04,1.76);
 eye(.22*sin(t),-.81,3.51,.79,lamp);
 d('flare',lamp,0,-.81,4.21,1.23);
 if(zone===0){
 let lift=-5.7+sin(t*1.4);
 d('shell',white,0,lift,0,1.83,1.12,.96,0,0,.2);
 d('shell',night,.12,lift,.01,.62,1.13,.98);
 d('shell',white,.95,lift+.45,0,.86,.83,.87);
 d('shell','#ff95ac',1.12,lift+.32,.48,.69,.36,.32);
 pair(s=>{ball(night,.96+s*.21,lift+.6,.43,.091);strip(night,[s*.59,lift-.32,.25],[s*.8,lift-1,.24],.124)})
 }
 d('beam',aqua,0,-6.42,0,2.91,10,2.91);
 pair(s=>{strip('#567698',[s*1.02,2.4,0],[s*1.58,3.22,0],.062);pin(lamp,s*1.58,3.23,0,.159)})
 }
 if(!low)for(let i=0;i<16;i++){
 let a=i*2.4+t*.31,r=3.72+sin(i)*.83;
 d('e',i%3?hue:white,r*cos(a),mod(t*1.4+i*1.64,9)-5,r*sin(a),.017+.039*pulse)
 }
}
