'use strict';
// Region selection changes the starting scenery, never the initial speed or score.
areas.push(
 ['BERMUDA','#051a44','#116787','#41ded2','#ffe2a5','#287ea3','#155779','#122e50','#123951','#365775','#65fff1'],
 ['GIZA','#451442','#ab394c','#ffb549','#ffe598','#d97638','#863447','#521f3b','#46293f','#875444','#ffd260'],
 ['ECLIPSE','#050827','#41217c','#c93491','#ff9879','#6c327e','#371c5c','#201131','#291334','#713474','#ff64c8']
);
const fieldNotes=[
 'Watch the skies for spy drones','Leap the ice spires','Dodge the reptilian patrol','Duck low under Mothman',
 'Escape the watching eye','Jump the sea serpents','Avoid the pyramid sentries','Duck the midnight swarm'
];
const viewNames=['CHASE','COAST','SPACE','RIM'];
let firstArea=0,preview=0,viewIndex=0,flight=0,slowFactor=1,bonusChain=0;
try{viewIndex=[0,1,2,3].includes(+saveCache.ferCamera)?+saveCache.ferCamera:0}catch{}
function zoneIndex(){return areas.indexOf(pal)}
function changeView(){
 if(!vista)return;
 viewIndex=(viewIndex+1)%viewNames.length;
 queueSave({ferCamera:viewIndex})
}
let pickingPractice=false,practiceArea=null,pickingInfinite=false,pickingMix=false,levelFrom='home',mixDraft=[];
function openLevels(id,from){
 pickingPractice=id===5;pickingInfinite=id===INFINITE;pickingMix=id===ENDLESS;levelFrom=from;mixDraft=ledger.mix.slice();
 preview=pickingInfinite?campaignOrder.indexOf(lastInfinite()):pickingMix?mixDraft[0]:ledger.openLevel;
 boss=ride=news=tech=-1;mode='routes';dist=turns=runTime=pan=pos=lane=air=low=duckPose=flight=0;
 slowFactor=1;level=1;legLength=turn=220;dir=1;items=[];gaps=[];powers={};rush=0;pal=areas[campaignOrder[preview]]
}
function chooseArea(k){
 if(k==='camera'){changeView();return true}
 if(k==='routes'){openLevels(CAMPAIGN,'home');return true}
 if(mode!=='routes')return false;
 if(['left','right','prev','next'].includes(k)){
 const offset=['left','prev'].includes(k)?-1:1;
 preview=mod(preview+offset,areas.length);tone(460,.09,660)
 }
 if(k.startsWith('jumpTo'))preview=Number(k.slice(6));
 if(k.startsWith('stage')){
 const i=Number(k.slice(5));if(!validStage(i))return true;
 preview=i;
 if(i>ledger.openLevel)tone(145,.16,85);
 else if(pickingMix){
 mixDraft=mixDraft.includes(i)?mixDraft.filter(v=>v!==i):[...mixDraft,i];tone(540,.08,810)
 }
 }
 if(k==='allLevels')mixDraft=mixDraft.length===ledger.openLevel+1?[]:Array.from({length:ledger.openLevel+1},(_,i)=>i);
 pal=areas[campaignOrder[preview]];
 if(k==='forever'&&preview<=ledger.openLevel){pickingInfinite=true;k='go'}
 if(k==='go'){
 if(pickingPractice){if(preview>ledger.openLevel)return true;practiceArea=campaignOrder[preview];format=5}else if(pickingInfinite){if(preview>ledger.openLevel)return true;ledger.infiniteArea=campaignOrder[preview];format=INFINITE;bankSave()}else if(pickingMix){
 if(!validMix(mixDraft,ledger.openLevel))return true;
 ledger.mix=mixDraft.slice();bankSave();format=ENDLESS
 }else{
 if(preview>ledger.openLevel)return true;
 firstArea=campaignOrder[preview];format=CAMPAIGN
 }
 start()
 }
 if(k==='home'||k==='pause'){mode=levelFrom;pal=areas[0];dist=pan=0}
 return true
}
function routePanel(){
 const locked=preview>ledger.openLevel,w=Math.min(W-16,250);
 const heading=(pickingPractice?'PRACTICE':pickingInfinite?'INFINITE RUN':pickingMix?'ENDLESS MIX':'CHOOSE START')+'  /  '+(preview+1)+' OF '+areas.length;
 if(vista){
 g.fillStyle='#080f29ed';g.beginPath();g.roundRect(X-w/2,8,w,54,10);g.fill();
 label(heading,X,15,1,ice);label(pal[0],X,28,2,gold);label(pickingInfinite?'BEST '+infiniteBest(campaignOrder[preview]).m+' M':scenes53[campaignOrder[preview]].hint,X,49,1,white)
 }else{
 box(X-w/2,6,w,47,'#100c29e8');
 label(heading,X,13,1,ice);label(pal[0],X,25,2,gold);label(pickingInfinite?'BEST '+infiniteBest(campaignOrder[preview]).m+' M':scenes53[campaignOrder[preview]].hint,X,41,1,white)
 }
 button('<',24,H*.45,30,40,'prev',2);button('>',W-24,H*.45,30,40,'next',2);
 const bar=H-(pickingMix?123:97);
 for(let j=0;j<4;j++){
 const at=[0,9,19,29][j];
 button(String(at+1),X+(j-1.5)*45,bar-30,40,21,'jumpTo'+at,1,preview===at)
 }
 box(X-80,bar-4,160,15,'#080f29dd');
 for(let i=0;i<areas.length;i++){
 const active=i===preview,open=i<=ledger.openLevel;
 box(X-74+i*5,bar+(active?0:2),4,active?8:4,active?gold:!open?'#526080':pickingMix&&!mixDraft.includes(i)?white:ice)
 }
 if(locked){
 box(X-96,bar+17,192,31,'#080f29ed');
 label('LOCKED',X,bar+21,2,gold);
 label('CLEAR LEVEL '+preview+' IN CAMPAIGN',X,bar+38,1,white)
 }else if(pickingMix){
 button(mixDraft.includes(preview)?'REMOVE FROM MIX':'ADD TO MIX',X,bar+17,156,25,'stage'+preview)
 }else if(pickingPractice)button('PRACTICE',X,H-79,174,35,'go',1,true);
 else if(pickingInfinite)button('RUN HERE',X,H-79,174,35,'go',2,true);
 else{button('CAMPAIGN',X-48,H-79,91,34,'go',1,true);button('INFINITE',X+48,H-79,91,34,'forever')}
 if(pickingMix){
 if(mixDraft.length)button('RUN MIX  /  '+mixDraft.length,X,H-69,156,27,'go',1,true);
 else{box(X-78,H-69,156,25,ink);label('SELECT A LEVEL',X,H-60,1,ice)}
 }
 button('BACK',X-46,H-33,82,22,'home');
 if(pickingMix)button(mixDraft.length===ledger.openLevel+1?'CLEAR':'ADD ALL',X+46,H-33,82,22,'allLevels');
 else button('LATEST',X+46,H-33,82,22,'stage'+ledger.openLevel)
}
function regionalPatrols(){
 if(specialStretch())return;
 // One featured encounter per stretch. Preserve the response of every full row.
 const base=turn-legLength,zone=zoneIndex();
 let candidates=items.filter(o=>o.z>base+40&&o.z<turn&&['block','duck','jump'].includes(o.k));
 let lead=candidates.find(o=>o.z>=base+155);
 if(!lead)return;
 let row=candidates.filter(o=>o.z===lead.z);
 let type=['eye','ice','reptile','moth','eye','serpent','scarab','moth','eye','moth'][zone]||destinations[zone-10][5];
 let move=['eye','scarab','reptile'].includes(type)?'block':['drone','moth'].includes(type)?'duck':'jump';
 if(!turns&&zone===0)return;
 if(move==='block'&&row.length===3){
 let wall=row.find(o=>o.k==='block')||row[0];wall.skin=type;wall.k='block';wall.track=false
 }else if(move==='block'){
 lead.skin=type;lead.k=move;lead.track=row.length===1
 }else{
 for(let o of row){o.k=move;o.skin=type;o.track=false}
 }
}
function abilities(dt){
 let jet=powers.jet||0;
 // Cover the current crossing, then land before the next attack. Extending
 // by a fixed third of a second on every frame could chain across rows.
 if(jet>0&&jet<.33){
  const next=items.find(o=>!o.done&&isObstacle(o)&&o.z>=dist);
  const eta=next?(next.z-dist)/runSpeed():Infinity;
  if(eta<.74)powers.jet=Math.max(jet,eta+.115)
 }
 flight=Math.min(1,Math.max(0,flight+dt*(jet>0?2.8:-3.5)),jet>0?powers.jet*5:0);
 slowFactor+=((powers.warp>0?.61:1)-slowFactor)*(1-Math.exp(-dt*6));
}
function pickTech(kind){
 if(kind==='shield'&&format===4){giveShield(30);return}
 if(kind==='jet'){
 powers.jet=4.3+(has(23)?1:0)+(activeCast()===5?2:0);air=low=duckExit=duckPose=0;releaseDuck();tell('JETPACK')
 }else if(kind==='warp'){
 powers.warp=activeCast()===7?9:6;progress('warp');tell('TIME WARP')
 }else{if(kind==='shield')giveShield(has(21)?40:30);else powers[kind]=kind==='magnet'?(has(20)?18:14):12;tell(kind==='double'?'2X SCORE':kind)}
 boostFlash=kind;boostAt=runTime;tone(450,.35,1500)
}
function warpOverlay(){
 if(powers.warp>0){
 warpTrails();
 let edge=g.createLinearGradient(0,0,W,0);
 edge.addColorStop(0,'#6a65ff70');edge.addColorStop(.16,'#615aff00');edge.addColorStop(.84,'#615aff00');edge.addColorStop(1,'#6a65ff70');box(0,0,W,H,edge);
 }
}
function wingOverlay(){
 if(!vista)warpOverlay();
 if(vista&&mode==='run')button(viewNames[viewIndex],W-29,tabletHUD()?H-98:W<370?statusY44()-3:H-(controls?86:44),46,21,'camera')
}
function creatureX(o,z){
 if(o.skin==='moth')return o.l+Math.sin(z*.16)*Math.min(.8,Math.max(0,(z/runSpeed()-.74)*.91));
 if(o.skin==='eye'||o.skin==='scarab'||o.skin==='reptile')return o.l+(o.l===1?-1:1)*Math.min(1,Math.max(0,(z/runSpeed()-.92)*1.5));
 return o.l
}
const threats={eye:'WATCHER',reptile:'REPTILIAN',moth:'MOTHMAN',serpent:'SEA SERPENT',scarab:'SUN SCARAB'};
function creatures3(o,z,d,link){wild3(o,z,d,link)}
function creatures2(o){
 if(o.skin==='serpent'){
 for(let j=-4;j<=4;j++)oval(j*5,-11+4*Math.sin(runTime*5+j),7,7,ice);
 poly(gold,-8,-30,0,-39,8,-30)
 }else if(o.skin==='moth'){
 for(let a of [-1,1]){poly('#9d59f3',0,-57,26*a,-68+9*Math.sin(runTime*9),17*a,-43);box(a*4-2,-58,4,5,pink)}
 box(-28,-41,56,2,pink);poly(white,-8,-74,0,-67,8,-74)
 }else{
 oval(0,-31,22,25,ink);oval(0,-34,17,14,o.skin==='reptile'?ice:o.skin==='eye'?white:gold);
 oval(0,-34,8,8,pink);oval(0,-34,4,5,ink);label('X',0,-77,2,pink)
 }
}