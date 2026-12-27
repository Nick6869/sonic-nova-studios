'use strict';
// Run and profile state are separate. Never infer historic feats from a score.
const duckKeys=new Set();
let duckPointer=null,duckExit=0,duckPose=0,menuFrom='home',casePage=0;
function releaseDuck(){duckKeys.clear();duckPointer=null}
function crouch(){

 air=0;low=1.02;duckPose=vista?1:Math.max(.22,duckPose);tone(280,.1,90)
}
function clearsGate(z){
 return low>0&&(duckKeys.size>0||duckPointer!==null||low>=z/runSpeed())
}
function advancePose(dt){
 low=Math.max(0,low-dt,duckExit-runTime);
 if(duckKeys.size||duckPointer!==null)low=Math.max(low,.12);
 duckPose=low?Math.min(1,duckPose+dt*9):Math.max(0,duckPose-dt*8)
}
let profile={},toast=[],trophyTime=0;
try{profile=JSON.parse(saveCache.ferAwards||'{}')||{}}catch{}
const badges=[
 ['FIRST CONTACT','Survive 1 patrol','patrol',1],
 ['UNDER THE RADAR','Duck under 5 gates or drones','duck',5],
 ['GLOBE DODGER','Jump over 3 rolling globes','globe',3],
 ['EDGE WALKER','Clear 10 gaps','gaps',10],
 ['FOIL POWER','Activate Foil Rush 5 times','rush',5],
 ['BLACK BUDGET','Collect 250 coins','coins',250],
 ['WRONG TURN','Take the risk route 5 times','risk',5],
 ['STAY CLASSIFIED','Evade 10 agents','agent',10],
 ['OFF THE MAP','Run 880 metres in one run','distance',880],
 ['DOME BREAKER','Visit 5 different areas','areas',5],
 ['TRUTH HUNTER','Score 10000 in one run','score',10000],
 ['SKY PIRATE','Gather 40 coins in flight','skycoins',40],
 ['LOST TIME','Use time warp 5 times','warp',5],
 ['CLOSE ENCOUNTER','Survive 12 regional foes','contact',12],
 ['AROUND THE DISC','Visit 8 different areas','world',8]
];
const unlocked=()=>badges.filter(([, ,id,n])=>profile[id]>=n).length;
function progress(id,value,quiet=false){
 if(!quiet&&format===5)return;
 const badge=badges.find(b=>b[2]===id);if(!badge)return;
 let was=profile[id]||0,now=Math.min(badge[3],value===undefined?was+1:value);
 if(now<=was)return;
 profile[id]=now;
 if(now===badge[3]&&!quiet){toast.push(badge[0]);if(toast.length===1)trophyTime=2.25;tone(980,.35,1640)}
 queueSave({ferAwards:JSON.stringify(profile)})
}
progress('score',best,true);
function statusTick(dt){
 if(toast.length&&!busyRoad()&&(trophyTime-=dt)<=0){toast.shift();trophyTime=2.25}
 if(Math.floor(dist/10)>Math.floor((dist-runSpeed()*dt)/10))progress('distance',Math.floor(dist));
 if(score>=10000)progress('score',score)
}
function cup(x,y,done){
 const c=done?gold:'#686b92',h=done?white:'#999fc2';
 box(x-8,y-5,16,5,c);box(x-7,y-4,14,3,ink);
 poly(c,x-5,y-6,x+5,y-6,x+4,y+1,x,y+4,x-4,y+1);
 box(x-5,y-7,11,2,h);box(x-1,y+3,2,3,c);box(x-5,y+6,10,2,c);box(x-3,y-4,1,4,h)
}
function awards(y){
 button(['ALL TROPHIES','UNFINISHED','COMPLETED'][awardFilter],X,y+2,160,24,'filter');
 label(unlocked()+' / '+badges.length+' UNLOCKED',X,y+32,1,ice);
 trophyList().slice(casePage*4,casePage*4+4).forEach(([title,detail,id,target],i)=>{
 let v=profile[id]||0,t=y+46+i*38,done=v>=target;
 box(X-95,t,190,35,done?'#35284a':'#211f44');cup(X-82,t+16,done);
 label(title,X-67,t+5,1,done?gold:white,-1);label(v+'/'+target,X+90,t+5,1,ice,1);
 label(detail,X-67,t+15,1,'#d8d8ff',-1);
 box(X-67,t+26,156,3,'#514778');box(X-67,t+26,156*v/target,3,done?gold:ice)
 });
 button('<',X-74,y+207,34,26,'prev',2);button('>',X+74,y+207,34,26,'next',2);
 label((casePage+1)+' / '+trophyPages(),X,y+204,1,white);button('BACK',X,y+222,80,18,'back')
}
// Original loop sequenced against the audio clock so frame time does not set tempo.
let music=true,musicVol=4,fxVol=7,bus,fx,beat=0,nextNote=0;
try{
 music=saveCache.ferMusic!=='off';
 for(let [key,apply] of [['ferMusicLevel',v=>musicVol=v],['ferFxLevel',v=>fxVol=v]]){
 let v=Number(saveCache[key]??undefined);if(Number.isInteger(v)&&v>=0&&v<=10)apply(v)
 }
}catch{}
function mixer(){
 if(!ac)return;
 if(!bus){bus=ac.createGain();fx=ac.createGain();bus.connect(ac.destination);fx.connect(ac.destination)}
 bus.gain.cancelScheduledValues(ac.currentTime);
 bus.gain.setTargetAtTime(music&&!document.hidden&&musicScenes.includes(mode)?musicVol*.076:0,ac.currentTime,.035);
 fx.gain.setTargetAtTime(sound&&!document.hidden?fxVol/8:0,ac.currentTime,.01)
}
function note(t,key,length,type,volume,drop=false){
 let src=ac.createOscillator(),env=ac.createGain();src.type=type;
 src.frequency.setValueAtTime(440*Math.pow(2,(key-69)/12),t);
 if(drop)src.frequency.exponentialRampToValueAtTime(44,t+length);
 env.gain.setValueAtTime(.0001,t);env.gain.exponentialRampToValueAtTime(volume,t+.009);
 env.gain.exponentialRampToValueAtTime(.0001,t+length);src.connect(env);env.connect(bus);src.start(t);src.stop(t+length+.01)
}
let mixMode='';
function soundtrack(){
 if(!ac)return;
 if(mode!==mixMode){mixMode=mode;if(['over','checkpoint','radio','home'].includes(mode)){beat=0;nextNote=0}mixer()}
 if(!music||!musicVol||!musicScenes.includes(mode)||ac.state!=='running'||document.hidden)return;
 if(nextNote<ac.currentTime)nextNote=ac.currentTime+.015;
 while(nextNote<ac.currentTime+.14){
 let j=beat%16,t=nextNote,zone=zoneIndex(),root=[45,41,48,43][Math.floor(beat/16)%4]+[0,3,-2,5,2,7,-4,1,4,-5][zone%10]+(boss>=0?-5:ride>=0?2:0);
 let melody=[12,19,24,19,15,22,19,27,24,19,15,22,19,12,15,22];
 if(mode==='radio'){root=41+tabIndex;zone=tabIndex}
 if(['over','checkpoint'].includes(mode)){if(j<8&&j%2===0)note(t,(cleared||mode==='checkpoint'?[60,64,67,72]:[55,52,48,43])[j/2],.39,'triangle',.12);beat++;nextNote+=.095;continue}
 if(mode==='home'){if(j%4===0)note(t,[57,64,67,62][j/4],.95,'sine',.08);if(j===0)note(t,33,1.5,'triangle',.06);beat++;nextNote+=.17;continue}
 if(mode==='run'&&j===0&&zone===29)note(t,35,.21,'sawtooth',.03,true);if(mode==='run'&&zone===27){if(j===0)note(t,38,1.8,'sine',.05);beat++;nextNote+=.12;continue}
 if(zone>=20)melody=[19,24,22,15,12,19,27,24,31,27,24,19,15,12,19,22];
 if(boss>=0&&mode!=='radio'){root+=boss%4;melody=[12,12,15,12,19,18,15,12,24,23,22,19,15,14,12,7]}
 if(mode==='run'&&zone===1&&j%8===6)note(t,root+43,.53,'sine',.055);
 if(mode==='run'&&!resuming45){
 if(boss>=0&&!win){
 if(j%4===1)note(t,root+7,.14,'triangle',.068);
 if(j===6||j===14||life===1&&j%4===3)note(t,53,.125,'sine',.12,true)
 }else if(zone===1||zone===3||zone===5||zone===20){
 if(j===0||j===10){note(t,root+31,.78,'sine',.041);note(t+.08,root+38,.52,'sine',.018)}
 }else if(j===0||j===8){note(t,root+7,1.16,'triangle',.025);note(t,root+12,1.1,'sine',.029)}
 }
 if(j===0&&zone>=10)note(t,root+7,1.1,'sine',.038);
 if(chase>2&&j%4===3)note(t,root+24,.09,'square',.022);
 if(j%4===0)note(t,48,.19,'sine',.155,true);
 if(j%2===0)note(t,root-12+(j===10?7:0),.31,'triangle',.118);
 if(j%4===2)note(t,91,.065,'triangle',.016);
 if(j%2===1||j===0)note(t,root+melody[(j+zone*3)%16],j===0?.56:.21,!vista?'square':zone===3?'sine':'triangle',.048);
 if(boss>=0&&j%2===1)note(t,root-19,.1,'sawtooth',.045);
 if(ride>=0&&j%4===3)note(t,root+19,.11,'sine',.055);
 beat++; nextNote+=7.5/(108+zone%10*4+(boss>=0?20:ride>=0?10:0)+(chase>2?18:0))
 }
}
function options(y){
 label('OPTIONS',X,y+17,2,gold);
 for(let [id,title,on,v,i] of [['music','MUSIC',music,musicVol,0],['fx','SFX',sound,fxVol,1]]){
 let top=y+39+i*61;
 label(title,X-80,top,2,white,-1);button(on?'ON':'OFF',X+55,top-4,52,21,id,1,on);
 button('-',X-74,top+21,29,25,id+'-',2);button('+',X+74,top+21,29,25,id+'+',2);
 for(let n=0;n<10;n++)box(X-52+n*10.5,top+26,8,10,n<v?(on?ice:'#6a6c91'):'#323057');
 label(v*10+' / 100',X,top+44,1,white)
 }
 controlPanel(y);if(vista)button('VIEW  '+viewNames[viewIndex],X,y+184,132,19,'camera');button('MORE',X-46,y+213,82,24,'tune');button('BACK',X+46,y+213,82,24,'back')
}
function panels(k){
 if(k==='options'||k==='awards'){menuFrom=mode;mode=k;casePage=0;return true}
 if(mode!=='options'&&mode!=='awards')return false;
 if(['back','go','pause'].includes(k)){mode=menuFrom;return true}
 if(mode==='awards'){
 if(['prev','left','right','next'].includes(k))casePage=mod(casePage+(['left','prev'].includes(k)?-1:1),trophyPages());
 return true
 }
 if(k==='music')music=!music;
 if(k==='fx'||k==='sound')sound=!sound;
 let delta=k.endsWith('+')?1:-1;
 if(k==='music+'||k==='music-')musicVol=Math.max(0,Math.min(10,musicVol+delta));
 if(k==='fx+'||k==='fx-')fxVol=Math.max(0,Math.min(10,fxVol+delta));
 queueSave({ferMusic:music?'on':'off',ferSound:sound?'on':'off',ferMusicLevel:musicVol,ferFxLevel:fxVol})
 mixer();if(k.startsWith('fx')||k==='sound')tone(780);return true
}

// Encounters preserve three basic responses so warning symbols remain consistent.
function patrols(){
 const base=turn-legLength;
 for(let o of items){
 if(o.scripted||o.z<base||!['block','jump','duck'].includes(o.k))continue;
 if(turns===1&&dice()<.55&&o.z-base<=62&&o.z-base>=44&&route===0&&!items.some(b=>b.z===o.z&&b.skin==='agent')){
 o.k='block';o.skin='agent';o.track=true;continue
 }
 const row=items.filter(b=>b.z===o.z);
 if(o.k==='block'&&dice()<.68){o.skin='agent';o.track=row.length===1}
 if(o.k==='jump'&&dice()<.65)o.skin=zoneIndex()===1?'ice':'globe';
 if(o.k==='duck'&&dice()<.57)o.skin='drone'
 }
}
function approach(o,z,speed){
 if(!o.skin)return;
 if(o.track&&!o.locked&&z<=speed*1.55){
 let occupied=items.some(b=>b!==o&&b.z===o.z&&b.l===lane);
 if(!occupied){o.prevLane=o.l;o.l=lane}
 o.locked=true
 }
}
function foeX(o,z){
 if(o.kind53)return lane53(o,z);
 let t=z/runSpeed();if(o.prevLane!=null&&t>.85)return o.l+(o.prevLane-o.l)*smooth((t-.85)/.7);
 if(threats[o.skin])return creatureX(o,z);
 if(o.skin==='agent')return o.l+(o.l===1?-1:1)*Math.max(0,Math.min(1,(t-.94)/.61));
 if(o.skin==='drone')return o.l+Math.sin(runTime*5+o.z)*Math.min(.28,Math.max(0,t-.76));
 return o.l
}
function enemy3(o,z,d,link){
 if(threats[o.skin])return creatures3(o,z,d,link);
 let k=o.skin,t=runTime,black='#111629',steel='#50688e';
 if(k==='drone'){
 let h=2.42+.072*Math.sin(t*6+o.z);
 d('ring',gold,0,h,.57,.284,.284,.67);d('flare',pink,0,h,.65,.49);
 d('ring',ice,0,h,0,.62,.51,.27,Math.PI/2);d('s',black,0,h,0,.67,.39,.52);d('s',steel,0,h+.19,0,.59,.27,.45);
 for(let s of [-1,1]){d('shell',steel,s*.49,h+.1,.35,.27,.28,.37);d('e',s>0?ice:pink,s*.49,h+.12,.55,.051)}
 d('s',black,0,h,.44,.303,.29,.127);d('e',pink,0,h,.558,.19,.19,.045);d('e',white,0,h,.594,.073);
 for(let s of [-1,1]){
 d('ring','#283953',s*.92,h+.34,0,.386,.386,1.33,Math.PI*.5);d('e',ice,s*.51,h-.04,.34,.063);
 d('b',black,s*.76,h+.12,0,.62,.125,.22);
 d('c',steel,s*.92,h+.2,0,.126,.22,.126);
 d('glow','#acffff',s*.92,h+.34,0,.4,.047,.393);d('b','#9ccadd',s*.92,h+.34,0,.74,.035,.105,0,t*35*s);
 d('l',pink,s*.93,h+.035,0,.133,.141,.25);
 d('l',white,s*.158,h+.86,0,.55,.139,.054,0,0,s*.72)
 }
 d('glow',pink,0,h,.55,.37,.34,.26);d('l',pink,0,1.936,0,2.18,.09,.12);
 d('glass',pink,0,1.06,0,2.14,.016,1.12)
 }else if(k==='agent'){
 let w=Math.sin(t*10+o.z),h=1.22+.061*Math.abs(w);
 for(let a of [-1,1]){
 let f=a*w;
 let knee=[a*.28,.68+.09*f,.22+.26*f];
 link(black,[a*.2,h,0],knee,.183);link('#293042',knee,[a*.26,.175,.49*f],.158);
 d('s',black,...knee,.17);
 d('shell',black,a*.26,.14,.49*f+.09,.31,.24,.52);
 let elbow=[a*.66,h+.42,-.27-.33*f];
 d('s','#242942',a*.4,h+.75,0,.21);
 link(black,[a*.41,h+.79,0],elbow,.17);
 link('#242942',elbow,[a*.58,h+.27,-.4*f],.146);
 d('c',white,a*.58,h+.27,-.4*f,.134,.101,.133);
 d('s','#d18a65',a*.59,h+.2,-.41*f,.138)
 }
 d('d','#121a32',0,h+.38,0,.49,1.09,.335);d('b',white,0,h+.63,.31,.29,.58,.047);d('b','#e13454',0,h+.59,.35,.11,.62,.05);
 for(let a of [-1,1])d('b','#394866',a*.141,h+.61,.346,.098,.56,.047,0,0,a*-.34);d('s','#ce865d',0,h+1.285,0,.362,.421,.334);d('shell',black,0,h+1.344,.29,.755,.173,.114);
 d('b',white,.263,h+.59,.362,.19,.211,.06);d('b',gold,.26,h+.59,.398,.112,.122,.04);
 d('b','#562634',0,h+1.102,.31,.186,.044,.061);d('s',steel,.36,h+1.29,0,.12,.17,.14);link(steel,[.36,h+1.28,.1],[.23,h+1.04,.36],.026);
 d('l',ice,-.14,h+1.39,.35,.246,.029,.047);d('c',black,0,h+1.63,0,.571,.07,.514);d('c','#202538',0,h+1.784,0,.398,.31,.365);
 for(let s of [-1,1])d('l',pink,0,h+2.41,0,.87,.139,.081,0,0,s*.785)
 if(z<runSpeed()*1.5)d('glass',pink,0,.052,1.46,1.87,.022,2.85)
 }else if(k==='globe'){
 d('glow',ice,0,.62,0,.72);d('s','#137eed',0,.62,0,.625);
 for(let i=0;i<9;i++){
 let a=t*4+i*2.41,b=Math.sin(i*15)*.79;
 d('r',i%2?'#74da53':'#c1e359',Math.sin(b)*.59,.62+Math.cos(b)*Math.cos(a)*.59,Math.cos(b)*Math.sin(a)*.59,.168,.145,.144)
 }
 d('ring','#b5f9ff',0,.62,0,.64,.64,.64,t*4,.4);
 for(let s of [-1,1])d('l',gold,s*.162,1.65,0,.55,.14,.057,0,0,-s*.74)
 }else{
 for(let i=-2;i<=2;i++)d('p',i%2?'#67d3f7':'#c9f7ff',i*.37,.48,0,.36,1.39-.17*Math.abs(i),.34,0,i,-.13*i);
 for(let s of [-1,1])d('l',gold,s*.162,1.65,0,.55,.14,.057,0,0,-s*.74)
 }
}
function enemy2(o){
 if(threats[o.skin])return creatures2(o);
 if(o.skin==='agent'){
 box(-11,-58,22,35,ink);box(-6,-73,13,15,'#d98957');box(-10,-70,20,5,ink);box(-14,-74,28,3,ink);box(-8,-80,16,7,ink);
 box(-2,-57,4,23,pink);
 for(let i of [-1,1])box(i*7-4,-25,8,25,ink);
 label('X',0,-95,2,pink)
 }else if(o.skin==='drone'){
 oval(0,-53,19,11,ink);oval(0,-53,6,6,pink);
 for(let t of [-1,1]){box(t*21-9,-62,18,3,white);poly(white,t*10-6,-76,t*10,-70,t*10+6,-76,t*10,-66)}
 box(-26,-42,52,3,pink)
 }else{
 if(o.skin==='globe'){oval(0,-15,16,16,'#217ada');oval(-5,-19,7,6,'#73d660');oval(5,-10,6,5,'#afe64c')}
 else for(let j=-2;j<=2;j++)poly(ice,j*10-7,0,j*10,-30,j*10+7,0);
 poly(gold,-8,-36,0,-45,8,-36)
 }
}