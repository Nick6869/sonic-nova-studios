'use strict';
// Local space is one lane wide. The same miniature is used by both renderers.
// The last parameter selects a projectile instead of roadside freight.
function miniature53(d,id,t,bossId=-1){
 const {sin,cos,PI}=Math,navy='#161e39',red='#f53438',steel='#5979a0',cream='#ffefd3',green='#43bf55',orange='#ff8424',brown='#834226';
 const [,base,lit]=atlas52[id],b=sin(t*4+id);
 function bar(c,x,y,w,h,z=0,l=.4,a=0){d('b',c,x,y,z,w,h,l,0,0,a)}
 function dot(c,x,y,r,h=r,z=0,l=r){d('s',c,x,y,z,r,h,l)}
 function rod(c,x,y,r,h,z=0,a=0){d('c',c,x,y,z,r,h,r,0,0,a)}
 function hoop(c,x,y,r,z=.53,tilt=0,yaw=0){d('ring',c,x,y,z,r,r,1,tilt,yaw)}
 function spike(c,x,y,r,h,a=0){d('p',c,x,y,0,r,h,r,0,0,a)}
 const pair=fn=>{fn(-1);fn(1)};
 function lens(x,y,z=.54){
  dot(navy,x,y,.29,.29,z,.08);dot(white,x,y,.226,.226,z+.06,.06);dot('#0b769c',x+.04*b,y,.15,.16,z+.105,.051);dot(navy,x+.05*b,y,.09,.1,z+.143,.04);dot(white,x-.05,y+.05,.054,.054,z+.178,.03)
 }
 if(bossId>=0){
  // Each boss actually fires a piece of its own equipment.
  switch(id){
   case 0: // runaway cow
    bar(cream,0,0,1.38,1.05,0,1);
    pair(s=>{dot(navy,s*.66,.22,.26,.16);spike(gold,s*.4,.61,.16,.38,-s*.41);dot(navy,s*.31,.14,.106,.14,.51);rod(navy,s*.51,-.59,.127,.31)});
    dot('#ff9ea4',0,-.22,.56,.27,.5,.21);pair(s=>dot(brown,s*.18,-.2,.069,.078,.71));break;
   case 1:
    dot('#277fab',0,0,.72,.6,0,.92);dot(cream,0,-.19,.62,.4,.31,.67);
    pair(s=>{spike(red,s*.66,.12,.256,.66,-s*1.45);dot(navy,s*.27,.16,.091,.11,.842)});
    spike(red,0,.62,.19,.42);dot(orange,0,-.116,.298,.149,.97,.07);break;
   case 5:
    dot('#22739f',0,0,.81,.74,0,.43);for(let j=0;j<4;j++){let a=t*4+j*1.57;dot(ice,.49*sin(a),.49*cos(a),.224,.187,.42,.12)}lens(0,0);break;
   case 6:case 15:
    bar(gold,0,0,1.49,1.36,0,.32);bar('#c0faff',0,0,1.313,1.18,.2,.12);bar(white,-.36,.06,.092,1,.3,.04,-.4);lens(.07,.06,.32);break;
   case 8:
    bar(steel,0,0,1.29,1.28,0,.93);bar(navy,0,0,1.1,1.07,.51,.14);for(let j=0;j<3;j++)bar(j===2?gold:ice,0,j*.29-.29,.78,.174,.6);bar(cream,0,.68,.54,.19);break;
   case 11:case 27:
    bar(red,0,-.45,1.94,.31,0,.92);bar(navy,0,-.26,1.77,.125,0,.79);rod(brown,0,.03,.23,.58);dot(brown,0,.41,.52,.34);bar(cream,0,-.45,1.27,.09,.47);break;
   case 13:
    for(const s of [-1,1]){bar(cream,.21*s,.04*s,1.13,1.26,.24*s,.1,-s*.29);bar('#167869',.19*s,.14*s,.91,.78,.24*s+.07,.08,-s*.29)}
    spike(navy,0,.07,.24,.57);break;
   case 17:case 29:
    bar(cream,0,0,1.39,1.47,0,.22);bar(red,0,.5,1.1,.21,.14);
    for(let j=0;j<4;j++)bar(steel,-.16,.23-.23*j,.79,.08,.14);
    dot(red,.37,-.37,.28,.28,.25,.08);hoop(gold,.37,-.37,.2,.34);break;
   default:return miniature53(d,id,t)
  }
  return
 }
 switch(id){
  case 0:
   bar(navy,0,-.34,1.82,.23,0,.94);rod('#e74529',0,.103,.491,1.79,0,PI/2);
   pair(s=>{rod(cream,.59*s,.103,.51,.13,0,PI/2);dot(navy,s*.58,-.418,.249,.245,.376,.2);dot(steel,s*.58,-.418,.111,.109,.57)});
   bar(cream,0,.11,.42,.42,.509,.065,.785);bar(red,0,.11,.21,.21,.56,.04,.785);bar(navy,0,.619,.4,.1);break;
  case 1:
   for(let j=-2;j<=2;j++){const h=1.34-Math.abs(j)*.21+.15*sin(j*7);d('prism',j%2?'#75dcff':'#b5f6ff',j*.36,h*.5-.58,0,.293,h,.38,0,j,-j*.15)}
   bar('#359bd4',0,-.5,1.93,.24,.02,.86);bar(white,0,-.34,1.88,.095,.32);break;
  case 2:
   bar(navy,0,-.11,1.88,.95,0,.32);
   bar(navy,-.02,.504+.12*b,1.9,.264,0,.34,.16+.13*b);
   for(let j=-2;j<=2;j++){
    bar(cream,j*.36,.225,.18,.22,.179,.04,-.46);
    bar(white,j*.36,.505+.12*b+j*.36*(.16+.13*b),.178,.23,.184,.04,-.37)
   }
   bar(white,0,-.087,1.58,.04,.17);bar(white,-.14,-.34,.045,.42,.17);bar(gold,.34,-.33,.51,.14,.17);break;
  case 3:case 21:
   d(id===3?'r':'s','#aca8c8',0,0,0,.862,.746,.775,.2,t*.49);
   for(let j=0;j<5;j++)dot('#65587b',.528*cos(j*2.52),.438*sin(j*2.52),.116+j*.018,.114,.564,.112);
   if(id===21){bar(cream,0,0,1.77,.195,.764,.037,.53);bar(orange,.42,-.22,.73,.202,.8,.039,-.86)}
   break;
  case 4:case 9:
   if(id===4){for(let j=0;j<8;j++){let a=j*PI/4;dot(j%2?orange:red,.57*cos(a),.522*sin(a),.3,.269)}dot(gold,0,0,.46,.44,.139);lens(0,0)}
   else{rod(cream,0,-.32,.31,.69);dot('#ff376c',0,.216,.932,.447);for(let i=-1;i<=1;i++)dot(white,i*.51,.29,.14,.115,.433-.05*Math.abs(i))}
   break;
  case 5:
   for(let j=0;j<12;j++){let a=j*PI/6;bar(j%3?orange:cream,.65*cos(a),.562*sin(a),.384,.4,0,.46,a)}break;
  case 6:case 15:
   spike(id===6?'#eeb554':'#b674eb',0,.008,.935,1.46);
   rod(base,0,-.581,.918,.201);lens(0,-.12,.51);hoop(lit,0,-.12,.339,.58);
   if(id===15)hoop(gold,0,0,.8,0,.42,t);break;
  case 7:
   pair(s=>{spike('#9147d1',.626*s,.17,.35,.84,-s*(1.23+b*.267));spike(navy,s*.232,.478,.17,.52,-s*.3)});
   dot(navy,0,0,.49,.47);pair(s=>{dot(pink,s*.18,.075,.092,.115,.43);spike(white,.11*s,-.46,.07,.217,PI)});break;
  case 8:
   bar(brown,0,0,1.81,1.24,0,.86);
   for(let j=-2;j<=2;j++)bar('#c18847',j*.337,0,.302,1.12,.44,.11);
   pair(s=>bar('#f5b768',0,.5*s,1.91,.147,.541,.125));dot(steel,0,0,.458,.397,.63,.22);pair(s=>dot(white,s*.175,.072,.095,.11,.85));dot(orange,0,-.075,.217,.12,.893);break;
  case 10:
   rod(gold,0,-.23,.1,.95);bar(gold,0,-.16,1.51,.17);
   for(let i=-1;i<=1;i++){rod(orange,i*.669,.058,.074,.45);spike(gold,i*.669,.45,.24,i?.45:.74)}dot(ice,0,-.15,.156,.156,.15);break;
  case 11:
   bar('#284589',0,-.14,1.69,1.04,0,.96);bar(red,0,.412,1.82,.191,0,1);
   bar(cream,.13,.51,1,.65,0,.045,.21);bar(cream,0,-.16,.647,.575,.493,.05);pair(s=>bar(red,s*.076,-.17,.093,.42,.53,.04,.785*s));break;
  case 12:case 23:
   if(id===12){rod(steel,0,-.41,.66,.54);rod(gold,0,-.24,.713,.117)}
   for(let i=-1;i<=1;i++)dot(i? '#cadeef':white,i*.556,.27-.24*Math.abs(i)+.059*sin(i+t*4),i?.435:.6,.43,.03);
   if(id===23)for(let j=-1;j<=1;j++)bar(ice,.47*j,-.41,.096,.55,.21,.09,-.36);break;
  case 13:
   rod(brown,0,0,.538,1.91,0,PI/2);
   for(let j=-3;j<=3;j++)bar('#ad6335',.26*j,.07*sin(j),.046,.73,.511,.032,.21);
   pair(s=>rod(cream,.951*s,0,.454,.06,0,PI/2));rod(brown,.372,.466,.191,.577,0,-.49);break;
  case 14:
   dot(orange,0,0,.593,.568);dot(gold,0,0,.513,.491,.183);
   for(let j=0;j<10;j++){let a=j*.628+t;spike(gold,.713*sin(a),.713*cos(a),.143,.377,-a)}
   pair(s=>dot(navy,.194*s,.04,.213,.166,.63,.092));break;

  case 16:case 26:
   bar(navy,0,0,1.91,1.364,0,.686);bar(id===16?'#147169':'#443597',0,0,1.718,1.161,.351,.08);
   if(id===26){bar('#ff315e',0,.412,1.673,.292,.397,.06);for(let j=-1;j<=1;j++)dot(cream,-.512+j*.188,.416,.065,.062,.45)}
   for(let s of [-1,1])bar(id===16?ice:white,0,id===26?-.152:0,.98,.175,.437,.05,s*.74);
   if(id===16)for(let j=0;j<3;j++)bar(ice,b*.53,-.52+j*.47,.93,.049,.48);break;
  case 17:
   bar(navy,0,.012,2,.581,0,.444);
   for(let i=-3;i<=3;i++)bar(i%2?red:cream,.258*i,.012,.253,.452,.24,.067,-.242);
   dot(orange,0,0,.443,.443,.348,.14);hoop(gold,0,0,.33,.496);bar(gold,0,0,.124,.427,.497,.1);break;
  case 18:
   dot('#98e9ff',0,0,.597,.739);dot('#c9fcff',-.18,.111,.241,.391,.461,.13);
   for(let i=-2;i<=2;i++)bar(steel,i*.226,-.124+.087*(i%2),.315,.069,.616,.071,i%2?.752:-.75);
   pair(s=>spike(ice,s*.569,-.245,.329,.77,-s*.37));break;
  case 19:
   rod(navy,0,.324,.772,.394);rod(gold,0,.449,.836,.103);spike('#a3c2d3',0,-.272,.657,1.234,PI);
   for(let j=0;j<3;j++)rod(steel,0,.02-j*.233,.594-j*.152,.115,0,.143*b);
   break;
  case 20:
   dot('#263155',0,0,.627,.637);
   for(let j=0;j<8;j++){let a=j*.785+t;rod(steel,.708*sin(a),.708*cos(a),.097,.32,0,-a);dot(pink,.871*sin(a),.871*cos(a),.119)}
   dot(red,0,0,.29,.29,.656);hoop(cream,0,0,.263,.793);break;
  case 22:
   bar(navy,0,.52,.747,.328);bar('#b33b52',0,0,1.76,1.02,0,.785);
   pair(s=>{bar(brown,s*.546,0,.175,1.06,.399,.092);bar(gold,s*.546,.123,.207,.183,.446,.05);dot(navy,s*.606,-.523,.12)});
   bar(cream,-.082,-.071,.457,.265,.411,.05,.313);break;
  case 24:
   dot('#c35740',0,0,.623,.573);for(let j=-1;j<=1;j++)rod(j?orange:cream,0,j*.197,.639-.046*Math.abs(j),.103);
   for(let s of [-1,1])hoop(s>0?gold:white,0,0,.885+.069*s,0,1.14,.451);break;
  case 25:
   d('glow',ice,0,0,0,.738,.739,.71);hoop(white,0,0,.687,.16);spike(green,0,.053,.377,.857);
   for(let j=-2;j<=2;j++)dot(white,.232*j,.386*sin(2*j+t*3),.058,.058,.523);
   rod(red,0,-.503,.774,.305);rod(gold,0,-.601,.799,.081);break;
  case 27:
   rod(steel,0,-.345,.068,.546);bar(navy,0,-.562,1.313,.094);pair(s=>dot(navy,s*.63,-.624,.116));
   bar('#9a7342',0,.267,1.09,.837,-.265,.25);bar('#bf9950',0,-.135,1.412,.216,.087,.899);pair(s=>bar(navy,s*.693,.122,.129,.514,.125));break;
  case 28:
   bar('#a12c24',-.348,.183,.948,.969,0,.869);dot('#d14525',.221,-.18,.772,.404,0,.524);bar(navy,0,-.496,1.974,.224,0,1);
   for(let j=-2;j<=2;j++)bar(steel,j*.387,-.631,.238,.152,0,.94);pair(s=>bar(cream,-.339,.27,.593,.092,.455,.067,.51*s));break;
  case 29:
   bar(steel,0,.482,.963,.341);bar(red,0,-.167,1.861,.828,0,1);
   bar('#ff6a38',0,.242,1.92,.265,0,1.08);pair(s=>{bar(navy,.588*s,.146,.214,.438,.529,.095);bar(gold,.588*s,.093,.152,.161,.592,.062)});
   pair(s=>bar(cream,0,-.211,.56,.12,.532,.071,s>0?1.57:0));break
 }
}
// Travel ends before the jump or slide cue. The markings remain anchored to
// the lane even when the incoming object is swinging or rising out of it.
function arrival53(o,z){
 const id=o.art53,shot=o.bossRow;
 const u=ledger.motionReduced?0:smooth((z/runSpeed()-.82)/.83);
 const side=o.l||((id+Math.floor(o.z))%2?1:-1);
 const style=shot?[1,2,0,3,4,1,5,0,3,4][boss]:
 [0,1,2,3,1,5,2,0,4,1,3,4,5,2,0,4,5,2,1,0,1,3,2,0,5,3,4,2,0,4][id];
 const swing=Math.sin(u*Math.PI);
 let x=0,y=0,r=0;
 if(style===0){y=u*u*4.25;r=side*.32*u}
 if(style===1){y=-1.63*u;r=.24*swing}
 if(style===2){r=side*1.32*u;x=side*1.26*u;y=.62*swing}
 if(style===3){y=2.45*swing+.36*u;r=-side*3*u}
 if(style===4){x=1.4*side*u;y=1.76*u;r=side*.78*swing}
 if(style===5){x=side*1.46*swing;y=u*2.4;r=6.28*u}
 return {x,y,r,u}
}

// Shared model transform for projectile, scenery and the Pixel rasterizer.
function pose53(d,id,t,bossId,x,y,z,size,h,roll=0){
 const cs=Math.cos(roll),sn=Math.sin(roll);
 miniature53((k,c,a,b,f,w,l=w,q=w,rx=0,ry=0,rz=0)=>{
  d(k,c,x+cs*a*size-sn*b*h,y+cs*b*h+sn*a*size,z+f*size,w*size,l*h,q*size,rx,ry,rz+roll)
 },id,t,bossId)
}
function encounter3(d,o,z){
 const id=o.art53,low=o.k==='duck',wall=o.k==='block',shot=o.bossRow;
 const t=ledger.motionReduced?0:runTime,accent=atlas52[id][2],c=wall?'#ff3056':low?pink:gold;
 if(o.kind53==='patrol'){
  if(o.sense53&&z<42){
   const delta=(o.l-lane53(o,z))*2.5;
   for(let i=-1;i<=1;i++)d('l',accent,delta+i*.46,.1,1.21,.324,.016,.102);
   if(o.locked&&z>0&&z<40&&enhanced51()){
    const from=((o.start53??o.l)-o.l)*2.5,drift=ledger.motionReduced?0:t;
    for(let j=0;j<7;j++){
     const u=j/7,x=delta+from*u*u,y=.082+(id===5||id===10||id===20?mod(u+drift*.57,1)*.49:0);
     if(id===5||id===10||id===20)d('ring',ice,x+.25*Math.sin(j*6.4+drift),y,1.57-4*u,.084,.087,.23);
     else if(id===1||id===25)d('s',white,x,y,1.32-4*u,.12+u*.123,.042,.26);
     else if([0,2,13,14,26,27].includes(id))d('l',j%2?accent:white,x,.133,1.49-u*3,.054,.03,.218);
     else d('e',accent,x,.127,1.48-3.25*u,.061,.04,.09)
    }
   }
   if(!o.locked)d('ring',accent,0,2.11,.06,1.05,1.03,1,1.57,t);
   else if(!ledger.motionReduced&&z>o.stop53)for(let j=1;j<=4;j++)d('glow',accent,(o.start53-o.l)*.128*j,1.18,-.269*j,.369)
  }
  misfit52(d,o,z);return
 }
 const {u,x,y,r}=arrival53(o,z);
 const k='#15243f',height=wall?1.39:low?2.615:.645;
 if(wall){
  d('shell',k,0,.594,0,1.927,1.13,.872);
  d('b','#36516d',0,.53,.474,1.65,.87,.07)
 }else{
  const barY=low?1.964:.18;
  d('b',k,0,barY,0,2.17,.236,.492);
  d('l',c,0,barY,.26,2.12,.105,.065)
 }
 for(const s of [-1,1]){
  const h=wall?1.84:low?2.36:.49;
  d('b',k,s*1.018,h*.5,0,.15,h,.224);
  d('l',c,s*1.018,h*.64,.13,.092,h*.696,.04);
  d('e',white,s*1.018,h,0,.095);
  if(shot&&z<54){
   d('l',accent,s*.92,.121,-1.22,.06,.035,2.63);
   for(let j=0;j<3;j++){let f=(t*3+j*.35)%1;
    d('e',j===0?white:accent,s*(.636+f*.31),height+f*.47,-.22-f*2,.064,.064,.282)
   }
  }
 }
 const shotBoss=shot?scenes53[id].boss:-1;
 if(z<60||u<1)pose53(d,id,t,shotBoss,x,height+y,0,.971,wall?1:low?.798:.641,r);
 else d('r',accent,0,height,0,.608);
 if(shot){
  d('ring',accent,0,.127,.033,1.023,1.15,1,1.57);
  if(u>.04&&z<54)d('glow',accent,x,height+Math.max(0,y),-.29,1.031);
 }
 // The crossing plane is fixed even as the model spins in. Universal icons
 // are kept separate from the art so stage props never conceal the action.
 for(const s of [-1,1]){
  const x=wall?0:s*.222,at=wall?.548:low?3.461:1.392,a=s*(low?.674:-.674);
  d('b',k,x,at,.942,wall?1.174:.785,.257,.042,0,0,a);
  d('l',wall?c:low?white:gold,x,at,.98,wall?1.042:.637,.139,.051,0,0,a)
 }
}
function flatShape53(k,c,x,y,z,w,h=w,l=w,rx=0,ry=0,rz=0){
 g.save();g.translate(Math.round(26*x),Math.round(-25*y));g.rotate(-rz);
 const a=Math.max(1,Math.round(26*w)),b=Math.max(1,Math.round(25*h));
 if(k==='b'||k==='l'||k==='shell')box(-a/2,-b/2,a,b,c);
 else if(k==='p')poly(c,-a,b/2,0,-b/2,a,b/2);
 else if(k==='prism')poly(c,-a,1,-a*.26,-b*.55,a,b*.1,a*.24,b*.52);
 else if(k==='ring'){g.strokeStyle=c;g.lineWidth=2;g.beginPath();g.ellipse(0,0,a,Math.max(2,b*Math.abs(Math.cos(rx))),ry,0,6.284);g.stroke()}
 else if(k==='c')box(-a,-b/2,a*2,b,c);
 else if(k!=='glow')oval(0,0,a,b,c);
 g.restore()
}
function encounterPixel53(o,z){
 if(o.kind53==='patrol'){
  if(o.sense53){
   const x=(o.l-lane53(o,z))*70;
   box(x-20,1,40,3,ice);
   if(o.locked)for(let j=0;j<5;j++)box(x+(o.start53-o.l)*j*j*2-3,5+2*j,7,2,j%2?ice:white)
  }
  misfitPixel52(o);return
 }
 const wall=o.k==='block',low=o.k==='duck',id=o.art53,c=wall?pink:low?'#ff69ea':gold;
 const {x,y,r}=arrival53(o,z);
 if(wall)box(-28,-34,56,34,ink);
 else box(-31,low?-54:-14,62,16,ink);
 if(o.bossRow){box(-29,-3,58,3,atlas52[id][2]);box(-22,1,44,2,ice)}
 for(const s of [-1,1]){
  const high=wall?49:low?66:16;box(28*s-2,-high,5,high,ink);box(s*28-1,-high,3,high-3,c)
 }
 if(z<65)pose53(flatShape53,id,ledger.motionReduced?0:runTime,o.bossRow?scenes53[id].boss:-1,x,(wall?1.86:low?2.74:.83)+y,0,1.123,low?.92:wall?1.13:.756,r);
 else box(-20,low?-57:-26,40,22,c);
 if(wall)for(let j=-11;j<=11;j++){box(j-3,-18+j,7,7,c);box(j-3,-18-j,7,7,c)}
 else{
  box(-30,low?-50:-9,60,7,c);
  for(let j=-13;j<=13;j++)box(j-5,(low?-84:-49)+Math.abs(j)*(low?-1:1),10,10,ink);
  for(let j=-12;j<=12;j++)box(j-3,(low?-82:-47)+Math.abs(j)*(low?-1:1),7,7,low?white:gold)
 }
}