'use strict';
let mode='home',best=0,sound=true,ac,items=[],lane=0,pos=0,air=0,low=0,coins=0,score=0,level=1,turn=220,dir=1,chosen=0,bank=0,powers={},notice='',flash=0,record=false,reason='',buttons=[],lostAt=0;
let smashPoints=0,turns=0,lastDir=1,files=0,streak=0,runTime=0;
const powerColors={jet:'#ff9445',warp:'#a384ff',shield:ice,magnet:'#ff75cb',double:gold};
try{best=+saveCache.ferBest||0;sound=saveCache.ferSound!=='off'}catch{}
function audioOn(){try{ac??=new AudioContext();resumeAudio57();if(!fx)mixer()}catch{}}
function tone(freq,len=.09,end=freq){
 if(!ac||!sound||document.hidden)return;
 let osc=ac.createOscillator(),gain=ac.createGain(),t=ac.currentTime;
 osc.type='square';osc.frequency.setValueAtTime(freq,t);osc.frequency.exponentialRampToValueAtTime(end,t+len);gain.gain.setValueAtTime(freq>=900&&freq<1400&&busyRoad()?.013:.035,t);gain.gain.exponentialRampToValueAtTime(.0001,t+len);osc.connect(gain);gain.connect(fx);osc.onended=()=>gain.disconnect();osc.start();osc.stop(t+len)
}
function tell(s){if(flash>0&&/SHIELD USED|PURSUIT|MISSED/.test(notice)&&!s.includes('PURSUIT'))return;notice=s;flash=1.35}
const visitedRegions=new Set();
let queuedPose='',queuedRush=false;
function resetQueue(){
 queuedPose=queuedMove='';queuedRush=queuedDouble=heldDuringResume=false
}
let shieldBreakAt=-10,queuedMove='',queuedDouble=false,heldDuringResume=false;
function visitRegion(){
 visitedRegions.add(zoneIndex());
 for(const k of ['areas','world','world20','world30'])progress(k,visitedRegions.size)
}
function boostTime56(time){
 return time<1?(Math.ceil(time*10)/10).toFixed(1):String(Math.ceil(time))
}
function giveShield(seconds){
 if(format===4){score+=300;tell('ONE HIT / +300');return}
 powers.shield=Math.max(powers.shield||0,seconds)
}
function start(){
 turnCue57=-1;reactionAt57=-10;resetJourney();stepLane53=jumpLane53=lastStep53=0;lastPose53="";
 visitedRegions.clear();shieldBreakAt=-10;resetQueue();swipes.clear();
 resuming45=0;hint45=null;warned45=null;finalAt43=-10;stats43={turns:0,risks:0,bank:ledger.cash,relics:0};tapTurn=-1;land43=-5;boostFlash='';logged=false;initiate();resetRun();beginTrip();pulses.length=0;reason="";flight=bonusChain=0;slowFactor=1;releaseDuck();duckExit=duckPose=0;toast=[];beat=0;nextNote=0;
 gaps=[];charge=rush=route=clears=smashes=0;
 turns=files=streak=runTime=0;mode='run';dist=pan=bank=lane=pos=air=low=coins=score=chosen=0;level=1;pal=areas[firstArea];items=[];powers={};legLength=turn=220;dir=dice()<.5?-1:1;record=false;
 finishOrder56();visitRegion();startCase();segment();
 if(lesson){beginLesson();return}
 if(practiceBoss>=0)return;
 if(format===INFINITE){flash=0;tone(240,.3,960);return}
 if(format===3){flash=0;return}
 items=items.filter(o=>o.z>84);
 const [side,other]=shuffle([-1,1]),z=pick([33,34,35,36,37,38]);
 const following=items.find(o=>['jump','duck','block','gap'].includes(o.k))?.z??Infinity;
 const second=Math.min(z+pick([28,29,31,33]),following-28);
 const first=pick(['jump','duck','block']),next=pick(['jump','duck','block'].filter(k=>k!==first));
 items.push({k:first,l:0,z},{k:next,l:pick([0,side]),z:second},{k:'file',l:side,z:z+12});
 if(format===5||dice()<.76)items.push(
 {k:pick(format===4?['double','magnet']:['magnet','shield','double']),l:pick([0,other]),z:second+11});
 if(format===4||dice()<.63)items.push({k:'block',l:other,z});
 if(format===4||format!==5&&dice()<.36){
 const row=items.find(o=>o.z===second);
 items.push({k:'block',l:row.l===0?side:0,z:second});
 
 }
 trail(0,10);
 for(let offset of [6,9,15,18])items.push({k:'coin',l:side,z:z+offset});
 patrol53(0);checkRoad(0);tell(format===4&&activeCast()===6?'BIGFOOT +300':format===1?episodes[ledger.chapter]:pal[0]);tone(240,.3,960)
}
function trail(l,z){for(let j=0;j<5;j++)items.push({k:'coin',l,z:z+j*3})}
function pick(a){return a[Math.floor(dice()*a.length)]}
function save(){
 if(mode==='checkpoint')ledger.pendingRun=runRow();
 if(mode!=='over'||dist<1){bankSave();return}
 saveTrip();if(format===5)return;progress('distance',Math.floor(dist));progress('score',score);if(score>best){best=score;record=true;queueSave({ferBest:best})}}
function hit(why){
 streak=combo=0;runHits=dist;vibrate(65);
 if(format===5){grace=1;tell('TRY AGAIN');return}
 if(format===4){mode='over';lostAt=clock;reason=why;busted();save();cue57('fail');return}
 if(powers.shield>0){powers.shield=0;shieldBreakAt=runTime;collectFX('burst');pop('SHIELD / '+why);tell('SHIELD USED');tone(800,.23,120);tone(1230,.11,275);return}
 if(aftermath(why))return;
 if(format===7&&!chase&&why!=='MISSED THE TURN'&&why!=='JUMP THE GAP'){
  seconds=Math.min(77,seconds+4);bonus='HIT   -4 SEC';bonusLife=1.4;
  if(seconds>=77){finishTrip('THE DISC LEFT WITHOUT YOU',false);return}
 }
 if(why!=='MISSED THE TURN'&&why!=='JUMP THE GAP'&&!chase){
 chase=(activeCast()===2?4:7)+.35*(rank()-1);grace=.46;collectFX('burst');tell(ledger.tips!==false&&!ledger.chaseTip?'NEXT HIT ENDS RUN':'MIB IN PURSUIT');ledger.chaseTip=true;tone(250,.3,82);return
 }
 mode='over';lostAt=clock;reason=why;busted();save();cue57("fail")
}
function pause(){
 resetQueue();
 releaseDuck();swipes.clear();padKeys.clear();resuming45=0;
 if(mode==='run'){mode='paused';save()}
 else if(mode==='paused'){mode='run';resuming45=3;tone(440)}
}
function action(k){
 if(deckAction(k))return;
 if(mode==='run'&&clock-lastRetry<.18&&k==='go')return;
 if(resuming45&&k!=='pause'){
 if(resuming45<=.25&&['left','right','up','go','down','rush'].includes(k)){
 if(k==='rush')queuedRush=true;
 else if(k==='left'||k==='right'){
 const across=k==='left'&&lane===1||k==='right'&&lane===-1;
 queuedDouble=across&&turn-dist>32&&queuedMove===k;
 queuedMove=k
 }else queuedPose=k==='go'?'up':k
 }
 return
 }
 if(mode==='help'){
 if(k==='tips'){ledger.tips=ledger.tips===false;ledger.seenTips=[];bankSave();return}
 if(['home','pause','back','go'].includes(k)){
 mode=helpFrom45;
 if(k==='go')action('go');
 }
 return
 }
 if(k==='tapL'||k==='tapR'){tapTurn=turn;k=k==='tapL'?'left':'right'}
 if(mode==='checkpoint'){
 if(k==='go'||k==='pause'){transition43=clock;mode='run';releaseDuck();swipes.clear();advanceRoad(fork())}
 else if(k==='home'){finishTrip('RUN COMPLETE',true)}
 return
 }
 audioOn();
 if(hubAction(k))return;
 if(denAction(k))return;
 if(scoreAction(k))return;
 if(k==='input'){padKeys.clear();swipes.clear();releaseDuck();controls=(controls+1)%3;syncTilt();neutral=rawTilt;queueSave({ferInput:controls});return}
 if(k==='zero'){centerTilt();return}
 if(chooseArea(k)||panels(k))return;
 if(k==='graphics'){if(saveIssue&&!retrySave()){expandSaveWarning();return}location.hash=vista?'pixel':'3d';location.reload();return}
 if(k==='gear'){viewSuit=suit;mode='gear';return}
 if(mode==='gear'){
 if(k==='prev'||k==='left')viewSuit=mod(viewSuit-1,suits.length);
 if(k==='next'||k==='right')viewSuit=mod(viewSuit+1,suits.length);
 if((k==='equip'||k==='go')&&suits[viewSuit][1]<=best){
 suit=viewSuit;wear(suit);queueSave({ferSuit:suit});tone(520,.2,990);mode='home'
 }
 if(k==='home'||k==='pause')mode='home';
 return
 }
 if(k==='rush'){if(!powers.jet){if(!rush)smashPoints=0;activate()}return}
 if(k==='sound'){sound=!sound;mixer();queueSave({ferSound:sound?'on':'off'});tone(730);return}
 if(k==='pause'){pause();return}
 if(mode==='paused'&&k==='endRun'){finishTrip(format===5?'PRACTICE COMPLETE':'RUN ENDED',false);return}
 if(k==='home'){mode='home';wallTime=zip=grind=0;boss=ride=news=tech=-1;dist=pan=bank=0;pal=areas[0];return}
 if(k==='help'){helpFrom45=mode;mode='help';return}
 if((mode==='home'||mode==='help')&&k==='go'){format=CAMPAIGN;firstArea=campaignOrder[ledger.openLevel]}
 if(mode!=='run'){
 if(clock-finalAt43<.85)return;
 if(k!=='go'||mode==='over'&&clock-lostAt<(ledger.motionReduced?.08:.25))return;
 if(mode==='paused'){pause();return}
 if(mode==='over')lastRetry=clock;
 if(mode==='over'&&format===CAMPAIGN){
 firstArea=campaignOrder[Math.min(ledger.openLevel,campaignPosition())]
 }
 start();return
 }
 if(powers.jet&&['down','up','go'].includes(k))return;
 if(k==='up'||k==='go'){if(!air&&runTime>=duckExit){releaseDuck();duckPose=duckExit=low=0;air=.80;tone(230,.18,740)}else if(air>.04&&!extraJump&&(hasTech(4)||hasTech(17)||chaos===0)){air=.80-Math.min(.40,air,.80-air);extraJump=true;tone(500,.2,900)}else if(air<.16)buffer=.18}
 else if(k==='down'){slideAt=runTime;buffer=0;crouch()}
 else if(k==='left'||k==='right'){
 let sign=k==='left'?-1:1;
 if(turn-dist<=32){if(chosen!==sign)turnAt=runTime;chosen=sign;tone(fork()||sign===dir?740:110)}
 else if(sign===lane&&canWall()){startWall(sign)}
 else if(Math.abs(lane+sign)<=1){moveAt=runTime;lane+=sign}
 }
}
// Accept takeoff immediately, with a small landing margin. Use the same
// crossing plane for every lane, including mixed laser and hurdle rows.
function clearsJump(){return air>=.72||height()>=18}
function crossedLane(){
 const p=pos+Math.sign(lane-pos)*Math.min(.065,Math.abs(lane-pos));
 return Math.abs(p)<.5?0:Math.sign(p)
}
function height(){return (onRide(4)||news===3||chaos===0?106:78)*4*air/.80*(1-air/.80)}
function campaignPace(at){
 const progress=campaignPosition();
 return 19.05+progress*.37+Math.min(.9,at/5000)
}
function runSpeed(){
 if(format===INFINITE)return infiniteSpeed(dist);
 const hard=format===4,boost=onRide(1)||onRide(9)?3:0;
 if(format===CAMPAIGN)return Math.min(32.5,campaignPace(dist)+boost);
 const ramp=Math.min(2.15,dist*.00072);
 return Math.min(hard?34:32.5,(format===5?17:18.3)+level*.75+(format===5?0:Math.min(2.4,.31*(Math.max(1,shownLevel())-1)))+boost+dist*.001+ramp+(hard?2.4:0))
}
function update(dt){
 if(resuming45)return;
 dt*=resumeScale(dt);if(dt<=0)return;
 liveTick(dt);if(mode!=='run')return;abilities(dt);
 dt*=slowFactor*stageClock()*(format===5?.72:chaos===2?1.15:chaos===3?.72:slowMo>0?.63:1);
 // The escape clock follows the road, including Time Warp and slow motion.
 if(format===7){dt=Math.min(dt,Math.max(0,77-seconds));seconds+=dt}
 let speed=runSpeed(),previous=dist;
 rush=Math.max(0,rush-dt);
 if(rush>0&&rush<.17&&items.some(o=>!o.done&&isObstacle(o)&&o.z-dist<speed*.68))rush=.17;
 gaps=gaps.filter(z=>z>dist-10);
 runTime+=dt;dist+=speed*dt;journeyTick(previous);
 if(format===7)dist=Math.min(1320,dist);
 score+=(Math.floor(dist)-Math.floor(previous))*((powers.double>0?4:2)+rank()-1);
 if(format===7&&dist>=1320){dist=1320;score+=5000;finishTrip('ESCAPED THE DISC',true);return}
 if(format===7&&seconds>=77){finishTrip('THE DISC LEFT WITHOUT YOU',false);return}
 episode(dt,previous);
 while(pulses.length&&runTime-pulses[0].t>.64)pulses.shift();
 remember53();let wasAir=air;air=Math.max(0,air-dt);if(wasAir&&!air)land43=runTime;if(wasAir&&!air&&landingTime>0){score+=175;bonus="SOFT LANDING +175";bonusLife=.8;landingTime=0;tone(740,.13,1100)}advancePose(dt);stepRun(dt);statusTick(dt);flash-=dt;
 pos+=Math.sign(lane-pos)*Math.min(dt*(turns&&dist-turn+legLength<9?3.9:5+4*Math.sin(Math.PI*Math.min(1,Math.abs(lane-pos)))),Math.abs(lane-pos));if(turns&&dist-turn+legLength<arc)pan-=lastDir*speed*dt*6;
 for(let k in powers)powers[k]=Math.max(0,powers[k]-dt/(k==='warp'?slowFactor:1));
 for(let o of items){
 let z=o.z-dist;if(o.bossRow)counter53(o,z,speed);else if(o.kind53)acquire53(o,z,speed);else approach(o,z,speed);
 if(o.k==='coin'&&(powers.magnet>0||chaos===1||zip>0||onRide(3)||onRide(9)||powers.jet&&powers.magnet)&&z<(powers.jet?30:13))o.l+=(pos-o.l)*Math.min(1,dt*16);
 if(z>1.35||o.done)continue;
 if(targetAction(o,z)){if(mode!=='run')return;continue}
 if(o.k==='gadget'){
 if(Math.round(pos)===o.l&&z>=-1.5){o.done=true;takeTech(o)}continue
 }
 if(o.k==='gap'){
 if(z<=.12){
 o.done=true;
 if(!rush&&!powers.jet&&!grace&&!noFall()&&!clearsJump()){hit('JUMP THE GAP');if(mode==='over')return}
 else{if(air>.08&&air<.22)landingTime=.25;evade(o,true);clears++;progress("gaps");tally("gaps");score+=125;tell('GAP +125');tone(750,.14,1150)}
 }
 continue
 }
 if(o.k==='broadcast'){
 if(Math.round(pos)===o.l&&z>=-1.5){
 o.done=true;tally('gates');suspicion(4);score+=500;bonus='GATE +500';bonusLife=1.1;collectFX('triple');tell(reports[zoneIndex()]);tone(450,.4,1320);
 if(chase)chase=Math.min(.05,chase)
 }
 continue
 }
 if(o.k==='signal'){
 if((Math.round(pos)===o.l||hasTech(8))&&z>=-1.5){
 o.done=true;collectFX('signal');bonusChain++;score+=100;progress('signals');
 if(bonusChain===3){score+=1000;giveShield(30);tell(format===4?'DECODED +1300':'DECODED +1000');tone(500,.46,1700)}
 else{tell('SIGNAL '+bonusChain+' / 3');tone(430+bonusChain*220,.25,1300)}
 }
 continue
 }
 let close=o.k==='file'&&hasTech(8)||o.k==='coin'&&(hasTech(2)||onRide(8))||Math.round(pos)===o.l||o.k==='coin'&&Math.abs(pos-o.l)<.5;
 if(o.k==='file'||o.k==='coin'||o.k in powerColors){
 if(close&&z>=-1.5&&(!o.lift||height()>14||rush||powers.jet||powers.magnet>0||noFall())){
 o.done=true;
 collectFX(o.k);
 if(o.k==='file'){
 files++;tally('files');if(has(24))ledger.cash+=5;
 const value=activeCast()===1?500:250;
 score+=value;tell('PAGE '+files+'  +'+value);tone(620,.3,1220)
 }else if(o.k==='coin'){if(powers.jet){score+=50;progress('skycoins')}coins+=route>0?3:1;grantCoin();progress("coins");if(!rush)charge=Math.min(capacity,charge+1);score+=(powers.double>0||chaos===5?50:25)*(route>0?3:1);coinSound57()}
 else pickTech(o.k)
 }
  }else if(z<=.12){
 close=crossedLane()===o.l;
 o.done=true;
 if(close&&!rush&&vehicleHit(o)){if(hasTech(0)){grantCoin();coins+=route>0?3:1}score+=125;collectFX('smash');continue}
 if(powers.jet||grace){o.passing=true;continue}
 evade(o,close);
 if(o.k==='duck'&&!rush&&(!close||low)){
 o.passing=true;
 if(close){tally('slides');duckExit=runTime+2.6/speed;low=Math.max(low,2.6/speed);progress('duck')}
 }
 if(close&&rush){let points=powers.shield||hasTech(4)?250:100;score+=points;smashes++;smashPoints+=points;tone(140,.16,40);
 collectFX('smash')
 }else if(close&&(o.k==='block'||o.k==='duck'&&!low||o.k==='jump'&&!clearsJump())){
 hit(o.kind53?({block:'DODGE ',jump:'JUMP ',duck:'DUCK '})[o.k]+label53(o):({vent:'JUMP THE VENT',frost:'JUMP THE ICE',beam:'DUCK THE BEAM'})[o.terrain]||({eye:'DODGE THE WATCHER',scarab:'DODGE THE SCARAB',serpent:'JUMP THE SERPENT',moth:'DUCK UNDER MOTHMAN',reptile:'DODGE THE REPTILIAN',drone:'DUCK UNDER THE DRONE',agent:'DODGE THE AGENT',globe:'JUMP THE GLOBE',ice:'JUMP THE ICE'})[o.skin]||(impostor52(o)?({jump:'JUMP THE BOT',duck:'DUCK THE BOT',block:'DODGE THE BOT'})[o.k]:o.k==='jump'?'JUMP THE BARRIER':o.k==='duck'?'DUCK UNDER LASERS':'DODGE THE TOWER'));if(mode==='over')return
 }else if(o.skin){
 if(threats[o.skin]){score+=100;progress('contact')}
 if(o.skin==='agent'||o.skin==='drone'){
 progress('patrol');if(o.skin==='agent')progress('agent');score+=75
 }
 if(close&&o.skin==='globe'){score+=75;progress('globe')}
 }
 }
 }
 items=items.filter(o=>(!o.done||o.passing)&&o.z>dist-3);
 if(dist>=turn){
 const boundary=format===CAMPAIGN&&stepNo+1===order.length;
 let junction=fork();route=junction?chosen:0;
 if(format===5&&!junction)chosen=dir;
 if(junction&&chosen)dir=chosen;
 if(chosen!==dir){hit('MISSED THE TURN');if(mode==='over')return}
 else {stats43.turns++;tally('turns');suspicion(3);if(runTime-turnAt<.43)chain('PERFECT TURN',turn);streak++;score+=150*Math.min(5,streak)}
 if(finishSection())return;
 if(boundary){
 reachCheckpoint();
 if(mode==='run'){mode='checkpoint';save()}
 return
 }
 advanceRoad(junction)
 }
}
function advanceRoad(junction){
 oldExit=junction?items.filter(o=>o.corner===turn).map(o=>({...o,l:0})):[];
 lastDir=dir;chosen=lane=0;
 
 legLength=route>0?252:220;turn+=legLength;turns++;dir=fork()?1:pick([-1,1]);
 if(advanceRegion()&&format!==INFINITE){
 transition43=clock;level++;pal=areas[format===1?[8,21,23,29,16][ledger.chapter]:nextStop()];finishOrder56();visitRegion();tell('LV '+shownLevel()+'  '+pal[0]);tone(360,.45,990)
 }else if(streak){tell('TURN +'+150*Math.min(streak,5));tone(550,.23,980)}
 segment();
 if(stepNo&&turns%2&&streak&&boss<0&&!route&&!specialStretch())tell('FIND 3 SIGNALS');
 if(route<0){heat=Math.max(0,heat-20);giveShield(30);collectFX(format===4?'coin':'shield');if(stepNo)tell(format===4?'SAFE / +300':'SAFE / SHIELD')}
 if(!route&&specialStretch())tell(scenes53[zoneIndex()].prop+' RUN');
 if(route>0){stats43.risks++;suspicion(15);progress('risk');if(stepNo)tell('RISK / 3X COINS')}
}
function pauseActions(y){
 button('HELP',X-68,y+222,52,21,'help');
 if([8,9].includes(format))button('RESTART',X-6,y+222,62,21,'restart');
 button(format===5?'FINISH':'END RUN',X+62,y+222,62,21,'endRun')
}
function button(s,x,y,w,h,k,n=1,bright=false){
 box(x-w/2-2,y-2,w+4,h+6,ink);box(x-w/2,y,w,h,bright?'#f58223':'#43366d');box(x-w/2,y,w,h-3,bright?gold:'#221b47');box(x-w/2,y,w,2,bright?'#fff5aa':'#7764a0');
 if(k==='pause')glyph51(k,x,y+h/2-1,13,white);
 else if(symbols51[k]&&s&&w>=60&&h>=28){
 glyph51(k,x-w/2+10,y+h/2-1,12,bright?ink:ice);
 g.save();text45(s,x+7,y+h/2-1,10,bright?ink:white,w-23);g.restore()
 }else label(s,x,y+(h-5*n)/2-1,n,bright?ink:white);buttons.push({x:x-w/2-2,y:y-2,w:w+4,h:h+6,k})
}
function hud(){
 box(6,6,84,27,ink);label(format===INFINITE?'DISTANCE':'SCORE',12,10,1,ice,-1);label(format===INFINITE?Math.floor(dist)+'M':String(score).padStart(6,'0'),12,19,score>=1000000?1:2,white,-1);
 box(W-91,6,53,27,ink);label('COINS',W-65,10,1,gold);label(coins,W-65,19,2,gold);
 button('II',W-19,8,22,22,'pause');
 label((format===INFINITE?'INF ': 'LV '+shownLevel()+'  ')+pal[0],10,38,1,white,-1);
 label(format===INFINITE?score+' PTS':Math.floor(dist)+'M',W-10,38,1,white,1);
 if(W>=320||!modeStatus())rimMap();
 else{box(X-43,54,86,18,ink);g.save();text45(modeStatus(),X,63,9,gold,81);g.restore()}
 if(W>=320){label('PAGES '+files,X-39,18,1,gold,1);label('X'+Math.min(streak+1,5)+' TURN',X+39,18,1,ice,-1)}
 else {label('PAGES '+files,W-10,51,1,gold,1);label('X'+Math.min(streak+1,5)+' TURN',W-10,62,1,ice,1)}
 let y=49;for(let k in powers)if(powers[k]>0){box(7,y-3,54,10,ink);label(k+' '+boostTime56(powers[k]),10,y,1,powers[k]<2?gold:powerColors[k],-1);y+=11}
 if(route&&turn-dist>32)label(route<0?'SAFE':'3X COINS',W-10,W<320?74:51,1,route<0?ice:gold,1);
 if(boss<0&&turns%2&&turn-dist>32){let row=W>=320?40:86;if(W<320&&H<430)row=75;box(X-23,row-1,46,10,ink);label('SIG '+bonusChain+'/3',X,row+2,1,'#aaff69')}
 if(format===7&&turn>=1320&&1320-dist<40){label('FINISH '+Math.ceil(1320-dist)+'M',X,Y-40,2,gold)}else if(turn-dist<=32){
 if(fork()){forkSign();return}
 let right=dir===1,c=chosen===dir?ice:chosen?pink:gold;
 box(X-68,Y-49,136,26,ink);label(chosen===dir?(dir<0?'LEFT SET':'RIGHT SET'):right?'TURN RIGHT >':'< TURN LEFT',X,Y-42,2,c);
 box(X-64,Y-28,128*(turn-dist)/32,2,c)
 }else if(bossFocus56())return;
 else if(powers.jet){box(X-60,Y-48,120,15,ink);label('JET / +50 PER COIN',X,Y-43,1,gold)}
 else if(rush){box(X-46,Y-48,92,15,ink);label(smashes?'SMASH +'+smashPoints:'FOIL RUSH',X,Y-43,1,gold)}
 else if(items.some(o=>o.k==='gap'&&o.z-dist<runSpeed()*.64)){
 box(X-55,Y-50,110,24,ink);label('JUMP GAP',X,Y-44,2,gold)
 }else if(items.some(o=>!o.done&&['block','duck','jump'].includes(o.k)&&o.l===lane&&o.z-dist<runSpeed()*.68)){
 let o=items.find(o=>!o.done&&['block','duck','jump'].includes(o.k)&&o.l===lane);
 let safe=o.k==='duck'&&clearsGate(o.z-dist),c=o.k==='block'?pink:safe?ice:gold;
 const cue=rowCue(o);
 if(cue){
 box(X-74,Y-57,148,31,ink);label(cue[0],X,Y-51,2,gold);
 const exit=onlyExit(o);
 if(exit!==null)label(exit>lane?'>':'<',X+(exit>lane?58:-58),Y-51,2,ice);label(cue[1],X,Y-35,1,ice);return
 }
 if(o.kind53){
 const caption=label53(o);
 box(X-62,Y-61,124,12,ink);label(caption,X,Y-57,1,white)
 }else if(o.skin){
 box(X-44,Y-61,88,12,ink);
 label(({...threats,agent:'MEN IN BLACK',drone:'SPY DRONE',globe:'ROLLING GLOBE',ice:'ICE WALL'})[o.skin],X,Y-57,1,white)
 }
 box(X-44,Y-50,88,24,ink);label(o.k==='block'?'DODGE':safe?'LOW':o.k,X,Y-45,2,c);
 box(X-40,Y-31,Math.max(1,80*(o.z-dist)/(runSpeed()*.68)),2,c)
 }else if(flash>0){box(X-64,Y-47,128,19,ink);label(notice,X,Y-40,1,ice)}
}
function shieldBurst(){
 const age=(runTime-shieldBreakAt)/.38;
 if(age<0||age>=1||ledger.motionReduced)return;
 const x=vista?(1+vista.screenHero.x)*X:X+pos*70;
 const y=vista?(1-vista.screenHero.y)*H/2:F-35-height();
 g.save();g.globalAlpha=1-age;g.strokeStyle=ice;g.lineWidth=2;
 for(let j=0;j<9;j++){
 g.beginPath();g.arc(x,y,32+age*31,j*.698+age*.2,j*.698+.46);g.stroke()
 }
 g.restore()
}
function world(home){
 if(vista){
 vista.render(home);g.clearRect(0,0,W,H);
 if(!home){
 if(rush)rushFX();
 atmosphere51();climate();shieldBurst();paintPulses((1+vista.screenHero.x)*X,(1-vista.screenHero.y)*H*.5)
  }
 return
 }
 if(home){planet();pixelTitle52();return}
 F=Math.round(Math.min(H*.81,H-(W<370?(controls?(H<410?125:146):105):82)));
 camera();scenery();pixelHorizon();pixelArrival();road();eventPixels();pixelBoss();
 if(splitView&&bend>=0)for(let o of oldExit)thing(o,o.z-dist,-1);
 for(let i=items.length-1;i>=0;i--){
 let o=items[i];if(o.passing&&o.k==='duck')continue;thing(o,o.z-dist);if(splitView&&o.corner===turn)thing(o,o.z-dist,-1)
 }
 let x=X+pos*70,y=F-90*airborne();
 if(enhanced51()&&!gaps.some(d=>Math.abs(d-dist)<2)){
 oval(x+7+height()*.1,F+4,19,4,'#09071d66');
 for(const s of [-1,1])oval(x+s*8,F+Math.sin(dist*.7)*s*3,8,2,'#09071d99')
 }
 oval(x,F,23,5,'#10092199');if(flight)for(let t of [-1,1])box(x+t*13,y-10,5,20+Math.sin(runTime*33)*6,gold);
 for(let i=0;i<6;i++){
 let q=mod(runTime*3+i/6,1);
 box(x+(i%2?1:-1)*(9+q*12),y+q*19,3-q*2,3-q*2,'#c8b9ff99')
 }
 if(rush){rushFX();for(let j=1;j<=3;j++){g.globalAlpha=.29/j;runner(x-pos*j*4,y-height()+j*8,2,duckPose,air>0,dist*.7-j);g.globalAlpha=1}}
 if(powers.shield>0){g.strokeStyle=ice;g.lineWidth=2;g.beginPath();g.arc(x,y-34-height(),41,0,Math.PI*2);g.stroke()}
 pixelRide(x,y-height());
 if(hasTech(2))for(let i of [-1,0,1])if(Math.abs(i-pos)>.5){g.globalAlpha=.44;runner(X+70*i,y-height(),2,duckPose,air>0,dist*.7);g.globalAlpha=1}
 runner(x,y-height(),2,duckPose,air>0,dist*.7);
 // A cleared gate passes in front of the sliding runner.
 for(const o of items)if(o.passing&&o.k==='duck')thing(o,o.z-dist);
 paintPulses(x,y-height()-34);chasePixels();atmosphere51();climate();shieldBurst()
}

function draw(){
 buttons=[];let home=mode==='home'||mode==='help'||mode==='gear'||(['options','awards'].includes(mode)&&menuFrom==='home');
 if(!vista)box(0,0,W,H,ink);world(home);
 if(mode==='routes'){routePanel();return}
 if(mode==='home'){
 box(8,8,84,17,ink);label('BEST '+String(best).padStart(6,'0'),50,14,1,gold);
 button(vista?'PIXEL MODE':'TRY 3D',W>425?W-118:X+9,W>425?8:5,W>425?78:56,15,'graphics');
 button('OPTIONS',W-37,8,57,18,'options');
 let n=Math.min(6,Math.floor((W-16)/59)),m=Math.min(9,Math.floor((W-16)/35)),y=Math.round(Y*(W<360?.52:.47)-2.5*(n+m));
 logo('FLAT EARTH',y,n,[white,white,'#edffff','#b2f2ff','#63d8ef']);
 logo('RUNNER',y+6*n+4,m,['#fffcaa','#ffdf40','#ffb524','#ff8819','#ff572b']);
 return launchDeck(X,Math.min(W-14,256));
 }else if(mode==='run'){
 wingOverlay();hud();meter();if(toast.length&&!busyRoad()){g.save();if(controls&&W<370)g.translate(0,-43);box(X-77,H-64,154,18,ink);cup(X-66,H-55,true);label(toast[0],X+8,H-58,1,gold);g.restore()}if(controls){box(0,H-4,W*regionProgress(),4,ice);return}box(0,H-16,W,16,ink);box(0,H-19,W*regionProgress(),3,ice);label((window.Archive||navigator.maxTouchPoints||window.matchMedia('(pointer:coarse)').matches)?'SWIPE TO MOVE / JUMP / DUCK':W>340?'A D  MOVE    SPACE  JUMP    S  DUCK    C  VIEW    P  PAUSE':'ARROWS  MOVE / JUMP / DUCK',X,H-11,1,'#ccbee7')
 }else{
 let y=H/2-124;
 if(mode==='gear'&&vista){wardrobe(y);return}
 box(0,0,W,H,'#080521aa');
 box(X-103,y,206,248,ice);box(X-101,y+2,202,244,ink);
 if(mode==='options'){options(y);return}
 if(mode==='awards'){awards(y);return}
 if(mode==='gear'){wardrobe(y);return}
 if(mode==='help'){
 label('HOW TO PLAY',X,y+17,2,gold);
 ['SWIPE OR USE BUTTONS','LEFT + RIGHT   CHANGE LANE','SWIPE UP  JUMP GLOBES + ICE','SWIPE DOWN  DUCK GATES + DRONES','DODGE AGENTS + TOWERS','AT A TURN FOLLOW THE ARROW','FORK  LEFT SHIELD / RIGHT 3X','SHIELD    MAGNET    2X SCORE','ROCKET   JETPACK','HOURGLASS   TIME WARP','20 COINS   TAP RUSH'].forEach((s,i)=>label(s,X,y+43+i*13,1,i===5||i===6?gold:i===7||i===8?ice:white));
 }else{
 label(mode==='paused'?'PAUSED':cleared?'VICTORY':record?'NEW BEST':'RUN OVER',X,y+20,3,gold);
 label(mode==='paused'?pauseDetail():reason,X,y+53,1,ice);
 label('COINS '+coins+'   CARDS '+spoils+'   BOSS '+bossWins,X,y+66,1,white);label('SCORE',X,y+78,1);label(score,X,y+92,3);
 label(bestLabel45()+'  CHAIN X'+peak,X,y+120,1,gold);label('LV '+shownLevel()+'  '+Math.floor(dist)+'M  PAGES '+files,X,y+139);
 button('OPTIONS',X-43,y+155,76,20,'options');button('SCORES',X+43,y+155,76,20,'board')
 }
 button(mode==='help'?'RUN >':mode==='paused'?'RESUME':'RETRY',X,y+187,138,28,'go',2,true);
 if(mode==='paused')pauseActions(y);else button('MENU',X,y+222,70,16,'home')
 }
}
const keys={KeyC:'camera',ShiftLeft:'rush',ShiftRight:'rush',KeyR:'rush',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',Space:'go',Enter:'go',KeyP:'pause',Escape:'pause',KeyM:'sound'};
onkeydown=e=>{if(e.target?.closest?.('#save-status'))return;if(menuKey(e))return;let k=keys[e.code];if(k){e.preventDefault();if(!e.repeat){if(k==='down'&&mode==='run'){duckKeys.add(e.code);if(resuming45)heldDuringResume=true}action(k)}}};
onkeyup=e=>duckKeys.delete(e.code);
const swipes=new Map();
canvas.onpointerdown=e=>{
 audioOn();let x=e.clientX*W/innerWidth,y=e.clientY*H/innerHeight;
 let b=buttons.find(b=>x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h);
 if(b){let before=mode,page=deckPage;action(b.k);if(mode!==before||page!==deckPage)buttons=[];return}
 if(mode==='run'&&clock-lastRetry>.18){swipes.set(e.pointerId,[e.clientX,e.clientY]);canvas.setPointerCapture(e.pointerId)}
};
canvas.onpointermove=e=>{
 const touch=swipes.get(e.pointerId);if(!touch)return;
 let dx=e.clientX-touch[0],dy=e.clientY-touch[1];
 if(Math.max(Math.abs(dx),Math.abs(dy))>swipeRange()){if(dy>Math.abs(dx)){duckPointer=e.pointerId;if(resuming45)heldDuringResume=true}action(Math.abs(dx)>Math.abs(dy)?dx>0?'right':'left':dy>0?'down':'up');swipes.delete(e.pointerId)}
};
canvas.onpointerup=e=>{canvas.onpointermove(e);if(duckPointer===e.pointerId)duckPointer=null;if(swipes.delete(e.pointerId))action('up')};
canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(e.pointerId===duckPointer)duckPointer=null;swipes.delete(e.pointerId)};
function interruptPlay(){
 releaseDuck();swipes.clear();padKeys.clear();
 if(mode==='run')pause()
}
onblur=interruptPlay;
let landscape58=innerWidth>innerHeight;
window.addEventListener('resize',()=>{
 const landscape=innerWidth>innerHeight;
 if(landscape===landscape58)return;
 landscape58=landscape;
 if(!window.Archive&&!navigator.maxTouchPoints)return;
 interruptPlay();buttons=[];tiltRotation=-1;sensorTime=-5000;centerTilt()
});
document.onvisibilitychange=()=>{if(document.hidden)onblur();else resumeAudio57();mixer()};
onpagehide=()=>{if(restoring)return;if(mode==='run')save();if(saveIssue)flushSave()};
let last=performance.now(),nextPaint=0,paintInterval=0;
function frame(t){
 const slow=ledger.fps===30||['paused','tune','modes','board','home','options','awards','routes'].includes(mode);
 const interval=1000/(slow?30:60);
 // Schedule against a running deadline so 90 and 144 Hz displays keep the same pace.
 if(paintInterval!==interval||t-nextPaint>=interval||t<last){
  nextPaint=t;paintInterval=interval
 }
 if(t+.5<nextPaint){requestAnimationFrame(frame);return}
 nextPaint+=interval;
 adaptiveDetail(t-last);let dt=Math.max(0,Math.min(.08,(t-last)/1000));last=t;clock+=dt;advanceFilm57(dt);
 if(mode==='run'&&resuming45>0){
 const prev=Math.ceil(resuming45);resuming45=Math.max(0,resuming45-dt);dt=0;
 if(Math.ceil(resuming45)!==prev)tone(resuming45?440:880);
 if(!resuming45){
 const twice=queuedDouble,move=queuedMove,boost=queuedRush;
 const pose=queuedPose||(heldDuringResume&&(duckKeys.size||duckPointer!==null)?'down':'');
 resetQueue();swipes.clear();
 if(move){action(move);if(twice)action(move)}
 if(pose)action(pose);
 if(boost)action('rush');
 assistResume(move||pose)
 }
 }
 while(mode==='run'&&dt>0){let step=Math.min(dt,1/120);update(step);dt-=step}
 soundtrack();draw();updateSaveWarning();requestAnimationFrame(frame)
}
// Wait for the graphics, controls and effect assets to finish loading.
window.addEventListener('DOMContentLoaded',()=>requestAnimationFrame(frame),{once:true})