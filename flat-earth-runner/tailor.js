'use strict';
// Hand-shaped meshes for the cast. Reuse instances in the field, on the title disc and in the fitting room.
function tailor52(T,batch,batches,d,link){
 const {sin,cos,PI,abs,max,min}=Math,ink='#171935',gold='#ffb12e',cream='#fff4c9',deep='#412137';
 function sculpt(id,rows,segments,limit,spec,folds=false){
  const pos=[],tri=[],col=[];
  for(let j=0;j<rows.length;j++){
   let [y,w,h,dx=0,dz=0,tint=1]=rows[j];
   for(let i=0;i<segments;i++){
    const angle=(i+(folds?j*.31:0))*2*PI/segments;
    const k=folds?1+.078*sin(i*47+j*31):1;
    pos.push(dx+w*k*sin(angle),y+(folds&&j&&j<rows.length-1?.024*sin(i*73+j):0),dz+h*k*cos(angle));
    const a=j*segments+i,b=j*segments+(i+1)%segments;
    col.push(tint,tint,tint);
    if(j)tri.push(a-segments,b-segments,a,b-segments,b,a)
   }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('color',new T.Float32BufferAttribute(col,3));
  g.setIndex(tri);g.computeVertexNormals();batch(id,g,limit);
  const m=batches[id].material;
  m.vertexColors=true;m.flatShading=folds;m.shininess=folds?13:24;m.specular.set(spec)
 }
 sculpt('anorak',[[0,.01,.01],[.01,.41,.32,0,0,.5],[.11,.455,.36],[.23,.468,.393],[.54,.442,.35],[.7,.506,.319],[.77,.44,.304],[.84,.295,.235],[.85,.01,.01]],20,8,'#282136');
 sculpt('cheek',[[.87,.01,.01],[.89,.26,.27,0,-.077,.7],[.95,.4,.364,0,-.071],[1.12,.5,.44,0,-.05],[1.34,.514,.443],[1.56,.427,.38],[1.66,.01,.01]],22,9,'#392133');
 sculpt('fold',[[0,.01,.01],[.006,.56,.535,0,0,.54],[.07,.58,.53],[.2,.445,.428,.018],[.29,.427,.365,.062],[.4,.295,.252,.064],[.53,.197,.169,.125],[.65,.12,.096,.222],[.73,.002,.002,.188]],16,10,'#ffffff',true);
 sculpt('sneaker',[[-.17,.008,.01],[-.162,.183,.294,0,-.065,.57],[-.09,.207,.334,0,-.083],[.027,.19,.309,0,-.078],[.104,.17,.211,0,-.015],[.16,.15,.15],[.18,.001,.001]],14,18,'#434267');
 // A contoured trim along the edge of each overlapping fabric panel.
 function trim(col,y,w,h,thick,offset=0){d('ring',col,0,y,offset,w,h,thick,PI/2)}
 function shoe(f,t,kick,slide){
  const [x,y,z]=f,ang=kick*(1-slide);
  const c=cos(ang),s=sin(ang);
  function part(shape,color,dy,dz,w,h,l){
   d(shape,color,x,y+dy*c-dz*s,z+dy*s+dz*c,w,h,l,ang)
  }
  part('sneaker',ink,0,0,1,1,1);
  part('shell',cream,-.096,-.081,.396,.088,.686);
  part('shell','#2c1c39',-.145,-.08,.402,.055,.674);
  part('shell',paint.r,.027,.152,.361,.162,.132);
  part('l',rush?gold:paint.i,.038,.224,.199,.04,.013);
  part('s',paint.g,-.023,-.287,.189,.098,.129);
  part('b',cream,.067,-.226,.22,.042,.056);
  part('b',cream,.114,-.156,.203,.033,.043);
  if(ang<-.25)for(let j=-1;j<=1;j++)part('b',j?paint.t:paint.r,-.174,-.06+.156*j,.234,.014,.074);
  if(rush)d('flare',gold,x,y,z+.28,.43,.23,.72)
 }
 function scarf(phase,idle,slide,wind){
  const color=uniform?paint.r:'#ff2539';
  d('c',color,0,.865,0,.431,.17,.377);
  trim(uniform?paint.d:'#b51432',.808,.427,.375,.82);
  d('s',color,-.35,.89,.226,.18,.14,.155);
  // Parallel fabric edges with delayed motion, a contrasting hem and split tip.
  for(let q=0;q<2;q++){
   let last=[-.34,.9,.26],count=q?7:10;
   for(let j=1;j<=count;j++){
    const k=j/count,u=sin(phase*.84-j*.62+q);
    const b=[-.34-(q?.71:1.04)*k+wind*.37*k*k,.9+k*(idle?-.57:q?-.18:.076)+(.05+.084*k)*u+slide*k*.58-(ledger.motionReduced?0:Math.min(1,air*3)*k*k*.24),.26+k*(idle?.29:1.09+(rush&&!ledger.motionReduced?.26:0))+.11*sin(phase*.53-j*.53)];
    const hue=j===count-2?cream:q?(uniform?paint.d:'#c7183b'):color;
    const w=1-k*.32;
    const dx=b[0]-last[0],dy=b[1]-last[1],dz=b[2]-last[2];
    const angle=Math.atan2(dx,dz),pitch=-Math.atan2(dy,Math.hypot(dx,dz));
    const length=Math.hypot(dx,dy,dz)+.045;
    const hx=last[0]+dx*.5,hy=last[1]+dy*.5+.04,hz=last[2]+dz*.5;
    d('b',hue,hx,hy,hz,.066,(q?.137:.216)*w,length,pitch,angle);
    if(!q)d('b',j===count-2?gold:'#ff8363',hx,hy+.087*w,hz,.072,.026,length,pitch,angle);
    last=b
   }
  }
 }
 function jacket(suitColor,stride,jump,slide,idle){
  d('anorak',suitColor,0,0,0,1);
  trim(paint.d,.095,.453,.36,1.4);
  trim(paint.t,.17,.468,.379,.45);
  d('shell',deep,0,.456,-.375,.068,.68,.051);
  d('shell',paint.t,0,.436,-.405,.023,.548,.022);
  d('shell',gold,0,.694,-.38,.066,.104,.038);
  for(const t of [-1,1]){
   d('shell',paint.d,t*.246,.314,-.32,.31,.202,.077,0,-t*.46,t*.17);
   d('shell',paint.r,t*.246,.353,-.367,.296,.081,.038,0,-t*.46,t*.17);
   d('s',gold,t*.225,.34,-.403,.026,.026,.018);
   d('shell',deep,t*.315,.599,-.267,.112,.44,.069,0,-t*.3,t*.09);
   d('shell',paint.t,t*.31,.546,-.309,.126,.102,.065);
   d('shell',deep,t*.31,.546,-.35,.078,.056,.015);
   const s=t*stride;
   const sh=[.445*t,.669,0],el=[t*(.615+.244*jump+.13*slide),.351+.093*abs(s)+.13*jump,.416*s+.02];
   const hand=[t*(.637+.415*jump+.24*slide),idle?.087:.375-.265*s+.364*jump-.16*slide,.46*s-(idle?.12:.418)+.51*slide];
   arms57(0,t,el,hand);
   d('s',suitColor,...sh,.214,.203,.218);link(suitColor,sh,el,.191);d('s',paint.d,...el,.19,.191,.18);
   d('s',paint.t,t*.621,.697,.006,.06,.104,.095);
   link(suitColor,el,hand,.165);
   const wrist=el.map((a,j)=>a*.2+hand[j]*.8);
   d('s',ink,...wrist,.184,.145,.174);
   d('s',deep,...hand,.179,.165,.19);
   d('s',paint.t,hand[0]+t*.113,hand[1],hand[2]+.044,.079,.101,.104);
   d('s','#814029',hand[0]-t*.114,hand[1]+.047,hand[2]-.107,.094,.074,.094);
   if(t===1){d('shell',ink,...wrist.map((v,i)=>i?v:v+.17),.08,.207,.191);d('e',ice,wrist[0]+.215,wrist[1],wrist[2],.018,.064,.062)}
  }
 }
 function seeker(phase,jump,slide,idle,wind){
  scarf(phase,idle,slide,wind);
  const skin='#ffae75',burnt='#ee7456',hair='#552436',moving=!ledger.motionReduced;
  const time=moving?clock:0,panic=mode==='over'&&!cleared||chase>0||expression57()==='near'||jump>.54;
  d('cheek',skin,0,0,0,1);
  d('s',hair,0,1.31,.11,.54,.407,.435);
  for(let j=-4;j<=4;j++){
   const a=j*.383;
   d('s',j%2?'#703028':'#602436',sin(a)*.446,1.163+.036*cos(j*2),cos(a)*.343+.09,.128,.221+.033*sin(j*8),.137,.2,a,.16*sin(j*4));
   d('s','#994227',sin(a)*.481,1.239,cos(a)*.414+.095,.047,.135,.046,.17,a,.23)
  }
  const look=chase>0?.055*sin(time*12):.026*sin(time*1.64),blink=moving&&mod(time+1.71,3.55)<.105?.09:1;
  for(let s of [-1,1]){
   d('s',burnt,s*.5,1.16,-.075,.107,.143,.079);
   d('s',skin,s*.51,1.175,-.108,.083,.123,.064);
   d('s','#e45a42',s*.512,1.179,-.155,.047,.067,.025);
   d('s',burnt,s*.35,1.095,-.357,.094,.049,.033,0,-s*.47);
   d('b',deep,s*.47,1.266,-.189,.066,.072,.386,0,-s*.16);
   // Brass aviator rims, blue lenses, highlights, moving pupils and expressive brows.
   const x=.222*s,tilt=-s*.28;
   d('s',ink,x,1.273,-.419,.249,.207,.094,0,tilt);
   d('s','#ffc44f',x,1.276,-.449,.238,.192,.093,0,tilt);
   d('s','#162145',x,1.272,-.463,.214,.168,.094,0,tilt);
   d('s','#176f9d',x,1.241,-.485,.194,.116,.079,0,tilt);
   d('s','#64e7fb',x,1.197,-.515,.128,.053,.037,0,tilt);
   d('s','#08142f',x+look,1.267,-.551,.089,.111*blink,.035,0,tilt);
   d('e',white,x-.035+look,1.315,-.585,.034,.037*blink,.012);
   d('e',ice,x+.085,1.352,-.528,.068,.016,.014,0,tilt,.58);
   d('s',hair,s*.222,1.459+(panic?.037:.013*sin(time*3+s)),-.389,.191,.048,.058,0,tilt,s*(panic?-.18:.22));
   d('s','#6b2330',s*.115,1.053,-.485,.155,.068,.073,-.18,0,-s*.22);
   d('s','#6b2330',s*.242,1.055,-.441,.077,.04,.055,0,0,s*.45);
  }
  d('s','#67223a',0,.959,-.407,.12,panic?.079:.046,.045);
  if(!panic)d('s',white,0,.974,-.451,.087,.022,.01);
  d('s',burnt,0,1.164,-.547,.117,.098,.114);
  d('s','#ffbd83',.016,1.193,-.588,.09,.066,.08);
  d('s','#ffedd4',.047,1.211,-.662,.029,.014,.011);
  d('c','#35527e',0,1.52,0,.62,.079,.586);
  d('c','#d5f1ff',0,1.568,0,.638,.064,.59);
  trim(paint.t,1.525,.625,.589,.56);
  if(ledger.hat)character3(d);
  else{
   d('fold','#c4dcf6',0,1.56,0,1,1,1,0,.45,.046*sin(phase));
   d('c','#365276',0,1.627,0,.565,.101,.542);
   trim('#affaff',1.674,.548,.521,.58);
   for(let s of [-1,1]){
    d('c',ink,0,1.637,s*.547,.112,.075,.112,PI/2);
    d('c',gold,0,1.637,s*.585,.084,.024,.084,PI/2);
    d('e',ice,0,1.637,s*.606,.047,.05,.016)
   }
  }
 }
 return {jacket,shoe,seeker}
}


// Role props share the torso transform, including during crouches and wrecks.
function castDetail52(d,link,id,phase,stride){
 const {sin,cos,PI}=Math,t=ledger.motionReduced?0:clock,navy='#132039',bronze='#9c5529',cream='#fff2d0';
 const b=(c,x,y,z,w,h,l,r=0)=>d('shell',c,x,y,z,w,h,l,0,0,r);
 const s=(c,x,y,z,w,h=w,l=w)=>d('s',c,x,y,z,w,h,l);
 const disc=(c,x,y,z,r)=>d('c',c,x,y,z,r,.048,r,PI/2);
 const trim=cast[id][3];
 if(id!==6&&id!==8&&id!==9){
  d('c',navy,0,.09,0,.42,.132,.326);
  b(gold,0,.09,-.335,.164,.108,.033);
  for(let a of [-1,1]){
   b(navy,a*.39,.13,.121,.14,.18,.199);
   b(trim,a*.39,.14,.222,.106,.033,.035);
   s(trim,a*.451,.712,.023,.171,.11,.191)
  }
 }
 switch(id){
  case 1: // Sound engineer. The volume bars react to the run cycle.
   for(let a of [-1,1]){
    d('c',navy,.529*a,1.235,.022,.173,.134,.173,0,0,PI/2);
    d('c',gold,.61*a,1.235,.022,.133,.036,.133,0,0,PI/2);
    b('#54183c',a*.245,.448,-.243,.081,.477,.11,a*.15)
   }
   b(navy,0,.422,-.352,.562,.351,.108);
   for(let j=-3;j<=3;j++)b(j%2?gold:pink,j*.064,.42,-.416,.038,.126+.101*sin(t*6+j),.028);
   d('c','#4e142a',0,.873,0,.374,.161,.326);
   break;
  case 2: // A brass whistle, wingtips and an envelope clasp.
   disc('#b57928',0,1.004,-.542,.103);disc(gold,0,1.004,-.571,.073);
   disc(navy,0,1.004,-.608,.034);
   b(gold,.112,1.004,-.558,.169,.093,.068);
   for(let a of [-1,1]){
    b('#4176bc',a*.203,.698,-.209,.145,.37,.156,-a*.5);
    b(bronze,a*.152,.459,.471,.357,.058,.025,a*.491)
   }
   disc('#c62743',0,.413,.489,.083);
   b(navy,0,.492,-.381,.32,.028,.037);b(navy,-.044,.424,-.381,.219,.024,.037);
   break;
  case 3:
   d('ring',gold,0,1.215,-.47,.396,.272,.56);
   for(let j of [-1,1]){
    b('#4567a4',j*.342,.695,.03,.263,.261,.51);
    b('#ef5524',j*.393,.7,.275,.132,.063,.047)
   }
   b(navy,0,.411,-.45,.477,.32,.111);b('#157695',-.067,.421,-.519,.26,.189,.038);
   for(let j=0;j<3;j++)d('e',[pink,ice,gold][j],.121,.345+j*.078,-.517,.03);
   for(let j=0;j<2;j++)d('b','#e5fffc',-.14+j*.118,1.31,-.586,.033,.132,.025,0,0,.58);
   d('c','#4b6e8d',0,.853,0,.418,.117,.404);break;
  case 4:
   for(const j of [-1,1]){
    d('s','#0e6234',.207*j,1.388,-.364,.213,.058,.132,0,0,.24*j);
    d('p',cream,j*.169,.922,-.549,.043,.16,.047,PI);
    s('#1d7843',j*.32,1.242,.32,.104,.096,.058);
    for(let i=0;i<3;i++)s('#bfff39',j*(.174+.076*i),1.36-.085*i,.416-.039*i,.049)
   }
   b('#e02142',0,.622,-.421,.089,.234,.034,.25*stride);
   s('#ea2e43',.17*sin(t*4),.94,-.61,.027,.023,.115);
   break;
  case 5:
   for(let j of [-1,1]){
    d('b','#fafff4',j*.16,1.282,-.61,.038,.091,.023,0,0,.45);
    d('s','#248aa4',j*.291,1.087,-.411,.082,.033,.036);
    d('ring','#f88d45',j*.4,.633,.041,.159,.15,1,0,PI/2);
    b('#fee199',j*.231,.58,.487,.116,.046,.033)
   }
   d('ring',navy,0,.449,-.566,.18,.18,1.48);
   d('ring',gold,0,.46,.524,.17,.17,1.33);
   b(navy,0,1.038,-.473,.145,.039,.077);break;
  case 6:
   s('#e99248',0,.379,-.275,.341,.454,.181);
   for(let j=-3;j<=3;j++){
    d('p',j%2?'#a64121':'#cf652d',j*.112,.857-j*j*.021,-.329,.132,.433,.109,PI+.19,0,-j*.12);
    d('p','#723124',j*.096,1.45+.064*cos(j),.258,.164,.386,.188,.1,0,-j*.26)
   }
   for(let j of [-1,1]){
    link('#352034',[j*.314,.827,-.344],[j*.189,.471,-.532],.041);
    d('p',cream,j*.139,.941,-.551,.05,.103,.052,PI);
    d('c','#338e75',j*.737,.225,-.026,.237,.116,.237)
   }
   b(navy,0,.393,-.532,.546,.328,.184);disc('#b6c4dd',0,.385,-.65,.14);disc('#1a3670',0,.385,-.688,.104);disc(ice,.019,.419,-.708,.044);
   break;
  case 7:
   for(let j of [-1,1]){
    disc('#0c2352',.192*j,1.237,-.501,.121);disc(ice,.192*j,1.24,-.545,.079);
    disc(white,.192*j-.033,1.277,-.576,.027);
    d('p',white,.414*j,1.31,.18,.18,.618,.165,0,0,-1.01*j);
    d('s','#fff2d0',.117*j,1.036,-.469,.176,.068,.083,0,0,-j*.27)
   }
   for(let a=0;a<12;a++)d('s',gold,.267*sin(a*PI/6),.42+.267*cos(a*PI/6),-.361,.024);
   break;
  case 8:
   for(let j=0;j<3;j++){
    const y=.16+j*.55,x=.08*stride*j;
    d('c',[pink,ice,gold][j],x,y-.152,0,.366,.064,.311);
    for(let a of [-1,1]){
     s('#ff8953',x+.171*a,y-.034,-.318,.041,.031,.021);
     d('s',navy,x+a*.369,y-.056,.02,.079,.249,.109,0,0,a*(.37+sin(phase+j)*.38))
    }
    if(!j){b(navy,x,y+.068,-.361,.372,.116,.057);b(ice,x+.089,y+.091,-.394,.103,.021,.017)}
    if(j===1){d('ring',gold,x+.098,y+.053,-.39,.086,.086,1.34);link(gold,[x+.188,y+.057,-.388],[x+.246,y-.112,-.22],.008)}
    if(j===2&&!ledger.hat){d('c',navy,x,y+.311,0,.283,.073,.26);d('c',navy,x,y+.413,0,.19,.226,.19);d('c',gold,x,y+.358,0,.194,.039,.194)}
   }break;
  case 9:
   for(let j=0;j<7;j++){
    const a=2*PI*j/7+t*.31;
    d('r',j%2?'#74d636':'#26a959',sin(a)*.561,.53+.128*sin(a*4),cos(a)*.45,.157,.129,.14,0,a)
   }
   d('ring','#a6fff7',0,.53,0,.68,.711,.31,.08,.44);
   d('ring','#a6fff7',0,.53,0,.684,.711,.31,.08,-.63);
   d('s',white,0,1.553,.005,.338,.137,.288);
   d('c',gold,0,1.708,.005,.029,.391,.029);b(pink,.147,1.843,.005,.279,.13,.029);
   break
 }
}