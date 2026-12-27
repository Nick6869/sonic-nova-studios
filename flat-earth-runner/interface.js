'use strict';
let vista=null;
function styleGame(){
 if(location.hash==='#pixel')return;
 try{vista=createVista()}catch(err){console.warn('3D unavailable',err);return}
 onresize=()=>{resize();vista.resize()};
 vista.layer.addEventListener('webglcontextlost',e=>{e.preventDefault();if(saveIssue&&!retrySave()){if(mode==='run')pause();expandSaveWarning();return}location.hash='pixel';location.reload()});
 rimMap=function(){
 let y=W>=320?21:64;
 function ellipse(x,y,w,h,c){g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);g.fill()}
 ellipse(X,y+3,29,11,ink);ellipse(X,y+2,28,11,'#5b4782');ellipse(X,y,28,11,ice);ellipse(X,y,26,9,'#1d68af');
 ellipse(X-10,y-2,7,3,'#83ec86');ellipse(X-7,y+2,3,4,'#83ec86');ellipse(X+7,y-2,10,3,'#83ec86');ellipse(X+5,y+1,4,4,'#83ec86');
 let a=dist*Math.PI/440;
 for(let i=0;i<4;i++)ellipse(X+28*Math.cos(i*Math.PI/2),y+11*Math.sin(i*Math.PI/2),1.25,1.25,white);
 ellipse(X+28*Math.cos(a),y+11*Math.sin(a),4,4,ink);ellipse(X+28*Math.cos(a),y+11*Math.sin(a),2.8,2.8,gold)
 };
 label=function(s,x,y,n=1,c=white,align=0){
 g.save();g.textAlign=align===0?'center':align===1?'right':'left';g.textBaseline='middle';g.fillStyle=c;
 g.font='900 '+(n*7.3+1.15)+'px "Segoe UI",Arial,sans-serif';
 g.fillText(String(s).toUpperCase(),x,y+2.62*n,Math.max(8,String(s).length*6*n));g.restore()
 };
}
styleGame();
// Vector overlay in logical game units. Controls share one drawing and hit area.
function padInset44(){return controls&&W<370?[12,19,26][ledger.pad]:0}
function tabletHUD(){return W<370&&H<=405&&!!vista}
function statusY44(){
 const extra=toast.length||chase>0||bonusLife>0||combo>0;
 return H-padInset44()-(extra?99:71)
}
let flightStrip,steerKey,streakStrip;
function neonUI(){
 const navy='#08132c',aqua='#5affde',cream='#fff6dd',honey='#ffca43',frost='#9fbbdf',panel='#0a1230ef';
 const icons={
 play:'M-4 -6L6 0L-4 6Z',pause:'M-4 -6H-1V6H-4Z M1 -6H4V6H1Z',
 coin:'M0 -7L5 -5L7 0L5 5L0 7L-5 5L-7 0L-5 -5Z M0 -3V3',
 gear:'M-7 -4H-2M2 -4H7M-7 4H2M6 4H7 M-2 -6H2V-2H-2Z M2 2H6V6H2Z',
 award:'M-4 -6H4V-2Q4 3 0 3Q-4 3 -4 -2Z M-4 -5H-7Q-7 1 -3 1 M4 -5H7Q7 1 3 1 M0 3V6M-4 6H4',
 routes:'M-7 -4L-2 -6L2 -4L7 -6V4L2 6L-2 4L-7 6Z M-2 -6V4M2 -4V6',
 gearbag:'M-3 -6L-7 -3L-5 0L-3 -1V6H3V-1L5 0L7 -3L3 -6Q0 0 -3 -6Z',
 file:'M-5 -7H1L5 -3V7H-5Z M1 -7V-3H5 M-3 0H3 M-3 3H1',
 bolt:'M1 -8L-6 1H-1L-2 8L6 -2H1Z',
 help:'M0 -7A7 7 0 1 0 .1 -7 M-2.5 -2Q-2.5 -5 0 -5Q4 -5 2 -1L0 1 M0 4V4.1',
 prev:'M3 -6L-3 0L3 6',next:'M-3 -6L3 0L-3 6',
 down:'M-6 -3L0 3L6 -3',up:'M-6 3L0 -3L6 3',
 dodge:'M-7 0H7M-3 -4L-7 0L-3 4M3 -4L7 0L3 4',
 camera:'M-7 -4H-3L-2 -6H2L3 -4H7V5H-7Z M0 -2A2.5 2.5 0 1 0 .1 -2',
 star:'M0 -7L2 -2L7 -2L3 1L4 6L0 3L-4 6L-3 1L-7 -2L-2 -2Z',
 screen:'M-7 -5H7V4H-7Z M-4 7H4 M0 4V7',
 exit:'M-5 -5L5 5 M5 -5L-5 5'
 };
 for(let id in icons)icons[id]=new Path2D(icons[id]);
 function icon(id,x,y,r,c){
 if(!icons[id])return;
 g.save();g.translate(x,y);g.scale(r/7,r/7);g.lineCap='round';g.lineJoin='round';g.lineWidth=1.65;
 g.fillStyle=g.strokeStyle=c;g.stroke(icons[id]);if(['play','pause','bolt','star'].includes(id))g.fill(icons[id]);g.restore()
 }
 function textAt(s,x,y,size,col=white,align='center',width=W,strong=900,italic=false){
 g.save();g.font=(italic?'italic ':'')+strong+' '+size+'px "Segoe UI",Arial,sans-serif';g.textAlign=align;g.textBaseline='middle';g.fillStyle=col;g.fillText(String(s),x,y-.04*size,width);g.restore()
 }
 function fill(y,h,a,b){let q=g.createLinearGradient(0,y,0,y+h);q.addColorStop(0,a);q.addColorStop(1,b);return q}
 function card(x,y,w,h,r=5,c=panel,b='#6383ba73'){
 g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=c;g.fill();if(b){g.strokeStyle=b;g.lineWidth=.8;g.stroke()}
 }
 function bloom(x,y,r,col){let q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,col);q.addColorStop(1,col.slice(0,7)+'00');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}
 function area(x,y,w,h,k){buttons.push({x:x-w/2-1,y:y-1,w:w+2,h:h+2,k})}
 let mouse=[-1,-1];
 canvas.addEventListener('mousemove',e=>{mouse=[e.clientX*W/innerWidth,e.clientY*H/innerHeight];canvas.style.cursor=buttons.some(b=>mouse[0]>=b.x&&mouse[0]<=b.x+b.w&&mouse[1]>=b.y&&mouse[1]<=b.y+b.h)?'pointer':'default'});
 canvas.addEventListener('mouseleave',()=>mouse=[-1,-1]);
 button=function(s,x,y,w,h,k,n=1,hot=false){
 let over=Math.abs(mouse[0]-x)<w/2&&mouse[1]>y&&mouse[1]<y+h;
 let c=hot?'#261531':over?aqua:white,r=Math.min(7,h*.27),u=x-w/2;
 let sign=symbols51[k]?'vector':({attackVariant:'next',options:'gear',gear:'gearbag',awards:'award',help:'help',routes:'routes',camera:'camera',graphics:'screen',pause:'pause',prev:'prev',next:'next',go:'play'})[k];
 if(w<68&&k!=='pause'&&k!=='prev'&&k!=='next')sign=null;
 if(k==='prev'||k==='next'||k==='pause')s='';
 s=s.replace(/ *>/,'');
 if(hot)bloom(x,y+h*.6,w*.68,'#ff852128');
 card(u,y+2,w,h,r,hot?'#b14123':'#060c20',null);
 card(u,y,w,h,r,fill(y,h,hot?(over?'#fff9b8':'#ffe784'):(over?'#324c75':'#233259'),hot?'#ff9c25':'#0b1432'),hot?'#fff2aa':over?aqua:'#6176a4');
 card(u+5,y+1,w-10,1,.5,hot?'#fffcca99':'#9ecfff30',null);
 if(w>104&&h>21&&!hot)for(let s of [-1,1])card(x+s*(w/2-5)-.6,y+h*.32,1.2,h*.36,.5,aqua,null)
 let size=Math.min(h*.49,n===2?17:10.4),cy=y+h/2;
 if(sign&&s){
 let shift=Math.min(w*.173,16);
 if(!glyph51(k,u+shift,cy,Math.min(h*.57,w*.19),hot?c:aqua))icon(sign,u+shift,cy,Math.min(h*.24,w*.087),hot?c:aqua);
 textAt(s,x+shift*.49,cy,size,c,'center',w-shift*2.78,900,hot)
 }else if(sign){if(!glyph51(k,x,cy,h*.56,c))icon(sign,x,cy,h*.26,c)}
 else textAt(s,x,cy,size,c,'center',w-7);
 area(x,y,w,h,k)
 };
 function titleRow(s,x,y,w,size,top,mid,end,side){
 g.save();g.translate(x,y);g.transform(1,0,-.185,1,0,0);
 g.font='1000 '+size+'px "Arial Black","Segoe UI",sans-serif';g.textBaseline='middle';g.textAlign='center';
 let sx=w/g.measureText(s).width;g.scale(sx,1);
 g.lineJoin='round';g.strokeStyle='#070a28';g.lineWidth=size*.155;
 g.strokeText(s,0,size*.103);g.strokeText(s,0,0);
 g.fillStyle=side;for(let i=6;i>=1;i--)g.fillText(s,0,size*.017*i);
 let q=g.createLinearGradient(0,-size*.392,0,size*.35);
 q.addColorStop(0,top);q.addColorStop(.48,mid);q.addColorStop(.50,end);q.addColorStop(1,mid);
 g.fillStyle=q;g.fillText(s,0,0);g.restore()
 }
 function menu(){
 let wide=W/H>=1.27,at=wide?Math.max(W*.238,111):X,tw=wide?Math.min(W*.371,268):Math.min(W*.81,H*.40);
 let top=wide?H*.232:Math.max(48,H*.146);
 if(wide){
 let q=g.createLinearGradient(0,0,W*.52,0);q.addColorStop(0,'#03091fd4');q.addColorStop(.68,'#0a113864');q.addColorStop(1,'#080b2300');box(0,0,W*.52,H,q)
 }
 let y=wide?6:9;
 card(10,y,wide?107:72,23,6,'#070e29b8','#b1d4fd55');icon('award',22,y+11,6,honey);
 textAt('BEST',32,y+11,8.3,frost,'left');textAt(best,wide?109:77,y+11,11,cream,'right',wide?50:23);
 button(vista?'PIXEL MODE':'TRY 3D',W-(wide?133:100),y,wide?85:59,28,'graphics');
 button('OPTIONS',W-(wide?49:38),y,wide?75:56,28,'options');
 let s=tw*.193;
 titleRow('FLAT EARTH',at,top,tw,s,'#ffffff','#dcf9ff','#71cff3','#2c69ae');
 titleRow('RUNNER',at-2,top+s*.9,tw*1.02,s*1.34,'#fffcb0','#ffcb34','#ff8228','#be302f');
 for(let t of [-1,1]){let py=top+s*1.58;g.fillStyle='#64f5ff';g.beginPath();g.moveTo(at+t*tw*.44,py);g.lineTo(at+t*tw*.08,py-1.3);g.lineTo(at+t*tw*.08,py+1.3);g.fill()}
 icon('star',at,top+s*1.58,tw*.021,honey);
 textAt('B E Y O N D   T H E   I C E   W A L L',at,top+s*1.58+10,7.2,aqua,'center',tw*.91);
 let bw=wide?Math.min(tw*.96,248):Math.min(W-18,256),by=wide?Math.min(H-146,top+s*1.58+24):H-108;
 launchDeck(at,bw);
 }
 // Use the same high resolution canvas and type as the score and Rush panels.
 flightStrip=function(x,y,msg,c){
 const fight=boss>=0&&!win;
 const accent=fight?pink:c;
 card(x-58,y-1,116,17,5,'#07132cea',accent+'83');
 card(x-56,y+1,27,13,4,fight?'#7d2345':'#173555',null);
 textAt(fight?(format===3?Math.min(10,bossWins+1)+'/10':format===1?'CH '+(ledger.chapter+1):boss===9?'FINAL':'BOSS'):'P'+rank(),x-42,y+8,7.7,fight?white:accent,'center',23);
 textAt(msg,x+13,y+7.5,8.7,white,'center',77);
 if(fight){
 for(let j=0;j<4;j++)card(x-55+j*28,y+13,26,3,1,waveColor(j),null)
 }else if(heat)card(x-54,y+13,108*heat/100,2,1,accent,null)
 };
 streakStrip=function(x,y,w){
 const on=chase>0;
 if(!on&&!bonusLife&&!combo)return;
 const tint=on?pink:aqua;
 const msg=bonusLife>0?bonus:'CHAIN ×'+combo;
 if(on||bonusLife>0||combo>0){
 card(x-w,y,w*2,15,5,'#060d25d9',tint+'59');
 icon(on?'exit':'bolt',x-w+9,y+7.5,4,tint);
 textAt(on?'MIB  '+Math.ceil(chase)+'s':'CLEAR',x-w+17,y+8,8,tint,'left',39);
 textAt(msg,x+w-6,y+8,8.6,honey,'right',w*2-64)
 }
 };
 steerKey=function(x,y,w,h,k,pressed){
 const side=k==='left'||k==='right',c=side?aqua:k==='up'?honey:'#ff91cf';
 card(x,y+1,w,h-2,7,fill(y,h,pressed?c:'#273f68',pressed?'#bfeeff':'#09122e'),pressed?white:c+'ab');
 const fg=pressed?navy:c;
 icon(side?k==='left'?'prev':'next':k,x+w/2,y+h*(side?.5:.34),Math.min(7,w*.18),fg);
 if(!side)textAt(k==='up'?'JUMP':'DUCK',x+w/2,y+h*.73,8.6,pressed?navy:white,'center',w-4)
 };
 function cueY(){return tabletHUD()?116:W<370?Math.max(H*.248,103):H*.248}
 function noticeBar(msg,sub,c,r=0,sign=''){
 let cy=cueY();
 let w=Math.min(W-32,Math.max(100,Math.max(msg.length*9.1,sub.length*6)+22));
 let h=sub?34:25;
 card(X-w/2,cy-h/2,w,h,7,'#07102bf0',c+'aa');
 if(sub)textAt(sub,X,cy-8,8.3,frost);
 if(sign)icon(sign,X-w/2+12,cy+(sub?5:0),5,c);
 textAt(msg,X+(sign?4:0),cy+(sub?5:0),14,c,'center',w-(sign?30:9),900,true);
 if(r)card(X-w/2+7,cy+h/2-2,(w-14)*Math.min(1,r),2,1,c,null)
 }
 function alertHUD(){
 let left=turn-dist;
 if(format===7&&turn>=1320&&1320-dist<40){noticeBar('FINISH',Math.ceil(1320-dist)+' M',aqua);return}
 if(left<=32){
 if(fork()){
 let y=cueY()-18;
 for(let t of [-1,1]){
 let c=t<0?aqua:honey,x=X+48*t;
 const picked=chosen===t;
 card(x-46,y,92,35,6,picked?fill(y,35,t<0?'#0f787b':'#91551d','#122346'):panel,c);
 if(picked){card(x-30,y+33,60,2,1,c,null);icon('star',x-t*34,y+10,4,c)}
 
 area(x,y,92,36,t<0?'tapL':'tapR');
 icon(t<0?'prev':'next',x+32*t,y+16,6,c);
 textAt(t<0?'SAFE':'RISK',x-t*5,y+11,13,c,'center',65,900,true);
 textAt(t<0?(format===4?'220M +300':'220M SHIELD'):'252M 3X COINS',x-t*5,y+25,8,white)
 }
 card(X-90,y+38,180*left/32,2,1,chosen?aqua:honey,null)
 }else noticeBar(chosen===dir?(dir<0?'LEFT SET':'RIGHT SET'):dir>0?'TURN RIGHT':'TURN LEFT',chosen===dir?'':Math.ceil(left)+' M',chosen===dir?aqua:chosen?pink:honey,left/32,dir>0?'next':'prev');
 return
 }
 if(bossFocus56())return;
 if(powers.jet){noticeBar('JETPACK','+50 PER COIN',honey);return}
 if(rush){noticeBar(smashes?'SMASH +'+smashPoints:'FOIL RUSH','',honey);return}
 let o=items.find(o=>!o.done&&((o.k==='gap'&&o.z-dist<runSpeed()*.64)||(['block','duck','jump'].includes(o.k)&&o.l===lane&&o.z-dist<runSpeed()*.68)));
 if(o){
 let safe=o.k==='duck'&&clearsGate(o.z-dist),c=o.k==='block'?pink:safe?aqua:honey;
 let msg={block:'DODGE',gap:'JUMP GAP',jump:'JUMP',duck:safe?'LOW':'DUCK'}[o.k];
 let sub=o.kind53?label53(o):({...threats,agent:'MEN IN BLACK',drone:'SPY DRONE',globe:'ROLLING GLOBE',ice:'ICE WALL'})[o.skin]||'';
 const cue=rowCue(o);
 if(cue){
 const y=cueY();
 card(X-67,y-18,134,36,7,panel,honey);
 textAt(cue[0],X,y-5,14,honey,'center',92,900,true);
 const exit=onlyExit(o);
 if(exit!==null)icon(exit>lane?'next':'prev',X+(exit>lane?52:-52),y-2,7,aqua);
 textAt(cue[1],X,y+9,9,white);
 card(X-60,y+16,Math.max(1,120*(o.z-dist)/(runSpeed()*.68)),2,1,honey,null);
 return
 }
 noticeBar(msg,sub,c,(o.z-dist)/(runSpeed()*.68),o.k==='block'?'dodge':o.k==='duck'?'down':'up')
 }else if(flash>0){
 let key=Object.keys(boosts).find(k=>notice.toUpperCase()===boosts[k][0]);
 if(key){
 let c=powerColors[key],y=cueY();
 card(X-52,y-12,104,24,8,panel,c);
 g.drawImage(emblems[key],X-50,y-11,22,22);
 textAt(boosts[key][0],X+9,y,12.3,c,'center',71,900,true)
 }else noticeBar(notice.toUpperCase(),'',aqua)
 }
 }
 function hud3(){
 let narrow=W<370;
 if(powers.warp>0)warpOverlay();
 box(0,0,W,74,fill(0,74,'#03071bca','#03071b00'));
 card(8,8,78,33,7,'#09112ce8');textAt(format===INFINITE?'DISTANCE':'SCORE',15,16,7.5,aqua,'left');
 textAt(format===INFINITE?Math.floor(dist)+' M':String(score).padStart(6,'0'),15,29,15,white,'left',66,900,true);
 card(W-95,8,54,33,7);g.drawImage(emblems[route>0?'risk':'coin'],W-90,11.5,13,13);textAt(coins,W-47,18,11.2,honey,'right',28);
 icon('file',W-84,32,5,aqua);textAt(files,W-47,32,10,white,'right',28);
 button('',W-22,10,26,27,'pause');
 if(narrow){
 textAt(format===INFINITE?'INFINITE':'LV '+shownLevel(), X-4,18,9.5,white,'center',W-186);
 textAt(format===INFINITE?score+' PTS':Math.floor(dist)+'M',X-4,32,8.6,aqua,'center',W-186);
 card(8,43,Math.min(85,pal[0].length*6+16),13,4,'#070f2cc9',null);
 card(11,46,2,7,1,aqua,null);textAt(pal[0],16,49.5,8.5,white,'left',72);
 card(W-61,43,53,13,4,'#070f2cc9',null);
 textAt('TURN X'+Math.min(streak+1,5),W-13,49.5,8.4,honey,'right');
 }else{
 rimMap();textAt((format===INFINITE?'INF  ':'LV '+shownLevel()+'   ')+pal[0],X-36,20,9.3,white,'right',X-132);
 textAt(format===INFINITE?score+' PTS':Math.floor(dist)+'M',X+36,20,10.4,white,'left',X-138);
 textAt('TURN X'+Math.min(streak+1,5),X+36,31,7.6,honey,'left')
 }
 let active=Object.keys(boosts).filter(k=>powers[k]>0);
 let dx=narrow?Math.min(33,(W-71)/Math.max(1,active.length)):0;
 active.forEach((k,i)=>{
 let c=powerColors[k],time=powers[k],frac=Math.min(1,time/boosts[k][1]);
 let x=8+i*dx,y=narrow?58:47+i*23,w=narrow?dx-2:82,h=narrow?17:20;
 if(time<2)c=gold;
 if(time<2)bloom(x+10,y+9,15,c+(Math.sin(runTime*11)>0?'82':'31'));
 card(x,y,w,h,5,panel,c+'99');
 let size=narrow?12:16;
 g.drawImage(emblems[k],x+1,y+.35,size,size);
 if(!narrow)textAt(boosts[k][0],x+21,y+9,7.9,c,'left',44);
 textAt(boostTime56(time),x+w-3,y+h/2-1,8.7,time<2?gold:white,'right',narrow?w-15:13);
 card(x+4,y+h-3,w-8,1.9,1,'#52617f',null);
 card(x+4,y+h-3,(w-8)*frac,1.9,1,c,null)
 });
 if(route&&turn-dist>32)textAt(route<0?'SAFE':'3X COINS',W-10,narrow?66:50,8,route<0?aqua:honey,'right');
 if(boss<0&&turns%2&&turn-dist>32){
 let x=narrow?W-34:W-43,t=narrow?66:49,w=narrow?52:68;
 card(x-w/2,t-6,w,13,4,panel);textAt((narrow?'SIG ':'SIGNAL  ')+bonusChain+' / 3',x,t+1,8,'#baff80')
 }
 alertHUD();
 box(0,H-53,W,53,fill(H-53,53,'#03092000','#030820cf'));
 let y=H-38-padInset44(),ready=charge>=capacity&&!powers.jet&&!rush,c=rush?honey:ready?aqua:'#a3c8ff',w=W<255?122:139;
 if(ready||rush)bloom(X,y,w*.55,c+(Math.sin(runTime*6)>0?'5a':'31'));
 card(X-w/2,y-11,w,24,7,ready?'#074040f7':rush?'#4e2609ef':panel,ready||rush?c:c+'80');icon('bolt',X-w/2+11,y,5.8,c);
 textAt(powers.jet?'JETPACK ACTIVE':rush?'RUSH  '+Math.ceil(rush)+'S':ready?'TAP TO RUSH':'FOIL RUSH   '+charge+' / 20',X+5,y-2,8.7,c,'center',w-25);
 for(let i=0;i<20;i++){
 let step=(w-28)/20,x=X-w/2+21+i*step;
 let lit=i<(rush?rush*4:charge);
 card(x,y+4,step-.84,3,1,lit?(ready||rush?c:i>=15?honey:aqua):'#414c6a',null)
 }
 if(ready)area(X,y-11,w,24,'rush');
 if(toast.length&&!busyRoad()){g.save();if(tabletHUD()){g.translate(W-6,77);g.scale((W-137)/158,1);g.translate(-X-79,78-H)}else if(controls&&W<370)g.translate(0,-padInset44());card(X-79,H-78,158,20,6,panel,honey);icon('award',X-67,H-68,6,honey);textAt(toast[0],X+5,H-68,9,white);g.restore()}
 if(format!==INFINITE)card(0,H-4,W,4,0,'#354360',null);card(0,H-4,W*regionProgress(),4,0,aqua,null);
 for(let t=1;t<order.length;t++)box(W*t/order.length-1,H-4,2,4,white);
 if(!controls)textAt((window.Archive||navigator.maxTouchPoints||matchMedia('(pointer:coarse)').matches)?'SWIPE TO MOVE, JUMP OR DUCK':W>340?'A / D   STEER      SPACE   JUMP      S   DUCK      C   VIEW      P   PAUSE':'ARROWS   MOVE  /  JUMP  /  DUCK',X,H-13,7.7,'#e0e6f9','center',W-18,700);
 wingOverlay()
 }
 cup=function(x,y,done){icon('award',x,y,7,done?honey:'#7784a9')};
 function modal(){
 let y=H/2-124;
 if(mode==='gear'){
 box(0,0,W,H*.265,fill(0,H*.265,'#070d27cc','#070d2700'));
 textAt('OUTFITS',X,H*.088,22,white,'center',W-20,900,true);
 let [name,req]=suits[viewSuit],free=best>=req;
 textAt(cast[ledger.cast][0],X,H*.144,12,honey);
 textAt(viewSuit?name:'ORIGINAL OUTFIT',X,H*.18,9,aqua);
 button('',X-Math.min(99,X-23),H*.416,32,37,'prev');button('',X+Math.min(99,X-23),H*.416,32,37,'next');
 let by=H*.674;
 card(X-91,by-6,182,100,10,panel);
 for(let i=0;i<suits.length;i++)card(X-47+i*20,by+2,14,4,2,i===viewSuit?honey:suits[i][2],null);
 textAt(free?(suit===viewSuit?'EQUIPPED':'UNLOCKED'):'UNLOCK AT '+req,X,by+19,10,aqua);
 textAt('BEST   '+best,X,by+31,8.5,frost);
 if(free&&suit!==viewSuit)button('EQUIP',X,by+41,137,24,'equip',2,true);
 button('BACK',X,by+70,79,17,'home');return
 }
 box(0,0,W,H,'#03081fbd');
 let w=Math.min(248,W-8);
 card(X-w/2,y-10,w,267,13,fill(y,255,'#19264a','#080d24'),'#738eb9');
 card(X-28,y-11,56,2,1,aqua,null);
 if(mode==='options'){options(y);return}
 if(mode==='awards'){awards(y);return}
 if(mode==='help'){
 textAt('HOW TO PLAY',X,y+19,17,honey,'center',190,900,true);
 let lines=[['STEER','Swipe sideways'],['JUMP','Swipe up or tap'],['DUCK','Swipe down or hold Duck'],['TURN','Follow the arrow before zero'],['FORK','Left shield / Right 3x coins'],['RUSH','20 coins, then tap Rush'],['VIEW','Tap the camera']];
 lines.forEach(([a,b],i)=>{let t=y+33+i*15;if(!(i%2))card(X-96,t,192,16,3,'#799bdd14',null);textAt(a,X-90,t+8,8.4,aqua,'left');textAt(b,X-47,t+8,8.8,white,'left',138,650)})
 Object.keys(boosts).forEach((k,i)=>{let x=X+(i-2)*38;g.drawImage(emblems[k],x-11,y+142,22,22);textAt(boosts[k][0],x,y+171,7,powerColors[k],'center',35)})
 }else{
 let paused=mode==='paused';
 textAt(paused?'PAUSED':cleared?'VICTORY':record?'NEW BEST':'RUN OVER',X,y+20,21,honey,'center',w-18,900,true);
 textAt(paused?pauseDetail():reason,X,y+42,10,aqua,'center',w-15);
 card(X-91,y+58,182,60,8,'#070e25','#6172a266');
 textAt('SCORE',X,y+68,8,frost);textAt(score,X,y+87,23,white,'center',164,900,true);textAt(bestLabel45()+'    CHAIN X'+peak,X,y+108,9,honey);
 for(let [i,key,val] of [[-1,'DISTANCE',Math.floor(dist)+'M'],[0,'COINS',coins],[1,'PAGES',files]]){
 textAt(key,X+i*64,y+130,7.4,frost);textAt(val,X+i*64,y+142,10.3,white)
 }
 button('OPTIONS',X-47,y+156,88,21,'options');button('SCORES',X+47,y+156,88,21,'board')
 }
 button(mode==='help'?'RUN':mode==='paused'?'RESUME':'RETRY',X,y+187,182,30,'go',2,true);
 if(mode==='paused')pauseActions(y);else button('MENU',X,y+225,85,19,'home')
 }
 const legacyDraw=draw;
 draw=function(){
 if(!vista)return legacyDraw();
 buttons=[];let home=['home','help','gear'].includes(mode)||(['options','awards'].includes(mode)&&menuFrom==='home');
 world(home);
 let shade=g.createRadialGradient(X,H*.47,Math.min(W,H)*.32,X,H*.48,Math.hypot(X,H*.5));
 shade.addColorStop(0,'#08092a00');shade.addColorStop(1,'#03081e66');box(0,0,W,H,shade);
 if(mode==='home')menu();
 else if(mode==='run')hud3();
 else if(mode==='routes')routePanel();
 else modal()
 };
}
if(vista)neonUI();