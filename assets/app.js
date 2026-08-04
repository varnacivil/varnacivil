/* ==========================================================================
   VARNA CIVIL — Shared behavior (header/footer injection, nav, 3D, animations)
   ========================================================================== */
(function(){
  "use strict";

  /* ---- CONFIG: اطلاعات تماس واقعی را اینجا جایگزین کن ---- */
  const CFG = {
    brand:"VARNA CIVIL",
    fa:"ورنا سیویل",
    owner:"مهندس امین حصاری",
    city:"رشت، گیلان",
    // ⬇⬇⬇ شماره واتساپ واقعی (با کد کشور، بدون + و بدون صفر اول) — مثال ایران: 9891...
    whatsapp:"989000000000",
    phoneDisplay:"۰۹۰۰ ۰۰۰ ۰۰۰۰",
    phoneTel:"+989000000000",
    email:"info@varnacivil.ir",
    address:"رشت، گیلان، ایران",
    // Web3Forms access key — از web3forms.com بگیر و اینجا بگذار
    web3formKey:"YOUR-WEB3FORMS-ACCESS-KEY",
    waMsg:"سلام، برای مشاوره پروژه با ورنا سیویل تماس گرفتم."
  };
  window.VC_CFG = CFG;
  const wa = (m)=>`https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(m||CFG.waMsg)}`;
  window.VC_WA = wa;

  const LOGO = `<img src="assets/img/logo.png" alt="${CFG.brand}">`;

  /* nav model */
  const build = [
    {t:"ویلای سوئیسی",h:"amoozesh.html#honar",i:"fa-mountain-city"},
    {t:"سازه بتنی",h:"amoozesh.html#honar",i:"fa-cubes"},
    {t:"سازه فولادی",h:"amoozesh.html#honar",i:"fa-industry"},
    {t:"ویلای مدرن",h:"amoozesh.html#honar",i:"fa-house-chimney"}
  ];
  const learn = [
    {t:"اتوکد",h:"amoozesh.html#amoozesh",i:"fa-drafting-compass"},
    {t:"کنترل پروژه",h:"amoozesh.html#amoozesh",i:"fa-diagram-project"},
    {t:"مدیریت پروژه",h:"amoozesh.html#amoozesh",i:"fa-list-check"},
    {t:"اجرا",h:"amoozesh.html#amoozesh",i:"fa-helmet-safety"}
  ];

  const page = document.body.dataset.page || "";

  /* ---------- HEADER ---------- */
  function header(){
    const dd = (label,items)=>`
      <div class="drop">
        <button aria-haspopup="true">${label} <i class="fa-solid fa-chevron-down" style="font-size:.7rem"></i></button>
        <div class="drop-menu" role="menu">
          ${items.map(x=>`<a role="menuitem" href="${x.h}"><i class="fa-solid ${x.i}"></i>${x.t}</a>`).join("")}
        </div>
      </div>`;
    const on = p => page===p ? "active" : "";
    return `
    <header class="hdr">
      <div class="wrap bar">
        <a class="brand" href="index.html" aria-label="${CFG.brand}">
          <span class="logo-box">${LOGO}</span>
          <b>${CFG.brand}<span>ENGINEERING OFFICE</span></b>
        </a>
        <nav class="nav" aria-label="ناوبری اصلی">
          <a href="index.html" class="${on('home')}">خانه</a>
          ${dd("هنر ساخت",build)}
          ${dd("آموزش",learn)}
          <a href="nemoonekarha.html" class="${on('portfolio')}">نمونه‌کارها</a>
          <a href="tajarob-kargahi.html" class="${on('field')}">تجارب کارگاهی</a>
          <a href="index.html#about" class="${on('about')}">درباره من</a>
          <a href="contact.html" class="${on('contact')}">تماس</a>
        </nav>
        <a class="btn wa cta-wa desk" href="${wa()}" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i> مشاوره در واتساپ</a>
        <button class="burger" id="burger" aria-label="باز کردن منو"><i class="fa-solid fa-bars"></i></button>
      </div>
    </header>

    <div class="scrim" id="scrim"></div>
    <aside class="drawer" id="drawer" aria-label="منوی موبایل">
      <div class="d-head">
        <span class="logo-box" style="width:40px;height:40px;border-radius:10px;border:1px solid rgba(251,191,36,.5);display:grid;place-items:center;background:#fff">${LOGO}</span>
        <b>${CFG.brand}</b>
        <button class="d-close" id="dclose" aria-label="بستن"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <div class="d-body">
        <a href="index.html">خانه</a>
        <div class="acc">
          <button>هنر ساخت <i class="fa-solid fa-chevron-down"></i></button>
          <div class="acc-body">${build.map(x=>`<a href="${x.h}">${x.t}</a>`).join("")}</div>
        </div>
        <div class="acc">
          <button>آموزش <i class="fa-solid fa-chevron-down"></i></button>
          <div class="acc-body">${learn.map(x=>`<a href="${x.h}">${x.t}</a>`).join("")}</div>
        </div>
        <a href="nemoonekarha.html">نمونه‌کارها</a>
        <a href="tajarob-kargahi.html">تجارب کارگاهی</a>
        <a href="contact.html#peymankaran">معرفی پیمانکاران</a>
        <a href="contact.html#material">معرفی متریال</a>
        <a href="index.html#about">درباره من</a>
        <a href="contact.html">تماس با ما</a>
      </div>
      <div class="d-foot">
        <a class="btn wa block" href="${wa()}" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i> مشاوره در واتساپ</a>
      </div>
    </aside>`;
  }

  /* ---------- BOTTOM NAV ---------- */
  function bottomNav(){
    const on = p => page===p ? "active" : "";
    return `<nav class="botnav" aria-label="ناوبری پایین">
      <a href="index.html" class="${on('home')}"><i class="fa-solid fa-house"></i>خانه</a>
      <a href="nemoonekarha.html" class="${on('portfolio')}"><i class="fa-solid fa-images"></i>نمونه‌کار</a>
      <a href="tajarob-kargahi.html" class="${on('field')}"><i class="fa-solid fa-helmet-safety"></i>کارگاهی</a>
      <a href="amoozesh.html" class="${on('learn')}"><i class="fa-solid fa-graduation-cap"></i>آموزش</a>
      <a href="contact.html" class="${on('contact')}"><i class="fa-solid fa-envelope"></i>تماس</a>
    </nav>`;
  }

  /* ---------- FOOTER ---------- */
  function footer(){
    return `<footer class="ftr">
      <div class="blueprint"></div>
      <div class="wrap" style="position:relative;z-index:1">
        <div class="fbrand">
          <span class="logo-box">${LOGO}</span>
          <b>${CFG.brand}</b>
          <span>BUILDING TOMORROW · ENGINEERING EXCELLENCE</span>
        </div>
        <nav class="flinks">
          <a href="index.html">خانه</a>
          <a href="nemoonekarha.html">نمونه‌کارها</a>
          <a href="tajarob-kargahi.html">تجارب کارگاهی</a>
          <a href="amoozesh.html">آموزش</a>
          <a href="ville-swiss-guide.html">راهنمای ویلای سوئیسی</a>
          <a href="contact.html">تماس با ما</a>
        </nav>
        <div class="cprt">
          <p>${CFG.owner} — کارشناس برنامه‌ریزی و کنترل پروژه، اجرا و کنترل کیفیت · ${CFG.city}</p>
          <p style="margin-top:.5rem" class="mono">© ${new Date().getFullYear()} VARNA CIVIL — ALL RIGHTS RESERVED</p>
        </div>
      </div>
    </footer>`;
  }

  /* ---------- inject ---------- */
  const h = document.getElementById("site-header");
  if(h) h.innerHTML = header();
  const f = document.getElementById("site-footer");
  if(f) f.innerHTML = footer();
  const b = document.getElementById("site-botnav");
  if(b) b.innerHTML = bottomNav();
  // floating whatsapp
  const waF = document.createElement("a");
  waF.className="wa-float"; waF.href=wa(); waF.target="_blank"; waF.rel="noopener";
  waF.setAttribute("aria-label","واتساپ");
  waF.innerHTML='<i class="fa-brands fa-whatsapp"></i>';
  document.body.appendChild(waF);

  /* ---------- drawer logic ---------- */
  const drawer=document.getElementById("drawer"), scrim=document.getElementById("scrim");
  const openD=()=>{drawer.classList.add("open");scrim.classList.add("open");document.body.classList.add("no-scroll")};
  const closeD=()=>{drawer.classList.remove("open");scrim.classList.remove("open");document.body.classList.remove("no-scroll")};
  document.getElementById("burger")?.addEventListener("click",openD);
  document.getElementById("dclose")?.addEventListener("click",closeD);
  scrim?.addEventListener("click",closeD);
  drawer?.querySelectorAll(".d-body a").forEach(a=>a.addEventListener("click",closeD));
  document.querySelectorAll(".acc>button").forEach(btn=>{
    btn.addEventListener("click",()=>{
      const acc=btn.parentElement, body=acc.querySelector(".acc-body");
      const open=acc.classList.toggle("open");
      body.style.maxHeight = open ? body.scrollHeight+"px" : 0;
    });
  });
  window.addEventListener("keydown",e=>{if(e.key==="Escape")closeD();});

  /* ---------- reveal on scroll ---------- */
  const io=new IntersectionObserver((ents)=>{
    ents.forEach(en=>{if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target);}});
  },{threshold:.12,rootMargin:"0px 0px -40px 0px"});
  document.querySelectorAll(".reveal").forEach(el=>io.observe(el));

  /* ---------- counters ---------- */
  const cio=new IntersectionObserver((ents)=>{
    ents.forEach(en=>{
      if(!en.isIntersecting) return;
      const el=en.target, target=+el.dataset.count, suf=el.dataset.suffix||"";
      const dur=1600, t0=performance.now();
      const step=(t)=>{
        const p=Math.min((t-t0)/dur,1), e=1-Math.pow(1-p,3);
        el.firstChild ? null : null;
        el.querySelector(".v").textContent=Math.round(target*e).toLocaleString("fa-IR");
        if(p<1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      cio.unobserve(el);
    });
  },{threshold:.5});
  document.querySelectorAll("[data-count]").forEach(el=>cio.observe(el));

  /* ---------- 3D tilt ---------- */
  if(!matchMedia("(prefers-reduced-motion:reduce)").matches && matchMedia("(pointer:fine)").matches){
    document.querySelectorAll(".tilt").forEach(el=>{
      el.addEventListener("mousemove",e=>{
        const r=el.getBoundingClientRect();
        const px=(e.clientX-r.left)/r.width-.5, py=(e.clientY-r.top)/r.height-.5;
        el.style.transform=`perspective(800px) rotateY(${px*8}deg) rotateX(${-py*8}deg)`;
      });
      el.addEventListener("mouseleave",()=>el.style.transform="perspective(800px) rotateX(0) rotateY(0)");
    });
  }

  /* ---------- lightbox ---------- */
  let lb=document.querySelector(".lb");
  if(!lb){
    lb=document.createElement("div"); lb.className="lb";
    lb.innerHTML='<button class="lb-x" aria-label="بستن"><i class="fa-solid fa-xmark"></i></button><img alt=""><div class="lb-cap mono"></div>';
    document.body.appendChild(lb);
  }
  const lbImg=lb.querySelector("img"), lbCap=lb.querySelector(".lb-cap");
  window.VC_LB=(src,cap)=>{lbImg.src=src;lbCap.textContent=cap||"";lb.classList.add("open");document.body.classList.add("no-scroll");};
  const closeLB=()=>{lb.classList.remove("open");document.body.classList.remove("no-scroll");};
  lb.addEventListener("click",e=>{if(e.target===lb||e.target.closest(".lb-x"))closeLB();});

  /* ---------- filters ---------- */
  document.querySelectorAll("[data-filters]").forEach(bar=>{
    const grid=document.querySelector(bar.dataset.filters);
    bar.querySelectorAll("button").forEach(btn=>{
      btn.addEventListener("click",()=>{
        bar.querySelectorAll("button").forEach(b=>b.classList.remove("active"));
        btn.classList.add("active");
        const f=btn.dataset.cat;
        grid.querySelectorAll("[data-cat]").forEach(it=>{
          const show = f==="all"||it.dataset.cat===f;
          it.style.display = show ? "" : "none";
        });
      });
    });
  });

  /* ---------- contact form (Web3Forms) ---------- */
  const form=document.getElementById("vc-form");
  if(form){
    form.addEventListener("submit",async e=>{
      e.preventDefault();
      const note=form.querySelector(".form-note");
      const data=new FormData(form);
      data.append("access_key",CFG.web3formKey);
      data.append("subject","پیام جدید از سایت ورنا سیویل");
      note.className="form-note";
      const btn=form.querySelector("button[type=submit]"); const old=btn.innerHTML;
      btn.innerHTML='<i class="fa-solid fa-spinner fa-spin"></i> در حال ارسال...'; btn.disabled=true;
      try{
        if(CFG.web3formKey.startsWith("YOUR")) throw new Error("no-key");
        const r=await fetch("https://api.web3forms.com/submit",{method:"POST",body:data});
        const j=await r.json();
        if(j.success){note.className="form-note ok";note.textContent="پیام شما با موفقیت ارسال شد. به‌زودی با شما تماس می‌گیریم.";form.reset();}
        else throw new Error("fail");
      }catch(err){
        note.className="form-note err";
        note.innerHTML = err.message==="no-key"
          ? 'فرم آماده است؛ فقط کلید Web3Forms را در فایل <span class="mono">app.js</span> قرار دهید. فعلاً می‌توانید از دکمه واتساپ استفاده کنید.'
          : "ارسال ناموفق بود. لطفاً از طریق واتساپ یا تماس تلفنی در ارتباط باشید.";
      }finally{btn.innerHTML=old;btn.disabled=false;}
    });
  }

  /* ---------- fill config-driven bits ---------- */
  document.querySelectorAll("[data-wa]").forEach(a=>{a.href=wa(a.dataset.wa||"");});
  document.querySelectorAll("[data-tel]").forEach(a=>{a.href="tel:"+CFG.phoneTel;a.textContent=a.dataset.tel==="show"?CFG.phoneDisplay:a.textContent;});
  document.querySelectorAll("[data-fill=phone]").forEach(el=>el.textContent=CFG.phoneDisplay);
  document.querySelectorAll("[data-fill=email]").forEach(el=>{el.textContent=CFG.email;if(el.tagName==="A")el.href="mailto:"+CFG.email;});
  document.querySelectorAll("[data-fill=address]").forEach(el=>el.textContent=CFG.address);

  /* ---------- 3D hero (Three.js) ---------- */
  const host=document.getElementById("crane3d");
  if(host && window.THREE && !matchMedia("(prefers-reduced-motion:reduce)").matches){
    try{ heroScene(host); }catch(e){ /* fail silently */ }
  }
  function heroScene(host){
    const THREE=window.THREE;
    const scene=new THREE.Scene();
    const cam=new THREE.PerspectiveCamera(45,host.clientWidth/host.clientHeight,.1,100);
    cam.position.set(0,1.5,11);
    const rnd=new THREE.WebGLRenderer({alpha:true,antialias:true});
    rnd.setSize(host.clientWidth,host.clientHeight);
    rnd.setPixelRatio(Math.min(devicePixelRatio,2));
    host.appendChild(rnd.domElement);

    const group=new THREE.Group(); scene.add(group);
    const gold=0xD97706, ink=0x0B3D42;

    // structural steel frame — اسکلت سازه‌ای وایرفریم
    const mat=new THREE.LineBasicMaterial({color:gold,transparent:true,opacity:.55});
    const matInk=new THREE.LineBasicMaterial({color:ink,transparent:true,opacity:.25});
    const cols=[[-2.2,-2.2],[2.2,-2.2],[2.2,2.2],[-2.2,2.2]];
    const floors=4, fh=1.5, base=-3;
    // columns
    cols.forEach(([x,z])=>{
      const g=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x,base,z),new THREE.Vector3(x,base+floors*fh,z)]);
      group.add(new THREE.Line(g,mat));
    });
    // beams per floor
    for(let i=0;i<=floors;i++){
      const y=base+i*fh;
      const pts=cols.map(([x,z])=>new THREE.Vector3(x,y,z));
      pts.push(pts[0].clone());
      group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), i%2? matInk:mat));
      // cross braces
      if(i<floors){
        const y2=y+fh;
        const brace=new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(cols[0][0],y,cols[0][1]),new THREE.Vector3(cols[1][0],y2,cols[1][1]),
          new THREE.Vector3(cols[1][0],y,cols[1][1]),new THREE.Vector3(cols[2][0],y2,cols[2][1]),
          new THREE.Vector3(cols[2][0],y,cols[2][1]),new THREE.Vector3(cols[3][0],y2,cols[3][1]),
          new THREE.Vector3(cols[3][0],y,cols[3][1]),new THREE.Vector3(cols[0][0],y2,cols[0][1])
        ]);
        group.add(new THREE.LineSegments(brace,matInk));
      }
    }
    // node dots
    const dotG=new THREE.BufferGeometry();
    const dp=[]; for(let i=0;i<=floors;i++){const y=base+i*fh;cols.forEach(([x,z])=>dp.push(x,y,z));}
    dotG.setAttribute("position",new THREE.Float32BufferAttribute(dp,3));
    group.add(new THREE.Points(dotG,new THREE.PointsMaterial({color:gold,size:.14,transparent:true,opacity:.8})));

    group.rotation.x=.12;
    let tx=0, ty=0, cur=0;
    host.parentElement.addEventListener("mousemove",e=>{
      const r=host.getBoundingClientRect();
      tx=((e.clientX-r.left)/r.width-.5)*.5; ty=((e.clientY-r.top)/r.height-.5)*.4;
    });
    let raf;
    function loop(t){
      cur+=.0025;
      group.rotation.y = cur + tx;
      group.rotation.x = .12 + ty;
      rnd.render(scene,cam);
      raf=requestAnimationFrame(loop);
    }
    loop(0);
    addEventListener("resize",()=>{
      cam.aspect=host.clientWidth/host.clientHeight;cam.updateProjectionMatrix();
      rnd.setSize(host.clientWidth,host.clientHeight);
    });
  }

})();
