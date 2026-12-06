"use strict";
const menu=document.querySelector("#menu"),nav=document.querySelector("#nav");
const setOpen=open=>{nav.dataset.open=String(open);menu.setAttribute("aria-expanded",String(open));};
menu.addEventListener("click",()=>setOpen(menu.getAttribute("aria-expanded")!=="true"));
nav.addEventListener("click",e=>{if(e.target.closest("a"))setOpen(false);});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&menu.getAttribute("aria-expanded")==="true"){setOpen(false);menu.focus();}});

function installModel(){
const drawing=document.querySelector("#drawing"),stage=document.querySelector(".stage");
if(!drawing||!stage)return;
const P=(x,y,z=0)=>[288+x*1.03-y*.78,228+x*.36+y*.43-z];
const pt=([x,y])=>x.toFixed(1)+","+y.toFixed(1);
const pts=p=>p.map(pt).join(" ");
const l=(a,b,s="#75938c",w=1,extra="")=>'<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+s+'" stroke-width="'+w+'" '+extra+'/>';
const poly=(p,f,s="none",w=1,attr="")=>'<polygon points="'+pts(p)+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" '+attr+'/>';
const surface=(q,z)=>q.map(([x,y])=>P(x,y,z));
const foot=(x,y)=>{const a=[[x-15,y-14],[x+15,y-14],[x+15,y+14],[x-15,y+14]], t=surface(a,6),b=surface(a,-4);return poly([t[1],t[2],b[2],b[1]],"#394b4f","#84908a",.8)+poly([t[2],t[3],b[3],b[2]],"#253c41","#84908a",.8)+poly(t,"#687577","#a7aca1",.9);};
function beam(a,b,size=9){
 const x=b[0]-a[0],y=b[1]-a[1],len=Math.hypot(x,y),ix=y/len*size/2,iy=-x/len*size/2;
 const a1=[a[0]+ix,a[1]+iy],a2=[a[0]-ix,a[1]-iy],b1=[b[0]+ix,b[1]+iy],b2=[b[0]-ix,b[1]-iy];
 const a3=[a2[0]+3,a2[1]+3], b3=[b2[0]+3,b2[1]+3];
 return poly([a2,b2,b3,a3],"#715a40","#8f7856",.75)+poly([a1,b1,b2,a2],"url(#metal)","#f1ca88",.65)+l(a1,b1,"#fff0c7",.9);
}
const height=y=>152+y*.21;
const bays=[0,68,136,204,272,340,408];
const slab=surface([[-27,-27],[438,-27],[438,248],[-27,248]],-12);
let d='<defs><linearGradient id="metal" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#f8d59a"/><stop offset="1" stop-color="#bd915a"/></linearGradient><linearGradient id="roof" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#c1dfd0"/><stop offset="1" stop-color="#527871"/></linearGradient><linearGradient id="base"><stop stop-color="#294146"/><stop offset="1" stop-color="#1b2b32"/></linearGradient></defs>';
d+='<g class="base-shape">';
d+=poly(slab.map(v=>[v[0]+7,v[1]+17]),"#080e12","none",1,'class="ground-shadow" opacity=".8"');
d+=poly(slab,"url(#base)","#66827d",1.3);
for(let x=-20;x<=435;x+=22)d+=l(P(x,-25,-11),P(x,247,-11),"#597673",.7,'opacity=".36"');
for(let y=-23;y<=246;y+=22)d+=l(P(-25,y,-11),P(437,y,-11),"#597673",.7,'opacity=".36"');
for(const x of bays)for(const y of [0,220])d+=foot(x,y);
d+='</g>';
let purlins="";
for(let y=0;y<=220;y+=44)purlins+=beam(P(0,y,height(y)),P(408,y,height(y)),y===0||y===220?6:3.5);
d+='<g class="steel" style="--i:5">'+purlins+'</g>';
bays.forEach((x,i)=>{
 const a=P(x,0,6),b=P(x,0,height(0)),c=P(x,220,height(220)),e=P(x,220,6);
 d+='<g class="steel" style="--i:'+i+'">'+beam(a,b,10)+beam(e,c,12)+beam(b,c,10)+beam(P(x,20,height(20)),P(x,0,height(0)-29),3.7)+beam(P(x,198,height(198)),P(x,220,height(220)-34),3.7)+'</g>';
});
d+='<g class="steel" style="--i:6">'+beam(P(340,220,19),P(408,220,187),3)+beam(P(408,220,19),P(340,220,187),3)+'</g>';
let skin=poly([P(0,-6,154),P(410,-6,154),P(410,227,201),P(0,227,201)],"url(#roof)","#d8e9dc",1.6,'opacity=".94"')+poly([P(0,221,198),P(408,221,198),P(408,221,7),P(0,221,7)],"#759a8d","#d3dfd1",1,'opacity=".44"');
for(let x=6;x<410;x+=9)skin+=l(P(x,-6,154),P(x,227,201),"#eef2dc",.7,'opacity=".4"');
for(let x=7;x<410;x+=11)skin+=l(P(x,222,196),P(x,222,8),"#d2e8dd",.7,'opacity=".46"');
d+='<g class="skin">'+skin+'</g>';
drawing.innerHTML=d;
const motion=document.querySelector("#motion"), title=document.querySelector("#phase-title"), copy=document.querySelector("#phase-copy");
const buttons=[...document.querySelectorAll("button[data-mode]")], progress=document.querySelector(".phase-track i");
const reduce=matchMedia("(prefers-reduced-motion: reduce)");
const phases=[
 ["foundation","پی‌سازی","پی‌های بتنی تکیه‌گاه ستون‌های سوله‌اند."],
 ["frame","نصب اسکلت","ستون‌ها، تیرها و مهاربندهای فولادی در جای خود قرار می‌گیرند."],
 ["skin","پوشش سقف","پوشش شیب‌دار روی اسکلت قرار می‌گیرد."]
];
let timers=[],playing=false,started=false;
function setPhase(i){
 const [id,name,description]=phases[i];
 stage.dataset.mode=id;title.textContent=name;copy.textContent=description;
 buttons.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.mode===id)));
}
function stop(){
 timers.forEach(clearTimeout);timers=[];playing=false;progress.classList.remove("running");motion.textContent="پخش دوباره";
}
function start(){
 stop();if(reduce.matches)return;
 playing=true;started=true;motion.textContent="توقف انیمیشن";setPhase(0);
 void progress.offsetWidth;progress.classList.add("running");
 timers.push(setTimeout(()=>setPhase(1),2150),setTimeout(()=>setPhase(2),5850),setTimeout(()=>{stop();setPhase(1);},10800));
}
buttons.forEach((b,i)=>b.addEventListener("click",()=>{started=true;stop();setPhase(i);}));
motion.addEventListener("click",()=>{if(playing)stop();else start();});
function respectMotion(){
 if(reduce.matches){stop();setPhase(1);motion.hidden=true;}else{motion.hidden=false;}
}
respectMotion();reduce.addEventListener?.("change",respectMotion);
if(!reduce.matches){
 if("IntersectionObserver" in window){
  const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();if(!started)start();}},{threshold:.17});
  observer.observe(stage);
 }else start();
}
}
installModel();

for(const bar of document.querySelectorAll("[data-filters]")){
 const grid=document.querySelector(bar.dataset.filters);
 if(!grid)continue;
 const filters=[...bar.querySelectorAll("button[data-cat]")];
 function apply(btn){
  const category=btn.dataset.cat;
  for(const f of filters){f.classList.toggle("active",f===btn);f.setAttribute("aria-pressed",String(f===btn));}
  for(const card of grid.querySelectorAll("[data-cat]"))card.hidden=category!=="all"&&card.dataset.cat!==category;
 }
 for(const filter of filters)filter.addEventListener("click",()=>apply(filter));
 apply(filters.find(f=>f.dataset.cat==="all")||filters[0]);
}

const photos=document.querySelectorAll("[data-photo]");
if(photos.length){
 const dialog=document.createElement("dialog");dialog.className="photo-dialog";dialog.setAttribute("aria-labelledby","photo-description");
 dialog.innerHTML='<div class="dialog-top"><strong id="photo-description"></strong><button class="pill" type="button" autofocus>بستن تصویر</button></div><img alt="">';
 document.body.append(dialog);
 const img=dialog.querySelector("img"),desc=dialog.querySelector("strong");
 dialog.querySelector("button").addEventListener("click",()=>dialog.close());
 dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
 for(const item of photos){
  const title=item.querySelector("h3")?.textContent.trim()||item.querySelector("img")?.alt||"تصویر نمونه‌کار";
  item.setAttribute("aria-label","بزرگ‌نمایی: "+title);
  const show=()=>{img.src=item.dataset.photo;img.alt=title;desc.textContent=title;dialog.showModal();};
  item.addEventListener("click",show);
  item.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();show();}});
 }
}
