'use strict';
let tabIndex=0,hubNote='',resumeMode='home',selected=0;
const extraMenus=['modes','tune','lab','cards','garage','files','radio'];
const radioNews=['MOON CREW ASKS FOR A RETAKE','CROP CIRCLE FAILS GEOMETRY','OCTOPUS GETS UFO LICENSE','LOCAL MAN FINDS HORIZON','BIRDS LOST WIFI AT NOON','TURTLE REQUESTS A DAY OFF','ICE WALL SPRINGS A LEAK','EARTH WARRANTY EXPIRED','GRAVITY FREE FOR 30 DAYS','FLAT MAP ACCUSED OF BIAS'];
function backup(){
 let data;
 try{
 const snapshot={...saveCache,ferBureau:JSON.stringify(ledger)};
 validateBackup(snapshot);
 data=JSON.stringify({disc:3,save:snapshot});
 if(new TextEncoder().encode(data).length>180000)throw Error()
 }catch{hubNote='EXPORT FAILED';saveFeedback='Export failed. Keep the game open and retry.';return}
 if(window.Archive){if(saveIssue)saveFeedback='Choose a location to save your backup.';Archive.write(data)}
 else{let a=document.createElement('a');a.download='FlatEarthRunner.json';a.href=URL.createObjectURL(new Blob([data],{type:'application/json'}));a.click();hubNote='DOWNLOAD REQUESTED';if(saveIssue)saveFeedback='Download requested. Check the file before closing.';setTimeout(()=>URL.revokeObjectURL(a.href),10000)}
}
function restore(data){
 if(mode!=='tune')return;
 try{
 if(typeof data!=='string'||new TextEncoder().encode(data).length>180000)throw Error();
 const {disc,save:s}=JSON.parse(data);if(disc!==3)throw Error();
 const l=validateBackup(s);
 if(!confirm('Replace current progress with this backup? '+l.album.length+' cards, '+l.cash+' coins.'+(saveIssue?' Unsaved changes will be lost.':'')))return;
 try{replaceVault(s)}catch{hubNote='RESTORE FAILED';return}
 location.reload()
 }catch{hubNote='INVALID BACKUP'}
}
function validateBackup(s){
 if(!isRecord(s)||progressKeys.some(k=>!Object.prototype.hasOwnProperty.call(s,k)))throw Error();
 let l=JSON.parse(s.ferBureau),ev=JSON.parse(s.ferEvidence||'[]'),aw=JSON.parse(s.ferAwards||'{}');
 if(!isRecord(l)||!isRecord(aw)||!validStage(l.openLevel)||l.dailyRuns!==undefined&&!validDailyRuns(l.dailyRuns))throw Error();
 if(l.mix!=null&&!validMix(l.mix,l.openLevel))throw Error();
 if(!validRuns(l.runs))throw Error();
 if(Array.isArray(aw)||!Array.isArray(ev)||ev.length>30||ev.some(v=>v!==null&&(!Number.isInteger(v)||v<0||v>3))||!aw||typeof aw!=='object'||!Object.values(aw).every(Number.isFinite))throw Error();
 for(let [k,max] of Object.entries({hat:9,cast:9,chapter:4,quality:3,pad:2,tilt:3,lab:5,garage:5,cash:1e12,xp:1e12,pet:4,stars:1e6}))if(!Number.isInteger(l[k])||l[k]<0||l[k]>max)throw Error();
 for(let [k,max] of Object.entries({own:24,album:99,ridesSeen:9}))if(!Array.isArray(l[k])||l[k].some(i=>!Number.isInteger(i)||i<0||i>max))throw Error();
 for(let k of ['jobs','records','highs','stats'])if(!l[k]||typeof l[k]!=='object'||Array.isArray(l[k]))throw Error();
 if(![30,60].includes(l.fps)||!Number.isInteger(+s.ferSuit)||+s.ferSuit<0||+s.ferSuit>=suits.length||!Number.isFinite(+s.ferBest)||!Number.isFinite(+s.ferChain))throw Error();
 if(!l.own.includes(0)||!l.own.includes(10)||new Set(l.album).size!==l.album.length||Object.values(l.jobs).some(x=>!x||!Number.isInteger(x.n)||!Number.isInteger(x.id)))throw Error();
 validateProgress(l,s,aw);validateJourney(l);
 return l
}
function validateProgress(l,s,aw){
 const count=v=>Number.isSafeInteger(v)&&v>=0;
 for(const [k,v] of Object.entries(l.jobs)){
 if(!['w','d0','d1','d2'].includes(k)||!count(v.id)||!count(v.n))throw Error();
 const choices=k==='w'?weeklies:jobs;
 const index=(v.id+(k==='w'?0:Number(k[1])*3))%choices.length;
 if(v.n>choices[index][1])throw Error()
 }
 for(const map of [l.stats,l.records,l.highs,aw])if(!Object.values(map).every(count))throw Error();
 for(const k of Object.keys(l.records))if(!validStage(+k))throw Error();
 for(const k of ['login','swipe','warning'])if(l[k]!=null&&!count(l[k]))throw Error();
 if(l.swipe>2||l.warning>10||Object.prototype.hasOwnProperty.call(l,'__proto__'))throw Error();
 for(const k of ['motionReduced','radioOn','vibe','crt','swap','talk','tips','discComplete'])
 if(l[k]!=null&&typeof l[k]!=='boolean')throw Error();
 if(l.halo57!=null&&typeof l.halo57!=='boolean')throw Error();
 if(l.final57!=null&&(!Array.isArray(l.final57)||l.final57.length!==7||!l.final57.every(count)))throw Error();
 if(l.seenTips!=null&&(!Array.isArray(l.seenTips)||l.seenTips.some(x=>typeof x!=='string')))throw Error();
 if(!l.own.includes(l.cast)||!l.own.includes(l.hat+10))throw Error();
 for(const k of vaultKeys)if(s[k]!=null&&typeof s[k]!=='string')throw Error();
 for(const k of ['ferBest','ferChain','ferSuit','ferCamera','ferInput','ferMusicLevel','ferFxLevel']){
 if(s[k]==null)continue;
 const max=({ferCamera:3,ferInput:2,ferMusicLevel:10,ferFxLevel:10,ferSuit:suits.length-1})[k]??Number.MAX_SAFE_INTEGER;
 if(!/^\d+$/.test(s[k])||!count(+s[k])||+s[k]>max)throw Error()
 }
 for(const k of ['ferMusic','ferSound'])if(s[k]!=null&&!['on','off'].includes(s[k]))throw Error()
}
function readFile(){
 if(window.Archive){Archive.read();return}
 let a=document.createElement('input');a.type='file';a.accept='.json';
 a.onchange=async()=>{let f=a.files[0];try{if(f&&f.size<=180000)restore(await f.text());else hubNote='INVALID BACKUP'}catch{hubNote='READ FAILED'}};a.click()
}
function hubAction(k){
 if(k==='modes'||k==='tune'||k==='lab'||['cards','garage','files','radio'].includes(k)&&mode==='lab'){
 resumeMode=mode;mode=k;tabIndex=k==='cards'&&ledger.album.length?Math.floor(ledger.album[ledger.album.length-1]/10):0;if(k==='cards')cardChoice=(ledger.album[ledger.album.length-1]||0)%10;hubNote='';if(k==='modes')selected=format;return true
 }
 if(!extraMenus.includes(mode))return false;
 if(['home','pause','back'].includes(k)){mode=mode==='lab'?'den':mode==='tune'?'options':mode==='modes'?'home':'lab';return true}
 if(mode==='cards'&&k.startsWith("card")){cardChoice=+k.slice(4);return true}
 if(k==='help'){helpFrom45=mode;mode='help';return true}
 if(mode==='modes'){
 if(k.startsWith('play'))selected=Number(k.slice(4));
 if(k==='left'||k==='right')selected=modeOrder56[mod(modeOrder56.indexOf(selected)+(k==='left'?-1:1),modeOrder56.length)];
 if(k==='go'){lesson=false;practiceBoss=-1;practiceArea=null;if(selected===INFINITE||selected===ENDLESS||selected===CAMPAIGN)openLevels(selected,'modes');else{format=selected;start()}}
 return true
 }
 if(k==='prev'||k==='next'||k==='left'||k==='right'){
 tabIndex=mod(tabIndex+(['prev','left'].includes(k)?-1:1),mode==='cards'?10:mode==='files'?30:10);tone(660);return true
 }
 if(mode==='tune'){
 if(k==='tips'){ledger.tips=ledger.tips===false;ledger.seenTips=[]}
 if(k==='motion')ledger.motionReduced=!ledger.motionReduced;
 if(k==='warning'){ledger.warning=((ledger.warning??8)+2)%12;warningSound('jump')}
 if(k==='swipe'){ledger.swipe=mod((ledger.swipe??1)+1,3)}
 if(['quality','tilt','pad'].includes(k))ledger[k]=(ledger[k]+1)%(k==='pad'?3:4);
 if(['vibe','swap','crt'].includes(k))ledger[k]=!ledger[k];
 if(k==='fps')ledger.fps=ledger.fps===30?60:30;
 if(k==='eco'){ledger.fps=30;ledger.quality=0}
 if(k==='vibe')vibrate(60);
 if(k==='export'){backup();return true}
 if(k==='import'){readFile();return true}
 }
 if(k==='radioOn')ledger.radioOn=!ledger.radioOn;
 if(k==='pet'){ledger.pet=(ledger.pet+1)%5;tone(330,.19,930)}
 if(k==='engine'||k==='science'){
 let name=k==='engine'?'garage':'lab',cost=(ledger[name]+1)*225;
 if(ledger[name]>=5)hubNote='MAX LEVEL';
 else if(ledger.cash<cost)hubNote='NEED '+(cost-ledger.cash)+' MORE';
 else if(cost<500||confirm('Spend '+cost+' coins for the next '+name+' upgrade?')){ledger.cash-=cost;ledger[name]++;hubNote='UPGRADED';tone(500,.26,1240)}
 }
 if(k==='prestige'&&ledger.xp>=30000&&confirm('Spend all XP for a permanent star and 500 coins? Keep levels, gear and cards.')){
 ledger.stars++;ledger.xp=0;ledger.cash+=500
 }
 bankSave();return true
}
function hubDraw(){
 if(!extraMenus.includes(mode))return false;
 buttons=[];let y=Math.floor(H/2)-166;
 box(0,0,W,H,'#070d25');
 for(let i=0;i<110;i++)box(rand(i)*W,mod(rand(827+i)*H+clock*(2+i%5),H),1,1,i%3?'#475187':white);
 box(X-104,y,208,332,'#364b7a');box(X-102,y+2,204,328,'#0b1433');
 for(let i=0;i<6;i++)box(X-100,y+3+i*8,200,8,'#23668a'+(64-i*10).toString(16).padStart(2,'0'));
 box(X-100,y+2,200,2,ice);
 let title={modes:'SELECT MODE',lab:'THE LAB',tune:'DEVICE',garage:'GARAGE',files:'DATABASE',cards:'CARD ALBUM',radio:'PIRATE RADIO'}[mode];
 let txt=(v,t,c=white,n=1)=>label(v,X,y+t,n,c),btn=(s,k,t,x=0,w=174,h=23,lit=false)=>button(s,X+x,y+t,w,h,k,1,lit);
 if(vista){
 for(let side of [-1,1]){
 for(let i=0;i<5;i++)box(X+side*(69+6*i),y+19-i,3,3+i,mode==='lab'?gold:ice);
 for(let j=0;j<18;j++)box(X+side*98,y+51+14*j,2,6,j%3?'#24416b':'#5686aa')
 }
 if(mode==='lab'){
 for(let i=0;i<18;i++){box(X-87+10*i,y+47,1,239,'#102044');box(X-87,y+49+i*13,175,1,'#102044')}
 for(let i=0;i<56;i++)box(X-82+3*i,y+289+Math.sin(i*.46+clock*3)*Math.sin(i*.18)*7,2,2,i<28?ice:gold)
 }
 }
 txt(title,17,ice,2);
 let pair=(s,k,i,lit=false)=>btn(s,k,56+Math.floor(i/2)*36,i%2?48:-48,89,28,lit);
 if(mode==='modes')return modeDeck(y);
 if(mode==='tune')return settingsDeck(y);
 if(mode==='lab'){
 txt('LV '+(1+Math.floor(ledger.xp/1000))+'   BANK '+ledger.cash+'   STARS '+ledger.stars,37,gold);
 [['CARDS '+ledger.album.length,'cards'],['GARAGE','garage'],['COMPUTER','files'],['RADIO','radio'],['CHARGE '+ledger.lab+'/5','science'],['PET '+ledger.pet,'pet']].forEach(([s,k],i)=>pair(s,k,i));
 if(vista&&ledger.pet){
 vista.portrait(X-62,y+184,true);
 const line=(v,t,c)=>{g.save();g.translate(X+31,y+t);g.scale(.87,1);g.font='bold 8.4px Arial';g.fillStyle=c;g.textAlign='center';g.fillText(v,0,0,137);g.restore()};
 line(['','CYAN','PINK','GOLD','GREEN'][ledger.pet]+'  /  '+ledger.pet+' OF 4',167,ice);
 line(ranks[Math.min(6,Math.floor(ledger.xp/5000))],182,white);
 box(X-24,y+188,110,3,'#374975');box(X-24,y+188,110*(ledger.xp%1000)/1000,3,gold);
 line(ledger.lab===5?'FULLY CHARGED':'START +1 RUSH FOR '+(ledger.lab+1)*225,205,gold)
 }else{
 txt(ranks[Math.min(6,Math.floor(ledger.xp/5000))],170,ice);
 box(X-80,y+182,160,4,'#374975');box(X-80,y+182,160*(ledger.xp%1000)/1000,4,gold);
 txt(ledger.lab===5?'FULLY CHARGED':'START +1 RUSH FOR '+(ledger.lab+1)*225,199);
 }
 btn(ledger.xp>=30000?'PRESTIGE +500':'PRESTIGE AT 30000 XP','prestige',221);
 txt(hubNote||ledger.xp+' XP',264,gold)
 }else{
 let i=tabIndex;
 if(mode==='cards'){
 txt(ledger.album.length+' / 100   '+editions[i],37,gold);
 for(let j=0;j<10;j++){
 let x=X-74+j%5*37,v=y+58+Math.floor(j/5)*55,own=ledger.album.includes(i*10+j),c=i>7?gold:i>5?pink:ice;
 box(x-16,v,32,49,own?c:'#3d4b79');box(x-14,v+2,28,45,own?'#282855':ink);
 if(own){cardArt(x,v+20+Math.sin(clock*3+j)*2,j,i);box(x-12,v+mod(clock*20+j*8,36),24,1,'#ffffff70')}
 label(own?i*10+j+1:'?',x,v+37,1,white);
 buttons.push({x:x-16,y:v,w:32,h:49,k:'card'+j})
 }
 let j=cardChoice,own=ledger.album.includes(i*10+j);
 txt(own?artifacts[j]:'CLASSIFIED',181,gold,2);txt(own?lore[j].toUpperCase():ledger.album.length?'TAP ANY OWNED CARD':'BEAT A BOSS FOR A CARD',204);
 txt(i>7?'LEGENDARY':i>5?'RARE':'COMMON',223,ice)
 }else if(mode==='files'){
 txt('DISC NET   /   '+(i+1)+' OF 30',38,gold);
 box(X-88,y+64,176,143,'#1a3750');box(X-83,y+69,166,133,ink);
 i=campaignOrder[i];txt(areas[i][0],85,ice,2);txt('LOCAL RUMOR',111);
 txt(clues[i].toUpperCase(),133,gold);
 txt('BEST '+(ledger.records[i]||0)+' M',162);txt(scenes53[i].hint.toUpperCase(),183,ice);
 txt(bosses[scenes53[i].boss],216,gold);txt(scenes53[i].attack,231,white)
 }else if(mode==='garage'){
 txt('VEHICLE '+(i+1)+' / 10',38,gold);
 g.save();g.translate(X,y+86+Math.sin(clock*2)*2);g.scale(.56,.56);pixelRide(0,0,i);g.restore();txt(rides[i],53,ice,2);txt(ledger.ridesSeen.includes(i)?'DISCOVERED':'UNSEEN',98);
 txt(ridesHint[i].toUpperCase(),118,gold);txt('ALL RIDES +'+(350+ledger.garage*100)+(ledger.garage<5?' > '+(450+ledger.garage*100):''),145);
 btn(ledger.garage===5?'MAX LEVEL':'UPGRADE '+(ledger.garage+1)*225,'engine',166);txt(hubNote||'BANK '+ledger.cash,211,gold)
 }else{
 txt('FM  '+(91+i)+'.7',44,gold);txt(trackTitles[i],66,ice);
 for(let j=0;j<32;j++){let h=9+6*Math.sin(clock*8+j)*Math.sin(j*1.8);box(X-79+j*5,y+110-h,3,h*2,ice)}
 txt(radioNews[i],155);btn(ledger.radioOn?'NEWS ON':'NEWS OFF','radioOn',192)
 }
 btn('<','prev',246,-64,43);txt((i+1)+' / '+(mode==='files'?30:10),254);btn('>','next',246,64,43)
 }
 btn('BACK','home',296);return true
}
let cardChoice=0;

function cardArt(x,y,j,i){
 let c=['#65d0ff','#a38eff','#ff925a',pink,ice,'#acff67','#ef8bff','#b5a0ff',gold,'#fa5544'][i];
 g.save();g.translate(x,y);
 if(j===0){
 box(-7,-10,14,21,white);box(-3,-12,6,2,c);box(-5,-8,10,17,ink);box(-4,-1,8,9,c);
 poly(gold,2,-7,-4,1,0,1,-1,6,5,-2,1,-2)
 }else if(j===1){
 poly(gold,-12,2,5,-10,12,-3,12,7,-12,9);poly('#ff9736',-12,2,12,-3,12,7,-12,9);
 oval(2,-3,2,1,ink);oval(6,2,2,2,'#b74a24');oval(-5,5,2,1,ink)
 }else if(j===2||j===5){
 box(-12,-8,24,17,white);box(-12,-8,24,4,c);box(-10,-3,9,10,ink);
 oval(-6,1,3,4,j===2?'#bc7241':white);box(-7,1,3,1,gold);
 for(let k=0;k<3;k++)box(1,-2+k*3,9-k,1,ink)
 }else if(j===3||j===6){
 box(-10,-11,20,22,j===3?'#2274a5':'#ffcc91');
 for(let k=-8;k<9;k+=4){box(k,-10,1,20,'#ffffff66');box(-9,k,18,1,'#ffffff66')}
 if(j===3){oval(0,1,8,4,white);oval(0,0,7,3,c)}else{poly(ink,0,-11,11,0,11,-11);box(-4,-2,5,6,pink)}
 }else if(j===4){
 box(-8,-11,16,23,white);oval(0,-4,5,5,gold);box(-5,3,10,1,ink);box(-5,6,8,2,c)
 }else if(j===7){
 box(-7,-12,14,24,'#5776a1');box(-5,-10,10,20,ink);oval(0,-6,3,3,pink);
 for(let k=0;k<3;k++)for(let t of [-1,1])box(t*2-1,k*3,2,2,c)
 }else if(j===8){
 for(let k=-1;k<=1;k++)oval(k*6,-4-Math.cos(k*2)*2,5,5,white);
 box(-11,5,22,4,c);box(6,-1,5,7,c);box(-10,-1,20,3,'#65789d')
 }else{
 oval(0,-6,6,6,gold);oval(0,-6,3,3,ink);box(-2,-1,4,13,gold);box(2,5,5,3,gold);box(2,10,6,2,gold)
 }
 box(-12,-13,3,2,c);box(9,12,3,2,c);g.restore()
}

function bossExit43(){return (cleared&&mode==='over'?clock-finalAt43:runTime-bossDownAt)/.82}
let finalAt43=-10,tapTurn=-1,land43=-5,transition43=-10,stats43={turns:0,risks:0,bank:0,relics:0};
function swipeRange(){return [24,16,10][ledger.swipe??1]||16}
let previousScreen='',screenAt=-1;
const drawScene43=draw;
draw=function(){
 if(previousScreen!==mode){previousScreen=mode;screenAt=clock}
 if(mode==='over'&&cleared&&clock-finalAt43<.82){
 buttons=[];world(false)
 }else if(mode==='checkpoint'){
 buttons=[];world(false);gameOver()
 }else if(mode==='help'){buttons=[];world(true);fieldGuide45()}
 else if(mode==='run'&&resuming45>0){buttons=[];world(false);countdown45();pads();button('II',W-22,10,26,27,'pause')}
 else{drawScene43();if(mode==='run'){coach45();modeRibbon()}}
 const fade=mode==='run'?1-smooth((clock-transition43)/.55):1-smooth((clock-screenAt)/.18);
 if (fade>0&&!ledger.motionReduced){g.save();g.globalAlpha=fade*.49;box(0,0,W,H,mode==='run'?ice:ink);g.restore()}
 drawFocus()
}

// Tab keeps the arrow shortcuts available for browsing and steering.
let menuFocus='',focusMode='';
canvas.addEventListener('pointerdown',()=>menuFocus='',true);
function menuKey(e){
 if(mode==='run'||!buttons.length)return false;
 if(e.code==='Tab'){
 const keys=buttons.map(b=>b.k);
 const index=keys.indexOf(menuFocus);
 menuFocus=keys[index<0?(e.shiftKey?keys.length-1:0):mod(index+(e.shiftKey?-1:1),keys.length)];
 focusMode=mode;e.preventDefault();return true
 }
 if(menuFocus&&focusMode===mode&&keys[e.code]==='go'){
 e.preventDefault();
 if(!e.repeat&&buttons.some(b=>b.k===menuFocus))action(menuFocus);
 return true
 }
 if(!e.repeat)menuFocus='';
 return false
}
function drawFocus(){
 if(focusMode!==mode){menuFocus='';return}
 if(!menuFocus)return;
 const b=buttons.find(b=>b.k===menuFocus);
 if(!b){menuFocus='';return}
 g.save();g.strokeStyle=white;g.lineWidth=2;g.strokeRect(b.x,b.y,b.w,b.h);
 g.strokeStyle=ink;g.lineWidth=1;g.strokeRect(b.x+2,b.y+2,b.w-4,b.h-4);g.restore()
}
function modeStatus(){
 let msg='';
 if(format===1&&(!vista||boss<0||win))msg='CH '+(mod(ledger.chapter-(boss>=0&&win?1:0),5)+1)+'/5';
 if(format===3&&!vista)msg='BOSS '+Math.min(10,bossWins+(win?0:1))+'/10';
 if(format===4)msg='ONE HIT';
 if(format===5)msg=lesson?'TRAINING':'PRACTICE';
 if(format===6&&chaos>=0)msg=tricks[chaos]+' '+Math.ceil(changeAt-seconds)+'S';
 if(format===7)msg=Math.max(0,Math.ceil(1320-dist))+'M  '+(dist>=1320*seconds/77?'+':'-')+Math.abs(dist*77/1320-seconds).toFixed(1)+'S';
 return msg
}
function modeRibbon(){
 if(!vista&&W<320)return;
 const msg=modeStatus();
 if(msg){
 const wide=W>=370,w=Math.min(102,Math.max(47,5*msg.length+7));
 const x=wide?W-8-w/2:vista?(W+25)/2:X,y=wide?100:!vista?65:49;
 const maxWidth=wide?w:vista?W-160:Math.min(92,W-138);
 const size=Math.min(w,maxWidth);
 g.save();panel45(x-size/2,y-6,size,12,'#07132cf5',4);
 text45(msg,x,y+.5,8.3,format===4?pink:gold,size-4);g.restore()
 }
}
// Field guide, early warnings and the frozen resume view share the same lane names.
let helpFrom45='home',resuming45=0,hint45=null,warned45=null;
function bestLabel45(){return format===5?'PRACTICE BEST '+(ledger.highs.RELAXED||0):'BEST '+best}
function steering45(){
 return controls===2&&hasTilt()?'Tilt to steer':controls?'Tap left or right':'Swipe or use A / D'
}
function panel45(x,y,w,h,c,r=7){
 g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=c;g.fill()
}
function text45(s,x,y,n,c=white,w=180){
 if(ledger.largePrint&&n<12)n=Math.min(12,n*1.18);
 g.font='bold '+n+'px Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.fillText(s,x,y,w)
}
function fieldGuide45(){
 const wide=W>=492,paused=helpFrom45==='paused';
 const id=paused?format:helpFrom45==='modes'?selected:CAMPAIGN;
 const y=Math.round((H-344)/2),w=wide?Math.min(600,W-20):210;
 const lines=[
 ['STEER',steering45()],['JUMP',controls?'Jump button / Space':'Tap, swipe up or Space'],
 ['DUCK',controls?'Hold Duck or S':'Swipe down or hold S'],
 ['TURN','Follow the arrow before zero'],['FORK',id===4?'Left +300 / Right 3x coins':'Left shield / Right 3x coins'],
 ['SHIELD',id===4?'Worth 300 points':'Absorbs one crash'],['HITS',id===4?'One hit ends Hardcore':id===5?'Practice lets you try again':'Hit while chased ends run'],
 ['SECRET','Pink portal = zipline + loot'],['RUSH','20 coins, tap Rush or press R'],
 ['VIEW',vista?'Camera button or C':'Pixel Mode / fixed camera'],['PAUSE','Tap II or press P / Esc'],['MENUS','Tab to focus, Enter to select']
 ];
 g.save();box(0,0,W,H,'#040a1ad9');
 const bg=g.createLinearGradient(0,y,0,y+340);bg.addColorStop(0,'#193d61');bg.addColorStop(.4,'#101c3c');bg.addColorStop(1,'#090e22');
 panel45(X-w/2,y,w,344,'#5395ab',14);panel45(X-w/2+1,y+1,w-2,342,bg,13);
 text45('FIELD GUIDE',X,y+18,wide?20:15,ice);
 text45(formats[id]+'   /   '+rules[id],X,y+36,wide?12:9,gold,w-16);
 lines.forEach(([key,msg],i)=>{
 const col=wide?w/2-15:194,left=wide?X-w/2+10+Math.floor(i/6)*(col+10):X-97;
 const v=y+(wide?61+i%6*22:51+i*13);
 if(!(i%2))panel45(left,v-(wide?10:6),col,wide?20:12,'#aedbff10',4);
 const tag=wide?61:46;
 text45(key,left+tag/2,v,wide?11:8,ice,tag-5);text45(msg,left+(col+tag)/2,v,wide?12:9,white,col-tag-4)
 });
 const flow=wide?184:205;
 panel45(X-w/2+8,y+flow,w-16,wide?55:43,'#092d45');
 text45('3 CYAN HITS / 4 WAVES',X,y+flow+9,wide?13:10,ice,w-22);
 text45('Line up with the ring and clear the obstacle.',X,y+flow+(wide?26:21),wide?12:8.6,white,w-22);
 text45('Guard = shield    Switch = +300    EMP = clear',X,y+flow+(wide?43:34),wide?12:8.6,gold,w-22);
 text45(id===5?'XP + loot / Practice records only':'Ranked scores and badges count',X,y+(wide?251:258),wide?11:9,gold,w-17);
 const run=paused?'RESUME':helpFrom45==='modes'&&[INFINITE,CAMPAIGN,ENDLESS].includes(id)?'SELECT LEVELS':'RUN '+formats[id];
 if(wide){
 button('TIPS '+(ledger.tips===false?'OFF':'ON'),X-w*.34,y+273,w*.24,43,'tips',2);
 button('BACK',X-w*.075,y+273,w*.23,43,'home',2);
 button(run,X+w*.26,y+273,w*.39,43,'go',2,true)
 }else{
 button('TIPS '+(ledger.tips===false?'OFF':'ON'),X-46,y+270,88,25,'tips');
 button('BACK',X+46,y+270,88,25,'home');
 button(run,X,y+302,182,32,'go',1,true)
 }
 g.restore()
}
function hazard45(){
 let next;
 for(const o of items){
 if(o.done||o.z<dist||o.z-dist>runSpeed()*2.4||next&&o.z>=next.z)continue;
 if(o.k==='gap'||o.l===lane&&['jump','duck','block'].includes(o.k))next=o
 }
 return next
}
function warning45(o){
 if(turn-dist<=32)return fork()?'FORK   /   CHOOSE A ROUTE':dir<0?'TURN LEFT':'TURN RIGHT';
 if(bossFocus56()&&!win){
 const marker=items.find(t=>t.k==='target'&&!t.done);
 if(marker){
 const wave=items.filter(b=>b.bossRow&&b.z===marker.z-2.5&&!b.done);
 if(wave.some(b=>!b.locked))return 'WATCH FOR CYAN';
 const move=wave.find(b=>b.l===marker.l)?.k;
 return ['LEFT','CENTER','RIGHT'][marker.l+1]+' / '+(move?move.toUpperCase():'HOLD')+'   '+Math.ceil(marker.z-dist)+' M'
 }
 }
 if(!o)return 'ROAD CLEAR';
 const target=items.find(t=>t.k==='target'&&!t.done&&t.z===o.z+2.5);
 if(target)return ['LEFT','CENTER','RIGHT'][target.l+1]+'  /  '+(target.move==='block'?'HOLD LINE':target.move.toUpperCase())+'   '+Math.ceil(o.z-dist)+' M';
 const cue=rowCue(o);
 if(onlyExit(o)!==null&&!target)return cue[0]+' LANE   '+Math.ceil(o.z-dist)+' M';
 return (cue?cue.join('  /  '):({jump:'JUMP',gap:'JUMP GAP',block:'CHANGE LANE',duck:'DUCK'})[o.k])+'   '+Math.ceil(o.z-dist)+' M'
}
function countdown45(){
 const n=Math.ceil(resuming45),y=H*.27,o=hazard45(),c=o||turn-dist<=32?gold:ice;
 g.save();box(0,0,W,H,'#02081e45');
 panel45(X-96,y-45,192,99,'#08132af0',14);
 g.strokeStyle='#33436b';g.lineWidth=3;g.beginPath();g.arc(X,y-10,25,0,Math.PI*2);g.stroke();
 g.strokeStyle=c;g.beginPath();g.arc(X,y-10,25,-Math.PI/2,(resuming45-n+1)*Math.PI*2-Math.PI/2);g.stroke();
 text45(n,X,y-9,32,white);text45(warning45(o),X,y+30,12,c,180);
 const target=o&&items.find(t=>t.k==='target'&&!t.done&&t.z===o.z+2.5);
 for(let j=-1;j<=1;j++){
 const blocked=o&&items.some(b=>!b.done&&b.z===o.z&&b.l===j&&b.k==='block');
 const lit=turn-dist<=32?(fork()?j!==0:j===dir):target?target.l===j:!o||o.k==='gap'||(o.k==='block'?!blocked:o.l===j);
 if(blocked)text45('X',X+j*32,y+45,9,pink);
 if(!blocked)panel45(X+j*32-14,y+43,28,4,lit?ice:'#415078',2)
 }
 const queued=[queuedMove+(queuedDouble?' x2':''),queuedPose,queuedRush?'rush':''].filter(Boolean).join(' + ');
 if(queued||heldDuringResume&&(duckKeys.size||duckPointer!==null)||resuming45<=.25){
 panel45(X-76,y+56,152,16,'#08132af0');text45(queued?'QUEUED / '+queued.toUpperCase():heldDuringResume&&(duckKeys.size||duckPointer!==null)?'HOLD DUCK':'INPUT READY',X,y+64,9,ice,146)
 }
 g.restore()
}
function warningSound(kind,side=0){
 if(!ac||document.hidden||ledger.warning===0)return;
 const osc=ac.createOscillator(),env=ac.createGain(),t=ac.currentTime;
 soften57(.29);
 const [from,to,duration]=kind==='turn'?[815,815,.115]:kind==='block'?[1100,800,.125]:kind==='duck'?[675,190,.17]:kind==='gap'?[260,1050,.18]:[335,1090,.145];
  osc.type=kind==='block'?'triangle':'sine';
 osc.frequency.setValueAtTime(from,t);osc.frequency.exponentialRampToValueAtTime(to,t+duration);
 env.gain.setValueAtTime(.007*(ledger.warning??8),t);env.gain.exponentialRampToValueAtTime(.0001,t+duration);
 osc.connect(env);
 if(side&&ac.createStereoPanner){const pan=ac.createStereoPanner();pan.pan.value=side*.8;env.connect(pan);pan.connect(ac.destination)}else env.connect(ac.destination);
 osc.start();osc.stop(t+duration);if(kind==='gap'||kind==='turn'){
 const ping=ac.createOscillator(),vol=ac.createGain();ping.frequency.value=kind==='turn'?815:1280;vol.gain.setValueAtTime(.005*(ledger.warning??8),t+.13);vol.gain.exponentialRampToValueAtTime(.0001,t+.24);ping.connect(vol);vol.connect(ac.destination);ping.start(t+.13);ping.stop(t+.24)
 }
}
function coach45(){
 const o=hazard45();
 if(bossFocus56()){
  const t=items.find(v=>v.k==='target'&&!v.done);
  const target=t&&items.find(v=>v.bossRow&&!v.done&&v.z===t.z-2.5&&v.l===t.l);
  if(t&&t.z!==warned45&&t.z-dist-2.5<runSpeed()*.73){
   warned45=t.z;warningSound(target?.k||'block',Math.sign(t.l-lane))
  }
  return
 }
 if(o&&o.z!==warned45&&o.z-dist<runSpeed()*.82&&!rush&&!powers.jet){
 warned45=o.z;warningSound(o.k,Math.sign((onlyExit(o)??lane)-lane))
 }
 if(lesson||turn-dist<56||ledger.tips===false||boss>=0||!vista&&(boss>=0||turns%2||modeStatus())||W<520&&H<420||W<370&&Object.values(powers).some(v=>v>0))return;
 if(!Array.isArray(ledger.seenTips))ledger.seenTips=[];
 const seen=ledger.seenTips,remaining=turn-dist;
 if(remaining<33||o&&o.z-dist<runSpeed()*.79||rush||powers.jet)return;
 if(!hint45||hint45.end<runTime){
 hint45=null;
 const target=items.find(v=>v.k==='target'&&!v.done&&v.z>dist&&v.z-dist<60);
 const portal=items.find(v=>v.k==='portal'&&!v.done&&v.z>dist+12&&v.z-dist<57);
 function show(key,msg){
 if(seen.includes(key)||hint45)return;
 hint45={msg,end:runTime+2.1};seen.push(key)
 }
 if(target)show('aim','Cyan lane • Clear the obstacle for a hit');
 if(portal)show('portal','Pink portal • Ride a secret zipline');
 if(chase>0)show('chase','Agents close • Avoid another hit');
 if(heat>=25)show('heat','Higher paranoia means longer chases');
 if(runTime<1)show('steer',steering45()+' • Dodge agents');
 if(o&&o.k==='jump')show('jump',controls?'Tap Jump over low hazards':'Tap or swipe up to jump');
 if(o&&o.k==='duck')show('duck',controls?'Hold Duck under high gates':'Swipe down under high gates')
 }
 if(hint45&&hint45.end<=runTime){hint45=null
 }
}
