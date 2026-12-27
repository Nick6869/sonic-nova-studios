'use strict';
// The impostors inherit the complete collision and steering behavior of the barricade
// they inhabit. Special patrols, scripted lessons and power-up interactions stay intact.
function impostor52(o){
 if(o.skin||o.terrain||o.bossRow||lesson||!['jump','block','duck'].includes(o.k))return false;
 if(o.z<42&&o.k!=='block')return false;
 return o.z<42||mod(Math.floor(o.z*.57)+zoneIndex()*3,5)<2
}
function misfit52(d,o,z){
 const {sin,cos,PI}=Math,[,,a,,,type]=atlas52[zoneIndex()];
 const up=o.k==='jump',low=o.k==='duck',block=!up&&!low;
 const t=ledger.motionReduced?0:runTime,f=t*3+o.z+o.l*1.7,h=up?.64:low?2.59:1.91+.1*sin(f),q=up?.59:low?.79:1;
 const body=({saucer:'#75ce45',puffin:'#1a3155',camera:'#c32934',satellite:'#6475a1',plant:'#269d53',buoy:'#f74226',beetle:'#165d75',bat:'#8c458b',lizard:'#48bf52',pixel:'#3656b6',squid:'#c13b91'})[type];
 const k='#14172f',metal='#52637d',c=low?pink:up?gold:'#ff3157';
 function dot(col,x,y,w,b=w,l=w,depth=.3,rz=0){d('s',col,x*q,h+y*q,depth*q,w*q,b*q,l*q,0,0,rz)}
 function box(col,x,y,w,b,l=.24,depth=.25,rz=0){d('shell',col,x*q,h+y*q,depth*q,w*q,b*q,l*q,0,0,rz)}
 for(const s of [-1,1]){
  d('shell',k,s*.96,up?.2:low?2.54:1.1,.02,.23,up?.41:low?1.21:2.2,.53);
  d('l',c,s*.96,up?.24:low?2.56:1.1,.301,.084,up?.21:low?.92:1.96,.03)
 }
 if(block){
  d('shell',k,0,1.11,0,2.05,2.21,.92);
  d('shell',metal,0,.72,.46,1.8,1.26,.17);
  for(const s of [-1,1])d('l',c,0,.743,.612,1.44,.194,.091,0,0,s*.785);
  d('pool',pink,0,.083,0,1.05,1,1.18)
 }else{
  const y=low?1.977:.18;
  d('shell',k,0,y,0,2.26,.295,.5);
  d('l',c,0,y,.27,2.16,.125,.07);
  d('flare',c,0,y,.36,1.17,.29,1);
  if(low)for(const s of [-1,1])d('ring',a,s*.89,h,0,.24,.25,.81,PI/2)
 }
 if(type==='pixel'||type==='camera'||type==='satellite')box(body,0,0,1.61,1.12,.94,.15);
 else dot(body,0,0,.78,.69,.61,.15);
 if(z<54){
  if(type==='satellite'||type==='camera'||type==='squid'||type==='saucer'||type==='beetle'){
   dot(k,0,0,.48,.46,.21,.692);
   dot(white,0,.01,.397,.39,.19,.78);
   const x=.095*sin(f*.61);
   dot(type==='camera'?pink:'#2287ba',x,0,.272,.286,.073,.933);dot(k,x,0,.176,.192,.06,.99);
   dot(white,x-.071,.088,.075,.076,.04,1.054)
  }else{
   if(type==='puffin')dot(white,0,-.04,.625,.5,.19,.584);
   for(let s of [-1,1]){
    dot(k,s*.268,.079,.179,.217,.073,.763);
    dot(white,s*.268-.049,.135,.064,.062,.034,.834);
    box(k,s*.294,.301,.43,.089,.072,.816,s*.25)
   }
   if(type==='puffin')dot('#ff970e',0,-.134,.23,.109,.25,.815);
   else if(type==='lizard'){
    dot('#acde52',0,-.197,.48,.18,.29,.74);
    for(const s of [-1,1])dot(k,s*.125,-.168,.042,.037,.04,1.016)
   }else{
    box(k,0,-.194,.459,.157,.091,.758);
    for(const s of [-1,1])box(white,s*.109,-.142,.112,.119,.076,.808)
   }
  }
 }
 switch(type){
  case 'saucer':
   dot(metal,0,-.37,1.04,.19,.76,.18);
   for(let j=-2;j<=2;j++)dot(j%2?pink:ice,j*.34,-.374,.061,.058,.05,.964-.05*j*j);
   for(const s of [-1,1]){box(k,s*.347,.709,.053,.37,.068,.18,-s*.32);dot(a,s*.398,.902,.109)}
   break;
  case 'puffin':
   box('#cf283d',0,-.446,1.23,.173,.87,.242);
   for(let s of [-1,1])dot(body,s*.79,-.079,.16,.44,.14,0,s*(.58+.43*sin(f*2)));
   dot(k,0,.624,.77,.102,.567,.18);box(k,0,.728,1.03,.27,.75,0);dot(gold,0,.72,.11,.11,.04,.41);break;
  case 'camera':
   for(let s of [-1,1]){dot(k,s*.374,.677,.304,.298,.168,0);dot(metal,s*.374,.677,.21,.21,.096,.128)}
   dot(pink,.61,.334,.086,.086,.07,.64);break;
  case 'satellite':
   for(let s of [-1,1]){box('#2d205c',s*.913,0,.32,.83,.24,0);for(let j=-1;j<=1;j++)box(ice,s*.917,j*.244,.27,.032,.07,.153)}
   dot(white,0,.628,.48,.123,.51,.149);box(k,0,.74,.05,.29);dot(pink,0,.886,.073);break;
  case 'plant':case 'beetle':
   for(let j=0;j<8;j++){
    const v=j*PI/4+.12*sin(f);
    dot(type==='beetle'?gold:j%2?'#ff8a24':'#e53545',.704*sin(v),.68*cos(v),.213,.351,.16,-.012,-v)
   }
   if(type==='beetle')box(ice,0,.766,.176,.57,.15,.22);break;
  case 'bat':case 'lizard':
   for(const s of [-1,1]){
    d('p',body,s*.438*q,h+.61*q,0,.216*q,.69*q,.227*q,0,0,-s*.3);
    if(type==='bat')for(let j=0;j<3;j++)dot('#57205c',(s*(.77+j*.13)),.27*sin(f*2)-j*.065,.122,.48-j*.067,.091,0,-s*.41)
   }
   break;
  case 'buoy':
   d('ring',white,0,h,.71*q,.724*q,.584*q,2.21*q);
   for(let s of [-1,1])box(body,s*.711,0,.27,.292,.28,.74);dot(gold,0,.64,.19);break;
  case 'pixel':
   for(const s of [-1,1]){box(k,s*.618,.71,.104,.326);box(a,s*.618,.87,.207,.19);box(a,s*.84,-.126,.172,.551)}
   break;
  case 'squid':
   for(let j=-2;j<=2;j++)dot(j%2?body:'#ff7db5',j*.311,-.57,.137,.326,.124,.43,.36*sin(f+j));
   dot(body,0,.417,.58,.492,.55,0);break
 }
 if(!block){
  const s=low?1:-1;
  for(let j of [-1,1]){
   d('b',k,j*.155,h+(low?1:.83),.853,.614,.236,.088,0,0,j*s*.73);
   d('l',low?white:gold,j*.155,h+(low?1:.83),.915,.564,.127,.056,0,0,j*s*.73)
  }
 }
}
function misfitPixel52(o){
 const [,,a,,,type]=atlas52[zoneIndex()],duck=o.k==='duck',jump=o.k==='jump',c=duck?pink:jump?gold:'#ff324d';
 const hue=pal[6],k=ink;
 if(!jump&&!duck){box(-27,-61,54,61,k);box(-24,-57,48,53,hue);box(-20,-39,40,33,k);
 for(let i=-9;i<=9;i++){box(i-2,-22+i,5,5,c);box(i-2,-22-i,5,5,c)}}
 g.save();g.translate(0,jump?-16:duck?-44:-53);if(jump)g.scale(.63,.63);
 oval(0,0,26,21,k);oval(0,0,23,18,hue);
 if(['camera','squid','satellite','saucer','beetle'].includes(type)){
  oval(0,0,14,14,k);oval(0,0,11,11,white);oval(Math.round(Math.sin(runTime*2)*3),0,7,8,k);box(-2,-5,4,4,ice)
 }else{
  for(let s of [-1,1]){oval(s*9,-2,6,8,white);oval(s*9,-2,4,5,k);box(s*9-3,-5,3,3,ice)}
  box(-5,7,10,2,gold)
 }
 if(type==='bat'||type==='lizard')for(const s of [-1,1])poly(a,11*s,-15,21*s,-29,21*s,-6);
 if(type==='plant'||type==='beetle')for(let j=0;j<9;j++)oval(24*Math.sin(j*.698),19*Math.cos(j*.698),5,5,j%2?a:gold);
 if(type==='puffin'||type==='buoy'){box(-23,-16,46,5,k);box(-14,-23,28,9,k);box(-4,-21,8,6,gold)}
 if(type==='camera')for(const s of [-1,1]){oval(12*s,-18,9,9,k);oval(12*s,-18,6,6,white)}
 if(type==='saucer'||type==='satellite'){box(-29,10,58,6,k);for(let i=-2;i<=2;i++)box(i*11-2,11,4,3,a)}
 if(type==='pixel'){box(-29,-8,6,15,a);box(23,-8,6,15,a)}
 if(type==='squid')for(let j=-2;j<=2;j++)box(j*9-3,13,6,12+Math.sin(runTime*5+j)*4,pink);
 g.restore();
 if(duck||jump){
  let y=duck?-72:-39;box(-31,duck?-29:-6,62,5,c);
  for(let j=-9;j<=9;j++)box(j-2,y+Math.abs(j)*(duck?-1:1),5,5,duck?white:gold)
 }
}
