'use strict';
let lastRetry=-10;
let deckPage='',dailyToday=false,settingsTab=0;
function launchDeck(x,width){
 const w=Math.min(width,W-14),y=H-137;
 const campaign=ledger.started||ledger.openLevel;
 function ticket(top,key,title,line,hot){
 const bg=g.createLinearGradient(0,top,0,top+44);
 bg.addColorStop(0,hot?'#ffed9c':'#193967');bg.addColorStop(1,hot?'#ffad36':'#101c40');
 panel45(x-w/2,top,w,44,hot?'#fff9cb':ice,8);
 panel45(x-w/2+1,top+1,w-2,42,bg,7);
 glyph51(key,x-w/2+16,top+14,16,hot?'#482200':ice);
 text45(title,x+6,top+14,13,hot?'#361e14':ice,w-43);
 text45(line,x,top+31,9,hot?'#472304':white,w-10);
 buttons.push({x:x-w/2,y:top,w,h:44,k:key})
 }
 g.save();
 ticket(y,'go',campaign?'CONTINUE CAMPAIGN':'START CAMPAIGN',(ledger.recovered?'SAVED LV '+ledger.recovered+'  /  ':'')+'LV '+(ledger.openLevel+1)+'   '+areas[campaignOrder[ledger.openLevel]][0]+'  >',true);
 ticket(y+48,'infinite','INFINITE RUN',areas[lastInfinite()][0]+'   /   One level until you fall',false);
 for(let [i,k,s] of [[-1,'routes','LEVELS'],[0,'modes','MODES'],[1,'more','MORE']])button(s,x+i*w*.34,y+97,w*.315,33,k);
 g.restore()
}
const modeOrder56=[8,1,9,0,2,3,5,4,6,7];
function modeDeck(y){
 const high=ledger.highs[selected===2?'day'+dayKey():formats[selected]]||0;
 const sub=[
  'Choose your mix  /  Best '+high,
  'Ch '+(ledger.chapter+1)+'  /  '+episodes[ledger.chapter],
  new Date(dayKey()*86400000).toISOString().slice(5,10)+' UTC  /  Best '+high,
  '3 clean hits per boss  /  Best '+high,
  'Fast roads  /  Shields pay +300',
  'Unranked practice  /  Keep XP and loot',
  'Watch the rule timer  /  Best '+high,
  'Hit costs 4 s  /  Warp slows time',
  'Level '+(ledger.openLevel+1)+'  /  '+areas[campaignOrder[ledger.openLevel]][0],
  'Chase a distance best for each level'
 ];
 for(let j=0;j<5;j++){
  const top=y+32+j*38;
  text45(['ADVENTURE','DISTANCE','CHALLENGES','DIFFICULTY','SPECIAL RULES'][j],X,top+4,8,ice);
  for(let col=0;col<2;col++){
   const id=modeOrder56[j*2+col];
   button(id===0?'ENDLESS MIX':formats[id],X+(col?47:-47),top+11,89,23,'play'+id,1,id===selected)
  }
 }
 text45(rules[selected],X,y+230,10,white,188);
 text45(sub[selected],X,y+243,9,ice,188);
 const launch=({0:'BUILD MIX',8:'CHOOSE LEVEL',9:'PICK ONE LEVEL',1:'PLAY CHAPTER '+(ledger.chapter+1),2:'RUN TODAY',5:'PRACTICE'})[selected]||'START '+formats[selected];
 button(launch,X,y+253,182,30,'go',1,true);
 button(selected===2?'TODAY UTC':'HELP',X-47,y+291,89,28,selected===2?'dailyBoard':'help');button('BACK',X+47,y+291,89,28,'home');return true
}
function deckAction(k){
 if(filmInput57(k))return true
 if(mode==='home'&&k==='more'){deckPage='more';return true}
 if(mode==='awards'&&k==='filter'){awardFilter=(awardFilter+1)%3;casePage=0;return true}
 if(mode==='home'&&k==='training'){deckPage='training';return true}
 if(mode==='home'&&['lesson','drill'].includes(k)){
 deckPage='';format=5;lesson=k==='lesson';practiceBoss=lesson?-1:drillChoice;const id=arenas53[drillChoice][variant53];
 practiceArea=lesson?0:campaignOrder.indexOf(id)<=ledger.openLevel?id:campaignOrder[ledger.openLevel];start();return true
 }
 if(deckPage==='training'&&k==='attackVariant'){
  variant53=mod(variant53+1,3);tone(500,.08,784);return true
 }
 if(deckPage==='training'&&['bossNext','bossPrev','left','right'].includes(k)){drillChoice=mod(drillChoice+(['left','bossPrev'].includes(k)?-1:1),10);return true}
 if(deckPage){
 deckPage='';if(['pause','home','back'].includes(k))return true
 }
 if(mode==='home'&&k==='infinite'||mode==='over'&&k==='changeLevel'){openLevels(INFINITE,'home');return true}
 if(mode==='checkpoint'&&k==='pause'){exitChoice=!exitChoice;return true}
 if(mode==='checkpoint'&&['go','home'].includes(k))exitChoice=false;
 if(mode==='paused'&&k==='restart'){
 if(confirm('End this run and restart here with a fresh score?')){
 const id=zoneIndex();finishTrip('RUN ENDED',false);firstArea=id;start()
 }
 return true
 }
 if(k==='dailyBoard'&&mode==='modes'){dailyToday=true;boardMode=2;scoresFrom=mode;mode='board';return true}
 if(k==='today'&&mode==='board'){dailyToday=!dailyToday;return true}
 if(k==='board')dailyToday=false;
 if(k==='options')settingsTab=0;
 if(mode==='tune'&&settingsAction(k))return true;
 if(mode==='home'&&k==='practice'){lesson=false;practiceBoss=-1;openLevels(5,'home');return true}
 if(mode==='home'&&k === 'records'){deckPage='records';return true}
 return false
}
function moreDeck(){
 buttons=[];box(0,0,W,H,'#030b21d9');const y=(H-318)/2;
 panel45(X-104,y,208,318,'#08152dfc',13);
 if(deckPage==='training'){drillMenu(y);return}
 text45(deckPage==='records'?'PERSONAL RECORDS':'EXTRAS',X,y+22,16,ice);
 if(deckPage==='records'){
 const rows=ledger.runs.filter(r=>r.format!==5);
 const lines=['Distance   '+Math.max(0,...rows.map(r=>r.metres))+' m','Pages   '+Math.max(0,...rows.map(r=>r.pages)),'Chain   x'+personal,'Bosses in one run   '+(ledger.mostBosses||0),'Cards   '+ledger.album.length+' / 100','Trophies   '+unlocked()+' / '+badges.length];
 lines.forEach((s,i)=>text45(s,X,y+51+i*24,11,i%2?gold:white));
 if(ledger.discComplete){
  badge57(X-65,y+193,.81);text45('FULL CIRCLE   30 / 30',X+13,y+193,10,gold,133);
  button('ENDING',X-47,y+219,89,32,'replay57');
  button('HALO '+(halo57()?'ON':'OFF'),X+47,y+219,89,32,'halo57')
 }
 }else{
 [['board','SCORES'],['records','RECORDS'],['den','BASEMENT'],['gear','OUTFITS'],['awards','TROPHIES'],['help','HOW TO PLAY'],['training','PRACTICE'],['options','OPTIONS']].forEach(([k,s],i)=>button(s,X+(i%2?48:-48),y+42+Math.floor(i/2)*54,90,46,k))
 }
 button('BACK',X,y+264,184,40,'back')
}
function lossAdvice(){
 if(reason.includes('TURN'))return 'Wait for TURN, then steer toward the arrow';
 if(reason.includes('GAP'))return 'Jump at the orange lip of the gap';
 if(reason.includes('DUCK'))return 'Hold Duck until the gate passes';
 if(reason.includes('JUMP'))return 'Jump as the warning appears';
 if(reason.includes('BOSS')||reason.includes('CHAPTER'))return 'Follow cyan rings • hit three of four';
 if(format===7&&seconds>=77)return 'Shield up to avoid a 4 second penalty';
 return 'Change lanes before the pink X reaches you'
}

// One cue for both cameras. Only announce a lane when the counterattack
// has locked. Track the marker until contact, even if EMP removed the row.
const bossColors56=['#69ecff','#ff978e','#a6ff98','#cdbbff','#ffde67','#ffba78','#8ce5ff','#fff397','#d8caff','#60ffc4'];
const impacts56=['Hull breached','Film torn','Veto denied','Circuit fried','Lens cracked','Caught on film','Axis tilted','Stamp jammed','Moon chipped','Firewall down'];
const exits56=['Fleet sunk','Cut to black','Office closed','Signal lost','Lights out','Proof captured','Out of orbit','Intern resigned','Tide turned','SYSTEM OFFLINE'];
function bossFocus56(){
 return boss>=0&&turn-dist>32&&(win?bossExit43()<1:stagePos()<168)
}
function bossCue56(top){
 const c=bossColors56[boss],final=boss===9;
 const t=items.find(o=>o.k==='target'&&!o.done);
 const z=t?t.z-2.5:0;
 const row=t?items.filter(o=>o.bossRow&&!o.done&&o.z===z):[];
 const lead=(z-dist)/runSpeed(),locked=!row.length||row.every(o=>o.locked);
 const strike=!!t&&locked&&lead<=1.38&&!(retaliation>.32&&lead>.83);
 const entry=stagePos()<Math.min(19,runSpeed()*.69);
 const y=top,w=Math.min(W-18,194);
 let title=(final?'FINAL  /  ':'')+bosses[boss],line=scenes53[arena53].attack,accent=c;
 if(win){
  title=exits56[boss].toUpperCase();line=final?'ADMINISTRATOR DOWN   +1500':'BOSS DOWN   +1500';accent=gold
 }else if(!t){
  line='MISSED   /   '+life+' HIT'+(life===1?'':'S')+' SHORT';accent=pink
 }else if(strike&&(!entry||lead<.98)){
  const move=row.find(o=>o.l===t.l)?.k;
  const attack=move==='jump'||move==='duck';
  const ready=attack&&(move==='duck'?clearsGate(Math.max(0,z-dist)):air>lead+.05);
  const dest=['LEFT','CENTER','RIGHT'][t.l+1];
  const verb=!attack||ready||rush>lead||powers.jet>lead?'HOLD':(lead>.59?'PREP ':'')+move.toUpperCase()+(lead<=.59?' NOW':'');
  title=dest+'   /   '+verb;
  line=scenes53[arena53].attack+'   '+Math.max(0,Math.ceil(z-dist))+' M';
  accent=shieldedCue(lead)||ready?ice:lead<=.59?gold:c
 }else if(retaliation>0){
  title=impacts56[boss].toUpperCase();line='RETURN HIT   +400'
 }else if(!entry)line='CYAN TARGET   /   '+life+' HIT'+(life===1?'':'S')+' LEFT';
 panel45(X-w/2,y,w,34,'#071127f5',6);
 box(X-w/2+2,y+5,2,23,accent);box(X+w/2-4,y+5,2,23,accent);
 text45(title,X-12,y+10,12,accent,w-43);
 text45(line,X-12,y+23,9,white,w-43);
 for(let j=0;j<3;j++)box(X+w/2-27+j*7,y+8,5,17,j<life?c:'#374365');
 if(strike&&!entry&&!win)box(X-w/2+6,y+31,(w-12)*Math.max(0,lead/1.38),2,accent)
}
function shieldedCue(lead){return rush>0||powers.jet>0||powers.shield>Math.max(0,lead)}

function afterDraw(){
 if(deckPage){moreDeck();drawFocus();return}
}
const baseScene50=draw;
draw=function(){
 g.save();
 if(mode==='finale')finale57();
 else if(mode==='run'&&!resuming45)running57();
 else{baseScene50();afterDraw()}
 g.restore();accessibleMenu()
};

function settingsDeck(y){
 const tabs=['CONTROLS','DISPLAY','AUDIO','SAVES'];
 const pages=[
 [['input','Input • '+['Swipe','Buttons','Tilt'][controls]],['swipe','Swipe • '+['Firm','Normal','Light'][ledger.swipe??1]],['pad','Pad size • '+['S','M','L'][ledger.pad]],['swap','Swap sides • '+(ledger.swap?'On':'Off')],['tilt','Tilt • '+[70,100,145,200][ledger.tilt]+'%'],['vibe','Vibration • '+(ledger.vibe?'On':'Off')]],
 [['quality','Detail • '+['Low','Medium','High','Ultra'][ledger.quality]],['fps',ledger.fps+' FPS'],['motion',ledger.motionReduced?'Low motion':'Full motion'],['crt','CRT • '+(ledger.crt?'On':'Off')],['contrast',ledger.contrast?'High contrast':'Standard contrast'],['largePrint',ledger.largePrint?'Large text':'Standard text'],['autoDetail',ledger.autoDetail?'Auto detail':'Fixed detail'],['eco','Save power']],
 [['warning','Alerts • '+(ledger.warning??8)*10+'%'],['sample','Preview cues'],['tips',ledger.tips===false?'Coaching off':'Coaching on']],
 [['export','Export backup'],['import','Import backup'],['defaults','Reset settings']]
 ];
 for(let i=0;i<4;i++)button(tabs[i],X+(i%2?48:-48),y+36+Math.floor(i/2)*32,90,27,'category'+i,1,i===settingsTab);
 if(controls===2)pages[0].push(['zero',hasTilt()?'Calibrate':'No sensor']);
 const list=pages[settingsTab],pair=list.length>4;
 list.forEach(([k,s],i)=>{
 let cy=y+110+(pair?Math.floor(i/2)*38:i*43),cx=X+(pair?(i%2?48:-48):0),w=pair?91:179;
 const h=32;
 button('',cx,cy,w,h,k);text45(s,cx,cy+h/2,ledger.largePrint?12:10,white,w-7)
 });
 let foot=[controls===2?'Tilt reading '+(rawTilt-neutral).toFixed(1):'Switch input for tilt or pads','High and Ultra include all effects','Alerts play independently of SFX',ledger.backupDate?'Last export '+new Date(ledger.backupDate).toLocaleDateString():'Export before switching versions'][settingsTab];
 text45(hubNote||foot,X,y+274,9,gold,188);
 button('BACK',X,y+291,178,32,'home');return true
}
function settingsAction(k){
 if(k.startsWith('category')){settingsTab=+k.slice(-1);hubNote='';return true}
 if(k==='sample'){
 audioOn();['block','jump','duck','gap','turn'].forEach((key,i)=>setTimeout(()=>{if(mode==='tune')warningSound(key,i?0:-1)},i*400));
 hubNote=ledger.warning===0?'ALERTS MUTED':'LEFT / JUMP / DUCK / GAP / TURN';return true
 }
 if(k==='zero'){if(hasTilt()){centerTilt();tone(800);hubNote='TILT CENTERED'}else hubNote='WAITING FOR SENSOR';return true}
 if(k==='input'){controls=(controls+1)%3;tiltRotation=-1;hubNote='';centerTilt();queueSave({ferInput:controls});syncTilt();return true}
 if(['autoDetail','largePrint','contrast'].includes(k)){ledger[k]=!ledger[k];bankSave();return true}
 if(k==='defaults'){
 if(confirm('Reset controls, sound and display? All progress stays.')){
 Object.assign(ledger,{quality:3,fps:60,warning:8,motionReduced:false,pad:1,swap:false,tilt:1,swipe:1,tips:true,contrast:false,largePrint:false,autoDetail:true,vibe:false,crt:false});
 controls=viewIndex=0;music=sound=true;musicVol=4;fxVol=7;
 queueSave(Object.fromEntries(vaultKeys.filter(k=>!progressKeys.includes(k)).map(k=>[k,null])))
 syncTilt();mixer();bankSave();hubNote=saveIssue?'RESET IN MEMORY':'SETTINGS RESET'
 }return true
 }
 if(k==='warning'||k==='tips')hubNote='';
 return false
}
function syncTilt(){if(window.Archive?.tilt)Archive.tilt(controls===2)}
syncTilt();
function exportStopped(cancelled){
 hubNote=cancelled?'EXPORT CANCELED':'EXPORT FAILED';
 saveFeedback=saveIssue?(cancelled?'Export canceled. Keep the game open or export again.':'Could not export. Try a different location.'):''
}
function exportDone(){ledger.backupDate=Date.now();hubNote='BACKUP SAVED';bankSave();saveFeedback=saveIssue?'Backup saved. Local progress is still pending.':''}
let frameAverage=16,detailPenalty=0,qualityCheck=0;
function adaptiveDetail(ms){
 if(!ledger.autoDetail){detailPenalty=qualityCheck=0;frameAverage=1000/ledger.fps;return}
 if(mode!=='run'||resuming45||document.hidden||ms<=0||ms>300)return;
 frameAverage+=.04*(ms-frameAverage);
 if(++qualityCheck%150===0){
 const target=1000/ledger.fps;
 if(frameAverage>target*1.42)detailPenalty=Math.min(2,detailPenalty+1);
 else if(frameAverage<target*1.07)detailPenalty=Math.max(0,detailPenalty-1)
 }
}

const trackTitles=['DESERT SIGNAL','POLAR GLASS','TAKE TWO','NIGHT PATROL','ORBITAL STATIC','SEA MONSTER','SAND TRAP','BLACK SUN','BIRD FEED','AIRWAVES'];
const musicScenes=['run','home','checkpoint','over','options','radio'];
let waveHits=0;
function waveColor(j){return waveHits&(1<<j)?ice:stagePos()>bossRows()[j]+2.5?pink:'#596080'}

let practiceBoss=-1,lesson=false,awardFilter=0,drillChoice=0,variant53=0;
// Gameplay stays unobstructed. Pause or return to a menu to export the in-memory copy.
const saveUI=document.querySelector('#save-status');
let saveFolded=false,saveFeedback='',lastSaveView='';
function retrySave(){
 if(!saveIssue)return true;
 queueSave({ferBureau:JSON.stringify(ledger)});
 const ok=flushSave();
 if(ok){saveFeedback='';saveFolded=false}
 return ok
}
function expandSaveWarning(){saveFolded=false;lastSaveView='';updateSaveWarning()}
function updateSaveWarning(){
 if(!saveIssue){
  if(lastSaveView){saveUI.hidden=true;lastSaveView='';saveFolded=false;saveFeedback=''}
  return
 }
 const running=mode==='run',view=[saveIssue,running,saveFolded,saveFeedback].join('|');
 if(view===lastSaveView)return;
 lastSaveView=view;saveUI.hidden=false;
 saveUI.className=running?'running':saveFolded?'compact':'';
 saveUI.querySelector('#save-running').hidden=!running;
 saveUI.querySelector('#save-panel').hidden=running||saveFolded;
 saveUI.querySelector('#save-open').hidden=running||!saveFolded;
 const message={damaged:'Local save unreadable. It is protected. Export this session separately or import a good backup.',
 changed:'A different save was found. Export this session before reopening the game.',
 recovery:'Restore interrupted. Free some space and retry to recover your previous save.',
 unavailable:'Retrying automatically. Export before closing or switching graphics.'};
 saveUI.querySelector('#save-message').textContent=saveFeedback||message[saveIssue]
}
saveUI.querySelector('#save-open').onclick=expandSaveWarning;
saveUI.querySelector('#save-hide').onclick=()=>{saveFolded=true;updateSaveWarning()};
saveUI.querySelector('#save-retry').onclick=()=>{saveFeedback='';retrySave();updateSaveWarning()};
saveUI.querySelector('#save-export').onclick=()=>{backup();updateSaveWarning()};
setInterval(()=>{
 if(saveIssue&&saveIssue!=='damaged'){retrySave();updateSaveWarning()}
},5000);
window.addEventListener('focus',()=>{if(saveIssue)retrySave()});
function trophyList(){
 if(!awardFilter)return badges;
 const list=badges.filter(b=>((profile[b[2]]||0)>=b[3])===(awardFilter===2));
 return list.sort((a,b)=>(profile[b[2]]||0)/b[3]-(profile[a[2]]||0)/a[3])
}
function trophyPages(){return Math.max(1,Math.ceil(trophyList().length/4))}
function drillMenu(y){
 text45('TRAINING',X,y+18,16,ice);
 text45('Unranked • XP and loot',X,y+35,9,white);
 button('LEARN TO RUN',X,y+47,180,32,'lesson',1,true);
 button('PICK A LEVEL',X,y+85,180,32,'practice');
 text45('BOSS PRACTICE',X,y+133,9,ice);
 text45(bosses[drillChoice],X,y+159,12,gold,110);
 button('<',X-78,y+142,33,33,'bossPrev');button('>',X+78,y+142,33,33,'bossNext');
 const id=arenas53[drillChoice][variant53],location=campaignOrder.indexOf(id)<=ledger.openLevel?id:campaignOrder[ledger.openLevel];
 button((variant53+1)+'/3  '+scenes53[id].attack+'  >',X,y+181,180,32,'attackVariant');
 text45('Arena  /  '+areas[location][0],X,y+224,9,ice,174);
 button('FACE BOSS',X,y+236,180,33,'drill',1,true);button('BACK',X,y+275,180,32,'back')
}
function beginLesson(){
 boss=ride=news=-1;gaps=[171];items=[{z:45,l:0,k:'block'},{z:171,k:'gap',l:0}];
 for(const l of [-1,0,1])items.push({k:'jump',l,z:88},{k:'duck',l,z:130});
 dir=1;trail(-1,24);items.sort((a,b)=>a.z-b.z);flash=0
}
function lessonHint(){
 if(dist>=188)return;
 const msg=dist<45?'GO LEFT OR RIGHT':dist<88?'JUMP THE BARRIER':dist<130?'HOLD DUCK UNDER THE GATE':'JUMP THE ORANGE GAP';
 panel45(X-91,83,182,21,'#09142a',5);text45(msg,X,94,10,gold)
}
function recordChecks(){
 const tasks=[['10 KM CLUB',10000],['MARATHON',42195]];
 if(format!==5)for(const [name,m] of tasks)if(dist>=m&&!(ledger.milestones||[]).includes(m)){
 (ledger.milestones??=[]).push(m);ledger.cash+=100;pop(name+' +100');bankSave()
 }
}

// Mirror the current canvas choices for assistive technologies without intercepting taps.
const menuMirror=document.createElement('nav');
menuMirror.setAttribute('aria-label','Game controls');
menuMirror.style.cssText='position:fixed;left:0;top:0;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)';
document.body.append(menuMirror);
let mirrorKey='';
const names50={halo57:'Toggle Double Disc Halo',replay57:'Watch ending',skip57:'Skip to results',again57:'Replay ending',more:'More',infinite:'Infinite Run',drill:'Face boss',den:'Basement',board:'Scores',gear:'Outfits',awards:'Trophies',routes:'Levels',tune:'More settings',graphics:vista?'Pixel mode':'Try 3D',home:'Back',prev:'Previous',next:'Next',endRun:'End run',changeLevel:'Change level',training:'Practice',attackVariant:'Next attack'};
function accessibleMenu(){
 if(mode==='run'){if(mirrorKey){menuMirror.replaceChildren();mirrorKey=''}return}
 const key=mode+deckPage+' '+drillChoice+' '+variant53+' '+preview+' '+selected+' '+buttons.map(b=>b.k).join();
 if(key===mirrorKey)return;mirrorKey=key;menuMirror.replaceChildren();
 for(const {k} of buttons){
 const el=document.createElement('button');el.tabIndex=-1;
 el.textContent=k==='go'?({home:'Start campaign',over:'Retry',routes:'Run '+pal[0],checkpoint:'Continue',paused:'Resume',modes:formats[selected]})[mode]||'Go':k.startsWith('play')?formats[+k.slice(4)]:k.startsWith('jumpTo')?'Level '+(+k.slice(6)+1):names50[k]||k;
 el.onclick=()=>{if(mirrorKey===key&&buttons.some(b=>b.k===k))action(k)};
 menuMirror.append(el)
 }
}
