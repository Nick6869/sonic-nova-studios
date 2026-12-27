'use strict';
let roomTab=-1,slot=0,radio='';
const roomNames=['RUNNERS','HAT RACK','UPGRADES','MISSIONS','STATS'];
function denAction(k){
 if(k==='den'){roomTab=-1;mode='den';radio='';return true}
 if(mode!=='den')return false;
 if(k==='awards'||k==='board')return false;
 if(k==='home'||k==='pause'){
 if(roomTab>=0)roomTab=-1;else mode='home';
 }else if(k.startsWith('tab')){
 roomTab=Number(k.slice(3));slot=[ledger.cast,ledger.hat,0,0,0][roomTab];radio=''
 }else if(k==='talk'||k==='crt'){ledger[k]=!ledger[k];bankSave()}
 else if(k==='fridge'){
 radio=pick(['ONLY ROUND FOOD. ODD.','THE MILK HAS EYES','BIGFOOT ATE MY LUNCH','THE ICE WALL IS MELTING']);
 tone(260,.25,118)
 }else if(roomTab>=0&&roomTab<=2){
 let page=storePages[roomTab];
 if(['left','right','prev','next'].includes(k))slot=mod(slot+(['prev','left'].includes(k)?-1:1),page.length);
 if(k==='buy'||k==='go'){
 let id=roomTab*10+slot,price=page[slot][1];
 if(!has(id)){
 if(ledger.cash<price){tone(145,.21,76);return true}
 if(price>=500&&!confirm('Spend '+price+' coins on '+page[slot][0]+'?'))return true;
 ledger.cash-=price;ledger.own.push(id);tally('purchases')
 }
 if(roomTab<2)ledger[roomTab?'hat':'cast']=slot;
 bankSave();tone(530,.23,1380)
 }
 }
 return true
}
function basement(){
 buttons=[];let y=Math.round(H/2)-158;
 box(0,0,W,H,'#0b1024');
 for(let j=0;j<H/12;j++)for(let i=-1;i<W/30;i++)box(i*30+j%2*15,j*12,29,11,['#181932','#1c1d39','#20203e'][Math.floor(rand(i+j*91)*3)]);
 box(X-105,y,210,316,'#080a21');box(X-102,y+3,204,310,'#213252');box(X-100,y+5,200,306,'#0d142e');
 // Brass corner plates and enamel header
 for(let side of [-1,1]){
 let x=X+(side<0?-100:88);
 for(let v of [y+5,y+305]){box(x,v,12,6,'#926047');box(x,v,12,2,gold);box(x+5,v+2,2,2,ink)}
 box(X+side*94,y+18,2,26,ice)
 }
 label(roomTab<0?'THE BASEMENT':roomNames[roomTab],X,y+16,2,ice);
 g.drawImage(emblems.coin,X-37,y+33,13,13);label('BANK '+ledger.cash,X+8,y+37,1,gold);
 let btn=(s,k,i)=>button(s,X+(i%2?48:-48),y+134+Math.floor(i/2)*29,90,22,k);
 if(roomTab<0){
 box(X-96,y+53,192,72,'#271935');box(X-96,y+114,192,11,'#965039');
 for(let j=0;j<8;j++){box(X-94+j*24,y+55,2,59,'#3a2149')}
 box(X-84,y+60,58,44,ink);label('TOP 10',X-55,y+66,1,gold);
 for(let i=0;i<3;i++)box(X-76,y+78+i*8,42-i*8,4,i?ice:gold);
 buttons.push({x:X-84,y:y+60,w:58,h:44,k:'board'});
 box(X+55,y+58,30,56,'#a3cfe4');box(X+57,y+59,26,54,white);box(X+55,y+76,30,2,ink);
 box(X+59,y+82,3,13,'#477293');box(X+65,y+64,10,6,pink);
 buttons.push({x:X+55,y:y+58,w:30,h:56,k:'fridge'});
 box(X+18,y+84,26,21,'#466187');box(X+20,y+86,22,15,'#0b2036');
 for(let j=0;j<9;j++)box(X+22+j*2,y+93+4*Math.sin(clock*5+j),2,2,ice);
 box(X+14,y+105,35,3,'#da9159');for(let u of [17,43])box(X+u,y+108,3,8,'#62374a');
 box(X+23,y+109,16,5,ink);box(X+25,y+110,9,1,ice);box(X+35,y+111,2,2,pink);
 for(let j=0;j<5;j++)box(X-95,y+115+j*2,189,1,'#793e37');
 oval(X-5,y+116,25,4,'#472b40');
 box(X+14,y+53,2,12,ink);box(X+7,y+64,16,4,gold);
 poly('#ffce5926',X+7,y+68,X+23,y+68,X+49,y+114,X-19,y+114);
 if(vista){g.save();g.translate(X-5,y+89);g.scale(.65,.65);vista.portrait(0,0);g.restore()}else runner(X-5,y+115,1.42,false,false,clock*2);
 [...roomNames,'TROPHIES','SCORES',ledger.talk?'CHAT ON':'CHAT OFF'].forEach((s,i)=>btn(s,['tab0','tab1','tab2','tab3','tab4','awards','board','talk'][i],i));
 label(radio||'DO NOT OPEN THE FRIDGE',X,y+255,1,gold);
 button('THE LAB',X-48,y+278,85,22,'lab');button('MENU',X+48,y+278,85,22,'home',1,true);return
 }
 if(roomTab<3){
 let page=storePages[roomTab],[name,cost,hint]=page[slot],id=roomTab*10+slot;
 let owned=has(id),equipped=roomTab===2?owned:slot===(roomTab?ledger.hat:ledger.cast);
 let accent=roomTab===0?cast[slot][3]:roomTab===1?gold:ice;
 for(let j=0;j<11;j++)oval(X,y+104,49-3*j,49-3*j,'hsl(222,48%,'+(17+j*2)+'%)');
 for(let j=0;j<16;j++){let a=j*2.4;box(X+Math.cos(a)*44,y+55+mod(j*17-clock*8,88),1,2,accent)}
 oval(X,y+152,43,7,ink);oval(X,y+150,42,6,accent);oval(X,y+149,40,5,'#334476');oval(X,y+148,26,3,ink);
 for(let j=0;j<page.length;j++)box(X+(j-page.length/2)*10+1,y+217,8,3,j===slot?accent:has(roomTab*10+j)?'#688bb1':'#28365a');
 if(roomTab===2)g.drawImage(emblems[['magnet','shield','risk','jet','double'][slot]],X-32,y+73,64,64);
 else{
 let field=roomTab?'hat':'cast',old=ledger[field];ledger[field]=slot;
 try{
 if(vista)vista.portrait(X,y+104);
 else runner(X,y+148,2.12,false,false,clock*2.5)
 }finally{ledger[field]=old}
 }
 button('<',X-72,y+97,34,28,'prev',2);button('>',X+72,y+97,34,28,'next',2);
 label(name,X,y+167,2,gold);label(hint.toUpperCase(),X,y+189,1,white);
 label((slot+1)+' / '+page.length+(owned?'   OWNED':'   COST '+cost),X,y+205,1,ice);
 button(equipped?'ACTIVE':owned?'EQUIP':(cost>ledger.cash?'NEED '+(cost-ledger.cash)+' MORE':'BUY '+cost),X,y+228,150,30,'buy',1,!equipped&&(owned||cost<=ledger.cash))
 }else if(roomTab===3){
 for(let i=0;i<4;i++){
 let [,goal,title,j,pay]=contract(i),v=y+60+i*53;
 label((i===3?'WEEKLY':'DAILY')+'  '+(j.n===goal?'PAID':'+'+pay),X-85,v,1,gold,-1);
 label(title.toUpperCase(),X-85,v+14,1,white,-1);label(j.n+'/'+goal,X+85,v+14,1,ice,1);
 box(X-85,v+28,170,4,'#344374');box(X-85,v+28,170*j.n/goal,4,ice)
 }
 }else{
 ['runs','metres','coins','files','leaps','slides','misses','escapes','bosses','rides','tech','turns','fusions','max'].forEach((k,i)=>{
 let v=y+53+i*15;if(i%2===0)box(X-91,v-3,182,13,'#1d2549');
 label(k==='max'?'MAX PARANOIA':k==='files'?'PAGES':k.toUpperCase(),X-85,v,1,white,-1);label(countStat(k),X+85,v,1,gold,1)
 })
 }
 button('BACK',X,y+278,104,22,'home')
}
function ticker(){
 let c=heat>=75?pink:ice,narrow=W<370;
 let msg=boss>=0&&!win?life+' HIT'+(life===1?'':'S')+' LEFT':ride>=0&&stagePos()<182?rides[ride]:spare?'UFO RESCUE':'PARANOIA';
 if(format===7)msg=Math.ceil(77-seconds)+" SEC LEFT";else if(techLeft>0&&boss<0)msg=techNames[tech]+' '+boostTime56(techLeft)+'S';
 let x=narrow?X-12:W-68,y=narrow?H-(controls?137:94):67;
 if(vista&&narrow){x=tabletHUD()?66:Math.min(X-20,W-114);y=tabletHUD()?77:statusY44()}
 if(vista&&!narrow){x=W-66;y=66}
 if(!vista&&narrow){x=X;y=H-94-(controls?43:0);if(H>=410&&boss>=0||H<410&&controls){x=H<410?W-62:X;y=H<410?118:88}}
 if(vista)flightStrip(x,y,msg,c);else{box(x-58,y,116,14,'#070d29db');if(boss<0||win)label('P'+rank(),x-48,y+4,1,c);label(msg,x+(boss>=0&&!win?15:8),y+4,1,white);
 box(x-58,y+13,116*(boss>=0&&!win?(bossHP-life)/bossHP:heat/100),2,boss>=0?ice:c);
 if(boss>=0&&!win){
 box(x-58,y-8,116,9,ink);
 for(let j=0;j<4;j++)box(x-56+j*28,y-6,26,5,waveColor(j));
 label(format===7?(3-life)+'/3':boss===9?'FINAL':'BOSS',x-39,y+4,1,gold)
 }
 }
 if(!tabletHUD()&&boss<0&&!busyRoad()&&quip>0&&ledger.talk&&turn-dist>32&&flash<=0&&!items.some(o=>!o.done&&(o.k==="gap"||o.l===lane&&["block","duck","jump"].includes(o.k))&&o.z-dist<runSpeed()*.8)){
 let v=Math.round(H*.35);box(X-90,v,180,14,'#0c1136ed');label(banter.toUpperCase(),X,v+4,1,gold)
 }
}
const endings=['THE EDGE WAS REAL','ROUND OBJECT WINS','RECRUITED BY THE MIB'];
function wipeout(u){
 g.save();box(0,0,W,H,'#07091cb0');
 let x=X,y=H*.58;
 if(fallType===0)y+=u*u*H*.56;
 if(fallType===2){poly('#74ffba88',X-15,38,X+15,38,X+60,H*.65,X-60,H*.65);oval(X,39,46,10,ice);oval(X,33,20,12,white);y-=u*u*H*.6}
 if(fallType===3){
 // Settle the impact before the results panel takes over.
 x+=Math.sin(98*u)*13*(1-u)**2;
 g.save();g.translate(X,y-32);
 const travel=1-(1-u)**3;
 for(let j=0;j<24;j++){
 const a=j*2.4,r=19+travel*(42+rand(52+j)*75);
 g.save();g.translate(0,43*u*u);g.rotate(a);
 g.globalAlpha=(1-u)**2;
 box(r,-1,(1-u)*(6+rand(j)*18),j%3?1:2,[gold,white,pink,ice][j%4]);
 g.restore()
 }
 g.restore()
 }
 g.translate(x,y);if(!fallType)g.rotate(u*5);if(fallType===1)g.scale(1+u,1-u*.94);
 if(!vista){if(fallType===3)g.rotate(-.95*u);runner(0,0,3,fallType===1?u:0,true,u*12)}g.restore();
 if(!vista&&fallType!==3)label(ledger.radioOn?['RETURN TO SENDER','FLATTER THAN EVER','INTERNSHIP ACCEPTED'][fallType]:endings[fallType],X,H*.75,W<270?1:2,gold)
}
const fieldDraw=draw;
draw=function(){
 if(hubDraw())return;else if(mode==='den')basement();
 else if(mode==='over'&&!cleared&&!ledger.motionReduced&&clock-lostAt<.66){buttons=[];world(false);wipeout((clock-lostAt)/.66)}
 else if(mode==='over'){buttons=[];world(false);gameOver()}
 else{fieldDraw();if(mode==='run'){boostPulse();ticker();eventShow();storyFX()}}
 if(ledger.crt&&!ledger.motionReduced)for(let y=0;y<H;y+=3)box(0,y,W,1,'#10021c30')
};

function eventShow(){
 if(vista&&ledger.quality>0)return;
 if(news<0||stagePos()<30||stagePos()>167)return;
 let p=(stagePos()-30)/137,t=runTime,u=Math.sin(t*4),x=26+12*Math.sin(p*6),y=H*.38+u*4;
 g.save();g.translate(x,y);g.scale(Math.min(1,p*9,(1-p)*9),Math.min(1,p*9,(1-p)*9));
 if(news===14){
 oval(0,7,18,7,'#537935');
 for(let j=-1;j<=1;j++){oval(j*10,7,5,3,gold);oval(j*10,7,3,2,'#507432')}
 let a=u*10;poly('#7ef9ff88',a,-8,a-5,8,a+5,8);oval(a,-12,5,5,ice);oval(a,-9,10,3,'#9465c9')
 }else if(news===15){
 oval(4,-6,14,14,white);oval(10,-10,4,4,'#788399');oval(2,-5,3,3,'#a4bad5');
 box(-17,0,29,15,ink);box(-14,6,22,2,white);box(-14,10,14,1,white);
 for(let j=0;j<6;j++)box(-17+j*5,-4-j*(1+u),5,4,j%2?ink:white)
 }else if(news===16){
 oval(0,-6,10,11,'#83df77');
 for(let t of [-1,1]){oval(t*4,-8,4,5,gold);oval(t*4,-8,3,4,ink);box(14*t,mod(runTime*16,20)-18,2,2,ice)}
 box(8,-20,2,14,gold);oval(0,3,17,5,'#4288ed');box(-11,2,22,2,ice)
 }else if([1,9,11].includes(news)){
 poly('#62ffd659',-4,-8,4,-8,16,26,-16,26);
 oval(0,-16,9,7,ice);oval(0,-11,17,5,ink);oval(0,-12,16,3,'#697beb');
 for(let j=-2;j<=2;j++)box(j*6-1,-13,3,2,gold);
 g.translate(0,10+Math.sin(t*3)*9);
 if(news===1){
 box(-10,-5,19,11,white);box(-6,-5,6,6,ink);box(6,-9,10,9,white);box(9,-5,8,5,pink);
 for(let j of [-7,4])box(j,5,3,5,ink)
 }else if(news===9){
 for(let j of [-1,1]){oval(j*9,-j*u*6,8,7,'#98fc71');box(j*7-2,-j*u*6,4,3,ink)}
 }else{oval(0,0,10,5,'#85a5d3');oval(8,-5,5,6,ice);box(11,-6,5,3,gold);box(6,-7,3,2,pink);oval(-5,u*5,8,4,ink)}
 }else if(news===0||news===8||news===10){
 oval(0,0,16,16,ink);oval(0,0,14,14,news===10?white:gold);
 box(-11,-4,22,5,ink);box(-5,6,9,2,ink);
 box(-11,18,22,8,white);box(-10,19,20,6,ink);box(-9,20,3,4,pink)
 }else if(news===6){
 oval(0,0,13,7,'#4fd988');box(6,-14,11,16,'#68ef64');box(13,-11,3,3,ink);
 poly('#4fd988',-5,-3,-20,-14,-10,4);box(-6,4,4,9+u*4,'#57e895');box(4,4,4,9-u*4,'#57e895')
 }else if(news===4){
 for(let i=0;i<12;i++)box(-20+i*3,mod(t*47+i*9,55)-26,2,12,ice)
 }else{
 g.rotate(u*.15);box(-16,-13,32,26,ink);box(-14,-11,28,22,news===5?gold:ice);
 label(['','','99?','0 G','','TOP','','MAP','','','','','FIX','???'][news],0,-3,1,ink)
 }
 g.restore()
}
function gameOver(){
 const checkpoint=mode==='checkpoint',won=checkpoint||cleared,title=checkpoint?'LEVEL CLEAR':reason==='RUN ENDED'||reason==='RUN COMPLETE'||reason==='PRACTICE COMPLETE'?'FINISHED':cleared?'VICTORY':'GAME OVER';
 const t=clock-screenAt, y=Math.round((H-320)/2), w=Math.min(W-12,260), left=X-w/2;
 const red=won||reason==='RUN ENDED'?ice:'#ff5574',mist='#afc9ec';
 g.save();
 box(0,0,W,H,'#03091ccd');
 const grad=g.createLinearGradient(0,y,0,y+320);
 grad.addColorStop(0,won?'#10545d':'#451938');grad.addColorStop(.31,'#171c3c');grad.addColorStop(1,'#09142a');
 function panel(x,v,b,h,r,c){
 g.beginPath();g.roundRect(x,y+v,b,h,r);g.fillStyle=c;g.fill()
 }
 function type(s,v,n,c,x=X,max=w-24){
 g.font=(n>22?'italic ':'')+'900 '+n+'px Arial,sans-serif';
 g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.fillText(String(s),x,y+v,max)
 }
 panel(left-1,-1,w+2,322,15,'#734365');
 panel(left,0,w,320,14,grad);
 for(let j=0;j<36;j++)box(left+8+rand(j)*(w-16),y+7+mod(rand(j+51)*69-t*5,69),1,1,'#ffadc466');
 panel(X-31,0,62,2,1,red);
 for(const s of [-1,1]){
 for(let j=0;j<3;j++){
 const x=X+s*(w/2-13-j*5);
 panel(x,12,2,10-j*2,1,j===0?red:'#adc0ee70')
 }
 }
 for(let j=0;j<3;j++)panel(X+(j-1)*(w-18)/3-(w-24)/6,159,(w-30)/3,29,5,'#33457166');
 
 type(format===INFINITE?'INFINITE  /  '+pal[0]:checkpoint?'NEXT   /   '+areas[campaignOrder[campaignPosition()+1]][0]:'LEVEL '+shownLevel()+'   /   '+areas[zoneIndex()][0],19,9,mist);
 type(title,49,28,won?'#04767c':'#aa214a');
 type(title,46,28,white);
 type(checkpoint?'LEVEL '+shownLevel()+' COMPLETE':reason,70,10,won?ice:'#ff94a8');
 panel(left+10,87,w-20,69,9,'#080e26');
 const currentBest=best,next=suits.find(s=>s[1]>currentBest);
 const goal=format===5?1000:next?next[1]:1000,done=format===5||!next?ledger.xp%1000:currentBest;
 type(checkpoint?'AUTO SAVE  /  END RUN TO BANK':!won&&reason!=='RUN ENDED'?lossAdvice():format!==5&&next?next[0]+'  /  '+(goal-done)+' PTS TO UNLOCK':(goal-done)+' XP TO NEXT LEVEL',80,8,white);
 panel(left+14,86,w-28,2,1,'#42547b');panel(left+14,86,(w-28)*done/goal,2,1,gold);
 type(format===INFINITE?(dist>=previousBest+1?'NEW DISTANCE BEST':'DISTANCE'):format===5?'PRACTICE SCORE':checkpoint?'RUN SCORE':record?'NEW HIGH SCORE':'SCORE',100,9,record?gold:ice);
 type(format===INFINITE?Math.floor(dist)+' M':score.toLocaleString('en-US'),122,25,white);
 type('BANK +'+(ledger.cash-stats43.bank)+'   /   BALANCE '+ledger.cash,144,9,gold);
 [[format===INFINITE?'SCORE':'DISTANCE',format===INFINITE?score:Math.floor(dist)+' m',ice],['COINS',coins,gold],['PAGES',files,'#d5abff']].forEach(([key,val,c],i)=>{
 let x=X+(i-1)*(w-18)/3;
 type(key,166,8,mist,x);type(val,179,12,c,x,w/3-9)
 });
 type('BOSSES '+bossWins+'    TURNS '+stats43.turns+'    RISKS '+stats43.risks,197,9,ice);
 type('CHAIN ×'+peak+'    '+(format===INFINITE?'PREV '+previousBest+' M':checkpoint?'SAVED BEST '+best:format===5?bestLabel45():'PREV BEST '+previousBest),210,8,mist);
 button(checkpoint?(exitChoice?'KEEP PLAYING':'CONTINUE'):format===INFINITE?'RETRY HERE':'RETRY',X,y+222,w-28,30,'go',2,true);
 if(format===INFINITE){button('CHANGE LEVEL',X-44,y+266,96,36,'changeLevel');button('HOME',X+54,y+266,82,36,'home');g.restore();return}
 if(checkpoint){button(exitChoice?'SAVE AND EXIT':'END RUN',X,y+269,w-28,26,'home');g.restore();return}
 for(let s of [-1,1])button(s<0?'SCORES':'OPTIONS',X+s*(w-20)/4,y+260,(w-36)/2,21,s<0?'board':'options');
 button('MENU',X,y+289,w-28,21,'home');
 g.restore()
}
