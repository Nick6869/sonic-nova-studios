'use strict';
// Permanent area IDs. Each boss has three home arenas. The move score reads left
// to right. W corridor, X tracking shot, J hurdle, D overhead, S split, U/L narrow gate.
// The digits are the cyan counter lane, reflected together for each encounter.
const scenes53=[
 [3,'FUEL CART','BEAM REVERSAL','XWDJ','1021','Lock on','Bait the saucer, then move'],
 [0,'ICE FLOE','FISH TORPEDOES','WJSL','0121','Belly slide','Follow the snow trail'],
 [1,'CLAPPER','CUT AND PRINT','WDUS','2101','Copycat','Dolly copies your last move'],
 [8,'MOON ROCK','LUNAR TIDE','JWSU','1012','Mirror','Satellite mirrors your lane'],
 [5,'VINE TRAP','LAWN ENFORCEMENT','JXLD','1201','Pounce','Watch where the flower lands'],
 [6,'LIFE RING','BERMUDA SPIN','DWSJ','0120','Dive','Bubbles mark the next buoy'],
 [4,'STONE SEAL','SOLAR AUDIT','WDUJ','2012','Shove','Scarab pushes one lane over'],
 [4,'BAT WING','BLINK TEST','DXWL','1020','Swoop','Bats dive after you jump'],
 [3,'BIRD CRATE','FACTORY RESET','DJWS','0121','Formation','The birds exchange lanes'],
 [9,'SPORE CAP','ROOT ACCESS','JSXU','2102','Bloom','Spores rise behind your step'],
 [8,'TRIDENT','TIDAL LOCK','SDLJ','2010','Undertow','Buoys drift toward center'],
 [2,'BALLOT BOX','VETO STAMP','WXDL','1202','Intercept','Lizard cuts ahead of you'],
 [3,'VAPOR JET','CROP DUSTER','DSUJ','1012','Tailwind','Satellite trails your path'],
 [5,'FALLEN LOG','BLUR THE PROOF','JWXU','0210','Snap shot','Camera marks your takeoff'],
 [1,'SUN LAMP','LIGHTS OUT','DXSJ','2120','Heat seeker','Saucer hunts the coin line'],
 [4,'PRISM','BLIND SPOT','SXLW','0212','Decoy','Scarab guards the other side'],
 [9,'ERROR CUBE','REWRITE REALITY','XSLU','2012','Replay','Bot steals your previous lane'],
 [7,'TOLL ARM','EXACT CHANGE','DWXS','1201','Toll scan','Satellite guards the center'],
 [5,'FROZEN EGG','NEST RAID','WLUJ','0120','Hatch','Lizard pounces from the edge'],
 [9,'CORE DRILL','DISC INVERSION','LUXS','2101','Invert','Bat counters your last pose'],
 [0,'DEPTH MINE','SQUID SALVO','XJDU','0210','Jet stream','Squid darts across the disc'],
 [8,'PROP MOON','STRING THEORY','DUWL','1010','Rewind','Camera rewinds one lane'],
 [2,'BAGGAGE','VAULT SEVEN','SUXD','1202','Ambush','Bat drops onto a lit lane'],
 [1,'RAIN CLOUD','STORM MACHINE','LDXJ','2021','Parachute','Bird lands on your old lane'],
 [6,'SATURN','PLANET RECALL','JWSD','2010','Orbit','Satellite circles to the side'],
 [0,'SNOW GLOBE','NO REFUNDS','UXJD','1021','Returns','Penguin doubles back'],
 [7,'POP UP','ACCEPT ALL','XDSL','0102','Autofill','Bot predicts your next swipe'],
 [2,'OFFICE CHAIR','MANDATORY OT','WLSX','2120','Security','Camera seals an outer lane'],
 [6,'GIANT BOOT','BIG FOOTPRINT','USWL','0121','Stomp','Saucer dives if you duck'],
 [7,'TOOLBOX','WARRANTY VOID','SWLD','1201','Patch','Bot repairs the open side']
].map(([boss,prop,attack,score,path,move,hint])=>({boss,prop,attack,score,path,move,hint}));
const arenas53=Array.from({length:10},(_,i)=>scenes53.flatMap((s,z)=>s.boss===i?[z]:[]));
let arena53=0,stepLane53=0,lastPose53='',lastStep53=0,jumpLane53=0;
function remember53(){
 if(lastStep53!==lane){stepLane53=lastStep53;lastStep53=lane}
 if(air>.12){lastPose53='jump';jumpLane53=lane}else if(low>0)lastPose53='duck'
}
function volley53(base,zone){
 const homes=arenas53[boss];
 arena53=practiceBoss===boss&&format===5?homes[variant53]:homes.includes(zone)?zone:homes[mod(turns+zone+bossWins,3)];
 const {score,path}=scenes53[arena53],flip=pick([-1,1]);
 for(const [wave,d] of bossRows().entries()){
  const z=base+d,code=score[wave],aim=flip*(+path[wave]-1);
  for(let l=-1;l<=1;l++){
   const on=l===aim;
   let k;
   if(code==='X'){if(l!==-flip)continue;k='block'}
   else if(code==='W'){if(on)continue;k='block'}
   else if(code==='S')k=on?(wave%2?'duck':'jump'):l===mod(aim+2,3)-1?(wave%2?'jump':'duck'):'block';
   else if(code==='U'||code==='L')k=on?(code==='U'?'jump':'duck'):'block';
   else k=wave>1&&!on&&l===(aim===flip?-flip:flip)?'block':code==='D'?'duck':'jump';
   items.push({z,l,k,aim,code,wave,bossRow:true,kind53:'shot',art53:arena53})
  }
 }
}
// All marker changes precede the start of the playable cue. Targets and coins
// always move together. The pulse is a bonus and never required to survive.
function target53(row,base,z){
 const a=row[0],l=a.code==='X'&&a.l===a.aim?0:a.aim;
 const marker={k:'target',l,z:base+z+2.5,move:row.find(o=>o.l===l)?.k||'block'};
 items.push(marker);return marker
}
function patrol53(base){
 if(lesson||boss>=0||ride>=0||specialStretch())return;
 const id=zoneIndex(),rows=new Map();
 for(const o of items)if(o.z>base&&o.z<=turn-40&&isObstacle(o)&&o.k!=='gap'&&!o.bossRow){
  if(!rows.has(o.z))rows.set(o.z,[]);
  rows.get(o.z).push(o)
 }
 const list=[...rows].sort((a,b)=>a[0]-b[0]);
 // Set one encounter aside for the local bot. Keep tutorials, split hurdles,
 // safe flanks, ride stunts and the last regional wildlife encounter intact.
 const possible=list.filter(([z,r])=>z>=base+52&&z<=base+(turns?154:178)&&!r.some(o=>o.scripted));
 const chosen=possible.find(([,r])=>r.length===1)||possible.find(([,r])=>r.length===2)||possible[0];
 for(const [j,[z,row]] of list.entries()){
  if(chosen&&z===chosen[0]){
   let o=row.find(v=>v.k!=='block')||row[0];
   const fixed=row.length===3||route>0;
   if(!fixed){
    // Prevent two enemies from choosing the same lane after a warning.
    for(const b of row)b.track=false;
    o.k=[1,6,9,18,25].includes(id)?'jump':[7,8,12,19,23].includes(id)?'duck':'block';
    o.sense53=true;
    items=items.filter(v=>v.k!=='coin'||v.corner||Math.abs(z-v.z)>13)
   }
   Object.assign(o,{kind53:'patrol',art53:id,track:false,skin:null,terrain:null});
   continue
  }
  if(j>0&&j!==list.length-1&&j%2&&row.some(o=>o.skin))continue;
  for(const o of row){
   if(o.track&&j!==0||o.scripted&&o.skin||j===list.length-1&&o.skin&&z>=base+155)continue;
   Object.assign(o,{kind53:'prop',art53:id,skin:null,terrain:null,track:false})
  }
 }
}
// These maneuvers alter the actual collision lane, not only the rendered pose.
function hunt53(o){
 const outer=o.l||((Math.floor(o.z)+turns)%2?1:-1);
 const shift=Math.sign(lane-stepLane53),ahead=Math.max(-1,Math.min(1,lane+shift));
 const neighbor=lane===0?outer:0;
 const far=lane?-lane:-outer;
 switch(o.art53){
  case 0:return lane;
  case 1:return o.l?0:-outer;
  case 2:return Math.max(-1,Math.min(1,o.l+shift));
  case 3:return -lane;
  case 4:o.k=low?'jump':'block';return neighbor;
  case 5:return -outer;
  case 6:return o.l?0:stepLane53||outer;
  case 7:o.k=lastPose53==='jump'?'duck':'jump';return lane;
  case 8:return -outer;
  case 9:o.k=lastPose53==='duck'?'jump':'duck';return stepLane53;
  case 10:return 0;
  case 11:return ahead;
  case 12:return stepLane53;
  case 13:return jumpLane53;
  case 14:return items.find(v=>v.k==='coin'&&v.z>o.z&&v.z<o.z+32)?.l??lane;
  case 15:return far;
  case 16:o.k=lastPose53||'block';return stepLane53;
  case 17:o.k=lane?'block':'duck';return 0;
  case 18:return lane||-outer;
  case 19:o.k=lastPose53==='jump'?'duck':'jump';return -lane;
  case 20:return o.l?-outer:far;
  case 21:return Math.max(-1,Math.min(1,lane-shift));
  case 22:return mod(Math.floor(o.z)+turns,3)-1;
  case 23:return stepLane53;
  case 24:return mod(lane+2,3)-1;
  case 25:return o.l;
  case 26:return ahead===lane?neighbor:ahead;
  case 27:return lane||outer;
  case 28:o.k=lastPose53==='duck'?'jump':'block';return lane;
  case 29:return neighbor
 }
}
function acquire53(o,z,speed){
 if(o.locked||o.done||z<=0)return;
 const shot=o.code==='X';
 if(!shot&&!o.sense53)return;
 const time=z/speed;
 if(time>1.57)return;
 o.locked=true;
 const from=o.l;
 if(shot){
  o.l=lane;
  const marker=items.find(v=>v.z===o.z+2.5&&v.k==='target');
  if(marker&&marker.l===lane){
   marker.l=lane?0:-from;
   for(const b of items)if((b.k==='coin'&&b.z>=o.z-12&&b.z<=o.z-6)||b.row===o.z){
    b.l=b.type==='shift'?(marker.l===0?from:0):marker.l
   }
  }
 }else{
  const dest=Math.round(hunt53(o));
  if(!items.some(b=>b!==o&&b.z===o.z&&isObstacle(b)&&b.l===dest))o.l=dest
 }
 o.start53=from;o.at53=z;o.stop53=Math.min(z*.76,speed*.98);
 if(ledger.warning&&time>1.2&&!rush&&!powers.jet)tone(shot?390:550,.062,shot?880:730)
}
function lane53(o,z){
 if(ledger.motionReduced||o.at53==null||z<=o.stop53)return o.l;
 const t=smooth((o.at53-z)/(o.at53-o.stop53));
 if(o.art53===25&&!o.bossRow)return o.l+(o.l?-o.l:1)*Math.sin(t*Math.PI)*.74;
 return o.start53+(o.l-o.start53)*t
}
function label53(o){
 const s=scenes53[o.art53];
 return o.bossRow?s.attack:o.kind53==='patrol'?s.move.toUpperCase():s.prop
}


// Region events are a separate passage from the chase and boss. Each five-beat
// score has a direction and an action. Use the first four on short roads.
// J and D cross the road. S is a split with a choice. W is a clear aisle.
// R and H isolate a low or high obstacle between two closed lanes.
const passages53=[
 'WJDWS','JWSJW','DWDJS','JWJDS','SJWDS','WDJWD','WSDJW','DWSDJ','DSJWD','JDWJS',
 'SDWJD','WSWJD','DJWDS','JWSDJ','DSWDJ','WDSWS','SRWHJ','DWSHJ','JSWRD','HSWRJ',
 'SWRDJ','DHRWS','WRSWD','DWHJR','RJWSD','JSHWD','SHDJR','WHRSW','RWSHD','SWJHR'
];
function eventRow53(id,index,z,side){
 const kind=passages53[id][index%5];
 const dest=(+scenes53[id].path[index%4]-1)*side;
 for(let l=-1;l<=1;l++){
  if(l===dest&&kind==='W')continue;
  let k='block';
  if(kind==='S'){
   if(l===dest)k=index%2?'jump':'duck';
   else if(l===mod(dest+2,3)-1)k=index%2?'duck':'jump'
  }else if(kind!=='W'&&(l===dest||route<=0&&(kind==='D'||kind==='J'))){
   k=kind==='J'||kind==='R'?'jump':'duck'
  }
  items.push({z,l,k,scripted:true,kind53:'prop',art53:id,event53:true})
 }
 return dest
}
// Each boss changes its counterattack once per volley. Resolve before the
// pulse, marker trail and hazard come within input range, then freeze.
function counter53(o,z,speed){
 if(o.locked||o.done||z<=0||z>speed*1.57)return;
 const row=items.filter(b=>b.z===o.z&&b.bossRow);
 const target=items.find(v=>v.k==='target'&&v.z===o.z+2.5);
 if(!target)return;
 if(o.code==='X'){acquire53(o,z,speed);return}
 const phase=o.wave>=2,mirror=l=>-l;
 const rot=l=>mod(l+2,3)-1,back=l=>mod(l+1,3)-1;
 let shift=l=>l,change=false;
 switch(boss){
  case 0: // Torpedo wake closes in from the edge the runner just left.
   if(o.wave&&stepLane53===target.l)shift=target.l?mirror:rot;break;
  case 1: // A retake inverts the last high or low stunt.
   change=!!o.wave&&row.some(v=>v.l===target.l&&v.k===lastPose53);break;
  case 2: // Veto the occupied aisle.
   if(lane===target.l)shift=lane>0?back:rot;break;
  case 3: // A scan copies the last lane change to fly the whole formation.
   if(phase&&lane!==stepLane53)shift=lane>stepLane53?rot:back;break;
  case 4: // Refract the lane arrangement through the centre.
   if(o.wave%2)shift=mirror;break;
  case 5: // Counter a recent landing with an overhead branch.
   change=phase&&lastPose53==='jump'&&row.some(v=>v.l===target.l&&v.k==='jump');break;
  case 6: // Reverse spin halfway through.
   shift=phase?back:rot;break;
  case 7: // Stamp the side the runner came from.
   if(phase)shift=stepLane53>0?back:rot;break;
  case 8: // High tide raises low shots, low tide brings them back down.
   change=!!(o.wave%2);break;
  case 9: // Mirror the previous input and scramble heights after a clean hit.
   if(lane!==0)shift=mirror;
   change=life<bossHP&&phase;break
 }
 for(const b of row){
  b.locked=true;b.start53=b.l;b.at53=z;b.stop53=Math.min(z*.72,speed*.98);
  b.l=shift(b.l);
  if(change&&b.k!=='block')b.k=b.k==='jump'?'duck':'jump'
 }
 const before=target.l;
 target.l=shift(target.l);target.move=row.find(v=>v.l===target.l)?.k||'block';
 for(const b of items)if((b.k==='coin'&&b.z>=o.z-12&&b.z<=o.z-6)||b.row===o.z)b.l=shift(b.l);
 if((before!==target.l||change)&&ledger.warning&&!powers.jet&&!rush)tone(344+boss*28,.085,685)
}