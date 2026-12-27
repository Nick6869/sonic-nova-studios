'use strict';
// Keep one working deck texture, even during a 30-stop preview session.
function finish51(T,batches,sky){
 const mat=batches.road.material,deck=new T.CanvasTexture(panelCanvas51(512,128));
 deck.colorSpace=T.SRGBColorSpace;deck.anisotropy=4;
 let last='',strength={value:0},time={value:0};
 for(const surface of [mat,batches.sea.material,batches.lagoon.material]){
  const water=surface!==mat;
  const previous=surface.onBeforeCompile;
  surface.customProgramCacheKey=()=>water?'water54':'pavement54';
  surface.onBeforeCompile=shader=>{
   if(!water)previous(shader);
   shader.uniforms.ferSky={value:sky};
   shader.uniforms.ferGloss=strength;
   shader.uniforms.ferTime=time;
   shader.fragmentShader='uniform sampler2D ferSky; uniform float ferGloss, ferTime;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
    if(ferGloss>0.0){
     vec3 eye=normalize(vViewPosition);
     vec3 reflected=reflect(-eye,normal);
     vec2 st=vec2(.5+.52*reflected.x,.76+.36*reflected.y);
     st.x+=.012*sin(vMapUv.y*48.+ferTime)+.005*sin(vMapUv.x*78.+ferTime);
     float grazing=pow(1.-clamp(dot(eye,normal),0.,1.),2.);
     outgoingLight+=texture2D(ferSky,clamp(st,.01,.99)).rgb*(.05+.34*grazing)*ferGloss;
    }
    #include <opaque_fragment>`)
  };
  if(water)surface.shininess=52
 }
 return (id,active)=>{
  const wet=wet51(id);
  strength.value=active&&!ledger.contrast?(wet?1:.12):0;
  time.value=ledger.motionReduced?0:runTime*1.5;
  // lighting() selects the unmodified region material on each frame. Bake from that
  // source once per change and keep the working texture attached for every draw.
  if(!active)return;
  const base=mat.map.image;
  mat.map=deck;
  if(wet){mat.shininess=64;mat.specular.set('#54748a')}
  if(last===id)return;last=id;
  const c=deck.image.getContext('2d');c.drawImage(base,0,0,512,128);
  {
   const type=regions51[id][0],grid=type==='grid',stone=type==='mesa'||type==='pyramid';
   for(let x=0;x<512;x+=4)for(let y=0;y<128;y+=4){
    const n=value51(id+41,x/37,y/25)+.4*value51(id,x/11,y/7);
    c.fillStyle=n>0?'#fffad6':'#100e26';c.globalAlpha=Math.abs(n)*(stone?.23:.13);
    c.fillRect(x,y,4,4)
   }
   c.globalAlpha=1;
   for(let j=0;j<60;j++){
    let x=rand(j+21*id)*512,y=rand(j+13)*128;
    if(grid){c.fillStyle=areas[id][10]+'48';c.fillRect(x,y,1,17);c.fillRect(x,y,6,1)}
    else if(wet){c.fillStyle='#caffff4a';c.fillRect(x,y,rand(j)*21,1)}
    else if(stone){c.fillStyle='#230e2345';c.beginPath();c.ellipse(x,y,rand(j)*5,2,0,0,Math.PI*2);c.fill()}
   }
   if(id===1||id===18)for(let j=0;j<6;j++){
    c.strokeStyle='#dcffff62';c.beginPath();let x=rand(j+id)*512;c.moveTo(x,0);
    for(let i=1;i<9;i++)c.lineTo(x+=rand(i+j)*42-21,i*16);c.stroke()
   }
  }
  const grad=c.createLinearGradient(0,0,512,0);
  for(const [x,col] of [[0,'#100d36cc'],[.135,'#10072317'],[.48,'#ffefc60c'],[.835,'#190e300a'],[1,'#130832cd']])grad.addColorStop(x,col);
  c.fillStyle=grad;c.fillRect(0,0,512,128);
  deck.needsUpdate=true
 }
}
function atmosphere51(){
 if(mode!=='run'||!enhanced51()||ledger.motionReduced||ledger.contrast)return;
 const id=zoneIndex(),kind=regions51[id][0],t=runTime;
 g.save();
 if(kind==='storm'||id===7){
  const pulse=mod(t+id,9);
  if(pulse<.48){
   g.globalAlpha=.7*(1-pulse/.48);g.strokeStyle='#e6faff';g.lineWidth=1.2;
   let x=W*(Math.floor((t+id)/9)%2?.14:.86);
   g.beginPath();g.moveTo(x,0);
   for(let j=1;j<=12;j++)g.lineTo(x+rand(j+id)*22-11,H*j*.021);
   g.stroke()
  }
 }
 // Wind, patchy banks of fog, rising bubbles and drifting data fragments stay off the driving line.
 for(let i=0;i<12;i++){
  let a=rand(i+82),x=mod(W*rand(i+18)+t*(3+a*5),W+90)-45,y=H*(.12+.15*a);
  g.globalAlpha=.08;
  if(kind==='grid'){
   g.globalAlpha=.45;box(i%2?W-18*a:18*a,mod(y+t*19,H),1,5,pal[10])
  }else if(id===10||id===20){
   g.globalAlpha=.4;g.strokeStyle=ice;g.lineWidth=.7;g.beginPath();
   g.arc((i%2?W:0)+(i%2?-1:1)*(a*24+3+Math.sin(i+t)*3),H-mod(t*17+H*rand(i),H),1+a*2,0,Math.PI*2);g.stroke()
  }else if(id!==27){
   const f=g.createRadialGradient(x,y,0,x,y,44);
   f.addColorStop(0,pal[4]);f.addColorStop(1,pal[4]+'00');
   g.save();g.translate(0,y*.78);g.scale(1,.22);g.fillStyle=f;g.fillRect(x-44,y-44,88,88);g.restore()
  }
 }
 g.restore()
}
function intro51(){
 if(!enhanced51()||ledger.motionReduced||lesson||boss>=0||mode!=='run'||turn-dist<55||resuming45)return false;
 const t=stagePos();
 if(vista&&zoneIndex()!==27&&viewIndex!==3)return false;
 if(t<0||t>=21||stepNo!==0||turns>0&&format===INFINITE||W<200||H<350)return false;
 if(W<370&&Object.values(powers).some(v=>v>0))return false;
 if(items.some(o=>!o.done&&isObstacle(o)&&o.z>=dist&&o.z-dist<runSpeed()*.96))return false;
 const id=zoneIndex(),a=Math.min(1,(21-t)/6),u=smooth(Math.min(1,t/7)),y=Math.max(92,H*.203);
 g.save();g.globalAlpha=a;g.translate(W>510?106:X,y);
 if(W>510)g.translate(0,10);
 panel45(-89,-16,178,32,'#07122be6',5);
 for(let s of [-1,1])box(s*(74+9*u)-1,-9,2,18,pal[10]);
 text45(regions51[id][1],0,-7,8,pal[10],140);
 text45(pal[0],0,6,13,white,144);
 g.restore();return true
}
 function pixelAura51(){
 if(!enhanced51()||ledger.contrast)return;
 const t=ledger.motionReduced?0:runTime;
 for(let j=0;j<20;j++){
  const a=j*Math.PI/10+t*.4,r=32+2*Math.sin(a*5+t);
  box(Math.cos(a)*r,Math.sin(a)*r,j%5?2:4,2,j<life*6?ice:pink)
 }
}
function tells51(k){
 if(!['duck','jump','block'].includes(k))return;
 const hue=k==='duck'?pink:k==='jump'?gold:'#ff506a';
 for(let s of [-1,1]){
  box(s*28-3,-2,6,6,ink);box(s*28-2,-1,4,4,hue);
  for(let j=0;j<4;j++){
    const x=s*(12+j*3)-2,y=6+(k==='jump'?j*2:k==='duck'?-j*2:0);
    box(x-1,y-1,7,5,ink);box(x,y,5,3,white)
  }
 }
}
