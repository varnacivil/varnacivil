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
   const cash=['budget','rate','price','packPrice'].includes(el.name);
   if(!s&&!required)return null;
   if(/^\d{1,3}([,٬ ]\d{3})+(\.\d+)?$/.test(s))s=s.replace(/[,٬ ]/g,'');
   const n=Number(s);
   if(!(cash?/^\d+$/:/^\d+(\.\d{1,2})?$/).test(s)||n<0||(!n&&!['front','back','left','right','waste'].includes(el.name)&&!el.classList.contains('opening'))||n>(cash?Number.MAX_SAFE_INTEGER:1e7)){
     el.setCustomValidity(cash?'مبلغ را به تومان و با عدد صحیح مثبت وارد کنید.':'مساحت را با عدد مثبت و حداکثر دو رقم اعشار وارد کنید.');
     return NaN;
   }
   return n;
 }
 const stages=[
  ['تجهیز و آماده‌سازی',4,'حصار، تجهیز و خاک‌برداری'],
  ['پی و زیرسازی',11,'بتن مگر، قالب، آرماتور و بتن پی'],
  ['اسکلت و سقف‌ها',25,'ستون، تیر، سقف و اتصالات'],
  ['دیوار و عایق‌بندی',10,'تیغه، دیوار پیرامونی، عایق رطوبتی'],
  ['تأسیسات',16,'لوله‌کشی، برق، گرمایش و سرمایش'],
  ['نما و پنجره',12,'نما، قاب، شیشه و درِ ورودی'],
  ['نازک‌کاری',17,'اندود، کف، رنگ، کابینت و درهای داخلی'],
  ['تکمیل و تحویل',5,'رفع نقص، آزمون تجهیزات و نظافت']
 ];
 const checks=[
 ['مالکیت و حدود','تصویر نقشه و مساحت درج‌شده را با وضع موجود تطبیق دهید.'],
 ['کاربری و محدوده','پاسخ کتبی دربارهٔ کاربری و محدودهٔ طرح را از مرجع محلی بخواهید.'],
 ['دسترسی و اصلاحی','عرض گذر، دسترسی و خط اصلاحی را روی نقشه مشخص کنید.'],
 ['انشعابات','امکان اتصال و هزینهٔ آب، برق و گاز را جداگانه بپرسید.'],
 ['آب‌گرفتگی و شیب','تراز زمین نسبت به راه و مسیر دفع آب باران را در بازدید ثبت کنید.']
 ];
 const work=[
 ['ابعاد و جهت شمال، فهرست اتاق‌ها و نیاز پارکینگ','جانمایی، پلان طبقات، مقطع و نما','چند گزینهٔ اولیه و چند نوبت اصلاح در قیمت هست؟'],
 ['آخرین نقشهٔ معماری، اطلاعات زمین و گزارش خاک در صورت وجود','مبانی طراحی، دفترچهٔ محاسبات و نقشه‌های سازه','هماهنگی بازشوها و تغییرات معماری با چه کسی است؟'],
 ['پلان نهایی، نقشهٔ سازه و نیازهای تجهیزات','نقشه‌های هماهنگ برق و مکانیک، رایزرها و جزئیات نصب','کنترل تداخل مسیرها و بازشوها چگونه انجام می‌شود؟'],
 ['نقشه‌های تاریخ‌دار، مشخصات مصالح و محدودهٔ کار','ریز متره، جدول مقادیر و خلاصهٔ برآورد با تاریخ قیمت‌ها','حمل، پرت، دستمزد و مالیات کجا لحاظ شده‌اند؟'],
 ['نشانی تقریبی، حدود شناخته‌شده و هدف برداشت','نقشهٔ برداشت با مقیاس، نقاط و ترازهای توافق‌شده','سیستم مختصات و فرمت تحویل چیست؟'],
 ['سوابق پرونده، نقشهٔ موقعیت و پاسخ‌های قبلی','فهرست کسری مدارک و جدول پیگیری درخواست‌ها','کدام هزینه‌ها جداگانه به مراجع پرداخت می‌شوند؟'],
 ['قرارداد، برنامهٔ اولیه، نقشه‌ها و وضعیت پیشرفت','برنامهٔ زمان‌بندی، گزارش پیشرفت و فهرست موانع','گزارش‌ها با چه فاصله‌ای به‌روز می‌شوند؟'],
 ['محدودهٔ جست‌وجو، بودجه و هدف خرید یا فروش','جدول مقایسهٔ گزینه‌ها و فهرست موارد نیازمند استعلام','منبع قیمت‌ها و تاریخ بازدید هر ملک چیست؟'],
 ['شرح مسئله، تصاویر غیرحساس و هدف نهایی','شرح مکتوب محدوده، زمان و خروجی مورد توافق','معیار پایان کار و تأیید تحویل چیست؟']
 ];
 const nextSteps=['پیش از هزینه برای طراحی، گزینه‌های زمین و محدودیت هر کدام را ثبت کنید.','ابعاد برداشت‌شده و نیازهای فضاها را در یک صورت‌جلسه جمع کنید.','نسخهٔ فعلی نقشه و فهرست تغییرات مدنظر را کنار هم بگذارید.','تاریخ و شمارهٔ آخرین پاسخ پرونده را ثبت کنید.','آخرین نقشهٔ ابلاغی و عکس‌های تاریخ‌دار کارگاه را آماده کنید.','پلان وضع موجود و فهرست اجزای قابل حفظ را مشخص کنید.'];
 const palette=['#87e2cc','#e8bd80','#95b8ef','#f28e79','#b6a0ed','#e6ce6d','#70bcc4','#b0ce86'];
 const $all=s=>[...document.querySelectorAll(s)];
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 const areaText=v=>fmt(v)+' متر مربع';
 const compact=v=>v>=1e9?fmt(v/1e9)+' میلیارد':v>=1e6?fmt(v/1e6)+' میلیون':fmt(v);
 const span=(a,b)=>a===b?money(a):money(a).replace(' تومان','')+' تا '+money(b);
 const diff=n=>n===0?'بدون تغییر':money(Math.abs(n))+(n>0?' بیشتر':' کمتر');
 const put=html=>estimate.insertAdjacentHTML('beforeend',html);
 const row=(k,v)=>put('<div class="vp-line"><span>'+esc(k)+'</span><strong>'+esc(v)+'</strong></div>');
 const line=(k,v)=>{row(k,v);lines.push(k+' — '+v)};
 const item=(k,v)=>put('<h3>'+esc(k)+'</h3><p>'+esc(v)+'</p>');
 const invalid=()=>form.querySelector('input:invalid');
 const report=$('#report'),pin=$('#pin');
 let saved=null,snapshot=null;
 $('#weights').innerHTML=stages.map(([label,w],i)=>'<label>'+label+' (%)<input name="w'+i+'" inputmode="decimal" value="'+w+'"></label>').join('');
 $('#checks').innerHTML=checks.map(([name],i)=>'<label><input type="checkbox" name="check'+i+'">'+name+'</label>').join('');
 $('#resetWeights').onclick=()=>{stages.forEach((s,i)=>fields['w'+i].value=s[1]);refresh()};
 function addRoom(){
   const room=document.createElement('div');room.className='room';
   room.innerHTML='<div class="pair">'+['طول','عرض','ارتفاع','مساحت بازشوها'].map((k,i)=>'<label>'+k+'<input inputmode="decimal" class="'+(i===3?'opening':'dimension')+'" placeholder="'+(i===3?'۰':'متر')+'"></label>').join('')+'</div><button type="button">حذف اتاق</button>';
   room.querySelector('button').onclick=()=>{room.remove();refresh()};
   $('#rooms').append(room);room.querySelector('input').focus();refresh();
 }
 $('#newRoom').onclick=addRoom;
 function takeoff(){
   const rooms=$all('.room');
   if(!rooms.length)return;
   const waste=number(fields.waste)||0,pack=number(fields.pack),price=number(fields.packPrice);
   if(price&&!pack)fields.pack.setCustomValidity('برای محاسبهٔ قیمت، پوشش هر بسته را وارد کنید.');
   let floorArea=0,wall=0;
   put('<h3>مترهٔ اتاق‌ها</h3>');
   rooms.forEach((room,i)=>{
     const [a,b,h,o]=[...room.querySelectorAll('input')].map((e,j)=>number(e,j<3));
     const walls=2*(a+b)*h-o;
     if(walls<0)room.querySelector('.opening').setCustomValidity('مساحت بازشو از سطح دیوار بیشتر است.');
     floorArea+=a*b;wall+=walls;
     row('اتاق '+fmt(i+1),'کف '+fmt(a*b)+' و دیوار '+areaText(walls));
   });
   if(invalid())return;
   const purchase=floorArea*(1+waste/100);
   const count=pack?Math.ceil(Math.round(purchase*1e6)/Math.round(pack*1e6)):0;
   row('کف خالص',areaText(floorArea));row('سطح دیوار بدون بازشو',areaText(wall));
   row('خرید با پرت '+fmt(waste)+'٪',areaText(purchase));
   if(pack)row('تعداد بستهٔ کامل',fmt(count)+' بسته');
   if(price)row('قیمت کف‌پوش بدون نصب',money(count*price));
   put('<p>این مقادیر برای اتاق‌های واردشده و یک نوع کف‌پوش است. مبلغ مصالح دوباره به جمع ساخت اضافه نشده است.</p>');
 }
 function costReport(){
   const areas=$all('.floor input').map(el=>number(el,true));
   const total=areas.reduce((a,b)=>a+Math.round(b*100),0)/100;
   const rate=number(fields.rate),budget=number(fields.budget),siteArea=number(fields.siteArea);
   const weights=stages.map((s,i)=>number(fields['w'+i],true));
   const sum=weights.reduce((a,b)=>a+Math.round(b*100),0)/100;
   const extra=+val('reserve');
   $('#reserveOut').textContent=fmt(extra)+'٪';
   if(!invalid()&&sum!==100)fields.w0.setCustomValidity('مجموع سهم مراحل '+fmt(sum)+'٪ است. آن را به ۱۰۰٪ برسانید.');
   if(invalid())return;
   const lo=rate||5e7,hi=rate||8e7,base=[lo,hi].map(n=>Math.round(n*total));
   const [low,high]=base.map(n=>Math.round(n*(100+extra)/100));
   if(!Number.isSafeInteger(high)||!low){fields.rate.setCustomValidity('مبلغ خارج از محدودهٔ محاسبه است.');return}
   lines.push(rate?'درخواست برآورد تفصیلی ساخت':'درخواست قیمت ساخت هر متر مربع','متراژ طبقات — '+areas.map(fmt).join(' + '));
   snapshot={total,low,high,extra,lo,hi};
   put('<p class="tag">هزینهٔ ساخت با ذخیرهٔ '+fmt(extra)+'٪ · '+areaText(total)+'</p><h2 class="sum">'+(low===high?compact(low):compact(low)+' تا '+compact(high))+' تومان</h2>');
   line('نرخ هر متر',span(lo,hi));
   line('جمع مراحل',span(...base));
   if(extra)line('ذخیرهٔ جداگانه',span(low-base[0],high-base[1]));
   if(saved){
     item('مقایسه با طرح ذخیره‌شده',areaText(saved.total)+' با نرخ '+span(saved.lo,saved.hi)+' و ذخیرهٔ '+fmt(saved.extra)+'٪');
     row('جمع قبلی',span(saved.low,saved.high));
     row('تغییر حد پایین',diff(low-saved.low));row('تغییر حد بالا',diff(high-saved.high));
   }
   if(budget){
     line('بودجه',money(budget));
     const capacity=n=>Math.floor(budget*10000/(n*(100+extra)))/100;
     row('زیربنای متناسب با بودجه',(lo===hi?'':fmt(capacity(hi))+' تا ')+areaText(capacity(lo)));
     row('نرخ هدف هر متر پیش از ذخیره',money(Math.floor(budget/total/(1+extra/100))));
     const balance=(n,label)=>line((budget>=n?'مانده':'کسری')+label,money(Math.abs(budget-n)));
     balance(low,lo===hi?'ٔ بودجه':' در حد پایین');if(lo!==hi)balance(high,' در حد بالا');
   }
   put('<h3>تقسیم بودجه در ۸ مرحله</h3><p>سهم‌ها فرضی و قابل تغییرند. برای دیدن اقلام و هزینهٔ تجمعی، هر ردیف را باز کنید.</p>');
   const stops=[];let acc=0;
   weights.forEach((w,i)=>{stops.push(palette[i]+' '+acc+'% '+(acc+w)+'%');acc+=w});
   put('<div class="chart"><div class="ring" style="background:conic-gradient('+stops.join(',')+')"><b>۱۰۰٪</b></div><div>بیشترین سهم<br><strong>'+stages[weights.indexOf(Math.max(...weights))][0]+' · '+fmt(Math.max(...weights))+'٪</strong></div></div>');
   let cumulative=0,previous=[0,0],reached=[0,0];
   stages.forEach(([label,w,detail],i)=>{
     cumulative+=Math.round(weights[i]*100);
     const running=base.map((v,j)=>{const amount=Math.round(v*(cumulative/10000));if(budget&&amount+(j?high:low)-v<=budget)reached[j]=i+1;return amount});
     const amounts=running.map((n,j)=>n-previous[j]);previous=running;
     put('<details class="stageCost"><summary><i style="background:'+palette[i]+'"></i>'+label+' · '+fmt(weights[i])+'٪<b>'+span(...amounts)+'</b></summary><p>'+detail+'</p><p>جمع تا این مرحله بدون ذخیره · <br>'+span(...running)+'</p></details>');
   });
   if(budget){
     const reach=i=>i===0?'برای تکمیل مرحلهٔ اول کافی نیست':'تا پایان «'+stages[i-1][0]+'» کافی است';
     item('بودجه تا کجا می‌رسد؟','با کنار گذاشتن ذخیره، '+(lo===hi?'بودجه '+reach(reached[0]):'بودجه در نرخ پایین '+reach(reached[0])+' و در نرخ بالا '+reach(reached[1]))+'؛ بر اساس ترتیب فرضی بالا.');
   }
   if(areas.length>1){put('<h3>سهم طبقات با نرخ یکسان، بدون ذخیره</h3>');areas.forEach((a,i)=>row('طبقهٔ '+fmt(i+1)+' · '+areaText(a),span(Math.round(a*lo),Math.round(a*hi))))}
   takeoff();
   if(siteArea)line('مساحت زمین',areaText(siteArea));
   for(const k of ['frame','roof','quality','styleName'])if(val(k)&&val(k)!=='تعیین نشده')line(fields[k].parentNode.firstChild.textContent,val(k));
   put('<p>برنامه‌ریزی اولیه با نرخ ثابت برای هر متر. زمین، عوارض، مجوز و طراحی جدا هستند. نوع سازه و کیفیت در متن استعلام می‌آیند و نرخ خودکار را تغییر نمی‌دهند. مترهٔ دقیق به نقشه و قیمت روز نیاز دارد.</p>');
 }
 function landReport(){
   const [a,w,price,f,b,r,l,cap]=['landArea','widthLot','price','front','back','right','left','coverage'].map(k=>number(fields[k]));
   if(cap>100)fields.coverage.setCustomValidity('سطح اشغال حداکثر ۱۰۰ درصد است.');
   if(invalid())return;
   lines.push('درخواست بررسی زمین',val('topic'),'وضعیت اعلامی زمین — '+val('use'));
   put('<h2>پروندهٔ اولیهٔ زمین</h2>');
   row('هدف بررسی',val('topic'));row('استفادهٔ فعلی',val('use'));
   if(a)line('مساحت زمین',areaText(a));
   if(price&&a)row('قیمت هر متر زمین',money(price/a));
   if(a&&w){
     const d=a/w,x=Math.max(0,w-l-r),y=Math.max(0,d-f-b),foot=Math.min(x*y,a*(cap??100)/100);
     const scale=Math.min(270/w,178/d),W=w*scale,D=d*scale;
     put('<svg class="lot" viewBox="0 0 340 240" role="img" aria-label="مرز زمین و محدوده پس از عقب‌نشینی"><g transform="translate('+(170-W/2)+' '+(107-D/2)+')"><rect width="'+W+'" height="'+D+'" fill="#284443" stroke="#90dbc3" stroke-dasharray="4 3"/><rect x="'+(l*scale)+'" y="'+(b*scale)+'" width="'+x*scale+'" height="'+y*scale+'" fill="#eac080" opacity=".8"/><path d="M0 '+(D+9)+'h'+W+'" stroke="#b3c2c8" stroke-width="5"/><text x="'+W/2+'" y="'+(D+31)+'" text-anchor="middle" fill="#ebe4cf">گذر · '+fmt(w)+' متر</text></g></svg>');
     row('عمق مستطیل',fmt(d)+' متر');
     line('محدودهٔ طلایی پس از عقب‌نشینی',fmt(x)+' × '+fmt(y)+' متر');
     row('جلو، پشت، راست، چپ (متر)',[f,b,r,l].map(n=>fmt(n||0)).join('، '));
     if(cap)row('سطح اشغال فرضی',fmt(cap)+'٪');
     line('حداکثر سطح همکف در این مدل',areaText(foot));
     if(foot>0){row('سطح باز باقی‌مانده',areaText(a-foot));if(price)row('سهم زمین در هر متر همکف',money(price/foot));}
     else put('<p>عقب‌نشینی‌ها فضایی برای استقرار بنا باقی نمی‌گذارند.</p>');
     put('<p>رنگ طلایی فقط مرزهای عقب‌نشینی را نشان می‌دهد. محدودیت درصدی در عدد نهایی لحاظ شده است. این طرح فرضی مجوز ساخت نیست.</p>');
   }else put('<p>مساحت و عرض را وارد کنید تا شکل زمین و عمق آن ترسیم شود.</p>');
   const remaining=checks.filter((_,i)=>!fields['check'+i].checked);
   item('موارد پیگیری',fmt(checks.length-remaining.length)+' از ۵ مورد به انتخاب شما بررسی شده است.');
   if([2,3].includes(fields.use.selectedIndex))put('<p>برای زمین باغی یا کشاورزی، پیش از هر تصمیم دربارهٔ ساخت، پاسخ کتبی مراجع مربوط را دریافت کنید.</p>');
   remaining.forEach(([k,v])=>item(k,v));
   if(!remaining.length)put('<p>فهرست شما تکمیل شده است. نتیجه و تاریخ پاسخ‌ها را نگه دارید.</p>');
   put('<p>این ابزار به سامانهٔ استعلام وصل نیست. وضعیت مالکیت، کاربری و امکان ساخت باید به‌صورت رسمی بررسی شود.</p>');
 }
 function project(){
   const a=number(fields.area);if(invalid())return;
   lines.push('استعلام هزینه و زمان '+val('service'),'مرحله — '+val('stage'));
   put('<h2>'+esc(val('service'))+'</h2>');
   row('مرحلهٔ فعلی',val('stage'));
   if(a)line('زیربنا',areaText(a));
   const [docs,outputs,question]=work[fields.service.selectedIndex];
   item('۱ · اولین اقدام',nextSteps[fields.stage.selectedIndex]);
   item('۲ · برای جلسه آماده کنید',docs);
   item('۳ · خروجی پیشنهادی برای توافق',outputs);
   item('۴ · سؤال کلیدی جلسه',question);
   lines.push('خروجی پیشنهادی — '+outputs,question);
   item('۵ · پیش از شروع','هزینه، زمان تحویل، تعداد اصلاحات، مسئول هر بخش و قالب فایل نهایی را مکتوب کنید.');
 }
 function refresh(){
   send.hidden=true;$('#status').textContent='';lines=[];snapshot=null;
   $all('#request input').forEach(el=>el.setCustomValidity(''));
   estimate.replaceChildren();pin.hidden=mode!=='cost';
   ({cost:costReport,land:landReport,order:project})[mode]();
   $('#actions').hidden=!!invalid();
   if(invalid()){estimate.textContent=invalid().validationMessage;return}
   if(val('locationName'))row('محل پروژه',val('locationName'));
   if(val('note'))item('یادداشت شما',val('note'));
 }
 pin.onclick=()=>{saved=saved?null:snapshot;pin.textContent=saved?'حذف مقایسه':'ذخیره برای مقایسه';refresh()};
 $('#print').onclick=()=>window.print();
 function show(){
   mode=['land','order'].includes(location.hash.slice(1))?location.hash.slice(1):'cost';
   $all('[data-panel]').forEach(p=>{p.hidden=p.dataset.panel!==mode;p.querySelectorAll('input,select').forEach(el=>el.disabled=p.hidden)});
   $all('.vp-tabs a').forEach(a=>a.id===mode?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
   guide.textContent={cost:'برای مقایسه، طرح را ذخیره کنید و متراژ، نرخ یا ذخیره را تغییر دهید. طرح با بستن یا تازه‌سازی صفحه پاک می‌شود.',land:'اطلاعات فقط در این صفحه پردازش می‌شود. برای نگهداری، گزارش را به صورت PDF ذخیره کنید.',order:'این برنامه را به جلسه ببرید و برای مقایسهٔ پیشنهادها از همهٔ دفاتر همین خروجی‌ها را بخواهید.'}[mode];
   refresh();
 }
 const narrow=matchMedia('(max-width:820px)');
 function place(){if(narrow.matches)$('#mobileReport').append(report);else guide.before(report)}
 narrow.addEventListener('change',place);place();
 $all('[data-size]').forEach(btn=>btn.onclick=()=>{$('#floors').replaceChildren();btn.dataset.size.split(',').forEach(n=>floor().value=n);refresh()});
 floor().value='۱۰۰';
 $('#jump').onclick=()=>report.scrollIntoView({block:'start'});
 $('#add').onclick=()=>{floor().focus();refresh()};
 form.oninput=refresh;
 let expanded=[];
 addEventListener('beforeprint',()=>{expanded=$all('.stageCost:not([open])');expanded.forEach(d=>d.open=true)});
 addEventListener('afterprint',()=>expanded.forEach(d=>d.open=false));
 form.onsubmit=e=>{
   e.preventDefault();refresh();
   if(!val('locationName')){fields.locationName.setCustomValidity('محل پروژه را بنویسید.');}
   const bad=form.querySelector('input:invalid');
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
