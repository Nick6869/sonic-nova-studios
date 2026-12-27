'use strict';
// Completion is committed before the film starts. Replays never call finishTrip.
let filmTime57=0,filmReturn57=false;
const halo57=()=>ledger.discComplete===true&&ledger.halo57!==false;
function wrapCampaign57(){
 const premiere=!ledger.discComplete;
 if(premiere)ledger.cash+=1000;
 ledger.discComplete=true;
 ledger.final57=[Math.floor(dist),score,files,coins,bossWins,stats43.turns,peak];
 finishTrip('ALL 30 LEVELS CLEAR',true);
 playFilm57(false)
}
function playFilm57(replay){
 filmReturn57=replay;filmTime57=0;deckPage='';mode='finale';buttons=[];menuFocus='';swipes.clear();padKeys.clear();releaseDuck();
 cue57('clear')
}
function filmInput57(k){
 if(k==='halo57'&&ledger.discComplete){ledger.halo57=!halo57();bankSave();tone(630);return true}
 if(k==='replay57'&&ledger.discComplete){playFilm57(true);return true}
 if(mode!=='finale')return false;
 if(k==='skip57'||k==='go'&&filmTime57<19){filmTime57=19;buttons=[];return true}
 if(k==='again57'){playFilm57(filmReturn57);return true}
 if(k==='home'||k==='back'||k==='pause'||k==='go'||k==='modes'){
  mode='home';boss=ride=news=tech=-1;pal=areas[0];dist=pan=bank=0;buttons=[];
  if(k==='go'||k==='modes'){format=INFINITE;hubAction('modes')}
  else if(filmReturn57&&k!=='home')deckPage='records'
 }
 return true
}
function advanceFilm57(dt){
 if(mode!=='finale'||document.hidden||filmTime57>=19)return;
 const prev=filmTime57;filmTime57+=dt;
 for(const [t,s] of [[1.75,'break'],[5.2,'wake'],[10.5,'reveal'],[13,'clear']])if(prev<t&&filmTime57>=t)cue57(s)
}
function oval57(x,y,w,h,c){
 g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);g.fill()
}
function shade57(a,b){
 const m=g.createLinearGradient(0,0,0,H);m.addColorStop(0,a);m.addColorStop(1,b);box(0,0,W,H,m)
}
function stars57(t){
 for(let i=0;i<102;i++){
  const r=i%8?1:2;
  box(rand(7*i+2)*W,mod(rand(i+33)*H+t*(i%4),H),r,r,i%4?'#9afaff99':'#ffe4b9')
 }
}
function disk57(x,y,r,other,t){
 g.save();g.translate(x,y);g.scale(r/100,r/100);
 for(let i=6;i>0;i--)oval57(0,2,100+i*2,25+i*2,other?'#fb5ebe09':'#1ae9ff0f');
 for(let j=14;j>=0;j-=2)oval57(0,j,100,25,j===14?'#ffc976':j<5?'#fffaff':j===8?'#5274b9':'#233152');
 oval57(0,0,100,25,other?'#7351af':'#147bbc');
 g.save();g.beginPath();g.ellipse(0,0,98,24,0,0,Math.PI*2);g.clip();
 for(let j=0;j<32;j++){
  const a=j*.61,xx=Math.cos(a)*(24+j*2.2),yy=Math.sin(a)*(5+j*.53);
  oval57(xx,yy,7+rand(j)*13,1+rand(j+3)*4,other?(j%3?'#ffa366':'#ffcf81'):(j%3?'#7ee295':'#ffeea5'))
 }
 for(let j=0;j<14;j++)oval57(mod(t*3+rand(j+2)*200,200)-100,rand(j+19)*41-21,12,1.2,'#e5ffff99');
 g.restore();
 g.strokeStyle=other?'#ffc085':'#92fff6';g.lineWidth=1;g.beginPath();g.ellipse(0,0,99,24,0,0,Math.PI*2);g.stroke();
 if(!other){
  for(let j=-4;j<=4;j++){
   const h=4+rand(j+10)*10;
   box(j*7-3,-h-8,6,h,'#143956');box(j*7,-h-7,2,2,gold)
  }
  for(let j=-2;j<=2;j++){box(65+j*4,-13,1,14,white);oval57(65+j*4,-13,2,2,ice)}
  g.strokeStyle='#80ffff88';g.beginPath();g.ellipse(0,0,97,50,0,Math.PI,Math.PI*2);g.stroke()
 }
 g.restore()
}
function badge57(x,y,s=1){
 g.save();g.translate(x,y);g.scale(s,s);poly('#ff6957',-7,3,-9,16,0,12,9,16,7,3);
 oval57(0,0,12,12,gold);oval57(0,0,10,10,'#162143');
 oval57(0,3,8,2.5,ice);oval57(0,-1,5,1.6,gold);
 poly(white,0,-9,1,-6,4,-5,1,-4,0,-2,-1,-4,-4,-5,-1,-6);
 g.restore()
}
function finale57(){
 buttons=[];const t=filmTime57,still=ledger.motionReduced,anim=still?0:t;
 const fit=Math.min(W/234,H/394,1.56);
 g.save();shade57('#060e27','#21225e');stars57(anim);
 if(t<3.1){
  // The last lane punches through a painted sky.
  const cut=still?(t>=1.75?1:0):smooth((t-1.75)/1.28),s=fit*(1+cut*.5);
  const mid=H*.43;
  for(let j=-3;j<=3;j++)poly(j%2?'#244c7c':'#18365c',X+j*15,mid,X+(j+1)*15,mid,X+(j+1)*W*.22,H,X+j*W*.22,H);
  for(let k of [-1,1]){
   g.save();g.translate(X+k*cut*W*.68,mid);g.scale(k,1);
   box(0,-H,W,H+12,'#326397');box(0,-77,W,85,'#84ddf5');
   for(let j=0;j<7;j++)oval57(29+rand(j)*X,-41+rand(j+1)*30,22,7,'#effaff');
   box(0,-3,W,18,'#17213e');
   for(let j=0;j<W/20;j++)poly(gold,j*20,-1,j*20+9,-1,j*20+1,12,j*20-8,12);
   box(0,-H,2,H+14,white);g.restore()
  }
  if(t<1.75){panel45(X-89,mid-107,178,30,'#151d38',4);text45('END OF REALITY',X,mid-92,15,gold)}
  if(!still&&cut>0)for(let i=0;i<36;i++){
   const a=i*2.4,r=cut*(120+rand(i)*170);
   box(X+Math.cos(a)*r,mid-18+Math.sin(a)*r+cut*cut*90,4+i%4,3+i%6,[ice,white,gold][i%3])
  }
  const u=still?.6:Math.min(1,t/2.7);
  runner(X,H*.89-u*H*.4-31*Math.sin(Math.PI*cut),s*(2.1-u),0,t>1.5,anim*14)
 }else if(t<8.65){
  // Concentric banks of terminals. A night clerk finally looks up.
  const pan=still?1:smooth((t-3.1)/2.2);
  shade57('#090f24','#365783');
  g.save();g.translate(X,H*.48);g.scale(fit*(.7+.32*pan),fit*(.7+.32*pan));
  for(let i=-8;i<=8;i++){
   const dx=i*48;
   for(let j=0;j<3;j++){
    const y=-157+j*38+Math.min(28,Math.abs(i)*3);
    panel45(dx-23,y,46,36,'#090f25',4);box(dx-20,y+3,40,25,'#114065');
    if((i+j)%2===0)disk57(dx,y+16,.158*100,false,anim);
    else for(let k=0;k<8;k++){const h=5+12*rand(i+j+k)+2*Math.sin(anim*4+k);box(dx-16+k*4,y+25-h,2,h,k%3===0?gold:ice)}
    box(dx+9,y+31,8,2,j%2?ice:pink)
   }
  }
  for(let i=-7;i<=7;i++)for(let j=0;j<3;j++){
   const x=i*54+(j%2)*24,y=-46+j*32;
   box(x-23,y,49,27,'#0b1935');box(x-20,y+2,43,14,'#2f6493');
   for(let k=0;k<6;k++)box(x-18+7*k,y+19,4,2,k%2?gold:ice)
  }
  panel45(-91,-105,182,27,'#080e25',3);text45('FEDERAL SKY CONTROL',0,-92,13,ice);
  const look=still?(t<5.2?0:1):smooth((t-4.6)/.63);
  panel45(-43,-26,86,93,'#090c22',18);
  oval57(0,57,41,44,'#548da6');poly(white,-19,19,0,46,19,19);box(-4,38,8,27,'#ac4161');
  g.save();g.translate(0,12-20*look);g.rotate(-.19*(1-look));
  panel45(-26,-29,52,60,'#ffa667',14);
  for(let j=-2;j<=2;j++)oval57(j*10,-26+Math.abs(j)*4,9,8,'#454563');
  for(let k of [-1,1]){
   oval57(k*27,4,5,7,'#e77b58');panel45(k*12-11,-7,22,14,ink,3);
   box(k*12-8,-4,16,8,white);box(k*12-1,1-4*look,4,3+look,ink);box(k*12-6,8,12,2,'#c75d4e')
  }
  box(-3,-2,6,2,ink);box(-7,19,14,2,ink);g.restore();
  box(-500,55,1000,72,'#141e38');box(-500,57,1000,3,'#f5b755');
  panel45(-46,63,92,23,'#08203e',3);text45('SHIFT  7,311',0,75,11,gold);
  box(45,34,24,21,white);text45('NO',57,45,9,ink);
  for(let i=0;i<3;i++)oval57(56+Math.sin(anim*3+i)*3,31-i*6,2,3,'#ffffff55');
  g.restore();
  if(t>5.15){
   const y=H*.48+fit*96;
   panel45(X-102,y,204,48,'#fff4cd',9);poly('#fff4cd',X-9,y,X+6,y-10,X+7,y);
   text45('"You\'re not supposed',X,y+15,13,ink);text45('to be back here."',X,y+32,13,ink)
  }
 }else if(t<19){
  const pull=still?1:smooth((t-8.65)/3.35),r=Math.min(W*.405,H*.319);
  const a=r*(3.8-3.42*pull),cy=H*.38;
  disk57(X,cy+r*.18+(1-pull)*H,r*(2-pull),true,anim);
  disk57(X,cy-r*.025,a,false,anim);
  if(t>=12){
   text45('CONGRATULATIONS!',X,H*.135,14,gold,W-20);
   text45('YOU WERE RIGHT.',X,H*.65,19,white,W-20);
   text45('UNFORTUNATELY, IT GETS WEIRDER.',X,H*.715,11,ice,W-20);
   if(t>15){
    text45('A SONIC NOVA STUDIOS GAME',X,H*.805,10,gold,W-20);
    text45('Sky maintenance  /  Still hiring',X,H*.848,9,white,W-20)
   }
  }
 }else{
  const y=H/2-166,w=Math.min(W-12,272);
  panel45(X-w/2,y,w,332,'#091932f9',14);
  if(!still)for(let i=0;i<40;i++)box(X+(rand(i)-.5)*(w-8),y+mod(rand(i+13)*96+anim*21,96),2,3,[gold,ice,pink][i%3]);
  badge57(X,y+28,1.34);text45('FULL CIRCLE',X,y+62,19,gold);text45('30 / 30    CAMPAIGN COMPLETE',X,y+79,10,white);
  text45('DOUBLE DISC HALO UNLOCKED',X,y+99,10,ice);
  const stats=ledger.final57;
  if(Array.isArray(stats)&&stats.length===7){
   text45('LAST FINISHING RUN',X,y+121,9,'#a8bcdf');
   ['METRES','SCORE','PAGES','COINS','BOSSES','TURNS'].forEach((key,i)=>{
    const x=X+(i%3-1)*(w-10)/3,v=y+142+Math.floor(i/3)*36;
    text45(key,x,v,8,ice);text45(String(stats[i]),x,v+14,12,white,(w-17)/3)
   });
   text45('BEST CHAIN   x'+stats[6],X,y+208,10,gold)
  }else{
   text45('YOUR CAMPAIGN RECORD',X,y+139,10,ice);
   text45('Best score   '+(ledger.highs.CAMPAIGN||0),X,y+163,13,white);
   text45('Best chain   x'+personal,X,y+185,10,gold)
  }
  button('KEEP PLAYING',X,y+221,w-26,34,'modes',1,true);
  button('REPLAY',X-46,y+264,86,25,'again57');button('HOME',X+46,y+264,86,25,'home');
  button('HALO  '+(halo57()?'ON':'OFF'),X,y+296,178,24,'halo57')
 }
 if(t<19)button('SKIP',W-37,H-35,62,24,'skip57');
 g.restore();drawFocus()
}
