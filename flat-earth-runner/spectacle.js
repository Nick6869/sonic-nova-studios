'use strict';
function extraLand(zone,n,t,d,small=false){
 if(zone>=20)return farLand(zone,n,t,d,small);
 let i=zone-10,c=pal[10],h=(small?1:1.6)+t*2,a=clock+n;
 switch(i){
 case 0:
 for(let s of [-1,0,1]){
 d('r',s?pink:gold,s*.6,h*.42,0,.23,h*(s?.8:1.4),.23,0,0,-s*.34);
 d('e',ice,s*.8,h+mod(a+s,2),0,.09)
 }break;
 case 1:
 d('b','#ffe6bf',0,h/2,0,2,h,2);d('s','#76b2ab',0,h,0,1,h*.45,1);
 for(let s=-1;s<2;s++)d('c',white,s*.76,h/2,1.04,.14,h,.14);break;
 case 2:
 d('c',white,0,h*.5,0,.72,h,.72);d('d','#e74556',0,h,0,.82,.5,.82);
 for(let s=-1;s<2;s++)d('s','#edffff',s*.53,h+.8+Math.cos(a+s)*.32,0,.74,.43,.8);break;
 case 3:
 d('c','#5e3428',0,1,0,.23,2,.23);
 for(let j=0;j<3;j++)d('p',['#123953','#076d58','#48be65'][j],0,1+j*h*.45,0,1.6-.32*j,h*.95,1.6-.32*j);break;
 case 4:
 d('b','#71263f',0,h*.5,0,.55,h,.52);d('e',gold,0,h,0,.84);
 d('ring','#ff6933',0,h,0,1.22,1.22,1,a*.54);break;
 case 5:
 d('p','#ffb631',0,h*.57,0,1.83,h*1.5,1.83);
 d('e',white,0,h*.71,.88,.45,.29,.2);d('e',ink,Math.sin(a)*.22,h*.71,1.07,.14);break;
 case 6:
 for(let j=-1;j<=1;j++){
 let y=h*(1+.48*Math.sin(a+j));d('glass',c,j*.69,y*.5,0,.6,y,.63);
 d('l',c,j*.69,y,0,.61,.12,.64)
 }break;
 case 7:
 d('b','#6a5bcb',0,h*.5,0,.45,h,.42);d('ring',pink,0,h,0,1.21,1.21,1,0,a*.5);
 d('e',gold,0,h,0,.7,.7,.18,0,a*.5);break;
 case 8:
 for(let j=-1;j<=1;j++)d('r',j?ice:white,j*.64,h*.48,0,.58,h*(j?1:1.6),.52,0,0,-j*.32);break;
 case 9:
 d('b','#453966',0,h/2,0,1,h,1);d('c',gold,0,h,0,1.2,.4,1.2);
 for(let j=0;j<6;j++)d('b',gold,0,h,0,3,.26,.32,0,a*.4+j*.524)
 }
}
function monument(zone,d,p){
 let t=clock,x=Math.min(13,innerWidth/innerHeight*12),s=Math.min(1,.46+innerWidth/innerHeight*.45);
 p(x,4+Math.sin(t)*.45,-24,-.46,0,0,s*2);
 extraLand(zone,7,.51,d);
 if(zone===10||zone===18){
 d('s','#258178',0,0,0,2,.85,1.1);d('s','#72d385',-1.64,.64,0,.76);
 d('e',gold,-1.92,.81,.66,.14);d('p','#40b895',2,0,0,.81,1.73,.8,0,0,-1)
 }else{
 d('c','#172047',0,0,0,2.41,.5,2.41);d('ring',pal[10],0,.22,0,2.4,2.4,1,1.57);
 d('beam',pal[10],0,-4,0,3.2,8,3.2,Math.PI)
 }
}
function character3(d){
 let h=ledger.hat;
 // Details face the chase camera.
 if(h===2){
 let a=clock*3;
 d('s','#fff29b',-.1+.17*Math.sin(a),1.91+.09*Math.cos(a),.45,.118,.079,.035);
 for(let j=-1;j<=1;j++)d('b','#d28534',-.1+.17*Math.sin(a)+j*.052,1.91+.09*Math.cos(a),.485,.019,.09,.01)
 }
 if(h===3){d('c',ink,0,2.34,0,.086,.041,.086);d('c',white,0,1.73,0,.452,.072,.452)}
 if(h===4)for(let j=-2;j<=2;j++)d('s',ink,j*.13,1.91,.406-.029*j*j,.036);
 if(h===7)for(let j=-2;j<=2;j++)d('b',ink,j*.124,2.36-.02*j*j,.232,.035,.15,.039,0,0,-j*.24);
 if(h===9){
 const a=clock*2;d('s',white,.72*Math.sin(a),1.94+.18*Math.cos(a),.72*Math.cos(a),.104);
 d('s','#bfd1ef',.72*Math.sin(a)+.03,1.98+.18*Math.cos(a),.72*Math.cos(a)+.08,.034)
 }
 if(h===1||h===8||h===6||!h){
 for(let j=0;j<8;j++){let a=j*Math.PI/4;
 d('s',j===0?ice:'#586585',.522*Math.sin(a),1.58,.515*Math.cos(a),.038)}
 }
 if(!h){d('foil','#e3f5ff',0,1.878,0,.58,.72,.57);return}
 if(h===1)for(let t of [-1,1]){
 d('c',ink,t*.32,2,0,.026,.45,.026);
 d('s','#b7cde5',t*.32,2.19,0,.31,.081,.31,.45,0,-t*.48);
 d('e',ice,t*.388,2.31,.096,.04)
 }
 if(h===2){
 for(let j=0;j<4;j++)d('b',ink,.35,1.97-j*.075,.428,.089,.031,.021);
 for(let j=-2;j<=2;j++)d('b',ink,j*.129,1.9,-.42,.054,.32,.022)
 }
 if(h===3)d('shell',ink,0,1.55,0,1.26,.11,1.26);
 if(h===4)for(let j=0;j<15;j++)d('s',ink,.523*Math.sin(j*.419),1.785,.523*Math.cos(j*.419),.052);
 if(h===5)for(let t of [-1,1])d('s',ink,t*.21,1.84,-.44,.099,.108,.02);
 if(h===2){d('b',ink,-.074,1.91,-.421,.68,.42,.035);d('l',ice,-.094,2.03,-.449,.44,.037,.021);d('e',pink,.375,2,-.44,.061)}
 if(h===7){d('s',ice,0,2,-.36,.25);d('s',ink,.055*Math.sin(clock),2,-.54,.13);d('e',white,.057,2.08,-.66,.046)}
 if(h===6){d('s',white,0,1.86,-.35,.18,.097,.057);d('s',ink,0,1.86,-.41,.062)}
 if(h===5){d('b','#d49754',0,1.86,0,1.03,.68,.87);d('b','#ffcb79',0,2.15,0,1.09,.13,.92);d('b','#ba7238',0,1.83,.44,.06,.48,.02);return}
 if(h===6){d('s',white,0,1.86,.35,.18,.097,.057);d('s',ink,0,1.86,.41,.062)}
 if(h===4)for(let t of [-1,1])d('ring','#cadfed',t*.59,1.62,0,.15,.1,.5);
 if(!h)return;
 let c=h===8?gold:h===3?'#ff6520':h===6?'#efaa24':h===5?'#d0985f':white;
 d('c',c,0,1.58,0,.56,.092,.56);
 if([3,6,8].includes(h))d(h===8?'foil':h===6?'obelisk':'p',c,0,1.97,0,.56,.85,.56);
 if(h===3)d('c',white,0,1.96,0,.31,.15,.31);
 if(h===2||h===5){d('shell',c,0,1.9,0,1,.63,.83);d('b',ink,-.1,1.91,.42,.67,.41,.03);d('e',pink,.37,2,.43,.07)}
 if(h===1||h===4){d('s','#9dbacf',0,1.69,0,.56,.34,.55);for(let j=-2;j<=2;j++)d('s',ink,j*.15,1.8,.52-.03*j*j,.046);
 if(h===1){d('c',ink,0,2,0,.03,.95,.03);d('e',pink,0,2.52,0,.12)}}
 if(h===7){d('s',white,0,1.95,0,.46);d('s',ice,0,2,.36,.25);d('s',ink,.065*Math.sin(clock),2,.54,.13);d('e',white,.06,2.08,.661,.036)}
 if(h===9){d('s','#2087fb',0,1.94,0,.463);d('ring',ice,0,1.94,0,.56,.56,.4,1.33);for(let j=0;j<6;j++){let a=j*1.047;d('r','#68da62',.401*Math.sin(a),1.94+.11*Math.cos(3*a),.401*Math.cos(a),.134,.156,.109)}}
}
function vehicle3(d,p,x,y){
 let r=onRide(ride)?ride:-1;
 if(r<0&&hasTech(1))r=7;
 p(x,y,0,0,0,-lean*.16);
 if(hasTech(3)||hasTech(9)||rush&&powers.shield)d('glow',hasTech(9)?'#7e16bc':ice,0,1.46,0,1.61,1.8,1.61);
 if(hasTech(4))for(let k of [-1,1])d('b',gold,k*.32,.31,0,.62,.6,1.25);
 if(r===0){
 for(let j=0;j<8;j++){let a=j*Math.PI/4;d('b',gold,.7*Math.sin(a),.24,.7*Math.cos(a),.052,.047,1.26,0,a)}
 d('ring',white,0,.24,0,1.31,1.71,.74,1.57)
 }
 if(r===7)for(let t of [-1,1])d('s',ice,t*1.26,.27,0,1.37,.12,.86,0,0,t*.21);
 if(r===2){d('s','#6b8dba',0,.04,0,1.47,.31,1.86);for(let j=0;j<8;j++){let a=clock*2+j*.785;d('e',gold,1.39*Math.sin(a),.12,1.78*Math.cos(a),.086)}}
 if(r===0||r===2||r===7){
 let c=r===2?'#79ff58':r===0?gold:ice;
 d('s','#45457b',0,.04,0,1.35,.25,1.76);d('ring',c,0,.08,0,1.35,1.76,.84,1.57);
 if(r===2)d('glow',ice,0,.57,0,1.35,2.61,1.52);
 for(let i=-2;i<=2;i++)d('e',c,i*.46,.04,1.77-i*i*.11,.086)
 }else if([1,3,9].includes(r)){
 let c=r===1?white:r===3?pink:gold;
 d('b','#263453',0,-.07,0,1.85,.28,2.45);
 for(let k of [-1,1]){
 for(let z of [-1,1]){
 d('c',ink,k*.91,-.16,z*.89,.33,.31,.33,0,0,1.57);
 d('c',c,k*1.08,-.16,z*.89,.196,.061,.196,0,0,1.57);
 d('b',ink,k*1.12,-.16,z*.89,.034,.058,.34,dist*3)
 }
 if(r===3){for(let j=-3;j<=3;j++)d('b','#c4e3f8',k*.92,.56,j*.36,.045,.92,.04);
 d('b',pink,0,1.1,1.14,1.92,.104,.095)}
 if(r===9)for(let j=-1;j<=1;j++)d('b','#604233',k*.93,.18+j*.18,0,.18,.15,2.39);
 
 if(r!==3)d('shell',c,k*.92,.28,0,.11,.65,2.42);
 if(r===1)d('b',ink,k*.93,1.6,-1,.09,3.92,.09);
 }
 if(r===1)d('b',gold,0,3.59,-.64,2.17,.13,1.65);
 for(let j=0;j<4;j++)d('b',c,0,j*.19,1.2,1.88,r===3?.06:.19,.12)
 }else if(r===5||r===8){
 for(let k of [-1,1])d('shell',r===5?gold:pink,k*1.65,1.41,0,2.74,.15,1.37,0,k*.43,k*.28)
 }else if(r===6){
 d('s','#aa542d',0,.16,-.69,.76,.81,.72);
 for(let k of [-1,1]){d('s','#924227',k*.72,.05,.15,.47,.74,.47);d('s','#eca960',k*.72,.57,.11,.37,.28,.42)}
 d('s','#7b402b',0,-.05,0,1,.74,.9);
 for(let k of [-1,1])d('s','#b97449',k*.67,-.6,Math.sin(dist*.62)*k*.63,.5,.4,.81)
 }else if(r===4)for(let k of [-1,1]){d('s',white,k*.42,.28,0,.44,.38,.77);d('ring',ice,k*.42,.26,0,.45,.78,.44,1.57)}
}
function pixelHorizon(){
 let i=zoneIndex()-10;
 for(let k=0;k<2;k++)for(let j=-1;j<W/80+1;j++){
 let x=j*80-mod(dist*(.1+k*.13),80),h=14+rand(j+zoneIndex())*15;
 poly(k?pal[6]+'80':pal[10]+'44',x-62,Y,x,Y-h-k*6,x+62,Y)
 }
 if(i<0||enhanced51()&&['forest','reef','orbit','cave','floe','range','garden','relic'].includes(atlas52[i+10][0]))return;
 for(let j=0;j<W/24+1;j++){
 let x=j*24-mod(dist*.23,24),h=19+rand(j+i*13)*35,y=Y-h,c=pal[10];
 if([3,5,8,10,12,18].includes(i)){
 poly(pal[6],x-25,Y,x,y,x+25,Y);poly(c,x-6,y+h*.25,x,y,x+4,y+h*.25)
 }else{
 box(x-9,y,18,h,pal[6]);box(x-9,y,18,2,c);
 for(let a=5;a<h;a+=6)box(x-5,y+a,9,2,c+'99');
 if(i%2)oval(x,y,10,6,c);else if(i===4||i===0)oval(x,y-8,7,7,c)
 }
 }
}
function pixelBoss(){
 if(boss<0)return;
 let u=win?bossExit43():Math.max(0,stagePos()-166)/28;if(u>1)return;
 const motion=!ledger.motionReduced,entry=motion?1-smooth(stagePos()/22):0;
 const impact=motion?Math.sin(retaliation*Math.PI/.48):0;
 const side=boss%2?1:-1,c=bossColors56[boss];
 g.save();g.translate(X+W*.31+(motion?Math.sin(runTime)*7+side*entry*34+impact*7:0),Y-16-(motion?u*side*105+entry*(boss%3-1)*63+impact*9:0));
 if(motion)g.rotate(u*(boss-4.5)*2+side*impact*(.18+boss*.03)+entry*side*.6);
 if(win)g.globalAlpha*=Math.max(0,1-u*u);
 if(motion&&(win||entry||impact))for(let j=0;j<16;j++){
 const a=j*Math.PI/8+side*(u*2+entry+impact*.2),r=30+u*(boss===9?65:39)+entry*18+impact*9;
 box(r*Math.sin(a),r*Math.cos(a),boss===9?6:3,4,j%2?c:white)
 }
 pixelAura51();bossTrim52();oval(0,0,27,25,ink);oval(0,0,22,20,c);
 if(boss>=5){
 let toneColor=['#97532e','#2b86db','#ffcc8d','#e7dfba','#45e387'][boss-5];
 if(boss===5){
 for(let j=0;j<16;j++)oval(Math.cos(j*.393)*23,Math.sin(j*.393)*20,6,7,'#5a2b26');
 oval(0,0,21,19,toneColor);oval(0,6,13,10,'#d28957');box(-5,2,10,4,ink)
 }else if(boss===6){
 oval(0,0,24,23,toneColor);oval(-8,-9,10,7,'#93da52');oval(10,9,6,10,'#93da52');
 box(-29,0,58,2,gold);box(-2,-29,4,5,gold)
 }else if(boss===7){
 box(-19,-16,38,31,toneColor);box(-22,-22,44,12,'#733728');
 poly(white,-18,14,18,14,0,27);poly(pink,-5,14,5,14,0,28);
 for(let k of [-1,1]){box(k*23-6,3,12,16,white);box(k*23-4,6,8,2,ink);box(k*23-4,10,6,2,ink)}
 }else if(boss===8){
 oval(0,0,24,23,toneColor);
 for(let j=0;j<8;j++)oval(18*Math.sin(j*.785),17*Math.cos(j*.785),j%3+2,j%3+2,'#aea494')
 }else{
 box(-25,-18,50,34,'#465482');box(-22,-15,44,28,ink);
 for(let k=-2;k<=2;k++)box(k*7-1,-13,2,5+3*Math.sin(clock*7+k),toneColor);
 box(-4,16,8,5,white);box(-13,20,26,3,'#737a9e')
 }
 for(let k of [-1,1]){
 oval(k*9,-3,6,5,boss===9?toneColor:white);box(k*9-3,-4,5,5,ink);
 if(boss!==9)poly(ink,k*16,-13,k*3,-7,k*3,-4,k*16,-10)
 }
 box(-7,8,14,3,boss===9?toneColor:ink);box(-4,8,3,2,white)
 }else if(boss===4){oval(0,0,16,16,white);oval(-3,0,9,9,ink);box(-7,-6,4,4,white)}
 else{
 box(-22,-10,44,9,ink);box(-18,-7,12,2,pink);box(6,-7,12,2,pink);
 if(boss%3===0)poly(gold,-10,0,10,0,0,11);else box(-10,4,20,4,white);
 box(-21,-20,42,4,ink);box(-13,-28,26,9,ink);box(-3,-25,6,6,gold)
 }
 g.restore()
}
function pixelHat(rear=false){
 let h=ledger.hat;if(!h)return;
 box(-8,0,17,8,ink);
 if(h===5){box(-8,-3,16,11,'#be7943');box(-7,-2,12,9,'#ffcb81');box(-8,-3,16,2,'#e49c54');if(rear)box(-1,-1,2,7,'#cf8042');else for(let x of [-5,2])box(x,2,3,3,ink);return}
 if(h===2){box(-9,-2,18,10,white);box(-8,-1,12,8,ink);box(-7,0,9,2,'#526998');box(5,0,3,2,pink);box(5,4,2,2,ink);return}
 if(h===4){oval(0,3,9,5,'#adc6dd');for(let x=-6;x<=6;x+=3)box(x,2,1,2,ink);box(-11,6,22,2,white);return}
 if(h===1){oval(0,4,10,4,ice);box(-9,2,18,2,ink);box(0,-5,1,9,white);oval(0,-5,2,2,pink);return}
 if(h===9){oval(0,4,11,5,'#3475ea');oval(-3,3,5,2,'#70eb72');box(3,4,5,2,'#70eb72');box(-10,7,20,1,white);return}
 let c=[white,ice,white,'#ff6520',white,'#cca361',gold,white,gold,ice][h];
 if([3,6,8].includes(h)){poly(c,-9,7,0,-6,9,7);poly('#48203955',0,-6,0,7,9,7);
 if(h===3){box(-4,0,8,2,white);box(-10,6,20,2,c)}
 if(h===6){oval(0,3,4,2,white);oval(0,3,2,2,ink)}
 if(h===8)poly(white,-5,5,0,-5,-2,4)}
 else if(h===7){oval(0,1,7,7,c);oval(0,1,4,4,ice);oval(0,1,2,2,ink)}
 else if(h===2||h===5){box(-8,-2,16,9,c);box(-6,0,9,5,ink)}
 else{oval(0,4,10,4,c);box(-6,3,12,2,h===9?'#60c669':ink);if(h===1){box(0,-4,1,8,white);box(-1,-5,3,3,pink)}}
}
function pixelRide(x,y,previewRide){
 let r=previewRide??(onRide(ride)?ride:-1);if(r<0&&hasTech(1))r=7;if(r<0)return;
 let c=[gold,white,ice,pink,white,gold,'#b97449',ice,pink,gold][r];
 oval(x,y,32,9,ink);oval(x,y-3,31,6,c);
 for(let k of [-1,1]){
 if([1,3,9].includes(r)){box(x+k*24-6,y-21,12,19,c);box(x+k*24-6,y,12,12,ink)}
 else if(r===5||r===8)poly(c,x,y-25,x+k*56,y-38,x+k*46,y-20,x,y-16);
 else if(r===6||r===4)oval(x+k*19,y+7*Math.sin(dist+k),12,11,c);
 else box(x+k*17,y,7,3,white)
 }
}
