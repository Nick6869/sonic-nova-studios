'use strict';
// The simulation owns terrain, pursuit and run records for both renderers.
areas.push(['BIRD WORKS','#201030','#963b48','#ff8449','#fff3a5','#de9958','#643951','#362846','#432e40','#734455','#ffae46'],
 ['HOLLOW EARTH','#030c25','#105763','#20bda1','#fdffa7','#118786','#155e57','#0b2841','#143249','#356466','#98ff60']);
fieldNotes.push('Dodge the surveillance flock','Slide under the cave swarm');
const clues=['UFO parking ticket','Penguin badge','Mars prop receipt','Moon studio pass','Dome repair bill','Missing ship keys','Pyramid remote','Sun off switch','Pigeon battery','Inner world map'];
const reports=['COW IN TRANSIT','ICE PATROL','MARS TAKE 42','LUNAR FREIGHT','DOME INSPECTION','SHIP MISSING','PYRAMID ON LOAN','LIGHTS OUT','BIRDS REBOOTING','MUSHROOM STORM'];
let personal=0;
try{personal=+saveCache.ferChain||0}catch{}
// Preserve earned cosmetics on older saves.
function legacyCases(){
 try{return JSON.parse(saveCache.ferEvidence||'[]').filter(n=>n===3).length}catch{return 0}
}
const priorCases=legacyCases();
let chase=0,combo=0,peak=0,grace=0,slideAt=-9,turnAt=-9,moveAt=-9,buffer=0,lastRow=-1,bonus='',bonusLife=0,theme=0;
function resetRun(){
 chase=0;combo=peak=grace=buffer=bonusLife=0;lastRow=-1;slideAt=turnAt=moveAt=-9;
}
function chain(name,row){
 if(row===lastRow)return;lastRow=row;if(name==="CLEAR"||name.includes("JUMP"))tally("leaps");if(name==="NEAR MISS"){slowMo=.16;react57("near");tally("misses")}
 peak=Math.max(peak,++combo);
 if(chase>0)chase=Math.max(.04,chase-.7);
 if(format!==5&&combo>personal){personal=combo;queueSave({ferChain:personal})}
 let points=50*Math.min(10,combo);score+=points;bonus=name+' +'+points;bonusLife=.8;
 tone(500+combo%10*50,.11,860);
}
function evade(o,close){
 if(rush||powers.jet||grace||lastRow===o.z)return;
 if(close&&(o.k==='jump'||o.k==='gap')&&clearsJump())chain(Math.abs(air-.4)<.13?'PERFECT JUMP':'CLEAR',o.z);
 if(close&&o.k==='duck'&&low&&runTime-slideAt<.85)chain(runTime-slideAt<.34?'PERFECT SLIDE':'SLIDE',o.z);
 if(!close&&Math.abs(o.l-pos)<=1.44&&runTime-moveAt<.29)chain('NEAR MISS',o.z)
}
function stepRun(dt){
 grace=Math.max(0,grace-dt);bonusLife-=dt;buffer-=dt;
 if(buffer>0&&!air&&runTime>=duckExit){buffer=0;action('up')}
 if(chase>0){
 chase=Math.max(0,chase-dt*(rush?5:1));
 if(!chase&&runTime>3){tone(320,.23,830);tally("escapes");suspicion(5);score+=300;react57('escape');bonus='ESCAPED +300';bonusLife=1.3}
 }
 steerPhone()
}
// Flatten approaches to junctions. Coordinates use the same centreline as pickups.
function profileAt(d){
 let v=Math.min(1,Math.max(0,(d-turn+legLength-33)/151));
 return Math.sin(Math.PI*v)**2*(turns?smooth((dist-turn+legLength)/20):1)
}
function weave(d){
 let t=(d-turn+legLength-33)/151;
 return profileAt(d)*[2.9,-3.6,3.8,-2.7][theme]*Math.sin(t*Math.PI*(theme===2?3:2))
}
function rise(d){return profileAt(d)*[2.9,-2.4,1.7,3.5][theme]*Math.sin((d-turn+legLength-33)/151*Math.PI*(theme===2?3:1))}
function shift(z){return weave(dist+z)-weave(dist)}
function liftRoad(z){return rise(dist+z)-rise(dist)}
function slope(d){return (rise(d+1)-rise(d-1))*.5}
function heading(d){return (weave(d+1)-weave(d-1))*.5}
let oldExit=[],itinerary=[],layoutBag=[],tripSeed=0;
const favoured=['block','jump','jump','duck','duck','jump','block','duck','block','duck'];
function shuffle(a){
 for(let i=a.length-1;i>0;i--){let j=Math.floor(dice()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
function poolForRun(){
 if(format===ENDLESS)return ledger.mix.map(i=>campaignOrder[i]);
 if([4,5,6].includes(format))return campaignOrder.slice(0,ledger.openLevel+1);
 const count=areas.length;
 return Array.from({length:count},(_,i)=>i)
}
function beginTrip(){
 oldExit=[];layoutBag=[];tripSeed=Math.floor(dice()*100000);
 itinerary=shuffle(poolForRun().filter(i=>i!==firstArea))
}
function nextStop(){
 if(format===CAMPAIGN)return campaignOrder[campaignPosition()+1];
 if(!itinerary.length){
 itinerary=shuffle(poolForRun());
 if(itinerary[itinerary.length-1]===zoneIndex())itinerary.unshift(itinerary.pop())
 }
 return itinerary.pop()
}
function entryScale(o,z){
 // Incoming rows are revealed gradually as the camera clears the apex.
 let reveal=turns&&!o.corner?smooth((dist-turn+legLength-2)/11):1;
 return reveal*smooth((107-z)/20)
}
function routePattern(){
 theme=mod(theme+1+Math.floor(dice()*3),4);
 if(!turns){
 const a=pick([94,96,98,100,102]),b=a+pick([28,30,32,34]);
 return [60,a,b,pick([b+28,b+31,168])]
 }
 if(!layoutBag.length)layoutBag=shuffle([
 [48,78,120,165],[53,92,121,158],[46,85,132,167],[58,86,115,161],
 [47,79,112,162],[55,96,127,159],[50,91,126,166],[59,93,128,157],
 [48,76,105,134,164],[49,78,109,138,166],[47,80,108,136,165]
 ]);
 let layout=layoutBag.pop();
 if((format===CAMPAIGN?shownLevel()<=5:level<3&&format!==4&&dice()<.65)&&layout.length===5)layout.splice(2,1);
 if(layout.length===4&&dice()<(format===4?.61:format===CAMPAIGN?Math.max(0,(shownLevel()-5)*.025):Math.min(.28,.09+dist/15000))){
 const start=pick([46,47,48,49]);
 layout=Array.from({length:5},(_,j)=>start+j*29)
 }
 // Keep at least 28 m for recovery and leave the approach to the turn clear.
 for(let i=1;i<layout.length-1;i++){
 const latest=layout[layout.length-1]-28*(layout.length-1-i);
 layout[i]=Math.max(layout[i-1]+28,Math.min(latest,layout[i]+pick([-5,-3,-1,0,1,3,5])))
 }
 return layout
}
let boardMode=-1;
let ranking='metres',scoresFrom='home',logged=false;
function leaders(key,rows=ledger.runs){
 const other=key==='metres'?'pages':'metres';
 return rows.slice().sort((a,b)=>b[key]-a[key]||b[other]-a[other]||b.score-a.score||b.time-a.time).slice(0,10)
}
function logRun(){
 if(logged||mode!=='over'||dist<1)return;
 logged=true;
 storeResult(runRow())
}
const courseDate=r=>r.day??Math.floor(r.time/86400000);
function dailyLeaders(rows){
 const today=dayKey();
 const current=rows.filter(r=>r.format===2&&courseDate(r)===today);
 return [...new Set(['metres','pages','score'].flatMap(k=>leaders(k,current)))]
}
function storeResult(row){
 if(row.format===2)ledger.dailyRuns=dailyLeaders([...ledger.dailyRuns,row]);
 const rows=[...ledger.runs,row];
 ledger.runs=[...new Set(formats.flatMap((_,i)=>['metres','pages','score'].flatMap(k=>leaders(k,rows.filter(r=>r.format===i)))))]
}
function board(){
 const w=Math.min(W-8,324),top=(H-348)/2,left=X-w/2;
 const bg=g.createLinearGradient(0,0,0,H);
 bg.addColorStop(0,'#153451');bg.addColorStop(.55,'#0b102c');bg.addColorStop(1,'#21163a');
 g.fillStyle=bg;g.fillRect(0,0,W,H);
 for(let j=0;j<90;j++)box(rand(j)*W,mod(rand(j+39)*H-clock*2,H),1,1,'#c2faff55');
 panel45(left-3,top-3,w+6,354,'#070f25e8',10);
 const text=(s,x,y,size,c=white,align='left',width=w-12)=>{
 g.save();g.font='bold '+size+'px Arial';g.textAlign=align;g.textBaseline='middle';g.fillStyle=c;g.fillText(s,left+w*x,top+y,width);g.restore()
 };
 button(boardMode===2?(dailyToday?'TODAY UTC':'DAILY / ALL'):boardMode<0?'RANKED MODES':boardMode===5?'PRACTICE':formats[boardMode],X,top+1,w*.65,21,boardMode===2?'today':'cycleMode');
 button('<',X-w*.42,top+1,w*.13,21,'prev');button('>',X+w*.42,top+1,w*.13,21,'next');
 ['metres','pages','score'].forEach((k,i)=>button(['METRES','PAGES','SCORE'][i],X+(i-1)*w*.33,top+27,w*.30,21,k,1,ranking===k));
 const list=leaders(ranking,boardMode===2&&dailyToday?dailyLeaders(ledger.dailyRuns):
  ledger.runs.filter(r=>boardMode<0?r.format!==5:r.format===boardMode));
 if(!list.length){
 text('NO RUNS ON RECORD',.5,154,13,ice,'center');
 text('Finish a run to get on the list.',.5,176,11,white,'center')
 }
 list.forEach((r,i)=>{
 let y=56+i*26,dt=new Date(r.time),pad=n=>String(n).padStart(2,'0');
 panel45(left,top+y,w,24,i<3?['#443349','#283854','#362b47'][i]:i%2?'#121d38':'#202f50',4);
 panel45(left+4,top+y+23,(w-8)*r[ranking]/Math.max(1,list[0][ranking]),1,ice,1);
 if(i<3){oval(left+w*.055,top+y+13,8,8,[gold,'#cce0ff','#ee9d68'][i])}
 text(i+1,.055,y+13,10,i<3?ink:white,'center');
 text(r.metres+' m',.10,y+7,10,ranking==='metres'?gold:white,'left',w*.21);
 text(r.pages+' pg',.33,y+7,10,ranking==='pages'?gold:white,'left',w*.145);
 text(r.score+' pts',.49,y+7,9,ranking==='score'?gold:white,'left',w*.21);
 text(formats[r.format],.97,y+7,9,ice,'right',w*.252);
 text('Lv '+r.level+' / '+areas[r.zone][0],.10,y+19,9,'#c0d4f5','left',w*.45);
 text(r.format===2?new Date(courseDate(r)*86400000).toISOString().slice(0,10)+' UTC':(dt.getMonth()+1)+'/'+dt.getDate()+'/'+dt.getFullYear()+' '+pad(dt.getHours())+':'+pad(dt.getMinutes()),.97,y+19,9,'#c0d4f5','right',w*.39)
 });
 if(list.length)text('PERSONAL BEST   '+list[0][ranking]+' '+ranking.toUpperCase(),.5,314,9,gold,'center');
 button('BACK',X,top+325,96,20,'back')
}
function scoreAction(k){
 if(k==='board'){boardMode=mode==='over'?format:-1;scoresFrom=mode;mode='board';return true}
 if(mode!=='board')return false;
 if(['prev','next','cycleMode'].includes(k))boardMode=mod(boardMode+1+(k==='prev'?-1:1),formats.length+1)-1;
 if(k==='metres'||k==='pages'||k==='score')ranking=k;
 if(k==='left'||k==='right')ranking=['metres','pages','score'][mod(['metres','pages','score'].indexOf(ranking)+(k==='left'?-1:1),3)];
 if(['back','home','pause','go'].includes(k))mode=scoresFrom;
 return true
}

// The Android host delivers gravity along the current screen's horizontal axis.
let controls=0,rawTilt=0,neutral=0,sensorTime=-5000,tiltTarget=0,tiltTurn=-1;
try{controls=+saveCache.ferInput||0}catch{}
let tiltRotation=-1;
function centerTilt(){
 neutral=rawTilt;tiltTarget=0;tiltTurn=-1
}
function gravity(v,rotation=0){
 if(!Number.isFinite(v))return;
 rawTilt=v;sensorTime=performance.now();
 if(tiltRotation!==rotation){tiltRotation=rotation;centerTilt()}
}
function hasTilt(){return performance.now()-sensorTime<850}
function steerPhone(){
 if(controls!==2||!hasTilt())return;
 let x=(rawTilt-neutral)*[.7,1,1.45,2][ledger.tilt],m=Math.abs(x),sign=Math.sign(x);
 if(turn-dist<=32){
 if(tapTurn===turn)return;
 if(m>2.1&&(tiltTurn!==turn||chosen!==sign)){action(sign>0?'right':'left');tiltTurn=turn}
 return
 }
 if(m>1.68)tiltTarget=sign;else if(m<.96)tiltTarget=0;
 if(turns&&dist-turn+legLength<11)return;
 if(lane!==tiltTarget)action(lane<tiltTarget?'right':'left')
}
function controlPanel(y){
 const calibrate=controls===2&&hasTilt();
 button(['INPUT  SWIPE','INPUT  BUTTONS',calibrate?'INPUT  TILT':'TILT  NO SENSOR'][controls],calibrate?X-40:X,y+160,calibrate?100:174,19,'input');
 if(calibrate)button('CALIBRATE',X+54,y+160,74,19,'zero')
}
let padKeys=new Map();
window.addEventListener('blur',()=>padKeys.clear());
function pads(){
 if(!controls)return;
 let h=[27,34,41][ledger.pad],y=H-h-4,size=Math.min([32,39,50][ledger.pad],(W-26)/4);
 for(let [i,k,s] of [[0,'left','<'],[1,'right','>'],[2,'down','DUCK'],[3,'up','JUMP']]){
 if(i<2&&controls===2&&hasTilt())continue;
 let x=i<2?6+i*(size+4):W-6-size-(3-i)*(size+4);
 if(ledger.swap)x=W-size-x;
 if(vista)steerKey(x,y,size,h,k,[...padKeys.values()].includes(k));else{box(x,y,size,h,ink);box(x+1,y+1,size-2,h-2,[...padKeys.values()].includes(k)?'#226d78':'#223559');
 box(x+1,y,size-2,2,i<2?ice:gold);label(s,x+size/2,y+h/2-(i<2?6:3),i<2?2:1,white)}
 buttons.unshift({x,y,w:size,h,k:'pad'+k})
 }
 if(controls===2&&hasTilt())label('TILT',ledger.swap?W-28:28,y+14,1,ice)
}
const swipeDown=canvas.onpointerdown,swipeMove=canvas.onpointermove,swipeUp=canvas.onpointerup;
canvas.onpointerdown=e=>{
 if(!controls||mode!=='run')return swipeDown(e);
 let x=e.clientX*W/innerWidth,y=e.clientY*H/innerHeight;
 let b=buttons.find(b=>x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h);
 if(!b)return;
 if(!b.k.startsWith('pad')){const before=mode;action(b.k);if(mode!==before)buttons=[];return}
 let k=b.k.slice(3);padKeys.set(e.pointerId,k);canvas.setPointerCapture(e.pointerId);
 if(k==='down'){duckPointer=e.pointerId;if(resuming45)heldDuringResume=true}action(k)
};
canvas.onpointermove=e=>{if(!controls)swipeMove(e)};
canvas.onpointerup=e=>{if(!controls)return swipeUp(e);padKeys.delete(e.pointerId);if(e.pointerId===duckPointer)duckPointer=null};
const cancelTouch=canvas.onpointercancel;
canvas.onpointercancel=canvas.onlostpointercapture=e=>{padKeys.delete(e.pointerId);cancelTouch(e)};
function overlay(){
 let py=H-(controls&&W<370?97:54);
 let w=W<350?77:96;
 if(!toast.length){
 let y=py-18;
 if(W>=370){g.save();g.translate(w-X+9,0)}
 if(tabletHUD())streakStrip((W+120)/2,78,(W-136)/2);else if(vista)streakStrip(X,H-72-padInset44(),w);else{box(X-w,y,w*2,15,'#070f2be8');
 label(chase>0?'MIB '+Math.ceil(chase)+'S':'CLEAR',X-w+5,y+5,1,chase>0?pink:ice,-1);
 label(bonusLife>0?bonus:'CHAIN X'+combo,X+w-4,y+5,1,gold,1)}
 if(W>=370)g.restore()
 }
 pads()
}
function androidBack(){
 if(mode==='checkpoint'){exitChoice=!exitChoice;return true}
 if(mode==='run'||mode==='paused'){action('pause');return true}
 if(mode==='home'&&!deckPage)return false;if(deckPage){deckPage='';return true}
 if(mode==='options'||mode==='awards')action('back');else action('home');return true
}
const previousDraw=draw;
draw=function(){
 if(mode==='board'){buttons=[];board();return}
 previousDraw();
 if(mode==='run')overlay()
};
function chasePixels(){
 if(chase<=0)return;
 for(let t of [-1,1]){
 let x=X+pos*70+t*39,y=F+35+Math.max(0,6-chase)*4;
 oval(x,y+7,14,3,'#04081d99');box(x-10,y-22,20,24,ink);
 box(x-9,y-21,18,3,'#38415e');box(x-1,y-9,2,8,'#495674');box(x-7,y-37,14,16,'#ffa76f');box(x-8,y-38,16,5,ink);
 box(x-8,y-36,16,12,'#241938');box(x-11,y-36,22,3,ink);box(x-6,y-43,12,8,ink);
 box(x-8,y-38,16,1,'#697fa0');box(x-6,y-16,12,5,white);box(x-4,y-15,8,2,ink);box(x+7,y-28,2,4,ice);
 for(let s of [-1,1])box(x+s*6-3,y-1,6,8+s*5*Math.sin(dist*.66),ink)
 }
}
function eventPixels(){
 let z=turn-38-dist;
 if(zoneIndex()===9&&boss<0){
 let x=X+W*.33,y=Y+37+Math.sin(runTime)*4;
 oval(x,y+15,28,10,'#3a9168');oval(x+25,y+12,8,7,'#90cc65');box(x+26,y+9,2,2,ink);
 oval(x,y+7,37,10,ink);oval(x,y+3,37,10,ice);oval(x,y+2,34,8,'#2676cf');
 for(let j=-1;j<=1;j++)oval(x+19*j,y+j,7,4,'#9ee55b')
 }
 if(z< -12||z>94)return;
 let [x,y,p]=section(z)(0,0);
 g.save();g.translate(x,y);g.scale(p,p);
 for(let s of [-1,1]){box(s*126-4,-122,8,124,ink);box(s*126-2,-122,4,124,pal[10])}
 box(-132,-143,264,27,ink);box(-130,-118,260,2,pal[10]);label(reports[zoneIndex()],0,-136,2,gold);
 let q=items.find(o=>o.k==='broadcast'&&!o.done);
 if(q){let px=q.l*70;oval(px,-39,31,38,gold);oval(px,-39,27,34,'#7b321a');label('500',px,-45,2,white)}
 let a=Math.sin(runTime*2)*85;oval(a,-158,20,6,ice);oval(a,-164,10,6,pal[6]);box(a-3,-154,7,9,white);
 g.restore()
}

function fieldShow(draw,place,at,zone){
 let t=runTime,z=turn-38-dist;
 const {sin,cos}=Math;
 if(z>-9&&z<99){
 let [x,f,a]=at(z);
 place(x+shift(z),liftRoad(z),f,a);
 let c=pal[10];
 let q=items.find(o=>o.k==='broadcast'&&!o.done);
 if(q){
 let px=q.l*2.5;
 draw('ring',gold,px,1.62,0,1.06,1.49,1);
 draw('ring',white,px,1.62,0,.96,1.39,.42);
 draw('flare',gold,px,1.6,0,1.66,2.42,1);
 draw('badgecoin',white,px,1.65,.25,.63,.63,1,-.2,.3*sin(t*5));
 draw('pool',gold,px,.04,0,1.32,1,2.28)
 }
 for(let s of [-1,1]){
 draw('b',ink,s*4.6,4.9,0,.56,10,.7);
 draw('l',c,s*4.6,5,.36,.27,9.7,.09);
 draw('b','#383651',s*4.23,8.77,0,.41,2.55,.61,0,0,-s*.69)
 }
 draw('b','#1d2345',0,10,0,10.1,.92,.8);
 for(let i=-4;i<=4;i++)draw('l',i%2?gold:c,i,10,.43,.57,.34,.07,0,0,.45);
 // A travelling stage hoist carries a very questionable cargo.
 let xCargo=3.35*sin(t*1.6);
 draw('beam',c,xCargo,9.62,0,.93,4.66,.93);
 if(zone%3===0){
 draw('b',white,xCargo,8.31,0,1.42,.75,.61);draw('b',ink,xCargo-.22,8.31,0,.34,.77,.63);
 draw('b',white,xCargo+.76,8.61,0,.5,.52,.45);draw('b',pink,xCargo+1,8.52,0,.22,.3,.47);
 for(let i of [-1,1])draw('b',ink,xCargo+i*.53,7.85,0,.18,.49,.21)
 }else if(zone%3===1){
 draw('s',ink,xCargo,8.3,0,.52,.82,.5);draw('s',white,xCargo,8.18,.35,.36,.49,.22);
 draw('b',gold,xCargo,8.61,.51,.36,.22,.31);
 for(let i of [-1,1])draw('e',white,xCargo+i*.18,8.78,.41,.079)
 }else{
 draw('s','#69bb4c',xCargo,8.61,0,.66,.59,.51);
 for(let i of [-1,1])draw('s',ink,xCargo+i*.28,8.61,.39,.18,.31,.12,0,0,-i*.5);
 draw('b',ink,xCargo,7.76,0,.69,.71,.58)
 }
 draw('s',c,3.35*sin(t*1.6),12,0,1.82,.33,1.03);
 draw('s','#5bb2f6',3.35*sin(t*1.6),12.36,0,.86,.63,.73)
 }
 if(chase>0&&mode==='run'){
 for(let s of [-1,1]){
 let u=sin(t*13+s*1.55);
 place(Math.min(3.4,Math.max(-3.4,pos*1.55+s*1.6)),0,1.82+(7-chase)*.25,.01,0,-u*.04);
 draw('shade',ink,0,.056,.14,1.14,1,.87);
 draw('shell','#14162c',0,1.28,0,.84,1.07,.58);
 draw('c','#15192c',0,2.36,0,.51,.058,.49);
 draw('c','#202741',0,2.48,0,.34,.235,.35);
 draw('b','#61728a',0,2.41,.337,.49,.046,.035);
 draw('ring',ice,s*.35,1.96,.23,.089,.114,.29);
 for(let j of [-1,1]){
 draw('b','#404d68',j*.21,1.63,.291,.32,.09,.034,0,0,j*.31);
 draw('s','#bd8368',j*.52,.96,-j*u*.48,.118,.14,.128)
 }
 draw('s','#d49274',0,2,0,.375,.39,.376);
 draw('s','#141128',0,2.18,0,.41,.32,.4);
 draw('b',ink,0,2,0,.87,.17,.57);
 draw('l',ice,.31*s,1.95,.26,.08,.13,.09);
 draw('b',white,0,1.25,.301,.47,.24,.021);
 for(let i=-1;i<=1;i++)draw('l',ink,i*.14,1.25,.316,.07,.17,.02);
 for(let j of [-1,1]){
 draw('c',ink,j*.22,.51,j*u*.25,.19,.9,.19,u*j*.67);
 draw('s','#201830',j*.22,.15,j*u*.43,.22,.14,.31);
 draw('c','#20243f',j*.51,1.36,-j*u*.22,.15,.83,.15,-j*u);
 }
 }
 }
 if(priorCases>=5||best>=25000)for(let i=0;i<14;i++){
 let q=mod(t*1.33+i*.131,1);
 place(pos*2.5+.8*sin(i*3.8),.15+.51*q,q*3);
 draw('l',gold,0,0,0,.061,.072,.22,0,0,i)
 }
 place()
}
function newLandscape(zone,n,t,draw){
 if(zone===8){
 let h=2+t*6;
 draw('b','#47274a',0,h*.5,0,3.31,h,3.47);
 for(let i=0;i<4;i++)draw('l',i%2?gold:pink,0,h*(i+1)/5,0,3.37,.13,3.51);
 draw('c','#846383',0,h+.7,0,.34,1.5,.34);
 draw('s','#adb8d6',0,h+2,0,1.37,1.34,1.37);
 draw('b',ink,1.17,h+2,0,.46,.78,1.86);
 draw('e',pink,1.42,h+2,0,.22);
 draw('p',gold,1.37,h+1.4,0,.41,1.16,.4,0,0,-1.57)
 }else{
 let h=2+t*5;
 draw('d','#80eed2',0,h*.5,0,.52,h,.47);
 draw('s',n%3?'#ed347a':'#7c49ee',0,h,0,2.36,1.38,2.36);
 draw('ring',ice,0,h-.19,0,2.36,2.36,.51,1.57);
 for(let i=0;i<5;i++)draw('e',white,1.57*Math.sin(i*1.25),h+1,1.57*Math.cos(i*1.25),.23,.12,.23);
 draw('p','#335a63',0,18,0,2.49,8+t*8,2.57,Math.PI)
 }
}
function skyShow(zone,draw,place){
 let t=runTime;
 if(zone===8){
 place(Math.min(13,innerWidth/innerHeight*17),6+Math.sin(t),-21,-.5,0,0,Math.min(1,.36+innerWidth/innerHeight*.57));
 draw('s','#476691',0,0,0,2.1,1.86,3.27);
 draw('s','#8f9fc2',0,2.15,1.51,1.76);
 draw('b',ink,0,2.3,3,2.22,.98,.5);
 draw('e',pink,0,2.3,3.32,.37);draw('p',gold,0,1.61,3.49,.64,1.43,.6,1.57);
 for(let s of [-1,1]){
 let a=Math.sin(t*4)*.65;
 draw('b','#80afd2',4*s*Math.cos(a),Math.sin(a)*4,0,6.81,.36,2.28,0,0,s*a)
 }
 }else if(zone===9||turns%4===3&&zone!==8){
 place(Math.min(14,innerWidth/innerHeight*17),zone===9?5:-6,-22,t*.26,0,0,Math.min(1,.4+innerWidth/innerHeight*.56));
 draw('s','#26434d',0,0,0,5,1.65,4.7);
 draw('s','#49ba90',0,.86,0,4.91,1.48,4.66);
 draw('s','#9ade83',0,.25,5.34,1.87,1.6,1.87);
 for(let i of [-1,1]){
 draw('s',ink,i*.91,.78,6.67,.29);
 for(let j of [-1,1])draw('s','#5ea463',i*4.58,-.71,j*2.19,2,.65,1.21,0,j*i*.4,i*Math.sin(t)*.26)
 }
 draw('c','#485878',0,2.52,0,5.9,.79,5.9);
 draw('c','#17caff',0,3,0,6,.24,6);
 for(let i=0;i<8;i++)draw('r','#79ea65',3*Math.sin(i*4),3.19,3*Math.cos(i*4),1.39,.41,1.65)
 }
 place()
}

// Regional road kits. Place them in route coordinates, never inside a lane.
const surfaces=['#302e51','#41779a','#803d34','#483962','#133755','#166076','#844b31','#411b48','#472846','#174449'];
const acts=['CHECKPOINT','ICE SLALOM','STUNT JUMPS','LOW ORBIT','SCAN SWEEP','TIDAL RUN','SUN TRIAL','NIGHT FLIGHT','BIRD STRIKE','CAVE DIVE'];
function specialStretch(){return legType()===2}
function setPiece(zone,n,d){
 if(zone>=10){
 for(let side of [-1,1])extraLand(zone,n,.44,(id,c,x,...args)=>d(id,c,x+side*5.6,...args),true);
 return
 }
 let c=pal[10],t=runTime,glow=zone===6?gold:c;
 for(let side of [-1,1]){
 let x=side*4.78;
 d('b','#25283e',side*4.47,-.16,0,1.74,.41,1.42);
 d('l',c,side*4.85,-.11,.72,.88,.065,.052);
 if(zone===0){
 d('b','#1e253b',x,2,0,.42,4,.43);
 d('l',n%2?pink:ice,x,4,0,.62,.34,.6);
 d('flare',n%2?pink:ice,x,4,.28,.71,.71,1);
 d('b','#a8b5c7',x,3,.48,.62,.58,.86,-.22,Math.sin(t+n)*.47);
 d('e',pink,x,2.92,.88,.13)
 }else if(zone===1){
 for(let i=0;i<3;i++)d('p',i===1?'#dfffff':'#62dffa',x+side*i*.55,1.6+i*.3,0,.68,3.4+i*.8,.87,0,0,-side*(.24+i*.15))
 }else if(zone===2){
 d('b',ink,x,2.31,0,.25,4.75,.29);
 for(let i=-1;i<2;i++){d('b','#35304b',x+i*.54,4.45,0,.51,.62,.67);
 d('e','#ffedb8',x+i*.54,4.43,.34,.23,.23,.08)}
 d('flare','#ffad44',x,4.4,.44,2.3,.76,1)
 }else if(zone===3){
 d('c',white,x,2.5,0,.062,5,.062);
 d('b',side<0?'#e34d89':'#9659ff',x+.81*side,4.5,0,1.64,1,.07,0,.14*Math.sin(n+t*3));
 d('l',white,x+.75*side,4.5,.082,.42,.42,.07,0,0,.78)
 }else if(zone===4){
 d('b','#133053',x,3.48,0,.65,7,.83);
 for(let i=0;i<6;i++)d('l',i===Math.floor(t*4)%6?white:c,x,.63+i*1.11,0,.72,.32,.94)
 }else if(zone===5){
 d('c','#ac5535',x,.67,0,.32,1.46,.32);
 d('ring','#ff6b36',x,1.88,0,.79,.79,2.9,0,.3);
 d('l',white,x,1.88,0,.37,.37,.15,0,0,.78)
 }else if(zone===6){
 d('d','#744333',x,2.34,0,.76,4.79,.76);
 d('p',gold,x,5.37,0,.55,1.46,.55);
 for(let i=0;i<3;i++)d('l',gold,x,1+i,.68,.35,.35,.095,0,0,.785)
 }else if(zone===7){
 d('r','#201033',x,2.4,0,.68,5.06,.69);
 d('ring',pink,x,4.82,0,1,1,1.82,0,0,t);
 d('e',white,x,4.82,0,.79,.42,.32);d('e',pink,x+.22*Math.sin(t*2),4.82,.38,.27)
 }else if(zone===8){
 d('b','#433449',x,2.4,0,.6,5.02,.7);
 for(let i=0;i<5;i++)d('l',gold,x,1+i*.63,.4,.66,.21,.04,0,0,side*.37);
 d('ring',gold,x,5,0,.97,.97,.88);
 for(let i=0;i<3;i++)d('b','#b4c3da',x,5,.09,.17,1.85,.13,0,0,t*3+i*1.047)
 }else{
 d('c','#64dcc6',x,1.31,0,.17,2.8,.21);
 d('s','#fe477f',x,2.69,0,1.24,.68,1.24);
 d('ring',ice,x,2.63,0,1.23,1.23,.62,Math.PI/2);
 d('flare','#6bffae',x,2.32,.64,1.42,1.37,1)
 }
 }
 if(zone===4||zone===1||zone===7){
 d('arch',glow,0,2.93,0,6.22,6.22,1.03,0,0,t);
 d('arch',white,0,2.93,0,5.98,5.98,.32)
 }
}
function climate(){
 if(ledger.motionReduced)return;
 let zone=zoneIndex();
 if([1,2,4].includes(zone)&&!vista)return;
 let c=['#adffab','#ebfaff','#ffb368','#c7afff','#63fcff','#a5ebff','#ffdb6c','#ff68ca','#ffbb6c','#98ff96'][zone]||pal[10];
 g.save();
 for(let i=0;i<42;i++){
 let seed=i+tripSeed,p=rand(seed),k=rand(seed+69);
 let x=mod(k*W+Math.sin(runTime*.61+i)*12+runTime*(zone===2?-50:4),W);
 let y=mod(p*H+runTime*([0,6,7,9].includes(zone)?-1:1)*(14+30*k),H);
 if(Math.abs(X-x)<Math.min(110,X*.66)||y<48||y>H-42)continue;
 g.globalAlpha=.4+.28*Math.sin(runTime*2+i);
 if(zone===5||zone===4)box(x,y,1,zone===5?10:5,c);
 else if(zone===2)box(x,y,7,1,c);
 else {box(x,y,1+2*k,1+2*k,c);if(i%5===0){box(x-2,y,6,1,c);box(x,y-2,1,6,c)}}
 }
 g.restore()
}