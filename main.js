"use strict";
const menu=document.querySelector("#menu"),nav=document.querySelector("#nav");
const setOpen=open=>{nav.dataset.open=String(open);menu.setAttribute("aria-expanded",String(open));};
menu.addEventListener("click",()=>setOpen(menu.getAttribute("aria-expanded")!=="true"));
nav.addEventListener("click",e=>{if(e.target.closest("a"))setOpen(false);});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&menu.getAttribute("aria-expanded")==="true"){setOpen(false);menu.focus();}});

document.addEventListener('click',e=>{if(!e.target.closest('.top'))setOpen(false)});
document.addEventListener('focusin',e=>{if(!e.target.closest('.top'))setOpen(false)});
matchMedia('(max-width:1090px)').addEventListener('change',()=>setOpen(false));

function installModel(){
 const canvas=document.querySelector('#orbit');
 if(!canvas)return;
 const ctx=canvas.getContext('2d');
 if(!ctx)return;
 canvas.hidden=false;document.querySelector('#model').setAttribute('hidden','');
 const stage=canvas.parentElement,play=document.querySelector('#motion'),track=document.querySelector('.phase-track i');
 const buttons=[...document.querySelectorAll('.phase-bar button')];
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const titles=['پی‌سازی','نصب اسکلت','پوشش سقف'];
 const captions=['جانمایی پایه‌های بتنی و صفحات اتصال ستون‌ها','برپایی قاب‌های فولادی، مهاربندها و لاپه‌ها','نصب تدریجی ورق‌ها روی سقف تک‌شیب'];
 let angle=.61,phase=1,progress=1,startTime=null,request,drag=null,origin=0,active=false;
 const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>1-Math.pow(1-clamp(x),3);
 const cols=[-180,-120,-60,0,60,120,180];
 const steel=['#fcda9a','#bd7848','#ffe8b7'],dark=['#b47a48','#784837','#e7ac6e'],cement=['#90a9ac','#607e88','#c5d5cd'],roof=['#57998e','#2f6b6b','#a1dbca'];
 function draw(){
  const c=Math.cos(angle),s=Math.sin(angle),tilt=.40,vert=Math.sqrt(1-tilt*tilt);
  const p=(x,y,z)=>[500+1.78*(x*c-y*s),416+1.78*((x*s+y*c)*tilt-z*vert)];
  const depth=(x,y,z)=>(x*s+y*c)*vert+z*tilt;
  function polygon(points,color,edge,width=.85){
    ctx.beginPath();points.forEach((v,i)=>i?ctx.lineTo(...v):ctx.moveTo(...v));ctx.closePath();
    ctx.fillStyle=color;ctx.fill();if(edge){ctx.strokeStyle=edge;ctx.lineWidth=width;ctx.stroke()}
  }
  function line(a,b,color,width=1){ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()}
  const flat=(x,y,w,d,z)=>[[x,y],[x+w,y],[x+w,y+d],[x,y+d]].map(([u,v])=>p(u,v,z));
  const box=(x,y,z,w,d,h,colors)=>{
    const a=flat(x,y,w,d,z),b=flat(x,y,w,d,z+h);
    const face=(i,j,k)=>polygon([a[i],a[j],b[j],b[i]],colors[k],'#05141855');
    if(c>0)face(2,3,0);else face(0,1,0);
    if(s>0)face(1,2,1);else face(3,0,1);
    polygon(b,colors[2],'#eff9db55');
  };
  ctx.clearRect(0,0,1000,590);
  ctx.save();ctx.translate(0,4);
  ctx.shadowColor='#030c18';ctx.shadowBlur=32;ctx.shadowOffsetY=24;
  polygon(flat(-206,-115,412,230,-9),'#08151e');ctx.restore();
  ctx.save();ctx.translate(0,-6);
  box(-206,-115,-10,412,230,10,['#203a46','#182e3c','#294852']);
  for(let i=-200;i<=200;i+=20)line(p(i,-115,0),p(i,115,0),'#87c5bd42');
  for(let i=-100;i<=100;i+=20)line(p(-206,i,0),p(206,i,0),'#87c5bd42');
  const objects=[];
  const add=(x,y,z,paint)=>objects.push([depth(x,y,z),paint]);
  function bar(a,b,width,color='#e3b273'){
    const u=p(...a),v=p(...b);
    line(u,v,'#3f2d27',width+2);line(u,v,color,width);line([u[0]-width*.22,u[1]-1],[v[0]-width*.22,v[1]-1],'#ffedbc',width*.22);
  }
  const top=y=>126+y*.19;
  cols.forEach((x,i)=>{
    const f=phase?1:ease(progress*2-i*.14);
    const q=phase===0?0:phase===2?1:ease(progress*2.15-i*.18);
    for(const y of [-88,88]){
      if(f) {
        const h=12*f;
        add(x,y,0,()=>{box(x-14,y-14,0,28,28,h,cement);box(x-9,y-9,h,18,18,2*f,dark);
          for(const j of [-7,7])for(const k of [-7,7])box(x+j-1,y+k-1,h+2,2,2,2,steel)});
      }
      if(q){
       const h=(top(y)-14)*q;
       polygon([p(x-4,y,1),p(x+4,y,1),p(x+4-h*.32,y-h*.16,1),p(x-4-h*.32,y-h*.16,1)],'#03111c60');
       add(x,y,h*.5+14,()=>{box(x-3,y-4,14,6,8,h,dark);for(const j of [-5,3])box(x+j,y-5,14,2,10,h,steel)});
      }
    }
    if(q>.95){
      for(let j=0;j<8;j++){
       const y=-88+j*22;
       add(x,y+11,top(y),()=>bar([x,y,top(y)],[x,y+22,top(y+22)],12));
      }
      for(const sign of [-1,1])add(x,sign*76,top(sign*80)-10,()=>bar([x,sign*88,top(sign*88)-25],[x,sign*63,top(sign*63)],5));
      if(i){
        for(let y=-88;y<=88;y+=22)add(x-30,y,top(y)+4,()=>bar([x-60,y,top(y)+4],[x,y,top(y)+4],4,'#a8c9c8'));
        if(i===1||i===6)for(const y of [-88,88])add(x-30,y,top(y)/2,()=>{
          bar([x-60,y,16],[x,y,top(y)-3],3,'#b8d5d3');bar([x,y,16],[x-60,y,top(y)-3],3,'#b8d5d3');
        });
      }
    }
  });
  objects.sort((a,b)=>a[0]-b[0]).forEach(o=>o[1]());
  if(phase===2){
   for(let j=0;j<24;j++){
    const t=ease(progress*1.65-j*.028);if(!t)continue;
    const x=-186+j*15.5,h=9+16*(1-t);
    ctx.globalAlpha=t;
    const pt=(u,y)=>p(u,y,top(y)+h);
    polygon([pt(x,-95),pt(x+15.5,-95),pt(x+15.5,95),pt(x,95)],j%2?'#67ab9f':'#75b5a9',roof[2]);
    for(let k=0;k<15;k+=5){line(pt(x+k,-95),pt(x+k,95),roof[1],1.7);line(pt(x+k+.85,-95),pt(x+k+.85,95),roof[2],1.2)}
   }
   ctx.globalAlpha=1;
  }
  ctx.restore();
 }
 function select(i){
   phase=i;stage.dataset.mode=buttons[i].dataset.mode;
   buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
   document.querySelector('#phase-title').textContent=titles[i];
   document.querySelector('#phase-copy').textContent=captions[i];
 }
 function stop(){cancelAnimationFrame(request);active=false;play.textContent='پخش دوباره'}
 function tick(t){
   if(startTime===null)startTime=t;
   const a=clamp((t-startTime)/13200),i=a<.19?0:a<.67?1:2;
   if(i!==phase)select(i);
   progress=clamp(i===0?a/.15:i===1?(a-.19)/.41:(a-.67)/.26);
   angle=.42+.52*Math.sin(a*Math.PI);
   track.style.transform='scaleX('+a+')';draw();
   if(a<1)request=requestAnimationFrame(tick);else stop();
 }
 function start(){stop();active=true;startTime=null;play.textContent='توقف';request=requestAnimationFrame(tick)}
 function spin(v){stop();progress=1;angle=v;draw()}
 buttons.forEach((b,i)=>b.onclick=()=>{select(i);track.style.transform='scaleX('+((i+1)/3)+')';spin(angle)});
 play.onclick=()=>active?stop():start();
 canvas.onpointerdown=e=>{drag=e.clientX;origin=angle;canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{if(drag!==null)spin(origin+(e.clientX-drag)*.011)};
 canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=()=>drag=null;
 canvas.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();spin(angle+(e.key==='ArrowRight'?.2:-.2))}};
 document.querySelector('#rightSpin').onclick=()=>spin(angle+.35);
 document.querySelector('#leftSpin').onclick=()=>spin(angle-.35);
 select(1);draw();
 reduce.onchange=()=>{if(reduce.matches)spin(angle)};
 if(!reduce.matches)start();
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
