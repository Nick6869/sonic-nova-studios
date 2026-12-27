'use strict';
// v5.1. Indices are permanent region IDs, independent of unlock order.
const regions51=[
 ['mesa','DUST PATROL'],['spire','POLAR FRONT'],['mesa','RED DUST'],['orbit','LOW GRAVITY'],['dome','BIOSPHERE'],
 ['storm','LOST FLEET'],['pyramid','SOLAR TEMPLE'],['orbit','TOTALITY'],['factory','AVIARY'],['spire','CRYSTAL CAVES'],
 ['dome','SUNKEN CITY'],['city','THE CAPITAL'],['storm','VAPOR TRAILS'],['forest','OLD GROWTH'],['factory','SOLAR FURNACE'],
 ['pyramid','THE WATCHERS'],['grid','SYSTEM ONLINE'],['orbit','HIGH ORBIT'],['forest','FROZEN WILDS'],['spire','GRAVITY WELL'],
 ['dome','DEEP STATION'],['orbit','SOUNDSTAGE'],['city','MILE HIGH'],['factory','CLOUD PRESS'],['orbit','PLANET STORAGE'],
 ['forest','WINTER MARKET'],['grid','DATA STREAM'],['office','AFTER HOURS'],['city','MEGABLOCK'],['factory','NIGHT SHIFT']
];
const enhanced51=()=>ledger.quality-detailPenalty>=2;
const wet51=id=>[1,5,10,18,20,25].includes(id);
// Adapted FastNoise Lite Value 2D, see VISUAL-LICENSES.txt. No gameplay RNG.
function value51(seed,x,y){
 const i=Math.floor(x),j=Math.floor(y);
 function sample(a,b){
  let h=Math.imul(seed^Math.imul(a,501125321)^Math.imul(b,1136930381),0x27d4eb2d);
  h=Math.imul(h,h);return (h^(h<<19))/2147483648
 }
 x-=i;y-=j;x*=x*(3-2*x);y*=y*(3-2*y);
 return (1-y)*((1-x)*sample(i,j)+x*sample(i+1,j))+y*((1-x)*sample(i,j+1)+x*sample(i+1,j+1))
}
function panelCanvas51(w,h){
 const a=document.createElement('canvas');a.width=w;a.height=h;return a
}
// Bake a reusable, low-resolution mist layer and two ridges at scene changes.
function landscape51(c,w,h,id,p,px){
 const kind=regions51[id][0],seed=571+id*97;
 const mist=panelCanvas51(160,48),m=mist.getContext('2d'),data=m.createImageData(160,48);
 for(let y=0;y<48;y++)for(let x=0;x<160;x++){
  const a=value51(seed,x/31,y/10)+.5*value51(seed,x/13,y/4)+.18*value51(seed,x/4,y/2);
  const i=(y*160+x)*4;data.data[i]=255;data.data[i+1]=241;data.data[i+2]=224;
  data.data[i+3]=Math.max(0,Math.floor((a+.22)*6))*9*Math.sin(y*Math.PI/48)
 }
 m.putImageData(data,0,0);
 c.save();c.imageSmoothingEnabled=!px;c.drawImage(mist,0,h*.07,w,h*.255);
 c.scale(w/320,h/180);
 const fade=c.createLinearGradient(0,26,0,76);
 fade.addColorStop(0,'#ffffff');fade.addColorStop(.63,'#ffffff');fade.addColorStop(1,'#ffffff00');
 const rect=(x,y,a,b,color)=>{c.fillStyle=color;c.fillRect(x,y,a,b)};
 const line=(x,y,u,v,color,r=1)=>{c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=r;c.strokeStyle=color;c.stroke()};
 const disc=(x,y,a,b,color)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.fillStyle=color;c.fill()};
 let dark=p[0],mid=p[1],lit=p[3],accent=areas[id][10];
 c.globalAlpha=.58;
 for(let layer=0;layer<2;layer++){
  for(let x=0;x<320;x+=2){
   let a=value51(seed+layer,x/54,3)+.26*value51(seed,x/11,layer)+.11*value51(seed+7,x/4,0);
   let y=Math.floor(53+layer*6-12*(kind==='mesa'?Math.round(a*4)/4:a));
   rect(x,y,2,Math.max(1,76-y),layer?dark:mid);
   if(a>0)rect(x,y,2,1,layer?mid:lit)
  }
 }
 c.globalAlpha=.83;
 for(let i=0;i<14;i++){
  let x=i*25-6+Math.round(rand(i*73+seed)*12),b=66,t=8+Math.floor(rand(seed+i*43)*22),y=b-t;
  const tone=i%2?dark:mid;
  switch(kind){
   case 'mesa':
    if(i%3===1)break;
    for(let j=0;j<t;j++){
     const r=id===2?4+Math.sqrt(j)*3:7+Math.floor(j/8)*3+Math.max(0,j-t*.6);
     rect(x-r,y+j,2*r,1,j<2?lit:tone);
     rect(x-r,y+j,r*.67,1,mid)
    }
    break;
   case 'spire':
    for(let j=0;j<t;j++){let r=Math.floor(j*.38),u=id===19?56-j:y+j;rect(x-r,u,2*r+1,1,tone);rect(x-r,u,r+1,1,accent)}
    break;
   case 'forest':
    for(let j=0;j<4;j++){let u=x+j*6,v=y+rand(i+j)*8;
     rect(u,v,2,b-v,dark);for(let q=0;q<4;q++){rect(u-2-q,v+q*4,6+2*q,5,tone);rect(u-2-q,v+q*4,4+q,1,id===13?mid:lit)}}
    if(id===25)rect(x,y+5,2,2,'#ff729a');break;
   case 'dome':
    if(i%3===1)break;
    disc(x,b-3,13,t*.68,tone);disc(x,b-3,11,t*.61,mid);rect(x-12,b-5,24,5,dark);
    line(x,b-4,x,b-3-t*.67,accent);rect(x-7,b-t*.43,3,2,lit);
    if(id===10)for(let j=-1;j<=1;j++)rect(x+j*4-1,b-t,2,t,accent);
    if(id===20)for(let j=0;j<3;j++)disc(x+4*j,y-j*4,1,1,accent);
    break;
   case 'pyramid':
    for(let j=0;j<t;j++){rect(x-j*.8,y+j,j*1.6,1,tone);rect(x,y+j,j*.8,1,mid)}
    if(id===15){disc(x,y+9,6,3,lit);disc(x,y+9,2,3,dark)}else rect(x-2,y,4,3,lit);break;
   case 'city':case 'factory':case 'office':case 'grid':
    rect(x-9,y,18,t,tone);rect(x+6,y,3,t,mid);
    if(kind==='factory'){rect(x-7,y-8,4,9,dark);rect(x-7,y-8,4,2,accent);
     for(let j=0;j<4;j++)disc(x-5+j*3,y-11-j*2,2+j,2+j*.48,id===23?lit:mid)}
    if(id===11)disc(x,y,8,6,mid);
    if(id===22)line(x,y-7,x,y,lit);
    if(id===28)rect(x-4,y-9,8,10,tone);
    for(let j=2;j<t;j+=4)for(let a=-6;a<6;a+=4)if(rand(seed+i+j+a)>.39)rect(x+a,y+j,2,id===26?3:1,accent);
    if(kind==='grid'){line(x,y,x,12+rand(i)*18,accent,.5);rect(x-2,y,4,3,lit)}
    break;
   case 'storm':
    if(id===5){line(x,y,x,b,dark,2);for(let j=0;j<t-4;j++)rect(x+1,y+j,j*.55,1,lit);rect(x-6,b-4,19,4,dark)}
    else{line(x,y,x+30,y-14,lit,1);disc(x,y,7,2,lit)}
    break;
   case 'orbit':
    if(i%3===1){
     let r=t*.42;disc(x,y,r,r,id===7?lit:accent);disc(x+1,y,r*.91,r*.91,id===7?dark:mid);
     if(id===17||id===24)line(x-r*1.6,y+4,x+r*1.6,y-4,lit,1.6);
     if(id===21)line(x,0,x,y-r,dark,.7);
     if(id===3)disc(x+2,y-3,r*.27,r*.25,dark)
    }
  }
 }
 c.globalCompositeOperation='destination-in';c.globalAlpha=1;rect(0,0,320,180,fade);
 c.restore()
}
let horizon51=null;
function pixelSky51(){
 if(!enhanced51())return;
 const id=zoneIndex();
 if(!horizon51||horizon51.id!==id){
  const a=panelCanvas51(320,180);
  landscape51(a.getContext('2d'),320,180,id,pal.slice(1),true);
  heavens52(a.getContext('2d'),320,180,id,true);
  horizon51={id,a}
 }
 const w=Math.max(W+14,Math.round(H*.95));
 g.save();g.imageSmoothingEnabled=false;g.drawImage(horizon51.a,Math.round((W-w)/2+Math.sin(pan*.01)*6),0,w,H);g.restore()
}
