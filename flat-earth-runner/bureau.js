'use strict';
// New areas use the original 10 indices unchanged so existing cases survive.
const destinations=[
 ['ATLANTIS','Dive past the sentries','Trident warranty','REEF CHECK','duck','serpent','#01416b','#28dbdb','#afffff','#0c4771'],
 ['LIZARD DC','Dodge the office suits','Scale polish','AUDIT TIME','block','reptile','#482557','#ef865f','#c2ff7a','#6b3756'],
 ['CHEMTRAIL HQ','Duck the spray drones','Cloud invoice','SPRAY CYCLE','duck','drone','#254988','#74cbff','#ffda52','#385b7b'],
 ['BIGFOOT PARK','Hurdle the decoys','Blurry selfie','TRAIL MIX','jump','globe','#103942','#4bc678','#ffed85','#154545'],
 ['FAKE SUN','Leap the hot cores','Sun power bill','FUSE TEST','jump','globe','#862242','#ff6025','#fff095','#76263c'],
 ['ILLUMINATI','Dodge the eyes','Triangle ruler','EYE EXAM','block','eye','#49215e','#ee9944','#ffdc56','#562f46'],
 ['SIMULATION','Dodge the firewall','Universe backup','PATCH DAY','block','eye','#281654','#2c988e','#49ffd4','#173357'],
 ['ORBITAL TOLLS','Duck the inspectors','Mars parking fine','TOLL DUE','duck','drone','#23316a','#946cff','#ff83df','#322960'],
 ['OUTER LANDS','Vault the ancient ice','Dinosaur lease','ICE BREAK','jump','ice','#055068','#87e9ff','#99fff5','#234975'],
 ['UNDERSIDE','Dodge the repair crew','Gravity switch','NIGHT SHIFT','block','reptile','#10174a','#704eae','#fc8e33','#241844']
];
destinations.push(...[["ABYSS BASE","Dodge the scuba aliens","Deep sea UFO permit","DODGE THE DIVERS","block","reptile","#103051","#16adae","#8fffe9","#15546d"],["MOON SET","DUCK past the patrol","Prop moon","HEADS DOWN","duck","moth","#381759","#e95691","#ffe263","#523662"],["DENVER","JUMP past the patrol","Horse installation","VAULT TEST","jump","globe","#272053","#686bde","#ff715d","#25375e"],["CLOUD FACTORY","DUCK past the patrol","Cloud stapler","HEADS DOWN","duck","drone","#346295","#81d3ff","#fff090","#2c5780"],["PLANET DEPOT","Dodge the patrol","Spare Jupiter","DODGE TEST","block","reptile","#341845","#d84268","#5cfaff","#4a234d"],["ICE GIFT SHOP","JUMP past the patrol","Snow globe receipt","VAULT TEST","jump","ice","#1f478f","#39cfef","#ff809f","#254474"],["THE INTERNET","Dodge the patrol","Free trial","DODGE TEST","block","eye","#160d45","#632fca","#1dffcf","#1e133a"],["BACKROOMS","DUCK past the patrol","Exit sign","HEADS DOWN","duck","moth","#694519","#e8b645","#fff388","#654729"],["GIANT CITY","JUMP past the patrol","Size 400 shoe","VAULT TEST","jump","serpent","#193e56","#4fa585","#ffca68","#29444c"],["REPAIR DEPT","Dodge the patrol","Gravity fuse","DODGE TEST","block","reptile","#522238","#ed6928","#ffee65","#45304b"]]);
const extraSkies=[];
for(let [name,hint,clue,act,move,enemy,deep,sky,neon,road] of destinations){
 areas.push([name,'#040c25',deep,sky,neon,deep,road,'#101232',road,deep,neon]);
 extraSkies.push(['#070d28',deep,sky,neon,road,sky,deep,'#0c1337']);
 fieldNotes.push(hint);clues.push(clue);acts.push(act);reports.push(clue.toUpperCase());favoured.push(move);surfaces.push(road)
}
const bosses=['GENERAL WADDLES','THE DIRECTOR','REGIONAL MANAGER','MOTHERBOARD','ALL SEEING EYE'];
const bossLines=['FISH OR CONSEQUENCES','CUT! HE IS ESCAPING','YOUR LEAVE WAS DENIED','COO. REBOOT. COO.','I SAW THAT'];
bosses.push('BIGFOOT','GIANT GLOBE','THE INTERN','THE MOON','ADMINISTRATOR');
bossLines.push('NO PHOTOS PLEASE','ROUND AND PROUD','SIGN HERE AND HERE','I AM MOSTLY TAPE','PLEASE RESTART EARTH');
const rides=['DISH SURF','GOLF CART','UFO EXPRESS','SHOPPING CART','MOON BOUNCE','EDGE FREEFALL','BIGFOOT RIDE','DOME GLIDE','GRAVITY FLIP','MINE CART'];
const ridesHint=['Jump for air coins','Smash low barriers','Fly through the loot','Vacuum up coins','Long jumps','Catch falling data','Bash through walls','Float over gaps','Collect mirrored coins','Ride the coin rail'];
const cast=[
 ['TRUTH SEEKER',0,'Classic foil and fury','#ff5328'],
 ['PODCASTER',40,'Double page points','#ffa628'],
 ['WHISTLEBLOWER',90,'Shorter pursuits','#5ebfff'],
 ['ASTRONAUT',120,'Bonus airborne coins','#ededff'],
 ['LIZARD INTERN',150,'Slip past agents','#85ee4a'],
 ['ALIEN TOURIST',180,'Longer jetpack','#64ffda'],
 ['BIGFOOT',200,'Free shield at start','#b3683e'],
 ['TIME TRAVELER',230,'Longer time warp','#bc8aff'],
 ['3 PENGUINS',260,'Double ice coins','#42547c'],
 ['GLOBE GUY',300,'Rolling globes miss','#ffd735']
];
const hats=['CLASSIC FOIL','DISH ARRAY','MICROWAVE','TRAFFIC CONE','COLANDER','PAPER BAG','PYRAMID','EYEBALL','GOLD FOIL','MINI EARTH'];
const gearShop=hats.map((s,i)=>[s,i*65,'Wear it on every run',i%2?gold:ice]);
const upgrades=[['STRONG MAGNET',100,'Four extra seconds'],['SUPER SHIELD',180,'Ten extra seconds'],['RUSH CELL',220,'Start with 6 charge'],['JET FUEL',260,'One extra second'],['DATA PLAN',330,'Pages pay 5 coins']];
for(const entry of cast)entry[1]*=3;
for(const entry of upgrades)entry[1]*=3;
const storePages=[cast,gearShop,upgrades];
const jokes=['THE MOON HAS A ZIPPER','BIG GLOBE SENT A BILL','THE WIFI IS FLAT TOO','GRAVITY IS A FREE TRIAL','BIRDS CHARGE BY THE HOUR','I FOUND THE SKY RECEIPT','THAT BIRD HAS USB!','MY COUSIN WAS RIGHT!','I NEED MORE FOIL!','THIS GOES ON MY PODCAST','WHO PAYS FOR ALL THIS ICE?','THE SUN HAS A POWER CORD!','THE MOON IS ON PAYROLL','I CAN SEE MY BASEMENT','DELETE MY SEARCH HISTORY','MY HAT GETS FIVE BARS'];
const incidents=['SUN MALFUNCTION','COW LIFT','SYSTEM UPDATE','LOW GRAVITY','WALL LEAK','CLASSIFIED','DINO CROSSING','MAP FOLD','SKY BATTERY 2%','ALIEN ARGUMENT','DISCOUNT MOON','PIGEON REBOOT','MAINTENANCE','HAND OF FATE','CROP CIRCLE SHIFT','LUNAR RESHOOT','SCUBA SAUCER'];
let ledger={cash:0,cast:0,hat:0,own:[0,10],stats:{},jobs:{},talk:true,crt:false};
try{Object.assign(ledger,JSON.parse(saveCache.ferBureau||'{}'))}catch{}
function bankSave(){return queueSave({ferBureau:JSON.stringify(ledger)})}
function activeCast(){return format===2?0:ledger.cast}
const has=i=>!(i>=20&&format===2&&mode==='run')&&ledger.own.includes(i);
const countStat=k=>ledger.stats[k]||0;
const jobs=[['coins',60,'Collect coins'],['gaps',3,'Jump gaps'],['gates',3,'Catch gold gates'],['leaps',7,'Clear jumps'],['tech',3,'Grab gadgets'],['slides',5,'Slide under gates'],['turns',8,'Make turns']];
const weeklies=[['bosses',4,'Beat bosses'],['rides',8,'Finish rides'],['gates',22,'Catch gold gates'],['leaps',32,'Clear jumps']];
function contract(i){
 let now=new Date(),day=Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000),w=i===3;
 let id=w?Math.floor((day+3)/7):day,key=(w?'w':'d'+i);
 let spec=w?weeklies[id%weeklies.length]:jobs[(id+i*3)%jobs.length];
 let j=ledger.jobs[key];if(!j||j.id!==id)j=ledger.jobs[key]={id,n:0};
 return [...spec,j,w?200:40]
}
let activeJobs=[],dirty=0;
function tally(k,n=1){
 ledger.stats[k]=countStat(k)+n;dirty=1;
 if(lifetime[k])lifetime[k].forEach((goal,i)=>{if(countStat(k)>=goal&&countStat(k)-n<goal)progress('total'+k+i,goal)});
 for(let [type,goal,title,j,pay] of activeJobs)if(k===type&&j.n<goal){
 j.n=Math.min(goal,j.n+n);if(j.n===goal){ledger.cash+=pay;pop('MISSION +'+pay);bankSave()}
 }
}
function pop(s){if(toast.length<3){toast.push(s);if(toast.length===1)trophyTime=1.65}}
let heat=0,boss=-1,ride=-1,news=-1,tech=-1,techLeft=0,spare=false,phaseRow=0,win=false,banter='',quip=0,runHits=0,bonusBoss=0,rideBag=[],newsBag=[],bossBag=[],lastFusion='',lastSave=0,fallType=0;
const stagePos=()=>dist-turn+legLength;
const onRide=i=>ride===i&&stagePos()>=33&&stagePos()<182;
const hasTech=i=>tech===i&&techLeft>0;
const rank=()=>1+Math.floor(heat/25);
function suspicion(v){
 let before=rank();heat=Math.min(100,heat+v);
 if(rank()>before){pop(['','SUSPICIOUS','THEY KNOW','WATCHED','AWAKE','MAX PARANOIA'][rank()]);tone(310,.2,1190);if(rank()===5){tally('max');progress('maxheat')}}
}
function startCase(){
 heat=runHits=bonusBoss=quip=lastSave=techLeft=0;boss=ride=news=tech=-1;spare=false;win=false;lastFusion='';
 activeJobs=[0,1,2,3].map(contract);tally('runs');charge=format===2?0:(has(22)?6:0)+ledger.lab;if(activeCast()===6)giveShield(30);
 rideBag=[];newsBag=[];bossBag=[];bankSave()
}
function drawFrom(bag,n,preferred){
 if(!bag.length){bag.push(...shuffle(Array.from({length:n},(_,i)=>i)));if(preferred>=0){bag.splice(bag.indexOf(preferred),1);bag.push(preferred)}}
 return bag.pop()
}
function sideStory(base){
 let zone=zoneIndex(),leg=legType();
 boss=ride=news=-1;phaseRow=0;win=false;
 if(leg===1){
 ride=drawFrom(rideBag,10,level===1&&dice()<.55?[1,0,3,4,7,5,9,8,2,6,2,1,7,6,9,3,5,4,0,8][zone]:-1);
 if([2,5].includes(ride)){
 items=items.filter(o=>o.z<base+43||o.z>base+177||!['jump','duck','block','gap','coin'].includes(o.k));gaps=[];
 for(let j=0;j<7;j++)trail([0,-1,0,1,0,-1,0][j],base+47+j*19)
 }
 if(ride===9)for(let j=0;j<6;j++)trail(0,base+50+j*20)
 }else if(leg===3){
 boss=practiceBoss>=0?practiceBoss:format===CAMPAIGN?scenes53[zone].boss:format===1?[3,8,1,7,9][ledger.chapter]:format===3?(bossWins===9?9:drawFrom(bossBag,9,-1)):drawFrom(bossBag,10,-1);
 items=items.filter(o=>!['jump','block','duck','gap'].includes(o.k)&&!o.lift);gaps=[];
 volley53(base,zone);cue57("boss");
 let rings=items.filter(o=>o.k==='signal');rings.forEach((o,i)=>o.z=base+[40,105,145][i]);
 let file=items.find(o=>o.k==='file');if(file)file.z=base+70;
 items=items.filter(o=>o.k!=='coin'||!items.some(b=>b.bossRow&&Math.abs(b.z-o.z)<4));
 }else{
 news=drawFrom(newsBag,incidents.length,zone===20?16:[3,21].includes(zone)?15:zone===0&&dice()<.36?14:-1);
 if(news>=14){
 const arcLane=pick([-1,1]);
 for(let j=0;j<3;j++)trail([arcLane,0,-arcLane][j],base+56+j*41);
 for(const o of items)if(o.z>base&&o.z<base+180&&!o.scripted){
 if(news===14&&o.k==='duck')o.skin='drone';
 if(news===15&&o.k==='jump')o.skin='globe';
 if(news===16&&o.k==='block')o.skin='reptile'
 }
 }
 if(news===1||news===9||news===11)for(let j=0;j<3;j++)trail(j-1,base+56+j*41);
 if(news===7)theme=2;
 if([0,2,4,5,6,8,10,12,13].includes(news)){
 let skin=['globe','','eye','','ice','agent','serpent','','drone','','globe','','reptile','moth'][news];
 let kind=['agent','eye','reptile'].includes(skin)?'block':['drone','moth'].includes(skin)?'duck':'jump';
 for(let o of items)if(o.k===kind&&!o.scripted){o.skin=skin;o.track=false}
 }
 }
 // Keep arc previews intact and prevent bonus trails pointing at hazards.
 items=items.filter(o=>o.k!=='coin'||o.corner||!items.some(b=>b!==o&&b.l===o.l&&Math.abs(b.z-o.z)<2.25&&
 (b.k==='block'||b.k==='duck'||b.k==='file'||b.k==='signal'||b.k==='broadcast'||b.k==='coin'&&b.z<=o.z&&items.indexOf(b)<items.indexOf(o))));
 if(turns&&leg!==3){
 let type=Math.floor(dice()*techNames.length);
 let other=items.find(o=>o.k==='signal');
 items.push({k:'gadget',tech:type,l:other?-other.l:pick([-1,1]),z:base+37});
 if(!other)for(let o of items)if(o.k==='jet'||o.k==='warp')o.z=base+43
 }
}
function fusion(){
 if(hasTech(2)&&powers.magnet)return 'MASS HYSTERIA';
 if(hasTech(4)&&rush)return 'GIANT PANIC';
 if(powers.jet&&powers.magnet)return 'FLYING SAUCER';
 if(powers.shield&&rush)return 'FOIL BALL';
 if(powers.warp&&powers.double)return 'FROZEN LOOT';
 return ''
}
function takeTech(o){
 if(format===4&&[6,10,15].includes(o.tech)){score+=300;tally('tech');progress('tools');tell('ONE HIT / +300');collectFX('coin');return}
 newGadget(o.tech);if(o.tech===6)spare=true;else{tech=o.tech;techLeft=9}
 if(o.tech===5)chase=0;
 tally('tech');progress('tools');tell(techNames[o.tech]);pop(techHints[o.tech].toUpperCase());collectFX('triple');tone(390,.28,1430)
}
function episode(dt,previous){
 let p=stagePos(),old=p-(dist-previous);
 techLeft=Math.max(0,techLeft-dt);quip-=dt;
 let m=Math.floor(dist)-Math.floor(previous);tickRoad(m);if(m)tally('metres',m);
 if(runTime-lastSave>2){if(dirty)bankSave();dirty=0;lastSave=runTime}
 if(old<16&&p>=16){
 if(boss>=0){banter=bossLines[boss]}else if(goldRain){tell('GOLDEN PIGEON');banter='DOUBLE CASH THIS ROAD'}
 else if(ride>=0){tell(rides[ride]);banter=ridesHint[ride]}
 else{banter=['WHO UNPLUGGED THE SUN?','THAT IS MY COW!','SKIP UPDATE! SKIP!','MY HAT GOT LIGHTER','GET THE GIANT TOWEL','THEY REDACTED MY FACE','HE WAS EXTINCT YESTERDAY','NO FOLDING THE PLANET','THE SUN NEEDS A USB C','THEY WANT GAS MONEY','THAT IS A PAPER PLATE','THAT BIRD HAS USB!','THE SKY IS IN THE SHOP','I WANT A SECOND OPINION','THE GPS SAYS TURNIP','TAKE 1969. MORE DUST!','THEY PARKED IN MY FISH TANK'][news]||pick(jokes);if(news!==-1)tell(incidents[news])}
 quip=3.2
 }
 if(boss>=0){
 if(!win&&phaseRow<4&&p>=bossRows()[phaseRow]+1){phaseRow++;tone(180+phaseRow*110,.13,700)}

 }
 if(boss>=0&&life>0&&old<168&&p>=168)tell('BOSS GOT AWAY');
 if(boss>=0&&old<97&&p>=97&&life>0){if(ledger.warning)tone(220,.18,90)}
 if(ride>=0&&old<182&&p>=182){tally('rides');progress('vehicles');let reward=350+(format===2?0:ledger.garage*100);score+=reward;pop('RIDE +'+reward)}
 let f=fusion();if(f&&f!==lastFusion){pop(f);progress('combine');tally('fusions');collectFX('triple');tone(750,.3,1450)}lastFusion=f;
}
function grantCoin(){
 let pay=1+(goldRain?1:0)+(news===10&&stagePos()>30?1:0)+(activeCast()===8&&zoneIndex()===1?1:0)+(hasTech(2)&&powers.magnet?1:0);
 if(route>0)pay*=3;ledger.cash+=pay;tally('coins',pay);
 if(activeCast()===3&&(air||powers.jet))score+=50;
 if(powers.warp&&powers.double)score+=75;
 if(powers.jet&&powers.magnet)score+=50;
 if(hasTech(7))charge=Math.min(capacity,charge+1)
}
function busted(){
 runHits++;fallType=reason.includes('TURN')||reason.includes('GAP')?0:reason.includes('GLOBE')?1:reason.includes('AGENT')?2:3;
 tally('losses');bankSave()
}


let lifetime;
function awardBook(){
 for(let i=0;i<5;i++)badges.push([['FISH FRY','FINAL CUT','DOWNSIZED','OFFLINE','EYES SHUT'][i],'Beat '+bosses[i],'boss'+i,1]);
 badges.push(['TOP SECRET','Reach maximum paranoia','maxheat',1],['GADGET FAN','Collect gadgets','tools',10],['GOOD MIX','Combine two boosts','combine',1],['FREE RIDE','Finish special rides','vehicles',5]);
 lifetime={runs:[5,25,100],coins:[500,2000,5000],gates:[10,75,200],bosses:[5,15,50],metres:[2500,10000,50000],leaps:[20,100,500],slides:[20,100,500],tech:[15,50,250],rides:[10,30,120],turns:[30,100,500]};
 for(let [k,goals] of Object.entries(lifetime))goals.forEach((n,i)=>badges.push([k.toUpperCase()+' '+['BRONZE','SILVER','GOLD'][i],'Lifetime '+k,'total'+k+i,n]));
 badges.push(['EVERYWHERE','Visit 20 different areas','world20',20],['FULL CIRCLE','Visit 30 different areas','world30',30]);
 for(let i=5;i<10;i++)badges.push([bosses[i],'Win the showdown','boss'+i,1])
}
awardBook();
function rideHeight(){
 if(onRide(2)||onRide(5))return smooth((stagePos()-33)/11)*smooth((182-stagePos())/10)*3.55;
 if(onRide(6))return .94;if(onRide(1)||onRide(3)||onRide(9))return .46;
 return onRide(0)||onRide(7)||hasTech(1)?.24:0
}
function airborne(){return Math.max(flight,aerialBonus()/4.6,rideHeight()/4.6)}
function vehicleHit(o){
 return powerMove(o)||hasTech(3)||hasTech(9)||hasTech(0)||o.k==='jump'&&(onRide(1)||hasTech(4))||o.k==='block'&&onRide(6)||o.skin==='agent'&&(hasTech(5)||activeCast()===4)||o.skin==='globe'&&activeCast()===9
}
function noFall(){return wallTime>0||grind>0||zip>0|| onRide(7)||onRide(0)||hasTech(1)||hasTech(3)||hasTech(4)||hasTech(9)}
function stageClock(){return onRide(4)||news===3?.84:1}

function aftermath(why){
 if(spare){spare=false;tell('EMERGENCY UFO');collectFX('burst');tone(140,.53,1350);return true}
 return false
}
