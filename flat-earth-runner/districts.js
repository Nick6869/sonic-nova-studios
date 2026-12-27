'use strict';
// Route art indexed by the permanent area ID. The punchlines are scenery, never route instructions.
// habitat, main hue, trim, landmark caption, second line, patrol
const atlas52=[
 ['range','#b45840','#ffc456','AREA 51','VISITORS WILL BE DENIED','saucer'],
 ['floe','#2d8abe','#8cffff','THE ICE WALL','PLEASE SHUT THE FREEZER','puffin'],
 ['range','#ab3431','#ff8638','STAGE 04','MARS  /  TAKE  87','camera'],
 ['orbit','#4e4a89','#cfa3ff','LUNAR ARRIVALS','ONE SMALL FEE','satellite'],
 ['garden','#218268','#a0ff62','DOME ZERO','CEILING UNDER WARRANTY','plant'],
 ['harbor','#196697','#66f3de','BERMUDA','BAGGAGE STILL MISSING','buoy'],
 ['relic','#cf8244','#ffe782','GIZA','TRIANGLES SOLD SEPARATELY','beetle'],
 ['orbit','#712380','#ff84ca','NIGHT SHIFT','SUN ON LUNCH BREAK','bat'],
 ['mill','#913e37','#ffb547','BIRD WORKS','BATTERIES INCLUDED','puffin'],
 ['cave','#195066','#7effaa','INNER WORLD','MIND THE SPORES','plant'],
 ['reef','#23659a','#65fffb','ATLANTIS','POOL RULES APPLY','buoy'],
 ['relic','#89475b','#c3f349','CAPITOL','BUSINESS SCALES ONLY','lizard'],
 ['mill','#326ab3','#faff76','VAPOR CONTROL','JUST WATER. PROBABLY.','satellite'],
 ['forest','#226447','#fff083','BIGFOOT PARK','NO CLEAR PHOTOS','camera'],
 ['mill','#b23a25','#ffeb6e','SUN CONTROL','BRIGHTNESS  /  104%','saucer'],
 ['relic','#703b70','#ffce42','THE LODGE','WE SAW THAT','beetle'],
 ['code','#116372','#4effbf','SIMULATION','REALITY.EXE HAS STOPPED','pixel'],
 ['orbit','#482c92','#ffacfd','ORBITAL TOLLS','EXACT CHANGE ONLY','satellite'],
 ['floe','#318fa5','#a7f8ff','OUTER LANDS','HERE BE PETS','lizard'],
 ['cave','#281560','#ffa843','UNDERSIDE','GRAVITY IS OPTIONAL','bat'],
 ['reef','#10325f','#39f5da','ABYSS BASE','PRESSURE IS NORMAL','squid'],
 ['range','#71508b','#fff6b4','MOON UNIT','APPLAUSE ON CUE','camera'],
 ['city','#323772','#ff6764','DENVER','UNMARKED TUNNEL  7','bat'],
 ['mill','#3777b3','#ffec80','CLOUD WORKS','FLUFF INSPECTION','puffin'],
 ['orbit','#73316c','#5efaff','PLANET DEPOT','NO RETURNS ON SATURN','satellite'],
 ['forest','#3f6e9c','#ff78ba','SOUVENIRS','I SURVIVED THE WALL','puffin'],
 ['code','#46238f','#5cffdd','THE INTERNET','ACCEPT ALL COOKIES','pixel'],
 ['office','#b7934c','#ffe6a4','OFFICE B','DAYS WITHOUT EXIT  404','camera'],
 ['city','#276273','#ff9a48','GIANT CITY','WATCH FOR SHOES','saucer'],
 ['mill','#7e364a','#ffd757','REPAIR DEPT','DOME LEAK  /  SECTOR 9','pixel']
];
function districtSet52(T,batch,batches,d,link){
 const {sin,cos,PI,max,min,abs}=Math,dark='#1a1837',steel='#39445e',snow='#f0fffe',wood='#693633';
 // One reusable sign texture per renderer, repainted on a region change.
 const sheet=panelCanvas51(768,192),ctx=sheet.getContext('2d'),map=new T.CanvasTexture(sheet);
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=2;
 batch('marquee',new T.PlaneGeometry(1,1),8,false);
 batches.marquee.material.map=map;
 let saved=-1;
 function sign(id){
  if(saved===id)return;
  saved=id;
  const [type,hue,lit,title,sub]=atlas52[id];
  const fill=ctx.createLinearGradient(0,0,0,192);
  fill.addColorStop(0,hue);fill.addColorStop(.35,'#172644');fill.addColorStop(1,'#080e28');
  ctx.fillStyle=fill;ctx.fillRect(0,0,768,192);
  ctx.strokeStyle=lit;ctx.lineWidth=7;ctx.strokeRect(5,5,758,182);
  ctx.fillStyle=lit;ctx.fillRect(12,130,744,49);
  ctx.textAlign='center';ctx.fillStyle=snow;ctx.font='italic 1000 95px Arial,sans-serif';
  ctx.fillText(title,384,102,628);ctx.fillStyle=dark;ctx.font='900 37px Arial,sans-serif';ctx.fillText(sub,384,168,680);
  for(let a of [29,739]){
   ctx.fillStyle=lit;for(let i=0;i<3;i++)ctx.fillRect(a-8,30+i*31,16,17)
  }
  map.needsUpdate=true
 }
 // Asymmetric layered mesas with painted occlusion, and cut crystal columns.
 function rock(id,profile,sides,limit,crystal){
  const pos=[],color=[],idx=[];
  profile.forEach(([h,r,shade],j)=>{
   for(let i=0;i<sides;i++){
    const t=i/sides*2*PI,k=crystal?1:.85+rand(i+4)*.27;
    pos.push(k*r*sin(t)+h*.093,h+(crystal?0:.047*cos(t*3+j*.18)),k*r*cos(t));
    color.push(shade*(crystal?.73:1),shade,crystal?min(1,shade*1.3):shade*.95);
    let x=j*sides+i,u=j*sides+(i+1)%sides;
    if(j)idx.push(x-sides,u-sides,x,u-sides,u,x)
   }
  });
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(color,3));geo.setIndex(idx);
  geo.computeVertexNormals();batch(id,geo,limit);
  let m=batches[id].material;m.vertexColors=true;m.shininess=crystal?24:3;m.specular.set(crystal?'#5fa4dd':'#100510');
  if(crystal)m.emissive.set('#0d3244')
 }
 rock('mesa',[[-1,1,.4],[-.32,.88,.75],[-.22,.9,.97],[-.18,.8,.5],[.04,.76,.7],[.16,.73,.86],[.21,.69,.52],[.64,.51,.96],[.68,.56,.78],[.88,.53,1],[.97,.43,1],[1,0,1]],9,110,false);
 rock('prism',[[-.5,.64,.33],[-.33,1,.51],[.26,.82,.97],[.5,0,1]],6,220,true);
 const leaf=new T.SphereGeometry(1,6,5);
 const v=leaf.attributes.position;
 for(let i=0;i<v.count;i++){
  const y=v.getY(i);v.setXYZ(i,v.getX(i)*(1-.45*y),y,v.getZ(i)*.39+.32*y*y)
 }
 leaf.computeVertexNormals();batch('leaf',leaf,420);
 function plant(x,z,s,col,tint,n){
  for(let j=0;j<5;j++){
   const r=rand(n+j*16),a=j*2.42+n;
   d('leaf',j%2?tint:col,x+.27*s*cos(a),.22*s,z+.27*s*sin(a),.21*s,s*(.38+.28*r),s*.21,0,-a,-.62-r*.59)
  }
 }
 function cactus(x,z,h,n){
  const a=n%2?'#279376':'#417552';
  d('c',a,x,h*.46,z,.22,h,.22);d('s',a,x,h*.96,z,.22,.22,.22);
  for(const j of [-1,1]){
   const y=h*(j===1?.58:.37);
   d('c',a,x+.31*j,y,z,.144,.63,.144,0,0,PI/2);
   d('c',a,x+.59*j,y+.24,z,.151,.55,.151);
   d('s',a,x+.59*j,y+.51,z,.15,.16,.15);
   d('s','#ff4c68',x+.59*j,y+.66,z,.108,.1,.09)
  }
 }
 function fir(x,z,h,cold,n){
  d('c',wood,x,h*.38,z,.33,h*.93,.33);
  for(let j=0;j<4;j++){
   const width=h*(.25-j*.041);
   d('p',['#103441','#12644b','#258158','#48a255'][j],x,h*(.43+j*.161),z,width,h*.49,width,0,n+j);
   if(cold)d('p',snow,x,h*(.511+j*.161),z,width*.81,h*.414,width*.81,0,n+j)
  }
 }
 function rim(id,n,z,local,bossFight){
  if(z>73||z< -8)return;
  const [type,hue,lit]=atlas52[id],t=ledger.motionReduced?0:runTime;
  const a=rand(n*17+id),s=n%2===0?-1:1,r=rand(n+111);
  const ice=type==='floe',green=type==='forest'||type==='garden',ocean=type==='reef'||type==='harbor',rocky=type==='range',tech=type==='city'||type==='code'||type==='mill';
  const x=s*(5.37+r*.91);
  const near=z<40;
  if(!bossFight&&(local===30||local===67)&&z>0&&!aerialBlocked())setPiece53(d,id,n,z,local===67);
  if(type==='office')return;
  const crew=local>=site57()-9&&local<=site57()+1&&s===(id%2?1:-1)&&localScene57(id,site57());
  if(!crew){
  if(rocky){
   if(mod(n,9)<2){
    const h=id===21?1.9:2.9+3*a;
    d('mesa',id===0?'#db7652':id===2?'#ca4225':'#987cad',s*8.71,h*.51-1.3,0,3.28,h*.88,3.21,0,n);
    d('mesa',id===0?'#a84b39':hue,s*6.4,-.44,1.26,1.93,1.54,1.53,0,n*.34)
   }
   if(near&&n%3===0){
    if(!id)cactus(x,0,1.74+a*2,n);
    else{
     d('r',hue,x,.34,0,1.06,.86,1.4);
     d('r',lit,x-.3*s,.94,0,.46,.22,.84);
     if(id===2)d('c','#ff6322',x,.09,0,1.21,.14,1.51)
    }
   }
   if(near&&id===0&&n%2)plant(x-.51*s,0,1.16,'#868141','#e6bb52',n)
  }else if(ice||type==='cave'){
   const reverse=id===19;
   if(n%3!==0){
    let h=1.7+5.06*r;
    d('prism',ice?'#9adfff':hue,x+s*.74,reverse?7.2:h*.37,0,1.33,h,1.44,reverse?PI:0,n,s*.16);
    d('prism',lit,x,h*.18-.15,.51,.44,h*.61,.69,.14,n,-s*.25)
   }
   d('r',ice?snow:'#254768',s*5.76,-.27,0,1.53,.54+a*.46,2.06,0,n);
   if(near&&id===9){
    d('d','#fff0a8',x,1,0,.23,2,.23);
    d('s','#e33864',x,2,0,1.04,.52,1.04);d('e',lit,x-.29,2.46,.21,.2,.052,.19)
   }
  }else if(green){
   d('r',id===25?snow:'#466e38',s*6.42,-.47,0,2.36,.93,2.78,0,n);
   if(n%3===0)fir(x+s*2.4,0,5+6*a,id===25,n);
   if(near){
    plant(x,0,1.62,'#086042',id===25?snow:'#add733',n);
    if(n%3===1)for(let j=0;j<4;j++)d('s',j%2?'#ff6980':gold,x+.28*cos(j*2),.72+.27*sin(j),.43*sin(j*2),.132)
   }
  }else if(ocean){
   d('r','#164668',x,-1.15,0,1.73,1.43,1.9,0,n);
   if(type==='harbor'){
    d('c',wood,x,1,0,.22,3.6,.22);
    d('ring','#ee4b2a',x,1,.31,.57,.57,3);
    if(n%4===0)d('p','#fff4cb',x,4,0,1.26,3.51,.12,0,n)
   }else if(near){
    plant(x,0,1.73,'#16beaa','#64ff9b',n);
    if(n%3===0)for(let j=-2;j<=2;j++){
     let col=id===10?'#ff6953':'#bc68ff',h=1.51+a+.62*cos(j);
     link(col,[x,0,0],[x+j*.34,h,0],.113);
     d('s',lit,x+j*.34,h,0,.112)
    }
    for(let j=0;j<3;j++)d('glass','#87f6ff',x+.31*sin(n+j+t),mod(a+j*1.62+t*.84,5),.43*j,.14,.16,.14,0,t)
   }
  }else if(tech&&n%3===0){
   let h=3+9*a;
   if(type==='city'){
    d('office',id===28?'#b1fafa':'#fea4cf',s*8.2,h*.37-1,0,4.3,h,5.07);
    d('b',dark,s*8.2,h*.87-.97,0,4.56,.29,5.36);
    d('l',lit,s*6.01,h*.37-1,2.55,.094,h,.09)
   }else if(type==='code'){
    for(let j=0;j<6;j++){
     const y=mod(t*1.8+j*2+a*5,12)-1;
     d('glass',hue,x,y,0,1.6,1.77,1.6,0,n);
     d('l',lit,x,y,.91,.18+r*.82,.067,.11)
    }
   }else{
    d('c',steel,x,1.12,0,.52,4.1,.52);d('c',hue,x,2.03,0,.58,1.43,.58);
    d('c',lit,x,2.53,0,.59,.11,.59);
    d('c',dark,x,3.22,0,.64,.23,.64);
    for(let j=0;j<4;j++){const p=mod(t*.64+j*.25,1);d('s',id===23?snow:pal[6],x+p,3.44+p*2.34,0,.28+p*.66,.33+p*.44,.43+p*.48)}
   }
  }else if(type==='relic'&&n%3===0){
   d('c',hue,x,2.13,0,.62,5.57,.62);d('b',lit,x,4.93,0,1.61,.31,1.61);d('p',gold,x,5.7,0,1,1.35,1);
   for(let j of [.5,1.2,4.29])d('c',gold,x,j,0,.68,.15,.68)
  }else if(type==='orbit'&&n%4===1){
   d('r',hue,x+.7,1.23+sin(t+a)*.26,0,1.3,1.51,1.4,t*.15,n);
   d('ring',lit,x+.7,1.23+sin(t+a)*.26,0,2,1.9,.78,1.28,n);
   d('s',snow,x+.71+cos(t+n)*1.9,1.23+.34*sin(t+n),sin(t+n)*1.9,.26)
  }
  }
  if(bossFight||aerialBlocked()||local<7||local>89)return;
  // Tall landmarks leave the three lanes clear. Breaks in each span reveal the rim.
  const entry=format===INFINITE?turns%4===0:stepNo===0;
  const span=entry?0:mod(turns+id,3);
  if(span===2?local===34:span===1?(local>=19&&local<=79&&(local-19)%15===0):local===19||local===48||local===80){
   if(!ledger.contrast&&z<44)d('shade','#352839',0,.019,0,5.6,1,.76,0,.16);
   const signpost=entry&&local===19,base=green?wood:ice?'#4589bc':type==='relic'?'#984421':dark;
   const top=8.9;
   for(let j of [-1,1]){
    const x=5.16*j;
    if(ice||ocean||type==='cave'){
     d('prism',ice?snow:lit,x,4,0,1.04,10.7,1.33,0,j*.2,-j*.04)
    }else{
     d('b',base,x,4,0,.77,10,.77);
     d('b',hue,x,3,.416,.52,5.94,.093);
     for(const y of [.56,2.46,6.24,8.5])d('b',base,x,y,0,1.03,.32,1.04);
     if(tech||rocky)for(let j=0;j<4;j++)d('b',lit,x,1.22+j*.27,.49,.63,.117,.04,0,0,-.35)
    }
    d('b',base,j*4.01,7.88,0,.39,3.21,.66,0,0,-j*.82);
    d('l',lit,j*4.01,7.84,.34,.083,2.8,.064,0,0,-j*.82);
    d('e',lit,x,9.48,0,.142);
    d('flare',lit,x,9.48,.07,1.24);
    if(green||ocean||ice)for(let m=0;m<4;m++)d(ice?'prism':'leaf',ice?snow:lit,j*(3.67+.54*m),8.57+a*.48,0,.18,.72+rand(n+m),.34,PI,0,.24);
   }
   if(type==='orbit'||type==='code')d('arch',lit,0,4.5,0,6.93,5.68,1);
   d('b',base,0,top,0,11.73,.65,.84);
   d('l',lit,0,top-.31,.43,11.66,.086,.04);
   if(signpost){
    sign(id);
    d('shell',base,0,top+.39,0,7.46,2,.95);
    d('marquee',white,0,top+.38,.49,7.23,1.803,1)
   }else if(green||type==='relic'||rocky){
    for(let i=-4;i<=4;i++)d('p',i%2?lit:hue,i,8.26-.35*cos(i*.4),.28,.39,.81,.11,PI,0,.13*sin(t*2+i))
   }
  }
 }
 function aerialBlocked(){return viewIndex===3||wallTime>0||airborne()>.12}
 return rim
}
