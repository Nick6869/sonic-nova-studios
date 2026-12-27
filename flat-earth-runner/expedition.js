'use strict';
const formats=['ENDLESS','STORY','DAILY','BOSS RUSH','HARDCORE','RELAXED','CHAOS','DISC ESCAPE','CAMPAIGN','INFINITE RUN'];
const rules=['Shuffle your unlocked level picks','Expose the cover-up in 5 chapters','Today\'s course • Same kit for all','Beat all ten in one run','One hit ends the run','Auto turns • Slower roads','Rules change every 15 seconds','1,320 m in 77 seconds','Unlock all 30 levels in order','One level • Run as far as you can'];
const episodes=['THE BIRDS HAVE PORTS','THE MOON HAS A RECEIPT','THE SKY HAS A SEAM','THE WORLD HAS A WARRANTY','THE INTERN DID IT'];
const ranks=['CURIOUS NEIGHBOR','FORUM DETECTIVE','BASEMENT RESEARCHER','PODCAST HOST','ICE INSPECTOR','DOME BREAKER','SUPREME KNOWER'];
const specials=['FISH','FILM','SCALES','BATTERY','MIRROR','CAMERA','PIN','STAMP','TAPE','BUG'];
const dayKey=()=>Math.floor(Date.now()/86400000);
const defaults={album:[],xp:0,stars:0,records:{},highs:{},ridesSeen:[],chapter:0,pad:1,tilt:1,swap:false,quality:3,autoDetail:!saveCache.ferBureau,fps:60,vibe:false,radioOn:true,login:0,lab:0,garage:0,pet:0};
for(let [k,v] of Object.entries(defaults))if(ledger[k]==null)ledger[k]=v;
// Display quality now controls scenery directly, including on older saves.
delete ledger.enhanced;
const bossHP=3;
let bossDownAt=0;
function bossRows(){
 // Each opponent has a consistent rhythm, with a quicker second phase.
 const offsets=[0,3,-2,2,-3][(boss+arena53)%5];
 return [54,89+offsets,125+offsets,161]
}
function defeatBoss(){
 if(win)return;
 win=true;bossDownAt=runTime;
 // Cancel the spare wave on the same frame as the third clean hit.
 for(const item of items)if(item.bossRow||item.k==='target'||item.k==='pulse'){item.done=true;item.passing=false}
 awardBoss();bonusBoss++;tally('bosses');progress('boss'+boss);ledger.cash+=35;score+=1500;
 tell('BOSS DOWN +1500');suspicion(12);collectFX('triple');cue57('break');bankSave();
 if(format===3&&bossWins>=10||format===1&&ledger.chapter===0&&chapterWins>0){finalAt43=clock;finishSection()}
}
let wallTime=0,wallSide=0,landingTime=0,goldRain=false;
let format=8,seed=1,daily=0,order=[],stepNo=0,sectionNo=0,life=bossHP,retaliation=0,seconds=0,cleared=false,chaos=-1,changeAt=0,extraJump=false,boostLift=0,grind=0,zip=0,slowMo=0,chapterWins=0,secret=false,spoils=0,bossWins=0,railLane=0,routeStart=0;
// Preserve the original mode IDs in saved scores. Progress is the highest open index.
const INFINITE=9,CAMPAIGN=8,ENDLESS=0;
// Campaign positions map to stable region IDs used by the renderer and old score records.
const campaignOrder=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,29,17,18,25,20,21,22,23,24,26,27,28,19,16];
const campaignPosition=()=>campaignOrder.indexOf(zoneIndex());
const validStage=n=>Number.isInteger(n)&&n>=0&&n<areas.length;
if(!validStage(ledger.openLevel))ledger.openLevel=0;
function validMix(ids,max){
 return Array.isArray(ids)&&ids.length>0&&ids.length<=areas.length&&new Set(ids).size===ids.length&&ids.every(i=>validStage(i)&&i<=max)
}
if(!validMix(ledger.mix,ledger.openLevel))ledger.mix=[0];
const shownLevel=()=>format===INFINITE||format===CAMPAIGN?campaignPosition()+1:level;
function pauseDetail(){
 if(format!==CAMPAIGN)return pal[0];
 const left=Math.ceil((order.length-stepNo-1)*220+turn-dist);
 return pal[0]+' / '+left+(stepNo<order.length-1?'M+ TO ':'M TO ')+(campaignPosition()===areas.length-1?'FINISH':'LV '+(shownLevel()+1))
}
function reachCheckpoint(){
 if(format!==CAMPAIGN||stepNo+1!==order.length)return;
 const next=campaignPosition()+1;
 if(next===areas.length){
 wrapCampaign57();return
 }
 if(next>ledger.openLevel){
 if(next<=5){ledger.cash+=20;pop('FIRST CLEAR +20')}
 if(next%5===0){ledger.cash+=100;pop('MILESTONE +100')}
 ledger.openLevel=next;bankSave();pop('UNLOCKED  '+areas[campaignOrder[next]][0]);tone(520,.34,1540)
 }
}
function validRuns(rows){
 return Array.isArray(rows)&&rows.length<=formats.length*3*10&&rows.every(r=>r&&['metres','pages','score','time','level','zone','format'].every(k=>Number.isSafeInteger(r[k])&&r[k]>=0)&&r.zone<areas.length&&r.format<formats.length&&r.time<8640000000000000&&(r.day==null||Number.isSafeInteger(r.day)&&r.day>=0&&r.day<100000000))
}
if(!validRuns(ledger.runs)){
 if(ledger.runs!=null)saveIssue='damaged';
 ledger.runs=[]
}
// Today's ranked rows are separate so older personal records cannot evict them.
if(ledger.dailyRuns!=null&&!validDailyRuns(ledger.dailyRuns)){
 saveIssue='damaged';ledger.dailyRuns=[]
}
ledger.dailyRuns=dailyLeaders(ledger.dailyRuns??ledger.runs);
function validDailyRuns(rows){
 return validRuns(rows)&&rows.length<=30&&rows.every(r=>r.format===2)
}
const legType=()=>order[stepNo]??0;
const regionProgress=()=>format===INFINITE?0:(stepNo+stagePos()/legLength)/Math.max(1,order.length);
function dice(){
 seed=(Math.imul(1664525,seed)+1013904223)>>>0;
 return seed/4294967296
}
function sequence(){
 if(format===3||format===5&&practiceBoss>=0)return [3];
 if(format===1)return [0,1,2,3];
 let a=shuffle([1,2,3]);
 if(!turns&&a[0]===3)[a[0],a[1]]=[a[1],a[0]];
 if(format!==CAMPAIGN&&turns&&dice()<.28)a.splice(a.indexOf(2),1);
 if(dice()<.4)a.splice(1,0,0);
 if(dice()<.18)a.push(1);
 return [0,...a]
}
function finishOrder56(){
 if(format!==CAMPAIGN||campaignPosition()!==29||!order.includes(3))return;
 order=order.filter(stage=>stage!==3);order.push(3)
}
function initiate(){
 daily=dayKey();seed=format===2?daily:Math.floor(Math.random()*4294967296);
 if(format===CAMPAIGN&&(!validStage(firstArea)||campaignOrder.indexOf(firstArea)>ledger.openLevel))firstArea=campaignOrder[ledger.openLevel];
 if(format===INFINITE)firstArea=lastInfinite();
 if(format===ENDLESS)firstArea=campaignOrder[pick(ledger.mix)];
 if([4,5,6].includes(format))firstArea=campaignOrder[ledger.openLevel];
 if(format===5&&practiceArea!=null)firstArea=practiceArea;
 if(format===2)firstArea=Math.floor(dice()*30);
 if(format===1)firstArea=[8,21,23,29,16][ledger.chapter%5];
 if(format===3)firstArea=20;
 if(format===7)firstArea=1;
 theme=0;turns=0;stepNo=sectionNo=0;order=sequence();
 seconds=spoils=bossWins=changeAt=boostLift=grind=zip=slowMo=chapterWins=routeStart=0;cleared=extraJump=false;chaos=-1;
 if(ledger.login!==daily){ledger.login=daily;ledger.cash+=25;bankSave()}
}
function advanceRegion(){
 stepNo++;sectionNo++;
 if(format===2)seed=(daily*13579+sectionNo*811)>>>0;
 if(stepNo<order.length)return false;
 stepNo=0;order=sequence();routeStart=turn-legLength;return true
}
function prepStage(base){
 waveHits=0;life=bossHP;retaliation=0;landingTime=wallTime=0;goldRain=boss<0&&dice()<.01;grind=zip=0;railLane=pick([-1,1]);
 secret=turns>0&&boss<0&&ride<0&&dice()<(route>0?.23:.17);
 if(ride>=0&&!ledger.ridesSeen.includes(ride))ledger.ridesSeen.push(ride);
 if(boss>=0){
 items=items.filter(o=>!['signal','file','jet','warp','magnet','shield','double'].includes(o.k)&&!(o.k==='coin'&&!o.corner));
 const sweep=pick([-1,1]);
 for(const [wave,z] of bossRows().entries()){
 let row=items.filter(o=>o.bossRow&&o.z===base+z);
 const l=target53(row,base,z).l;
 // Catch an advance pulse to break the incoming wave or protect against a miss.
 if(wave>=1&&wave<=2){
 let type=['guard','shift','guard','emp','shift','emp','guard','shift','emp',wave===1?'shift':'emp'][boss];
 if(format===4&&type==='guard')type='shift';
 const from=type==='shift'?(l===0?sweep:0):l;
 items.push({k:'pulse',type,l:from,z:base+z-17,row:base+z})
 }
 for(let m=6;m<=12;m+=3)items.push({k:'coin',l,z:base+z-m})
 }
 }else if(secret){
 items.push({k:'portal',z:base+63,l:railLane})
 }else if(turns&&ride<0){
 let gap=items.find(o=>o.k==='gap');
 if(gap)items.push({k:'rail',l:railLane,z:gap.z-11})
 }
}
function vibrate(ms){
 if(!ledger.vibe)return;
 if(window.Archive){
 let delay=0;
 for(const [i,v] of [].concat(ms).entries()){
 if(i%2===0)setTimeout(()=>{if(ledger.vibe&&!document.hidden)Archive.buzz()},delay);
 delay+=v
 }
 }else if(navigator.vibrate)try{navigator.vibrate(ms)}catch{}
}
function targetAction(o,z){
 if(o.k==='pulse'){
 if(z<=0&&!o.done){
 o.done=true;
 if(Math.abs(pos-o.l)<.52){
 if(o.type==='guard'){giveShield(1.45);if(format!==4){boostFlash='shield';boostAt=runTime;tell('PULSE SHIELD')}}
 else if(o.type==='shift'){score+=300;tell('SWITCH +300')}
 else{for(const b of items)if(b.bossRow&&b.z===o.row)b.done=true;tell('EMP / WAVE CLEAR')}
 collectFX('signal');tone(620,.16,1250)
 }
 }
 return true
 }
 if(o.k==='seal'){
 if(z<=0&&!o.done){o.done=true;if(Math.abs(pos-o.l)<.56){stats43.relics++;ledger.cash+=10;score+=500;collectFX('triple');tell('RISK SEAL +10 BANK')}}
 return true
 }
 if(!['target','rail','portal'].includes(o.k))return false;
 if(z>0||o.done)return true;
 o.done=true;
 if(Math.abs(pos-o.l)>.56)return true;
 if(o.k==='target'){
 if(runHits>=o.z-3.5)return true;
 if(life>0){waveHits|=1<<bossRows().findIndex(z=>Math.abs(z+2.5-(o.z-turn+legLength))<.1);life--;retaliation=.48;score+=400;collectFX('smash');tone(680,.23,1600);vibrate([20,45,20]);if(!life)defeatBoss();else tell('HIT '+(bossHP-life)+' / '+bossHP)}
 }else if(o.k==='rail'){
 grind=22;score+=250;pop('RAIL GRIND +250');tone(470,.25,930)
 }else{
 zip=75;score+=500;
 for(let j=0;j<12;j++)items.push({k:'coin',l:o.l,z:o.z+7+j*5,sky:true});
 for(let j=0;j<3;j++)items.push({k:'file',l:o.l,z:o.z+14+j*20,sky:true});
 tell('SKY PATH / 12 COINS');pop('SECRET ZIPLINE');findCard(true);vibrate([24,70,48]);tone(350,.4,1380)
 }
 return true
}
function awardBoss(){
 bossWins++;findCard(true);vibrate([48,60,80]);
 if(format===1){chapterWins++;ledger.chapter=(ledger.chapter+1)%5}
}
function saveTrip(){
 if(logged)return;
 if(format!==5)ledger.mostBosses=Math.max(bossWins,ledger.mostBosses||0);
 delete ledger.pendingRun;
 if(format===INFINITE)saveInfinite();
 logRun();
 let key=format===2?'day'+daily:formats[format];
 ledger.highs[key]=Math.max(ledger.highs[key]||0,score);
 bankSave()
}
function finishTrip(msg,victory){
 cleared=victory;mode='over';reason=msg;lostAt=clock-1;save();if(msg!=='ALL 30 LEVELS CLEAR'&&msg!=='RUN ENDED')cue57(victory?'clear':'fail')
}
const tricks=['LOW GRAVITY','COIN MAGNET','FAST FORWARD','SLOW MOTION','FREE SHIELD','DOUBLE LOOT'];
function liveTick(dt){
 if(format!==7)seconds+=dt;
 wallTime=Math.max(0,wallTime-dt);landingTime=Math.max(0,landingTime-dt);retaliation=Math.max(0,retaliation-dt);slowMo=Math.max(0,slowMo-dt);
 if(format===6&&seconds>=changeAt){
 chaos=mod(chaos+1+Math.floor(dice()*5),6);changeAt+=15;tell(tricks[chaos]);
 if(chaos===4)giveShield(15)
 }
 if(format===5&&turn-dist<11&&(!chosen||!fork()))chosen=dir;
}
function tickRoad(m){
 grind=Math.max(0,grind-m);zip=Math.max(0,zip-m);
 if(!air)extraJump=false;
 if(controls===2&&hasTilt()&&canWall()&&Math.sign(rawTilt-neutral)===lane&&Math.abs(rawTilt-neutral)>3)startWall(lane);
 if(m){
 let key=zoneIndex();if(format!==5&&format!==INFINITE)ledger.records[key]=Math.max(ledger.records[key]||0,Math.floor(dist-routeStart));
 let before=Math.floor(ledger.xp/1000);ledger.xp+=m;
 if(before!==Math.floor(ledger.xp/1000)){pop('LEVEL '+(before+2));ledger.cash+=15}
 if(hasTech(13)&&Math.floor(dist/4)!==Math.floor((dist-m)/4))ledger.cash++;
 if(hasTech(19)){
 let o=items.find(o=>!o.done&&o.k==='block'&&o.l===lane&&o.z-dist>0&&o.z-dist<runSpeed()*.51);
 if(o){let open=[0,-1,1].find(l=>!items.some(b=>b.k==='block'&&b.z===o.z&&b.l===l));if(open!==undefined)lane=open}
 }
 }
}
function finishSection(){
 if(format===5&&(lesson||practiceBoss>=0)){finishTrip(lesson?'TRAINING COMPLETE':win?'BOSS DEFEATED':'BOSS ESCAPED',lesson||win);return true}
 if(format===1&&boss>=0&&life>0){finishTrip("CHAPTER FAILED",false);return true}
 if(format===3&&life>0){finishTrip('BOSS ESCAPED',false);return true}
 if(format===3&&bossWins>=10||format===7&&turn>=1320||format===1&&ledger.chapter===0&&chapterWins>0){
 score+=5000;finishTrip(['','TRUTH LEAKED','','TEN BOSSES DOWN','','','','ESCAPED THE DISC'][format],true);return true
 }
 return false
}
function newGadget(i){
 if(i===10)giveShield(24)
 if(i===11){rush=5;smashes=smashPoints=0}
 if(i===12)chase=0;
 if(i===14)pickTech('jet');
 if(i===15)spare=true;
 if(i===16)powers.magnet=12;
 if(i===17)grind=115;
 if(i===18)powers.warp=9
}
function aerialBonus(){return zip>0?2.9*smooth(Math.min(1,zip/9,(75-zip)/9)):wallTime?1.27*Math.sin(Math.PI*wallTime/1.1):grind>0?.54:0}
function canWall(){return !wallTime&&!air&&!low&&!flight&&Math.abs(pos)>.66&&items.some(o=>!o.done&&o.k==='gap'&&o.z-dist>0&&o.z-dist<runSpeed()*.82)}
function startWall(s){wallTime=1.1;wallSide=s;score+=150;tell('WALL RUN +150');tone(350,.24,950)}
function powerMove(o){
 return zip>0||hasTech(10)&&!!o.skin||hasTech(12)&&['agent','drone','eye'].includes(o.skin)||hasTech(18)&&o.k==='block'||hasTech(17)&&o.k==='jump'
}
const artifacts=['PIGEON BATTERY','MOON CHEESE','BIGFOOT LICENSE','EARTH BLUEPRINT','SUN RECEIPT','PENGUIN PAYSLIP','MISSING CORNER','GRAVITY REMOTE','CLOUD STAPLER','DOME KEY'];
const editions=['OFFICE','LUNAR','MINI','LEAKED','FROZEN','GLOWING','ALIEN','HAUNTED','GOLD','FORBIDDEN'];
const lore=['Charges on power lines','Best before the eclipse','Photo is out of focus','Fold along the equator','No returns after sunset','Paid entirely in fish','Found under a sofa','Do not press OFF','For scattered showers','It was under the mat'];
function findCard(rare=false){
 let owned=ledger.album;
 if(owned.length>=100){ledger.cash+=10;return}
 let pool=Array.from({length:100},(_,i)=>i).filter(i=>!owned.includes(i));
 let subset=pool.filter(i=>rare?i>=60:i<80);
 let bag=subset.length?subset:pool;
 let id=bag[Math.floor(Math.random()*bag.length)];owned.push(id);spoils++;
 if(owned.length%10===0)ledger.cash+=100;
 pop('CARD '+artifacts[id%10]);bankSave()
}
