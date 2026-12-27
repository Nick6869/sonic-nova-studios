'use strict';
// Destinations are stable art IDs. Only the browser and unlock ceiling use campaign positions.
const infiniteBest=id=>ledger.infinite?.[id]||{m:0,points:0};
function lastInfinite(){
 const id=ledger.infiniteArea;
 return validStage(id)&&campaignOrder.indexOf(id)<=ledger.openLevel?id:0
}
function validateJourney(l){
 const natural=n=>Number.isSafeInteger(n)&&n>=0;
 if(l.milestones!=null&&(!Array.isArray(l.milestones)||l.milestones.some(m=>![10000,42195].includes(m))))throw Error();
 for(const key of ['backupDate','mostBosses','recovered'])if(l[key]!=null&&!natural(l[key]))throw Error();
 if(l.infiniteArea!==undefined&&(!validStage(l.infiniteArea)||campaignOrder.indexOf(l.infiniteArea)>(l.openLevel??0)))throw Error();
 if(l.infinite!==undefined){
 if(!l.infinite||typeof l.infinite!=='object'||Array.isArray(l.infinite))throw Error();
 for(const [k,v] of Object.entries(l.infinite))if(!validStage(+k)||String(+k)!==k||!natural(v?.m)||!natural(v?.points))throw Error()
 }
 if(l.pendingRun!==undefined&&(!validRuns([l.pendingRun])||l.pendingRun.format!==CAMPAIGN||l.pendingRun.level!==campaignOrder.indexOf(l.pendingRun.zone)+1))throw Error();
 for(const key of ['chaseTip','contrast','largePrint','autoDetail','enhanced','started'])if(l[key]!==undefined&&typeof l[key]!=='boolean')throw Error()
}
function runRow(){return {metres:Math.floor(dist),pages:files,score,time:Date.now(),level:shownLevel(),zone:zoneIndex(),format,...(format===2?{day:daily}:{})}}
// Recover the last completed level after interruption. Currency is already in the ledger.
function recoverCheckpoint(){
 const r=ledger.pendingRun;if(!r)return;
 try{
 validateJourney(ledger);
 if(!ledger.runs.some(v=>v.time===r.time&&v.format===r.format))storeResult(r);
 ledger.highs.CAMPAIGN=Math.max(ledger.highs.CAMPAIGN||0,r.score);
 best=Math.max(best,r.score);queueSave({ferBest:best});
 progress('score',best,true);progress('distance',r.metres,true);
 delete ledger.pendingRun;ledger.recovered=r.level;bankSave()
 }catch{console.warn('Checkpoint recovery unavailable')}
}
if(saveCache.ferBureau!==null){
 try{validateBackup(saveCache)}catch{saveIssue='damaged'}
}
if(saveIssue!=='damaged')recoverCheckpoint();
let previousBest=0,recordAt=-10,exitChoice=false,assist=0,assistedRow=-1,historyRoad=[],roadFallbacks=0;
function saveInfinite(){
 const old=infiniteBest(firstArea);
 ledger.infinite??={};
 ledger.infinite[firstArea]={m:Math.max(old.m,Math.floor(dist)),points:Math.max(old.points,score)}
}
function resetJourney(){
 if(format!==5){lesson=false;practiceBoss=-1}
 if(format===CAMPAIGN)ledger.started=true;
 delete ledger.recovered;
 previousBest=format===INFINITE?infiniteBest(lastInfinite()).m:best;
 recordAt=-10;exitChoice=false;assist=0;assistedRow=-1;historyRoad=[];
 padKeys.clear();swipes.clear();flash=0;notice='';transition43=-10;tiltTurn=tapTurn=-1;
 if(vista)vista.resetCamera();
}
function journeyTick(previous){
 if(Math.floor(dist/1000)>Math.floor(previous/1000))recordChecks();
 if(format===INFINITE&&previousBest&&recordAt<0&&Math.floor(dist)>previousBest)recordAt=runTime;
}
function assistResume(move){
 if(!['left','right','up','down'].includes(move)||turn-dist<=32)return;
 const row=items.find(o=>!o.done&&o.z>=dist&&isObstacle(o));
 if(!row||row.z===assistedRow)return;
 const available=(row.z-dist-.6)/runSpeed(),needed=Math.max(.11,Math.abs(pos-lane)/5);
 if(available<needed){assistedRow=row.z;assist=needed+.035}
}
// Let the runner finish the queued move while distance, timers and rewards stay frozen.
function resumeScale(dt){
 if(assist<=0)return 1;
 const d=Math.min(assist,dt);assist-=d;
 pos+=Math.sign(lane-pos)*Math.min(Math.abs(lane-pos),d*5);
 return 1-d/dt
}
const roadTier=()=>format===INFINITE?1+Math.min(18,Math.floor(dist/340)):shownLevel();
function infiniteSpeed(m){
 return Math.min(32.5,19.05+Math.min(m,1000)*.0035+Math.max(0,m-1000)*.00199+(onRide(1)||onRide(9)?3:0))
}
const isObstacle=o=>o.k==='block'||o.k==='jump'||o.k==='duck'||o.k==='gap';
function infinitePattern(base){
 theme=mod(theme+1+Math.floor(dice()*3),4);
 if(!turns)return [40,82,126,166];
 const pressure=Math.min(1,base/6000),burst=sectionNo%4!==3&&dice()<.18+pressure*.64;
 const count=base>950&&burst?5:4;
 const end=legLength===252?164:170;
 // Bound for an upcoming ride boost. Slow effects only increase reaction time.
 const speed=Math.min(32.5,22.05+Math.min(turn,1000)*.0035+Math.max(0,turn-1000)*.00199);
 const minGap=Math.max(28,Math.ceil(speed*.91));
 for(let attempt=0;attempt<6;attempt++){
 let a=[pick([42,43,44,45,46,47,48])];
 for(let j=1;j<count;j++){
 const room=end-a[j-1]-minGap*(count-j);
 if(room<0)break;
 a.push(a[j-1]+minGap+Math.floor(dice()*(1+Math.min(room,count===5?4:16))))
 }
 if(a.length===count&&!historyRoad.includes(a.join())){historyRoad.push(a.join());if(historyRoad.length>4)historyRoad.shift();return a}
 }
 return [45,84,124,165]
}
// Validate each finished section after encounters, rides, risk gates and the opening.
const roadLanes=[-1,0,1];
function roadRows(base){
 const groups=new Map();
 for(const o of items)if(isObstacle(o)&&o.z>base&&o.z<turn&&!o.done){
  if(!groups.has(o.z))groups.set(o.z,[]);
  groups.get(o.z).push(o)
 }
 return [...groups].sort((a,b)=>a[0]-b[0])
}
function sectionSpeed(){
 if(format===CAMPAIGN)return Math.min(32.5,campaignPace(turn)+([1,9].includes(ride)?3:0));
 return format===4?34:format===5?20:32.5
}
function roadPath(base){
 let states=[{l:0,z:base,ready:0,cost:0}];
 const speed=sectionSpeed();
 for(const [z,row] of roadRows(base)){
  const next=[],target=items.find(o=>o.k==='target'&&o.z===z+2.5&&!o.done);
  for(const l of roadLanes){
   const o=row.find(v=>v.k==='gap'||v.l===l);
   if(o?.k==='block'||target&&l!==target.l)continue;
   const move=o?.k||'clear';
   let best=null;
   for(const prev of states){
    const seconds=(z-prev.z)/speed,steps=Math.abs(l-prev.l);
    if(seconds<.23+steps*.2||move!=='clear'&&seconds<prev.ready)continue;
    const cost=prev.cost+steps+(move==='clear'?0:.64)+Math.abs(l)*.03;
    if(!best||cost<best.cost)best={l,z,move,cost,ready:move==='duck'?.38:move==='clear'?0:.88,prev}
   }
   if(best)next.push(best)
  }
  if(!next.length||turn-z<45)return null;
  states=next
 }
 let end=states.sort((a,b)=>a.cost-b.cost)[0],path=[];
 while(end.prev){path.push(end);end=end.prev}
 return path.reverse()
}
function checkRoad(base){
 // Keep Infinite Run's teaching sequence without imposing it on other modes.
 if(format===INFINITE&&!turns){
  items=items.filter(o=>!isObstacle(o)&&o.k!=='coin'||o.corner);gaps=[];
  const side=pick([-1,1]),a=40+pick([-4,0,4]),b=82+pick([-4,0,4]),c=126+pick([-3,0,3]);
  items.push({k:'block',z:a,l:0},{k:'block',l:-side,z:a});
  for(const l of roadLanes)items.push({k:'jump',z:b,l},{k:'duck',z:c,l});
  items.push({k:'block',l:side,z:166+pick([-3,0,3])});trail(side,12);patrol53(base)
 }
 const speed=sectionSpeed(),rows=roadRows(base);
 // Spread tight beats in both directions. Fixed boss beats use their own clock.
 if(boss<0){
  const gap=Math.max(28,Math.ceil(speed*.94));
  const moves=new Map();
  let last=turn-48;
  for(let j=rows.length-1;j>=0;j--){
   const [z,row]=rows[j];
   const floor=base+(turns?42:33)+j*gap;
   const next=Math.min(last,Math.max(z,floor));
   moves.set(z,next);
   last=next-gap
  }
  for(const o of items){
   if(isObstacle(o)&&moves.has(o.z))o.z=moves.get(o.z);
   else if(o.k==='rail'&&moves.has(o.z+11))o.z=moves.get(o.z+11)-11;
   else if(o.k==='seal'&&moves.has(o.z-7))o.z=moves.get(o.z-7)+7;
   else if(o.k==='coin'&&o.lift){
    const gapRow=rows.find(([,r])=>r[0].k==='gap');
    if(gapRow&&Math.abs(o.z-gapRow[0])<=4)o.z+=moves.get(gapRow[0])-gapRow[0]
   }
  }
  gaps=gaps.map(z=>moves.get(z)??z);
  for(const [,row] of rows){
   if(row.length>1)for(const o of row)o.track=false;
   if(row.length===3&&row.every(o=>o.k==='block'))row[1].k='jump'
  }
 }
 let path=roadPath(base);
 if(!path){
  // Repair only obstructed lanes. Never replace a boss, drop a target or change the route.
  roadFallbacks++;
  for(const [z,row] of roadRows(base)){
   const target=items.find(o=>o.k==='target'&&o.z===z+2.5);
   const block=row.find(o=>o.l===(target?.l??0)&&o.k==='block');
   if(block)items.splice(items.indexOf(block),1)
  }
  path=roadPath(base)
 }
 guideLoot(base,path||[]);
 items.sort((a,b)=>a.z-b.z)
}
function guideLoot(base,path){
 const moving=items.filter(o=>o.sense53||o.track);
 const fixed=new Set(['file','gadget','signal','jet','warp','shield','magnet','double','portal','broadcast']);
 const near=(z,r)=>Math.abs(r.z-z)<13;
 // Earlier gadgets leave the signal and the first lane change visible.
 if(!lesson&&turns)for(const o of items)if(o.k==='gadget')o.z=base+30;
 // Coins immediately beside a hazard follow one reachable line. Tracking bots
 // get a clear approach until their lane is locked. Boss markers move as a unit.
 items=items.filter(o=>{
  if(o.corner||o.k!=='coin'&&!fixed.has(o.k))return true;
  if(boss>=0&&o.z<=base+174)return true;
  if(moving.some(b=>Math.abs(o.z-b.z)<14)){
   if(o.k==='coin')return false;
   const options=[-14,14,-17,17].map(d=>moving.reduce((a,b)=>Math.abs(a.z-o.z)<Math.abs(b.z-o.z)?a:b).z+d);
   const safe=options.find(z=>z>=base+16&&z<turn-33&&!path.some(r=>near(z,r)));
   if(safe!=null)o.z=safe
  }
  const r=path.find(v=>near(o.z,v));
  if(!r)return true;
  if(o.k==='coin')return o.l===r.l||r.move==='gap'&&!!o.lift;
  // Preserve paired pickups as a choice on the approach.
  if(o.k==='jet'||o.k==='warp'){
   const safe=[-15,15,-14,14].map(d=>r.z+d).find(z=>z>=base+16&&z<turn-33&&!path.some(v=>near(z,v)));
   if(safe!==undefined){o.z=safe;return true}
  }
  o.l=r.l;
  return true
 });
 if(boss<0){
  for(const r of path){
   if(r.move==='gap'||moving.some(t=>t.z===r.z))continue;
   const offsets=format===INFINITE||format===CAMPAIGN&&shownLevel()<=5?[12,9,6]:[10,7];
   for(const d of offsets)if(!items.some(o=>o.l===r.l&&Math.abs(o.z-r.z+d)<2))
    items.push({k:'coin',l:r.l,z:r.z-d,lift:r.move==='jump'&&d<=7?20:0})
  }
 }
 // Keep important pickups individually readable and avoid stacked coin rewards.
 const important=items.filter(o=>fixed.has(o.k)||o.k==='seal'||o.k==='rail');
 const placed=[];
 for(const o of important.sort((a,b)=>a.z-b.z)){
  const clear=z=>placed.every(v=>o.l!==v.l||Math.abs(v.z-z)>=4);
  if(!clear(o.z)){
   const options=Array.from({length:96},(_,i)=>(i%2?1:-1)*(Math.floor(i/2)+1));
   const safe=options.map(d=>o.z+d).find(z=>z>=base+20&&z<=turn-34&&clear(z)&&
    !moving.some(t=>Math.abs(t.z-z)<14)&&path.every(r=>!near(z,r)||r.l===o.l));
    if(safe!==undefined)o.z=safe
  }
  placed.push(o)
 }
 const coins=[];
 items=items.filter(o=>{
  if(o.k!=='coin'||o.corner)return true;
  if(important.some(b=>b.l===o.l&&Math.abs(b.z-o.z)<2)||coins.some(b=>b.l===o.l&&Math.abs(b.z-o.z)<1.8))return false;
  coins.push(o);return true
 })
}

