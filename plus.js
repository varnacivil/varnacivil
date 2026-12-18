(()=>{
 const $=s=>document.querySelector(s), form=$('#request'), fields=form.elements;
 const val=k=>fields.namedItem(k).value.trim();
 const fmt=n=>n.toLocaleString('fa-IR',{maximumFractionDigits:2});
 const money=n=>fmt(Math.round(n))+' تومان';
 const digits=s=>s.replace(/[۰-۹٠-٩]/g,d=>String(d.charCodeAt(0)%16)).replace(/٫/g,'.');
 const estimate=$('#estimate'), send=$('#send'), guide=$('#guide');
 let mode,lines;
 function floor(){
   const row=document.createElement('div');
   row.className='floor';
   row.innerHTML='<label><span></span><input inputmode="decimal" placeholder="مثلاً ۸۵٫۵"></label><button type="button">حذف</button>';
   $('#floors').append(row);
   row.querySelector('button').onclick=()=>{row.remove();renumber();refresh()};
   renumber();
   return row.querySelector('input');
 }
 function renumber(){
   const rows=document.querySelectorAll('.floor');
   rows.forEach((r,i)=>{
     r.querySelector('span').textContent=(rows.length===1?'زیربنا':'مساحت طبقهٔ '+fmt(i+1))+' (متر مربع)';
     r.querySelector('button').hidden=rows.length===1;
   });
 }
 function number(el,required=false){
   let s=digits(el.value.trim());
   const cash=['budget','rate'].includes(el.name);
   if(!s&&!required)return null;
   if(/^\d{1,3}([,٬ ]\d{3})+(\.\d+)?$/.test(s))s=s.replace(/[,٬ ]/g,'');
   const n=Number(s);
   if(!(cash?/^\d+$/:/^\d+(\.\d{1,2})?$/).test(s)||n<=0||n>(cash?Number.MAX_SAFE_INTEGER:1e7)){
     el.setCustomValidity(cash?'مبلغ را به تومان و با عدد صحیح مثبت وارد کنید.':'مساحت را با عدد مثبت و حداکثر دو رقم اعشار وارد کنید.');
     return NaN;
   }
   return n;
 }
 function refresh(){
   send.hidden=true;
   $('#status').textContent='';
   for(const el of form.querySelectorAll('input'))el.setCustomValidity('');
   lines=[];
   estimate.replaceChildren();
   if(mode!=='cost'){
     const land=mode==='land',area=number(fields[land?'landArea':'area']);
     lines=land?['درخواست بررسی زمین',val('topic'),'وضعیت اعلامی زمین: '+val('use')]:['استعلام هزینه و زمان '+val('service'),'مرحله: '+val('stage')];
     if(area)lines.push((land?'مساحت زمین':'زیربنا')+': '+fmt(area)+' متر مربع');
     return;
   }
   const areas=Array.from(document.querySelectorAll('.floor input'),el=>number(el,true));
   const total=areas.reduce((a,b)=>a+Math.round(b*100),0)/100;
   const rate=number(fields.rate),budget=number(fields.budget),siteArea=number(fields.siteArea);
   const cost=Math.round(total*(rate||50000000)),high=Math.round(total*(rate||80000000));
   if(total&&!Number.isSafeInteger(high))fields.rate.setCustomValidity('مبلغ خارج از محدودهٔ محاسبه است.');
   const invalid=form.querySelector('input:invalid');
   estimate.innerHTML='<h2>خلاصهٔ برآورد</h2>';
   if(invalid){
     estimate.insertAdjacentHTML('beforeend','<p></p>');
     estimate.lastChild.textContent=invalid.validationMessage;
     return;
   }
   const line=(key,value)=>{
     lines.push(key+': '+value);
     const row=document.createElement('div');row.className='vp-line';
     row.append(key,document.createElement('strong'));row.lastChild.textContent=value;estimate.append(row);
   };
   lines.push(rate?'درخواست برآورد تفصیلی ساخت':'درخواست قیمت ساخت هر متر مربع');
   if(areas.length>1)lines.push('متراژ طبقات: '+areas.map(fmt).join(' + '));
   line('کل زیربنا',fmt(total)+' متر مربع');
   if(rate){line('نرخ هر متر',money(rate));line('هزینهٔ ساخت',money(cost))}
   else {
     line('نرخ دفتر برای هر متر','۵۰ تا ۸۰ میلیون تومان');
     line('حد پایین برآورد',money(cost));
     line('حد بالای برآورد',money(high));
   }
   if(budget){
     line('بودجه',money(budget));
     if(rate)line(budget>=cost?'ماندهٔ بودجه':'کسری بودجه',money(Math.abs(budget-cost)));
     else {
       line(budget>=cost?'مانده در حد پایین':'کسری در حد پایین',money(Math.abs(budget-cost)));
       line(budget>=high?'مانده در حد بالا':'کسری در حد بالا',money(Math.abs(budget-high)));
     }
   }
   if(siteArea)lines.push('زمین: '+fmt(siteArea)+' متر مربع');
   for(const k of ['frame','roof','quality','styleName'])if(val(k)&&val(k)!=='تعیین نشده')lines.push(fields[k].parentNode.firstChild.textContent+': '+val(k));
   {
     estimate.insertAdjacentHTML('beforeend','<p>زیربنا × نرخ هر متر. مبلغ تقریبی است. هزینه‌های خارج از این نرخ و بهای زمین در مبلغ لحاظ نشده‌اند.</p><button class="pill" type="button">چاپ یا ذخیرهٔ PDF</button>');
     estimate.lastChild.onclick=()=>window.print();
   }
 }
 function show(){
   mode=['land','order'].includes(location.hash.slice(1))?location.hash.slice(1):'cost';
   document.querySelectorAll('[data-panel]').forEach(p=>{p.hidden=p.dataset.panel!==mode;p.querySelectorAll('input,select').forEach(el=>el.disabled=p.hidden)});
   document.querySelectorAll('.vp-tabs a').forEach(a=>a.id===mode?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
   guide.innerHTML={
    cost:'<h2>چرا قیمت به‌صورت بازه است؟</h2><p>محل پروژه، نوع اسکلت و سقف، کیفیت مصالح و جزئیات اجرا روی قیمت اثر دارند. برای محاسبه با یک قیمت مشخص، نرخ دلخواه را بنویسید. مشخصات تکمیلی فقط در درخواست دفتر می‌آید و نرخ را تغییر نمی‌دهد.</p><p>برای دریافت قیمت از وارنا، نام محل پروژه را وارد و درخواست را آماده کنید.</p>',
    land:'<h2>برای گفت‌وگو با دفتر</h2><ul><li>نام روستا یا محله و مسیر دسترسی را مشخص کنید.</li><li>نوع استفادهٔ فعلی و هدف خرید را بنویسید.</li><li>اگر استعلامی گرفته‌اید، تاریخ و مرجع آن را ذکر کنید.</li></ul><p>این درخواست برای بررسی اولیه است. تشخیص قطعی کاربری و امکان ساخت به پاسخ مرجع رسمی نیاز دارد.</p>',
    order:'<h2>چه اطلاعاتی کمک می‌کند؟</h2><p>تعداد طبقات، ابعاد زمین، مدارک موجود و زمان مدنظر را بنویسید. پیش از شروع کار، هزینه و زمان تحویل را با دفتر هماهنگ کنید.</p><a class="pill" href="nemoonekarha.html">دیدن نمونه‌کارها</a>'
   }[mode];
   $('#prepare').textContent=mode==='cost'?'آماده‌سازی درخواست قیمت از دفتر':'آماده‌سازی درخواست';
   refresh();
 }
 const narrow=matchMedia("(max-width:820px)");
 function place(){if(narrow.matches) fields.budget.parentElement.after(estimate);else guide.before(estimate)}
 narrow.addEventListener("change",place);place();
 floor();
 $('#add').onclick=()=>{floor().focus();refresh()};
 form.oninput=refresh;
 form.onsubmit=e=>{
   e.preventDefault();refresh();
   if(!val('locationName'))fields.locationName.setCustomValidity('محل پروژه را بنویسید.');
   const bad=form.querySelector(':invalid');
   if(bad){if(bad.closest('details'))bad.closest('details').open=true;bad.reportValidity();return}
   $('#message').value=['سلام، از وارنا پلاس پیام می‌دهم.',...lines,'محل: '+val('locationName'),val('note')].filter(Boolean).join('\n');
   send.hidden=false;$('#copy').focus({preventScroll:true});send.scrollIntoView({block:'center'});
 };
 $('#copy').onclick=async()=>{
   try{await navigator.clipboard.writeText($('#message').value);$('#status').textContent='کپی شد. متن را در دایرکت وارنا جای‌گذاری و ارسال کنید.'}
   catch{$('#message').select();$('#status').textContent='متن انتخاب شد. از گزینهٔ کپی دستگاه استفاده کنید.'}
 };
 addEventListener('hashchange',show);addEventListener('pageshow',show);show();
})();
