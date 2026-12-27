'use strict';
let legLength=220,charge=0,rush=0,route=0,gaps=[],clears=0,smashes=0;
const capacity=20;
function fork(){return turns%2===1}
function activate(){
 if(mode!=='run'||charge<capacity||rush>0)return;
 progress('rush');collectFX('rush');charge=0;rush=5;smashes=0;air=low=0;tone(160,.5,1500);tell('FOIL RUSH')
}
function meter(){
 const x=X,y=H-(controls&&W<370?75:32),w=134,ready=charge>=capacity,c=rush?gold:ready?ice:'#73afff';
 box(x-w/2-2,y-10,w+4,21,ink);
 box(x-w/2,y+5,w,4,'#3f3261');box(x-w/2,y+5,w*(rush?rush/5:charge/capacity),4,c);
 label(powers.jet?'JETPACK ACTIVE':rush?'RUSH  '+Math.ceil(rush)+'S':ready?'TAP TO RUSH':'FOIL RUSH  '+charge+'/20',x,y-6,1,c);
 if(ready&&!rush&&!powers.jet)buttons.push({x:x-w/2-3,y:y-14,w:w+6,h:30,k:'rush'})
}
function forkSign(){
 let y=Y-55;
 for(let t of [-1,1]){
 let x=X+t*48,c=t<0?ice:gold;
 box(x-46,y,92,29,ink);box(x-45,y,90,2,c);
 if(t===chosen)box(x-44,y+3,88,24,'#514875');
 buttons.push({x:x-46,y,w:92,h:30,k:t<0?'tapL':'tapR'});
 label(t<0?'< SAFE':'RISK >',x,y+6,2,c);label(t<0?(format===4?'220M +300':'220M SHIELD'):'252M 3X COINS',x,y+20,1,white)
 }
 box(X-94,y+29,188*(turn-dist)/32,2,chosen?ice:gold)
}
function segment(){
 // Region-specific sequences with varied spacing, with a clear window for the next turn.
 let base=turn-legLength,pattern=format===INFINITE?infinitePattern(base):routePattern(),zone=zoneIndex();
 const hard=format===4,pressure=format===CAMPAIGN?campaignPosition()/29:Math.min(1,base/2850),path=shuffle([-1,0,1]);
 const weave=turns&&route===0&&!specialStretch()&&dice()<(hard?.44:.22+.10*pressure);
 const rhythm=pick([-1,1]);
 let broken=turns?pick(zone===5?[1,2,2,3]:[1,2,3]):pick([1,2,2,3]);
 for(let j=0;j<pattern.length;j++){
 let z=base+pattern[j];
 let side=pick([-1,0,1]),empty=pick([-1,0,1].filter(l=>l!==side));
 if(j===broken){
 gaps.push(z);items.push({k:'gap',l:0,z});
 for(let n=-2;n<=2;n++)items.push({k:'coin',l:0,z:z+n*2,lift:48-n*n*7});
 }else if(specialStretch()){
 empty=eventRow53(zone,j,z,rhythm)
 }else if(weave){
 // Weave left to right or cut back through the centre with one safe lane.
 empty=path[j%3];
 const hurdle=pick(['jump','duck']);
 for(const l of [-1,0,1])if(l!==empty)items.push({k:l===side||hard?'block':hurdle,l,z,scripted:true})
 }else if(turns&&format!==5&&j<pattern.length-1&&(route>0||roadTier()>=2)&&dice()<(format===CAMPAIGN?Math.min(.61,(route>0?.28:.055)+pressure*.52):Math.min(.59,(route>0?.33:.13)+roadTier()*.026))){
 // A split hurdle: either vault the low barrier or duck under the beam.
 const beam=pick([-1,0,1].filter(l=>l!==side));
 const frozen=[1,18,25].includes(zone);
 for(const l of [-1,0,1]){
 const k=l===side?'block':l===beam?'duck':'jump';
 items.push({k,l,z,scripted:true,terrain:k==='jump'?(frozen?'frost':'vent'):k==='duck'?'beam':null})
 }
 }else if(route>0){
 let move=pick(['duck','jump']);
 for(let l of [-1,0,1])items.push({k:l===side?'block':move,z,l});
 }else if(turns&&dice()<(hard?.45:format===CAMPAIGN?.18:.29)+.14*pressure){
 let move=pick(['duck','jump']);for(let l of [-1,0,1])items.push({k:move,z,l});
 }else{
 let move=pick(['duck','jump','block',favoured[zone%favoured.length]]);
 items.push({k:move,z,l:side});
 if((hard||turns||j>=2)&&dice()<(hard?.91:.72)+.15*pressure)items.push({k:'block',z,l:-side-empty})
 }
 if(j===0)items.push({k:'file',l:empty,z:z+pick([12,14,16])});
 else if(turns&&j===1&&dice()<(hard?.32:.52)-.13*pressure)items.push({k:pick(hard?['double','magnet']:['double','magnet','shield']),z:z+10,l:empty});
 else if(turns||j!==1)trail(empty,z+8)
 }
 // Optional second page between late rows. Keep it away from signal rings.
 if(turns&&turns%2===0&&dice()<.52){
 const last=pattern.length-1;
 items.push({k:'file',l:pick([-1,1]),z:base+Math.round((pattern[last-1]+pattern[last])/2)})
 }
 patrols();regionalPatrols();
 let broadcastLane=pick([-1,0,1]);
 items=items.filter(o=>o.k!=='coin'||Math.abs(o.z-turn+38)>2||o.l!==broadcastLane);
 items.push({k:'broadcast',l:broadcastLane,z:turn-38});
 bonusChain=0;
 if(turns%2){
 let l=pick([-1,1]);
 let mid=Math.round((pattern[1]+pattern[2])/2),end=Math.round((pattern[pattern.length-2]+pattern[pattern.length-1])/2);
 for(let [z,lane] of [[38,l],[mid,0],[end,-l]]){
 items=items.filter(o=>o.k!=='coin'||o.l!==lane||Math.abs(o.z-base-z)>2.5);
 items.push({k:'signal',z:base+z,l:lane})
 }
 }else{
 let side=pick([-1,1]),z=base+(turns?39:106);
 if(format===5||dice()<.62)items.push({k:'jet',l:side,z},{k:'warp',l:-side,z});
 else items.push({k:pick(['jet','warp']),l:side,z})
 }
 // Schedule the arc with its approach. Mirrored previews are never scored.
 for(let d=10;d<=34;d+=3)items.push({k:'coin',l:0,z:turn+d,corner:turn});
 sideStory(base);prepStage(base);
 // Simplify one flank on protected roads without removing boss targets.
 if(route<0&&boss<0){
 const open=new Map();
 items=items.filter(o=>{
 if(!['block','jump','duck'].includes(o.k)||o.z<base+40)return true;
 if(!open.has(o.z))open.set(o.z,items.filter(b=>b.z===o.z&&['block','jump','duck'].includes(b.k)).length);
 if(open.get(o.z)>=2){open.set(o.z,0);return false}
 return true
 })
 }
 // Place the extra row after scripted rides and bosses, before the bonus gate.
 if(route>0){
 const z=turn-54,open=pick([-1,0,1]),move=pick(['jump','duck']);
 for(const l of [-1,0,1])items.push({k:l===open?move:'block',l,z,scripted:true,
 terrain:l!==open?null:move==='duck'?'beam':[1,18,25].includes(zone)?'frost':'vent'});
 items.push({k:'seal',l:open,z:z+7});
 for(let i=0;i<3;i++)items.push({k:'coin',l:open,z:z-12+3*i})
 }
 if(turns)patrol53(base);
 if(turns||format===INFINITE||boss>=0)checkRoad(base);
 items.sort((a,b)=>a.z-b.z)
}
function breakSign(z){
 for(let t of [-1,1]){
 let [x,y,p]=section(z-2)(t*94);
 g.save();g.translate(x,y);g.scale(p,p);box(-3,-42,6,42,ink);box(-16,-56,32,32,ink);
 poly(gold,-12,-39,0,-52,12,-39,5,-39,5,-30,-5,-30,-5,-39);g.restore()
 }
}
function rushFX(){
 if(ledger.motionReduced)return;
 for(let i=0;i<32;i++){
 let q=mod(runTime*1.8+rand(i),1),x=(i%2?-1:1)*(X*.42+rand(i+70)*X*.63),y=(rand(i+125)-.5)*H;
 poly(i%2?'#fff389ad':'#54efffa3',X+x*q,Y+y*q,X+x*(q+.1),Y+y*(q+.1),X+x*q+2,Y+y*q+1)
 }
}
function skyline(x){
 let y=Y-39;
 if(pal===areas[0]){
 for(let j=-33;j<33;j++){let u=Math.round(Math.sqrt(1089-j*j));if(j<-8||mod(j,6)>1)box(x-u,y+12+j,2*u,1,j<-9?'#fff7ad':gold)}
 }else if(pal===areas[1]){
 for(let i=0;i<W;i+=3){
 let v=14+Math.sin(i*.038+clock*.4)*9+Math.cos(i*.021)*13;
 box(i,Y-60-v,3,v+11,'#6dffca42');box(i,Y-52-v,3,2,'#aeffdf55')
 }
 oval(x,y,19,19,'#efffff');oval(x+7,y-6,17,17,'#59acc6')
 }else if(pal===areas[2]){
 for(let t of [-1,1]){oval(x+t*20,y+t*9,15-t*6,15-t*6,'#ffec99');oval(x+t*20+2,y+t*9+4,12-t*6,11-t*6,'#ffbf64')}
 }else if(pal===areas[3]){
 oval(x,y,32,32,'#8f95fc');oval(x-5,y-5,26,26,'#cfbeff');
 for(let i=0;i<8;i++)oval(x+Math.sin(i*16)*18,y+Math.cos(i*7)*15,3+i%4,2+i%4,'#aba0ea');
 poly('#ff95dc',x-54,y+12,x+47,y-19,x+55,y-17,x-46,y+18)
 }else if(zoneIndex()>4){
 oval(x,y,22,22,zoneIndex()===7?pink:gold);if(zoneIndex()===7)oval(x,y,19,19,ink)
 }else{
 for(let i=0;i<W;i+=28)poly('#71e8a542',i,Y,X+(i-X)*.5,0,X+(i-X)*.5+1,0,i+2,Y);
 for(let i=1;i<=6;i++)box(0,Y-i*i*4,W,1,'#bfff8966');
 oval(x,y,26,26,ice);oval(x,y,23,23,ink);oval(x,y,16,8,white);oval(x+Math.sin(clock)*7,y,6,7,ink)
 }
}
function feature(x,y,p,t,n){
 g.save();g.translate(x,y);let size=p*(.6+.62*rand(n+9));g.scale(size,size);
 if(zoneIndex()>=10){horizonProp57(zoneIndex(),n);g.restore();return}
 if(zoneIndex()>=8){
 let bird=zoneIndex()===8;box(-5,-57,10,57,bird?'#504153':'#8fffd5');oval(0,-58,21,13,bird?'#7d8da0':'#ff56aa');
 if(bird){box(-16,-64,32,10,ink);box(-5,-62,10,6,pink);poly(gold,0,-56,9,-51,0,-48)}
 else for(let i=-1;i<=1;i++)oval(i*12,-59-Math.cos(i)*5,3,3,white);
 g.restore();return
 }
 if(pal!==areas[0]&&rand(n+42)<.48){
 for(let i=-1;i<2;i++){let b=10+rand(i+3*n)*27;poly(ink,i*15-10,0,i*15,-b,i*15+15,0);poly(pal[6],i*15,-b,i*15+15,0,i*15+4,-3)}
 g.restore();return
 }
 if(pal===areas[0]){
 // Satellite dish on a lattice mast
 box(-6,-62,12,62,ink);box(-13,-4,26,4,pal[6]);
 for(let i=0;i<5;i++)box(-4,-12-i*9,8,4,pal[6]);
 poly(ink,-36,-87,29,-55,12,-48,-15,-49,-30,-60);
 poly('#9b79a6',-36,-87,29,-55,5,-54,-20,-63);
 poly('#ffe9d1',-36,-87,29,-55,25,-54,-33,-81);
 poly(ink,-8,-66,9,-92,12,-90,-4,-65);box(8,-94,6,6,pink)
 }else if(pal===areas[1]){
 for(let i=-1;i<=1;i++){
 let a=i*19,b=-85+Math.abs(i)*33;
 poly('#68d6ff',a-15,0,a+4,b,a+16,0);poly('#c9ffff',a-15,0,a+4,b,a-2,-16);poly('#407abd',a+4,b,a+16,0,a+1,0)
 }
 }else if(pal===areas[2]){
 box(-27,-47,54,47,ink);box(-35,-60,70,16,pal[6]);box(-29,-63,58,6,'#ef9556');box(-26,-42,15,42,pal[6]);box(11,-38,5,38,pal[6])
 }else if(pal===areas[3]){
 oval(0,-9,34,32,'#9484d1');oval(-6,-12,26,24,'#b7baf4');box(-35,-16,70,16,ink);
 for(let j=-2;j<=2;j++)box(j*12-4,-12,8,6,ice);
 box(0,-66,2,26,white);box(2,-66,17,9,pink);box(-34,0,68,10,ink)
 }else if(zoneIndex()===5){
 box(-3,-56,6,56,'#a45c34');
 for(let t of [-1,1])poly('#28b776',0,-54,31*t,-63,34*t,-42)
 }else if(zoneIndex()===6){
 for(let i=0;i<6;i++)box(-29+4*i,-8*(i+1),58-8*i,8,i%2?'#bc5c33':'#f79841');
 }else if(zoneIndex()===7){
 poly('#4b1a70',-22,0,5,-88,16,0);poly(pink,1,-8,5,-74,7,-25)
 }else{
 let h=45+rand(n)*75;box(-20,-h,40,h,ink);box(-17,-h+2,5,h-2,pal[6]);
 for(let i=6;i<h-5;i+=10)box(-9,-i,24,3,i%3?ice:gold)
 }
 g.restore()
}
function weather(){
 if(pal===areas[0])return;
 for(let i=0;i<55;i++){
 let x=mod(rand(i+55)*W+dist*(i%4-2),W),y=mod(rand(i)*H+runTime*(18+i%6*9),H);
 if(Math.abs(x-X)<95&&y>Y-60)continue;
 if(pal===areas[1])box(x,y,1+i%2,2,'#ffffffbb');
 if(pal===areas[2])box(x,y,4+i%8,1,'#ffce8077');
 if(pal===areas[3]&&i%7===0)poly('#ffe4fe99',x,y,x+15,y-11,x+2,y);
 if(pal===areas[4])box(x,y,1,6,ice+'66')
 }
}

const suits=[
 ['TRUTH SEEKER',0,'#f24936','#971c37','#f7a732','#995128',ice],
 ['ICE AGENT',1500,'#61e6ff','#1c65cf','#e8ffff','#4863a2',pink],
 ['MARS SCOUT',5000,'#ffb515','#ca481b','#50465e','#25243e',gold],
 ['NIGHT WATCH',12000,'#aa6df7','#59249a','#f856c9','#492d80',ice],
 ['DOME HACKER',25000,'#59f187','#087675','#1d2956','#11192f','#ccff60']
];
let suit=0,viewSuit=0,uniform=0;
try{let n=Number(saveCache.ferSuit??undefined);if(suits[n]&&suits[n][1]<=Number(saveCache.ferBest||0))suit=n}catch{}
function wear(n){
 uniform=n;
 let [name,required,r,d,t,b,i]=suits[n];Object.assign(paint,{r,d,t,g:b,i})
}
wear(suit);
function wardrobe(y){
 let [name,required]=suits[viewSuit],ok=best>=required;
 label('OUTFITS',X,y+13,2,gold);
 label(cast[ledger.cast][0],X,y+30,1,white);
 label(viewSuit?name:'ORIGINAL OUTFIT',X,y+40,1,ice);
 button('<',X-74,y+86,30,28,'prev',2);
 button('>',X+74,y+86,30,28,'next',2);
 if(!vista){oval(X,y+146,30,5,'#373867');
 wear(viewSuit);let old=lean,oldLane=lane,oldPos=pos,oldRush=rush;lean=lane=pos=rush=0;runner(X,y+145,2.6,false,false,clock*8);lean=old;lane=oldLane;pos=oldPos;rush=oldRush;wear(suit);}
 label(ok?(viewSuit===suit?'EQUIPPED':'UNLOCKED'):'SCORE '+required+' TO UNLOCK',X,y+159,1,ok?ice:gold);
 label('BEST '+best,X,y+172,1,white);
 if(ok&&viewSuit!==suit)button('EQUIP',X,y+186,130,27,'equip',2,true);
 button('BACK',X,y+221,70,17,'home')
}
// Resolve the lane first, then the movement required there.
function onlyExit(o){
 if(!o||o.k!=='block')return null;
 const blocked=items.filter(b=>!b.done&&b.z===o.z&&b.k==='block').map(b=>b.l);
 const free=[-1,0,1].filter(l=>!blocked.includes(l));
 return free.length===1?free[0]:null
}
function rowCue(o){
 const row=items.filter(v=>v.z===o.z&&['block','jump','duck'].includes(v.k));
 const target=items.find(v=>v.k==='target'&&!v.done&&v.z===o.z+2.5);
 const viable=row.filter(v=>v.k!=='block');
 const open=onlyExit(o);
 const dest=target?target.l:open!==null?open:o.k==='block'&&row.length===3&&viable.length?viable.reduce((a,b)=>Math.abs(a.l-lane)<Math.abs(b.l-lane)?a:b).l:null;
 if(dest===null)return null;
 const move=row.find(v=>v.l===dest)?.k;
 const laneName=['LEFT','CENTER','RIGHT'][dest+1];
 return [dest===lane?(move?move.toUpperCase():'HOLD LINE'):laneName,
 (target?'CYAN ':'')+(dest===lane?laneName:move?'THEN '+move.toUpperCase():'LANE')];
}
function busyRoad(){
 return turn-dist<=32||boss>=0&&stagePos()<38||items.some(o=>!o.done&&['jump','duck','block','gap'].includes(o.k)&&o.z-dist<runSpeed()*1.12)
}
let boostFlash='',boostAt=0;
function boostPulse(){
 if(ledger.motionReduced)return;
 const age=runTime-boostAt;
 if(!boostFlash||age<0||age>.64)return;
 const u=age/.64,c=powerColors[boostFlash];
 g.save();g.globalAlpha=1-u;
 for(let s of [-1,1]){
 const a=s<0?0:W;
 const light=g.createLinearGradient(a,0,a-s*26,0);
 light.addColorStop(0,c+'ad');light.addColorStop(1,c+'00');
 box(a-(s>0?26:0),0,26,H,light);
 if(boostFlash==='magnet'||boostFlash==='shield'){
 g.strokeStyle=c;g.lineWidth=1.5;g.beginPath();g.arc(X,H*.63,18+(boostFlash==='shield'?u:1-u)*55,0,Math.PI*2);g.stroke()
 }else for(let j=0;j<5;j++){
 const p=mod(j*.2+u,1);
 box(X+s*(X-11-j*3),H*(.25+.47*p),2,boostFlash==='jet'?21:boostFlash==='warp'?11:4,c)
 }
 if(!busyRoad())g.drawImage(emblems[boostFlash],s<0?6:W-28,H*(.64-.16*u),22,22)
 }
 g.restore()
}
