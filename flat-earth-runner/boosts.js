'use strict';
// One set of painted emblems for the road, inventory and help screen.
// Cache at load time so repeated drops never allocate textures.
const boosts={
 shield:['SHIELD',30,'#0a82fa','#002769'],
 magnet:['MAGNET',14,'#ff186b','#78054b'],
 double:['2X SCORE',12,'#ff9305','#953203'],
 warp:['TIME WARP',6,'#813bff','#380582'],
 jet:['JETPACK',4.3,'#ff4a16','#a01628']
};
const emblems={};
function mint(k){
 const tile=document.createElement('canvas');tile.width=tile.height=256;
 const c=tile.getContext('2d'),coin=k==='coin'||k==='risk',a=powerColors[k]||(k==='risk'?'#ff9cd9':gold);
 const [, ,b,d]=boosts[k]||boosts[k==='risk'?'magnet':'double'];
 c.translate(128,128);c.scale(1.24,1.24);c.lineJoin='round';c.lineCap='round';
 function gradient(...cols){let q=c.createLinearGradient(-18,-85,18,85);cols.forEach((col,i)=>q.addColorStop(i/(cols.length-1),col));return q}
 function shape(path,col,stroke,w=4){
 let p=new Path2D(path);if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke(p)}c.fillStyle=col;c.fill(p)
 }
 function circle(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
 const light='#ffffff',night='#100e32';
 circle(0,2,100,coin?d:night);circle(0,0,96,gradient(light,a,b,d,a));
 circle(0,0,86,coin?b:'#17122f');circle(0,0,79,gradient(d,b,a));
 circle(0,0,74,coin?gradient(a,b,b):gradient(b,d,'#171132',d));
 for(let i=0;i<12;i++){
 c.rotate(Math.PI/6);shape('M-4 -90L0 -95L4 -90L0 -86Z',i%3===0?light:d)
 }
 if(coin){
 shape('M0 -60 L17 -20 L59 -16 L26 12 L36 54 L0 32 L-36 54 L-26 12 L-59 -16 L-17 -20Z',gradient(light,'#ffffae',a),d,8);
 shape('M0 -59V0L-17 -20ZM59 -16L0 0L26 12ZM36 54L0 0L0 32ZM-36 54L0 0L-26 12ZM-59 -16L0 0L-17 -20Z','#ffffffb9')
 }else if(k==='shield'){
 shape('M0 -62L54 -40Q54 32 0 63Q-54 32 -54 -40Z',gradient(light,a,b),light,6);
 shape('M0 -46L40 -30Q40 20 0 46Q-40 20 -40 -30Z',d);
 shape('M0 -43L-36 -27Q-35 16 0 41Z',b);
 shape('M6 -33L-21 5H-3L-8 31L22 -8H4Z',light)
 }else if(k==='magnet'){
 c.rotate(.38);
 shape('M-49 -47H-17V9A17 17 0 0 0 17 9V-47H49V9A49 49 0 0 1 -49 9Z',gradient(a,b,'#ff3b65'),light,6);
 for(let x of [-49,17]){
 c.fillStyle=light;c.fillRect(x,-47,32,22);c.fillStyle=d;c.fillRect(x,-26,32,6)
 }
 shape('M-42 -13V9Q-42 37 -11 50Q-34 33 -34 9V-13Z','#ffcfec')
 }else if(k==='jet'){
 c.rotate(.59);
 shape('M-17 -9Q-49 3 -44 40L0 23L44 40Q49 3 17 -9Z',b,light);
 shape('M-13 31L0 71L13 31Z','#ffe045','#fffac3');
 shape('M0 -69Q-34 -40 -19 24H19Q34 -40 0 -69Z',gradient(light,light,a),night,6);
 shape('M0 -69Q-12 -57 -17 -42H17Q12 -57 0 -69Z',b);
 circle(0,-14,15,night);circle(0,-14,10,'#4aeeff');circle(-3,-17,4,light)
 }else if(k==='warp'){
 shape('M-38 -47C-38 -6 -14 -9 -10 0C-14 9 -38 6 -38 47H38C38 6 14 9 10 0C14 -9 38 -6 38 -47Z',d,light,7);
 shape('M-29 -32H29L0 -4ZM-30 41L0 18L30 41Z',a);
 circle(0,7,5,light);
 for(let y of [-57,57]){c.fillStyle=light;c.fillRect(-49,y-5,98,10)}
 }else{
 c.font='italic 1000 83px "Segoe UI",Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';
 c.strokeStyle=d;c.lineWidth=9;c.strokeText('2X',-3,-3,130);c.fillStyle=gradient(light,light,a);c.fillText('2X',-3,-3,130)
 }
 shape('M-72 -24Q-39 -116 56 -55Q5 -68 -72 -24Z','#ffffff41');
 shape('M-81 -50Q-62 -87 -20 -91L-44 -83Z',light);
 return tile
}
for(let k of [...Object.keys(boosts),'coin','risk'])emblems[k]=mint(k);

// Shared enamel markers, painted once at load time for both renderers.
const tokens44={};
for(const [id,outline,symbol] of [
 ['seal','M0 -91 L80 -46 V43 L0 91 L-80 43 V-46Z','M0 -64 L16 -24 L60 -19 L26 10 L36 55 L0 32 L-36 55 L-26 10 L-60 -19 L-16 -24Z'],
 ['guard','M0 -88 L76 -62 V-4 Q72 54 0 94 Q-72 54 -76 -4 V-62Z','M-44 -9 L-14 22 L44 -36 L53 -23 L-14 48 L-55 5Z'],
 ['shift','M0 -92 L92 0 L0 92 L-92 0Z','M-52 -27 H10 V-48 L53 -17 L10 10 V-8 H-52Z M52 27 H-10 V48 L-53 17 L-10 -10 V8 H52Z'],
 ['emp','M-35 -84 H35 L84 -35 V35 L35 84 H-35 L-84 35 V-35Z','M2 -62 L-46 9 H-9 L-23 62 L47 -13 H11 L33 -62Z']
]){
 const tile=document.createElement('canvas');tile.width=tile.height=192;
 const c=tile.getContext('2d');c.translate(96,96);c.scale(.91,.91);
 const edge=new Path2D(outline),glyph=new Path2D(symbol);
 c.lineJoin='round';
 function paint(p,a,b){
 const q=c.createLinearGradient(0,-62,0,60);q.addColorStop(0,a);q.addColorStop(1,b);
 c.fillStyle=q;c.fill(p)
 }
 for(const [w,col] of [[23,'#231231'],[15,'#fff4a0'],[9,'#ffad19']]){
 c.strokeStyle=col;c.lineWidth=w;c.stroke(edge)
 }
 paint(edge,id==='seal'?'#a71062':'#593317','#160f28');
 c.strokeStyle=id==='seal'?'#ff568f':'#f88921';c.lineWidth=5;c.stroke(glyph);
 paint(glyph,'#fffde4',id==='seal'?'#ff80b9':'#ffcf46');
 tokens44[id]=tile
}
function boostMaterials(T,batches,batch){
 const plane=new T.PlaneGeometry(2,2);
 for(let [k,tile] of Object.entries({...emblems,...tokens44})){
 let map=new T.CanvasTexture(tile);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 batch('badge'+k,plane,40,false);
 let mat=batches['badge'+k].material;mat.map=map;mat.alphaTest=.45;mat.side=T.DoubleSide;
 }
 // Soft additive sprites share depth testing with obstacles.
 let tile=document.createElement('canvas');tile.width=tile.height=128;
 let c=tile.getContext('2d'),q=c.createRadialGradient(64,64,0,64,64,64);
 for(let [s,a] of [[0,1],[.27,.65],[.5,.31],[.7,.12],[1,0]])q.addColorStop(s,'rgba(255,255,255,'+a+')');
 c.fillStyle=q;c.fillRect(0,0,128,128);
 batch('flare',plane,240,false,.88);
 let mat=batches.flare.material;mat.map=new T.CanvasTexture(tile);mat.blending=T.AdditiveBlending;mat.side=T.DoubleSide;
 batch('field',new T.SphereGeometry(1,40,28),1,false,.86);
 const field=batches.field.material;field.blending=T.AdditiveBlending;
 field.onBeforeCompile=s=>{
 s.vertexShader='varying vec3 facing; varying vec3 look; varying vec2 grid;\n'+s.vertexShader.replace('#include <project_vertex>',`
 #include <project_vertex>
 facing=normalize(normalMatrix*mat3(instanceMatrix)*normal);
 look=-mvPosition.xyz;grid=uv*vec2(24.,15.);`);
 s.fragmentShader='varying vec3 facing; varying vec3 look; varying vec2 grid;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
 float rim=1.-clamp(dot(normalize(facing),normalize(look)),0.,1.);
 vec2 cell=vec2(1.,1.732);
 vec2 a=mod(grid,cell)-cell*.5,b=mod(grid+cell*.5,cell)-cell*.5;
 vec2 p=abs(dot(a,a)<dot(b,b)?a:b);
 float hex=smoothstep(.43,.5,max(dot(p,vec2(.5,.866)),p.x));
 diffuseColor.a*=.018+pow(rim,2.)*1.4+hex*(.05+rim*.52);
 #include <opaque_fragment>`);
 };
}

function createEffects(draw,place){
 const {sin,cos,max,min,PI}=Math;
 function glint(x,y,z,r,c){
 draw('flare',c,x,y,z,r*2);
 draw('flare',white,x,y,z,r*1.4,r*.22,1);
 draw('flare',white,x,y,z,r*.24,r*1.77,1)
 }
 function prize(item,z,angle){
 let k=item.k,t=runTime*3+item.z*.37,c=powerColors[k];
 if(k==='coin'){
 let h=.94+max(airborne()*4.65,(item.lift||0)*.048)+.1*sin(t),spin=angle+.82*sin(t*.92),rare=route>0;
 c=rare?'#ff72cf':gold;
 draw('ring',rare?'#ffa4ec':'#ffdf67',0,h,0,.466,.466,.92,-.21,spin);
 draw('flare',rare?'#b72e77':'#dc6410',0,h,-.08,.81,.81,1,-.23,angle);
 draw('c',rare?'#d42798':'#ef8408',0,h,0,.46,.13,.46,PI/2-.21,spin);
 draw(rare?'badgerisk':'badgecoin','#ffffff',.075*sin(spin),h+.016,.075*cos(spin),.48,.48,1,-.21,spin);
 let twinkle=max(0,sin(t*1.73));
 if(z<38&&twinkle>.2)glint(-.22,h+.29,.44,twinkle*.28,'#fff8b1');
 if(powers.magnet&&z<13){
 let v=1-z/13;
 draw('flare','#ff5eea',0,h,-.21,.62+v,.16,1,-.21,angle);
 for(let j=0;j<4;j++)draw('e',j%2?'#ff69ce':white,.1*sin(t+j),h-.035*j,-.35-j*.42,.045,.045,.22)
 }
 return
 }
 let h=1.61+.12*sin(t),pulse=1+.09*sin(t*1.85);
 // Footprint and soft vertical light at the centre of the lane.
 draw('pool',c,0,.087,0,1.08,1,1.31);
 draw('ring',c,0,.1,0,.79*pulse,.79*pulse,.33,PI/2);
 draw('ring',white,0,.109,0,.56,.56,.21,PI/2);
 draw('flare',c,0,.79,-.1,.58,1.43,1,0,angle);
 draw('flare',c,0,h,-.12,1.94*pulse,1.94*pulse,1,-.19,angle);
 draw('badge'+k,'#ffffff',0,h,0,1.01,1.01,1,-.2,angle,.075*sin(t));
 if(z>44)return;
 for(let j=0;j<8;j++){
 let p=mod(t*.27+j*.381,1),a=j*2.4+t*.52,r=(1.08+.13*sin(a*2)),s=.055*sin(PI*p);
 draw('l',j%2?c:white,r*cos(a),.16+p*2.65,r*sin(a),s,s*2.1,s,0,0,.67)
 }
 let q=t*.67;
 glint(.87*cos(q)*cos(angle),h+.85*sin(q),.35-.87*cos(q)*sin(angle),.25*pulse,c);
 glint(-.82*cos(q)*cos(angle),h-.82*sin(q),.32+.82*cos(q)*sin(angle),.15,c)
 }
 function active(x,y,slide){
 let t=runTime;
 place(x,y,0);
 let mid=1.5-slide*.71;
 if(powers.shield||rush){
 let c=rush?'#ffb729':ice,r=1+.02*sin(t*6);
 draw('field',c,0,mid,0,1.52*r,mid+.34,1.52*r);
 if(!flight&&!air)draw('pool',rush?'#c46a15':'#1eacc3',0,.104,0,1.44,1,1.2);
 for(let j=0;j<4;j++){
 let a=t*2.25+j*PI/2;
 glint(1.36*sin(a),mid+.39*sin(2*a),1.39*cos(a),.13,c)
 }
 }
 if(powers.magnet){
 for(let j=0;j<2;j++){
 let v=mod(t*1.65+j*.5,1);
 draw('ring',powerColors.magnet,0,.1+v*.5,0,2.03-1.35*v,1.3-.85*v,.47*sin(v*PI),PI/2)
 }}
 if(powers.double){
 for(let i=0;i<5;i++){
 let p=mod(t*1.8+rand(i+134),1);
 glint((i%2?1:-1)*(.75+p*.31),.18+p*mid,.3+p,.17*sin(p*PI),gold)
 }}
 if(flight>0||rush){
 for(let side of [-1,1]){
 let jet=flight>0,c=jet?'#ff711f':gold;
 if(jet){
 draw('c','#243456',side*.41,1.54,.42,.18,.84,.18);
 draw('s','#fa6220',side*.41,1.93,.42,.181,.179,.181);
 draw('c','#ffc336',side*.41,1.53,.42,.186,.21,.186);
 draw('d','#8e9cc5',side*.41,1.1,.42,.21,.3,.21);
 draw('c',white,side*.41,.94,.42,.164,.11,.164);
 }
 let len=jet?flight:1;
 for(let j=0;j<13;j++){
 let v=mod(t*2.95+j/13,1),w=(1-v)*.159*len;
 let px=side*(jet?.41:.36+v*.47)+.07*sin(t*32+j)*v,py=jet?.91-len*v*1.78:.49+.17*sin(v*7),pz=.43+v*(jet?1.15:3.5);
 draw('e',v<.35?white:v<.69?'#fff235':c,px,py,pz,w,jet?w*1.53:w,w*1.51);
 if(j%3===1)draw('flare',c,px,py,pz,.31*len,.48*len,1)
 }
 }
 }
 }
 return {prize,active,glint}
}

// Run-time effects pause and slow with the simulation. Only keep recent events.
const pulses=[];
function collectFX(k){
 if(pulses.length>=10)pulses.shift();
 pulses.push({k,t:runTime,c:powerColors[k]||({signal:'#adff5d',burst:ice,smash:'#ff5972',triple:'#fff194',rush:gold})[k]||gold})
}
function paintPulses(x,y){
 const {sin,cos,PI,max,min}=Math;
 let unit=vista?min(1.17,H/360)*(W/H<.85?.8:1):.85;
 g.save();g.translate(x,y);g.scale(unit,unit);
 for(let event of pulses){
 let {k,t,c}=event,coin=k==='coin',p=(runTime-t)/(coin?.32:.62);
 if(p<0||p>=1)continue;
 let radius=(coin?14:29)+(coin?35:56)*(1-(1-p)**2);
 if(!vista&&k==='smash'&&enhanced51()&&!ledger.motionReduced){
 for(let j=0;j<9;j++){
 const a=j*2.4,dx=cos(a)*radius*p,dy=sin(a)*radius*p+48*p*p;
 g.globalAlpha=1-p;poly(j%2?gold:c,dx-5,dy-3,dx+4,dy-5,dx+1,dy+6)
 }
 }
 if(enhanced51()&&!ledger.motionReduced&&p<.8){
 g.globalAlpha=(1-p)*.74;g.lineWidth=1.4*(1-p);g.strokeStyle=c;
 for(const side of [-1,1]){
 const angle=side*1.57+p*3;
 g.beginPath();g.arc(0,6,radius*.83,angle,angle+1.28);g.stroke()
 }
 }
 if(!coin){
 g.globalAlpha=(1-p)**2*.88;
 g.beginPath();g.ellipse(0,15,radius,radius*.56,0,0,PI*2);
 g.lineWidth=3*(1-p);g.strokeStyle=c;g.stroke();
 }
 for(let j=0;j<(coin?6:17);j++){
 let a=j*2.4+t*9,u=sin(a),v=cos(a),r=radius*(.72+rand(j+52)*.39);
 let dx=r*u,dy=r*v*.77+9-23*p+29*p*p;
 if(Math.abs(dx)<15&&dy<0)continue;
 g.globalAlpha=min(1,2*(1-p));
 g.save();g.translate(dx,dy);g.rotate(-a);
 let s=(coin?2:4)*(.48+.52*rand(j+85))*(1-p*.68);
 if(j%3===1){
 g.fillStyle=c;g.fillRect(-s*.48,-s*3,s,s*4);
 g.fillStyle=white;g.fillRect(-s*.26,-s,s*.56,2*s)
 }else{
 g.rotate(runTime*4);g.fillStyle=j%2?white:c;
 g.fillRect(-s*1.35,-s*.33,s*2.7,s*.66);g.fillRect(-s*.33,-s*1.61,s*.66,s*3.22)
 }
 g.restore()
 }
 }
 g.restore()
}
function warpTrails(){
 g.save();g.lineCap='round';
 for(let j=0;j<28;j++){
 let p=mod(runTime*.96+rand(j+31),1),t=j%2?-1:1;
 let x=X+t*X*(.48+.62*p),y=H*(.39+(rand(j+175)-.39)*(.53+p*.75));
 g.globalAlpha=Math.sin(Math.PI*p)*.69;
 g.strokeStyle=j%2?'#d692ff':'#a398ff';g.lineWidth=.7+1.35*p;
 g.beginPath();g.moveTo(x,y);g.lineTo(x+t*p*X*.15,y+(y-H*.39)*p*.2);g.stroke()
 }
 g.restore()
}
const techNames=['ERASER','HOVERBOARD','CLONES','PHASE','BIG BOOTS','ID CARD','UFO RESCUE','COFFEE','TRUTH PULL','BLACK HOLE'];
const techHints=['Blocks pay coins','Glide over gaps','Collect all lanes','Ghost through hazards','Spring over barriers','Agents stand aside','Save one crash','Double charge','Pull pages and rings','Swallow obstacles'];
const techColors=['#fe628b','#47ffff','#94ff73','#ba89ff','#ffab44','#a2d2ff','#8dffcd','#ff814c','#ffed54','#fc70ff'];
techNames.push('FOIL MAX','OVERDRIVE','VPN','GRANT','DIY JET','PLOT ARMOR','TRACTOR','MOON SHOES','CARDBOARD','ALGORITHM');
techColors.push(ice,gold,'#cf93ff','#53ffa7','#fd9347',white,'#73f9ff',pink,'#ffd073','#91abff');
techHints.push('Reflect patrols','Smash for five seconds','Hide from cameras','Earn money as you run','Blast into the sky','Survive one crash','Pull the coins','Jump twice and grind','Pass through blocks','Auto dodge walls');
function setupGadgets(){
 for(let i=0;i<techNames.length;i++){
 let tile=document.createElement('canvas');tile.width=tile.height=128;
 let c=tile.getContext('2d');c.translate(64,64);
 let col=techColors[i];c.lineWidth=8;c.strokeStyle=col;c.fillStyle='#100e32';
 c.beginPath();for(let j=0;j<6;j++)c.lineTo(Math.sin(j*Math.PI/3)*59,Math.cos(j*Math.PI/3)*59);c.closePath();c.fill();c.stroke();
 c.fillStyle=col;c.font='900 61px Arial';c.textAlign='center';c.fillText(['E','H','x3','4D','B','ID','+','!!','?','O','F','>>','V','G','J','P','T','2J','C','A'][i],0,21);emblems['kit'+i]=tile
 }
}

setupGadgets();