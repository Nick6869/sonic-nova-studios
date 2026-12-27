'use strict';
// Shared run display. One action prompt, one secondary message, no stacked popups.
function ribbon57(x,y,w,msg,color=white,h=16,size=9){
 panel45(x-w/2,y,w,h,ledger.contrast?'#030716':'#07132ded',5);
 text45(msg,x,y+h/2+.4,size,color,w-7)
}
function routeCue57(y){
 const left=turn-dist,wide=W>=420;
 if(format===7&&1320-dist<40){ribbon57(X,y,133,'FINISH   '+Math.ceil(1320-dist)+' M',gold,23,12);return}
 if(left<=32){
  if(fork()){
   for(const s of [-1,1]){
    const x=X+s*49,c=s<0?ice:gold;
    // Reserve the top half for the heading and give the choice a full touch target.
    panel45(x-47,y,94,33,'#08142e',5);text45((chosen===s?'SET   ':'')+(s<0?'< SAFE':'RISK >'),x,y+10,11,c,88);
    text45(s<0?(format===4?'220 M  +300':'220 M  SHIELD'):'252 M  3x COINS',x,y+23,8,white,88);
    if(chosen===s)box(x-44,y+30,88,2,c);
    buttons.push({x:x-47,y,w:94,h:34,k:s<0?'tapL':'tapR'})
   }
  }else{
   const word=dir<0?'LEFT':'RIGHT',c=chosen===dir?ice:chosen?pink:gold;
   ribbon57(X,y,166,chosen===dir?word+' SET':(dir<0?'<  ':'')+'TURN '+word+(dir>0?'  >':''),c,27,14);
   box(X-78,y+24,156*left/32,2,c)
  }
  return
 }
 if(lesson&&dist<188){lessonHint();return}
 if(bossFocus56()){bossCue56(y);return}
 const o=hazard45(),eta=o?(o.z-dist)/runSpeed():Infinity;
 if(o&&eta<.76&&!rush&&!powers.jet){
  const cue=o.k==='gap'?null:rowCue(o);
  const lowEnough=o.k==='duck'&&clearsGate(o.z-dist);
  const first=cue?cue[0]:o.k==='gap'?'JUMP GAP':o.k==='duck'?lowEnough?'STAY LOW':'DUCK':o.k==='jump'?'JUMP':'DODGE';
  const second=cue?cue[1]:o.kind53?label53(o):'';
  const color=lowEnough?ice:o.k==='block'&&!cue?pink:gold;
  const w=second?170:120;
  panel45(X-w/2,y,w,26,'#06102bf7',5);
  text45(first,second?X-34:X,y+12,13,color,second?92:112);
  if(second)text45(second,X+48,y+12,9,white,63);
  box(X-w/2+5,y+23,(w-10)*Math.max(0,eta/.76),2,color);
  return
 }
 if(left>32&&left<56&&!(format===7&&turn>=1320)&&!items.some(o=>isObstacle(o)&&!o.done&&o.z>dist)){
  ribbon57(X,y,176,fork()?'FORK AHEAD   /   WAIT':'LANES   /   '+(dir<0?'LEFT':'RIGHT')+' TURN IN '+Math.ceil(left-32)+' M',ice,18);
  return
 }
 if(busyRoad()||eta<1.2)return;
 let msg=toast.length?toast[0]:format===INFINITE&&runTime-recordAt<2?'NEW DISTANCE BEST':
   bonusLife>0?bonus:flash>0?notice:hint45&&hint45.end>runTime&&ledger.tips!==false?hint45.msg:
   quip>0&&ledger.talk&&banter?banter:'';
 if(stagePos()<18&&stepNo===0&&(format!==INFINITE||!turns))msg=regions51[zoneIndex()][1];
 else if(!msg&&ledger.talk&&localScene57(zoneIndex(),site57())&&Math.abs(site57()*2-stagePos()-19)<14){
   const [brand,line]=lots57[zoneIndex()];
   msg=zoneIndex()===15?'Round Earth Memberships / Cancel Anytime':brand+'  /  '+line
 }
 if(msg)ribbon57(X,y,Math.min(W-18,Math.max(106,msg.length*5.5+20)),msg,toast.length?gold:white,18)
}
function display57(){
 const narrow=W<510,pad=controls?[27,34,41][ledger.pad]+7:0;
 const w=Math.min(W-44,300),unit=w/6;
 panel45(6,6,w,32,'#07112af7',7);
 const stat=(name,n,x,span,c)=>{
  text45(name,x,14,7.7,c,span-3);text45(String(n),x,28,12,white,span-5)
 };
 stat('METRES',Math.floor(dist),6+unit,2*unit,ice);
 stat('SCORE',score,6+unit*3,2*unit,ice);
 stat('COINS',coins,6+unit*4.5,unit,gold);
 stat('PAGES',files,6+unit*5.5,unit,'#e7bcff');
 button('II',W-20,6,29,32,'pause');
 const clockMsg=format===7?Math.ceil(77-seconds)+' S  /  '+Math.ceil(1320-dist)+' M':
  format===3?'BOSS '+Math.min(10,bossWins+(win?0:1))+'/10':modeStatus();
 const where=(format===INFINITE?'INF':'L'+shownLevel())+'  '+pal[0];
 const tag=clockMsg||(route>0?'3x COINS':route<0?'SAFE':turns%2&&boss<0?'SIGNAL '+bonusChain+'/3':'');
 const bar=Math.min(W-12,300);
 ribbon57(6+bar/2,41,bar,where+(tag?'     /     '+tag:''),format===4?pink:ice,15,8.6);
 const active=Object.keys(boosts).filter(k=>powers[k]>0);
 const stride=Math.min(43,(W-12)/Math.max(1,active.length));
 active.forEach((k,i)=>{
  const x=6+i*stride,v=powers[k];
  panel45(x,59,stride-2,16,'#07132df4',4);g.drawImage(emblems[k],x+1,60,13,13);
  text45(boostTime56(v),x+(stride+12)/2,67,9,v<2?gold:white,stride-16)
 });
 const alertY=W>810?42:active.length?79:60;
 routeCue57(alertY);
 const y=H-(narrow?pad:0)-31,ready=charge>=capacity&&!rush&&!powers.jet;
 const cx=X-(vista&&narrow?24:0),width=narrow?Math.min(138,W-73):152;
 const meterColor=rush?gold:ready?ice:'#b7cbe8';
 ribbon57(cx,y,width,ready?'TAP TO RUSH':rush?'RUSH   '+boostTime56(rush)+' S':powers.jet?'JETPACK':'FOIL RUSH   '+charge+' / 20',meterColor,23,10);
 box(cx-width/2+6,y+18,width-12,2,'#334467');
 box(cx-width/2+6,y+18,(width-12)*(rush?rush/5:charge/capacity),2,meterColor);
 if(ready)buttons.push({x:cx-width/2,y:y-2,w:width,h:27,k:'rush'});
 if(vista)button(viewNames[viewIndex],narrow?W-29:X+108,y,46,23,'camera');
 const status=chase>0?'MIB   '+Math.ceil(chase)+' S':techLeft>0?techNames[tech]+'  '+boostTime56(techLeft)+' S':
  ride>=0&&stagePos()<182?rides[ride]:spare?'UFO RESCUE':heat>=25?'PARANOIA '+rank():'';
 const chainText=combo>1?'CHAIN x'+combo:streak>1?'TURN x'+Math.min(streak+1,5):'';
 const details=[status,chainText].filter(Boolean).join('   /   ');
 if(details)ribbon57(X,y-19,Math.min(W-20,Math.max(84,details.length*5.4+16)),details,chase?pink:gold);
 if(format!==INFINITE){
  box(0,H-3,W,3,'#283664');box(0,H-3,W*regionProgress(),3,ice);
  for(let t=1;t<order.length;t++)box(W*t/order.length-1,H-3,2,3,white)
 }
 pads()
}
function running57(){
 buttons=[];world(false);
 if(powers.warp>0)warpOverlay();
 boostPulse();eventShow();storyFX();coach45();
 if(turn-dist<=32&&turnCue57!==turn&&!(format===7&&turn>=1320)){
  turnCue57=turn;warningSound('turn',fork()?0:dir)
 }
 if(ledger.crt&&!ledger.motionReduced)for(let y=0;y<H;y+=3)box(0,y,W,1,'#10021c30');
 display57()
}
let turnCue57=-1;

// Retain the game's synthesizer and the user's three volume settings.
let lastCoin57=-1,coinStep57=0,duckUntil57=0,resumePending57=false;
function resumeAudio57(){
 if(!ac||document.hidden||resumePending57||!['suspended','interrupted'].includes(ac.state))return;
 resumePending57=true;
 Promise.resolve(ac.resume()).then(()=>{nextNote=ac.currentTime+.025;mixer()}).catch(()=>{}).finally(()=>resumePending57=false)
}
function coinSound57(){
 if(!ac||!sound||document.hidden||ac.currentTime-lastCoin57<(busyRoad()?.23:.125))return;
 lastCoin57=ac.currentTime;
 const f=[825,1010,930,1140,905][coinStep57++%5];
 soundPulse57(0,f,f*1.13,.074,.028,'sine')
}
function soundPulse57(delay,f,to,len,amp,wave='triangle'){
 if(!ac||!fx||!sound||document.hidden||!fxVol)return;
 const t=ac.currentTime+delay,osc=ac.createOscillator(),env=ac.createGain();
 osc.type=wave;osc.frequency.setValueAtTime(f,t);osc.frequency.exponentialRampToValueAtTime(to,t+len);
 env.gain.setValueAtTime(.0001,t);env.gain.exponentialRampToValueAtTime(amp,t+.008);
 env.gain.exponentialRampToValueAtTime(.0001,t+len);osc.connect(env);env.connect(fx);
 osc.onended=()=>env.disconnect();osc.start(t);osc.stop(t+len+.006)
}
function soften57(seconds){
 if(!bus||!music||!musicVol||document.hidden||!musicScenes.includes(mode))return;
 duckUntil57=Math.max(duckUntil57,ac.currentTime+seconds);
 bus.gain.cancelScheduledValues(ac.currentTime);
 bus.gain.setTargetAtTime(musicVol*.032,ac.currentTime,.026);
 bus.gain.setTargetAtTime(musicVol*.076,duckUntil57,.11)
}
function cue57(effect){
 if(!ac||!sound||!fxVol||document.hidden)return;
 soften57(.5);
 if(effect==='boss'){
  soundPulse57(0,175+boss*9,46,.58,.14);
  soundPulse57(.14,310+boss*26,119,.35,.065,'sawtooth')
 }else if(effect==='clear'||effect==='reveal'){
  soundPulse57(0,132,effect==='clear'?895:470,.64,.16);
  soundPulse57(.18,337,1370,.55,.068,'sine')
 }else if(effect==='fail'){
  soundPulse57(0,228,43,.55,.145);soundPulse57(.064,122,29,.47,.044,'sawtooth')
 }else if(effect==='wake')soundPulse57(0,486,330,.2,.07,'sine');
 else{
  soundPulse57(0,103,35,.43,.16);soundPulse57(.012,785,100,.17,.053,'sawtooth')
 }
}
window.addEventListener('focus',resumeAudio57);
window.addEventListener('pageshow',resumeAudio57);
